> History: this describes version 1.1. Since 1.4 there are 14 topics, and review is a button with spaced gaps.

# Evolving lessons

## Intent
A kid who starts with **no Tagalog at all** ends up able to answer in spoken Tagalog
in a conversation. Lessons grow with the kid instead of being finished once.

## Goals
- The 7 topics each have three levels that the kid works up through.
- Words and sentences the kid struggles with come back.
- The kid moves from copying, to recalling, to answering unprompted.

## Non-goals and anti-goals
- No AI conversation partner, no accounts, no server, no ads. Progress stays on the phone.
- No new topics in this change; they arrive later as app updates.
- A failure would be: a kid can finish a level by reading or tapping without knowing the
  Tagalog, or a beginner gets stuck with no way forward.

## Levels (per topic)
1. **Copy.** Hear and say the words, then hear and say the answer sentences (new: today
   only single words are taught). Picture game. Guided talk with answers and English shown.
2. **Recall.** Kiko asks. The kid sees picture or English hints, no Tagalog. They answer by voice.
3. **Talk.** No hints. Questions mix in ones from earlier topics.

In levels 2 and 3, **Help me** shows and speaks the answers. An answer given after help
does not count toward levelling up.

A level is passed when the kid answers its questions without help. A passed level
unlocks the next one. Earlier levels can be replayed.

## Review
A short review opens the first session of each day: the words and sentences the kid
missed or needed help with, oldest first. Answering one without help, on separate days,
retires it.

## Constraints
- Offline-capable static app in an Android WebView, as today. Existing voice and mic bridge.
- Stars already saved on a phone are kept; a finished lesson counts as level 1 passed.
- `node test.js` covers the progress and review rules, which live in `app/logic.js`.

## Approaches
1. **Grows with the kid (picked).** Levels plus review on the existing content. Builds
   toward conversation and keeps the app free and private.
2. **More topics over time.** More variety, but answering stays reading aloud.
3. **AI conversation partner.** Closest to real talk, but needs internet, costs per use,
   and sends a child's speech to an outside service.

## Left to the builder (my calls, open to correction)
- If the mic is unavailable or denied, levels 2 and 3 let the kid tap picture hints,
  so nobody is stuck.
- A missed item is retired after 2 unaided answers on different days.
- A review holds at most 5 items.
