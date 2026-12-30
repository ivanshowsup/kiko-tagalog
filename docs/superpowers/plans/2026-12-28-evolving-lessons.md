> History: this describes version 1.1. Since 1.4 there are 14 topics, and review is a button with spaced gaps.

# Evolving Lessons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Each of the 7 topics gets three levels (Copy, Recall, Talk) and a daily review, for a kid who starts with no Tagalog.

**Architecture:** Progress and review rules are pure functions in `app/logic.js`, tested by `test.js`. `app/app.js` draws the screens from them. Lesson content stays in `app/lessons.js`; no Java changes.

**Tech Stack:** Plain HTML/JS in an Android WebView, Node `assert`, Playwright (preinstalled) for a screen check.

**Spec:** `docs/superpowers/specs/2026-12-28-evolving-lessons-design.md`

## Global Constraints
- Offline-capable static app; existing voice and mic bridge; no dependencies added.
- No accounts, server or ads; progress stays on the phone.
- Stars already saved are kept; a finished lesson counts as level 1 passed.
- No new topics.
- Run `node test.js` before every commit; expected output `OK`.

## Review Focus
1. Saved data that is missing or corrupt: app opens fresh, keeps any readable stars (Task 1 test).
2. A saved review item whose word an update removed: skipped, no crash (Task 1 test).
3. "Day" near midnight UTC: the phone's local date is used (Task 1 test).
4. Mic denied or unavailable in levels 2 and 3: picture hints become tappable (Task 3 screen check).
5. A mic result arriving after the kid left the screen or tapped Help me: ignored (Task 3 screen check).

**One call to check:** with no working mic, a tapped picture counts toward passing, so nobody is stuck. On such a phone a kid can pass by tapping.

---

### Task 1: Progress and review rules

**Files:** Modify `app/logic.js`, `app/lessons.js`, `test.js`

**Interfaces (produces):**
- State: `{passed:{id:0..3}, stars:{id:1..3}, review:{key:{added:'YYYY-MM-DD',good:[days]}}, day:''}`
- `load(progressJson, starsJson) -> state` (args are strings or null)
- `openLevel(state,id) -> 1|2|3` ; `passLevel(state,id,level) -> void` (never lowers)
- `today(date) -> 'YYYY-MM-DD'` from local getters
- Item keys: `` `${lessonId}|w|${tagalogWord}` `` and `` `${lessonId}|t|${question}` ``
- `miss(state,key,day)`, `recall(state,key,day)`, `due(state,day,max=5) -> key[]`
- `findItem(lessons,key) -> {lesson,word} | {lesson,talk} | null`
- `hint(words,tagalog) -> picture | null`
- `talkSet(lessons,index,state) -> [{lesson,talk}]`: that lesson's questions, plus for level 3 use, one question from each of up to 2 nearest earlier lessons with `passed>=1`
- `right(choices) -> choices` without those whose 5th element is `0`

- [ ] **Step 1: Write the failing tests** in `test.js` (import the new names)

```js
let s=load(null,'{"greet":3}');
assert.strictEqual(s.passed.greet,1); assert.strictEqual(s.stars.greet,3);
assert.strictEqual(openLevel(s,'greet'),2); assert.strictEqual(openLevel(s,'family'),1);
passLevel(s,'greet',3); passLevel(s,'greet',1); assert.strictEqual(s.passed.greet,3);
assert.strictEqual(openLevel(s,'greet'),3);
assert.deepStrictEqual(load('{bad','{bad'),{passed:{},stars:{},review:{},day:''});
assert.strictEqual(today(new Date(2026,0,2,0,30)),'2026-01-02');

s=load(null,null);
miss(s,'b','2026-01-02'); miss(s,'a','2026-01-01');
assert.deepStrictEqual(due(s,'2026-01-03'),['a','b'],'oldest first');
recall(s,'a','2026-01-03'); assert.deepStrictEqual(due(s,'2026-01-03'),['b']);
recall(s,'a','2026-01-03'); assert(s.review.a,'same day counts once');
recall(s,'a','2026-01-04'); assert(!s.review.a,'retired');
miss(s,'b','2026-01-05'); assert.strictEqual(s.review.b.added,'2026-01-02'); assert.deepStrictEqual(s.review.b.good,[]);
recall(s,'zzz','2026-01-05'); assert(!s.review.zzz);
for(let i=0;i<9;i++)miss(s,'k'+i,'2026-01-06'); assert.strictEqual(due(s,'2026-01-07').length,5);

assert.strictEqual(findItem(L,'food|w|Manok').word[2],'🍗');
assert.strictEqual(findItem(L,'food|w|Gone'),null);
assert.strictEqual(findItem(L,'gone|t|x'),null);
assert.strictEqual(hint(L[4].words,'Gusto ko po ng manok.'),'🍗');
assert.strictEqual(hint(L[2].words,'Walong taon na po ako.'),null);
assert.strictEqual(talkSet(L,0,s).length,L[0].talk.length);
s.passed={greet:1,family:1,numbers:1};
assert.deepStrictEqual(talkSet(L,3,s).map(q=>q.lesson.id),['colors','colors','colors','numbers','family']);
assert.strictEqual(right(L[2].talk[1].choices).length,1,'three eyes is wrong');
```

Also change the existing choice assertion to allow `c.length===4||c.length===5` and check only the first four are truthy.

- [ ] **Step 2:** `node test.js` — expected: fails, `load is not a function`.
- [ ] **Step 3:** Implement the functions in `app/logic.js` with the signatures above; export them. `hint` matches `norm`alized whole words. In `lessons.js`, append `0` to the `Tatlo po.` choice and note it in the top comment.
- [ ] **Step 4:** `node test.js` — expected `OK`.
- [ ] **Step 5:** Commit `Add level and review rules`.

### Task 2: Level picker and level 1

**Files:** Modify `app/app.js`, `app/style.css`; create `ui-test.js`

**Interfaces:** Consumes Task 1. Produces `save()`, global `state`, `lesson`, `level`.

- [ ] **Step 1: Write `ui-test.js`**: load `app/index.html` in Chromium with a stub `window.Kiko` (records `speak`; `listen` calls `onHeard(window.__heard)` or `onSpeechError(window.__error)`). Assert: a new kid sees 7 lessons, opening one starts level 1; level 1 goes words, then **sentences** (each `right` choice, "Hear it"/"Say it"), then picture game, then guided talk; finishing sets `passed.greet===1` and the map offers level 2; a failed "Say it" adds the `greet|w|…` key to `review`.
- [ ] **Step 2:** `node ui-test.js` — expected: fails at the sentences step.
- [ ] **Step 3:** Implement. Keep state in `localStorage.progress` (read the old `stars` key through `load`). Map rows show three dots for levels passed. Tapping a lesson with only level 1 open starts it; otherwise show buttons "1 Copy", "2 Recall", "3 Talk" (locked ones disabled). `learn()` runs over words then sentences. Wrong picture taps and failed "Say it" call `miss`. Stars work as before, for level 1.
- [ ] **Step 4:** `node ui-test.js && node test.js` — expected `OK` from both.
- [ ] **Step 5:** Commit `Add level picker and teach sentences`.

### Task 3: Levels 2 and 3

**Files:** Modify `app/app.js`, `app/style.css`, `ui-test.js`

**Interfaces:** Consumes `talkSet`, `hint`, `right`, `miss`, `recall`, `passLevel`. Produces `ask(question, level, done(aided))`, which Task 4 reuses.

- [ ] **Step 1: Extend `ui-test.js`.** Assert: level 2 shows no answer Tagalog, shows hints (picture, else English) and the question's English; level 3 shows no hints and no English for the question; answering all aloud passes the level; "Help me" shows and speaks the answers and the level is not passed; `__error='denied'` makes picture hints tappable and finishing passes; calling `onHeard` after "Help me" or Home changes nothing; unmatched speech leaves the question up.
- [ ] **Step 2:** `node ui-test.js` — expected: fails.
- [ ] **Step 3:** Implement `ask`. Level 3 uses `talkSet`, level 2 the lesson's own questions. Only `right` choices pass; a wrong-fact answer or "Help me" calls `miss` and marks the run aided. An unaided answer calls `recall`. End screen: passed, "Level N done!"; aided, "Good practice! Try again without help." Failed recognition alone does not count as aided.
- [ ] **Step 4:** `node ui-test.js && node test.js` — expected `OK`.
- [ ] **Step 5:** Commit `Add recall and talk levels`.

### Task 4: Daily review, notes, version

**Files:** Modify `app/app.js`, `ui-test.js`, `README.md`, `AndroidManifest.xml`

**Interfaces:** Consumes `due`, `findItem`, `today`, `ask`.

- [ ] **Step 1: Extend `ui-test.js`.** Assert: with saved review items from an earlier day, launch opens a review of at most 5; a word item shows the picture only; a sentence item uses `ask` at level 2; it ends on the map and does not reopen that day; no items, no review; Home leaves the review.
- [ ] **Step 2:** `node ui-test.js` — expected: fails.
- [ ] **Step 3:** Implement: on launch, if `state.day!==today(new Date())` and `due` yields findable items, run the review; set `state.day` when it opens. Word item: picture, mic, Help me. Update "For grown-ups" text and README to describe levels and review. Set `versionCode="2"`, `versionName="1.1"`.
- [ ] **Step 4:** `node ui-test.js && node test.js` — expected `OK`; look at screenshots of one screen per level.
- [ ] **Step 5:** Commit `Add daily review` and push.

The APK build and a real mic test need the Android SDK and a phone; report them as not done unless they were run.
