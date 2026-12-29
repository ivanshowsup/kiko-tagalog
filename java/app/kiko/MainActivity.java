package app.kiko;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Insets;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.FrameLayout;
import java.util.ArrayList;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/** Shows the bundled lessons and gives them Android's voice and microphone. */
public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    private SpeechRecognizer ears;
    private volatile boolean voiceOk = true;
    private boolean listening; // UI thread only

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        boolean night = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                == Configuration.UI_MODE_NIGHT_YES;
        int background = night ? 0xFF1C1830 : 0xFFFFF7E6;
        web.setBackgroundColor(background);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.addJavascriptInterface(new Bridge(), "Kiko");

        // Keep the page clear of the status and navigation bars.
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(background);
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (android.os.Build.VERSION.SDK_INT >= 30) {
                Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(i.left, i.top, i.right, i.bottom);
            }
            return insets;
        });
        root.addView(web);
        setContentView(root);
        // From Android 15 the page colour sits behind the system bars, so light pages need dark icons.
        if (android.os.Build.VERSION.SDK_INT >= 35) {
            int dark = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            getWindow().getInsetsController().setSystemBarsAppearance(night ? 0 : dark, dark);
        }
        web.loadUrl("file:///android_asset/index.html");
    }

    // Checked on every return, so a voice installed just now is picked up.
    @Override
    protected void onResume() {
        super.onResume();
        if (tts != null) tts.shutdown();
        tts = new TextToSpeech(this, status -> {
            voiceOk = status == TextToSpeech.SUCCESS
                    && tts.setLanguage(new Locale("fil", "PH")) >= TextToSpeech.LANG_AVAILABLE;
            if (voiceOk) tts.setSpeechRate(0.85f);
            js("onVoice(" + voiceOk + ")");
        });
    }

    @Override
    protected void onPause() {
        if (listening) {
            listening = false;
            ears.cancel(); // sends no result, so tell the page
            fail("cancelled");
        }
        if (tts != null) tts.stop();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (ears != null) ears.destroy();
        if (tts != null) tts.shutdown();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("appBack()", handled -> {
            if (!"true".equals(handled)) finish();
        });
    }

    private void js(String code) {
        runOnUiThread(() -> web.evaluateJavascript("window." + code, null));
    }

    private void fail(String why) {
        js("onSpeechError(" + JSONObject.quote(why) + ")");
    }

    private void startListening() {
        if (listening) return;
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            fail("unavailable");
            return;
        }
        if (ears == null) {
            ears = SpeechRecognizer.createSpeechRecognizer(this);
            ears.setRecognitionListener(new RecognitionListener() {
                @Override public void onResults(Bundle results) {
                    listening = false;
                    ArrayList<String> heard = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    js("onHeard(" + (heard == null ? "[]" : new JSONArray(heard).toString()) + ")");
                }
                @Override public void onError(int error) {
                    listening = false;
                    fail(error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT
                            ? "nomatch"
                            : error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "denied" : "error");
                }
                @Override public void onReadyForSpeech(Bundle params) {}
                @Override public void onBeginningOfSpeech() {}
                @Override public void onRmsChanged(float level) {}
                @Override public void onBufferReceived(byte[] buffer) {}
                @Override public void onEndOfSpeech() {}
                @Override public void onPartialResults(Bundle partial) {}
                @Override public void onEvent(int type, Bundle params) {}
            });
        }
        if (tts != null) tts.stop(); // don't let Kiko hear itself
        listening = true;
        ears.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "fil-PH")
                .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5));
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] permissions, int[] granted) {
        if (granted.length > 0 && granted[0] == PackageManager.PERMISSION_GRANTED) startListening();
        else fail("denied");
    }

    private class Bridge {
        @JavascriptInterface
        public void speak(String text) {
            if (voiceOk && tts != null) tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "kiko");
        }

        /** Reads instructions aloud for children who cannot read them yet. */
        @JavascriptInterface
        public void speakEnglish(String text) {
            if (tts == null) return;
            tts.setLanguage(Locale.US);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "help");
            tts.setLanguage(new Locale("fil", "PH"));
        }

        @JavascriptInterface
        public void listen() {
            runOnUiThread(() -> {
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) startListening();
                else requestPermissions(new String[] {Manifest.permission.RECORD_AUDIO}, 1);
            });
        }

        @JavascriptInterface
        public void stop() {
            // Stop the voice now: posted to the UI thread it could cut off the next screen's words.
            if (tts != null) tts.stop();
            runOnUiThread(() -> {
                listening = false;
                if (ears != null) ears.cancel();
            });
        }

        @JavascriptInterface
        public boolean voiceOk() {
            return voiceOk;
        }

        @JavascriptInterface
        public void installVoice() {
            try {
                startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA));
            } catch (android.content.ActivityNotFoundException e) {
                startActivity(new Intent(android.provider.Settings.ACTION_SETTINGS));
            }
        }
    }
}
