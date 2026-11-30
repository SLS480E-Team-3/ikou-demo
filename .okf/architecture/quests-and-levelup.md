---
type: Component
title: "Quests and level-up"
description: "Per-island lesson plan, the quest types, reward points and player status"
resource: src/components/Game/quests/
tags: [quests, curriculum]
generated: { by: claude-code, at: 2026-11-29T22:04:48-10:00 }
---

# Quests (Lessons)

## Lesson 

Curriculum (`../ikko/docs/curriculum.md`)

### Syllabus

Conditional-Syllabus (`../ikko/docs/curriculum.md`)

- 1. Characters / Useful Kanji (`../ikko/docs/curriculum.md`)
- 2. Vocabulary / Phrases (`../ikko/docs/curriculum.md`)
- 3. Airport / Directions (`../ikko/docs/curriculum.md`)
- 4. Restaurants (`../ikko/docs/curriculum.md`)
- 5. Small Talk (`../ikko/docs/curriculum.md`)

## Island Level

**5 islands**

1. **Characters / Useful Kanji** (Okinawa Theme)
2. **Vocabulary / Phrases** (Osaka)
3. **Particles に / で** (forest island, Issue #60). Spec: island-3.spec.json (`../ikko/docs/island-3.spec.json`)
4. **は / が and basic phrases** (port town, Issue #61)
5. **Final boss** (Issue #62)

Islands 3–5 follow `ikko-vision.pdf` since 2026-10-19. The older travel plan for them (airport, restaurants, small talk) is kept below as "Earlier plan" for later reuse.

**COMPLETE**

### Island 1: Characters / Useful Kanji

1. **Hiragana: vowels and か row**: あ い う え お, か き く け こ
2. **Hiragana: さ and た rows**: さ–そ, た–と
3. **Hiragana: な and は rows**: な–の, は–ほ
4. **Hiragana: ま, や, ら, わ rows**: ま–も, や ゆ よ, ら–ろ, わ を ん
5. **Dakuten and handakuten**: が ざ だ ば ぱ rows; needed for ぎ, ず, ぶ in later islands
6. **Youon**: きゃ, しょ, じょ; needed for りょかん, じょうず, ちょうしょく
7. **Small っ and long vowels**: きっぷ, おおもり, くうこう
8. **Katakana basics**: loanwords used in islands 3–4 (パスポート, メニュー, トイレ, コンビニ, チェックイン)
9. **Survival kanji for signs**: 出口, 入口, 駅, 男, 女, 禁煙, 営業中, 準備中
10. **Easy verbs**: 食べる, 飲む, 行く, 来る, 見る, 寝る, 買う, 待つ

### Island 2

1. **Greetings**: おはようございます, こんにちは, こんばんは, さようなら
2. **Thanks**: ありがとうございます, どうも, どういたしまして
3. **Apologies**: すみません (excuse me / sorry / thanks), ごめんなさい, 大丈夫です
4. **Introducing yourself**: はじめまして, 〜です, よろしくお願いします
5. **When you don't understand**: もう一度お願いします, ゆっくりお願いします, わかりません, 英語大丈夫ですか
6. **Numbers 1–10 and 〜つ**: ひとつ, ふたつ, みっつ
7. **Bigger numbers, prices and times**: up to 10,000, 〜円, 〜時, 〜分
8. **Core patterns**: 〜をください, 〜はどこですか, 〜ありますか, 〜たいです, 〜てもいいですか

### Island 3: Particles に / で

1. **に**: place of existence (いえにいる), destination (がっこうにいく), time
2. **で**: place of an action (こうえんであそぶ), means (ふねでいく)
3. **Mix**: に and で sentences together; を / へ fly as decoys in level 2

One quest each, unlocked in order (に → で → mix), played as the particle quest (catch the right wood).

### Island 4: は / が and basic phrases

Planned in Issue #61 (port town; talk-and-reply and listen-and-match quests).

### Island 5: Final boss

Planned in Issue #62 (boss rush through every quest type).

### Earlier plan: Island 3 (airport / directions)

1. **Immigration**: パスポート, 観光です, 〜日間です
2. **Baggage**: 荷物, baggage claim, customs (ありません)
3. **Getting to the city**: 〜へ行きたいです, 電車 or 空港バス, 〜までいくらですか
4. **IC cards and tickets**: 切符, 改札, Suica / PASMO, チャージ
5. **Platforms**: 〜番線, 〜行き, local vs. express; culture: queueing and quiet on trains
6. **Transfers**: 乗り換え, 〜線, 次は〜
7. **Taxis and buses**: 〜までお願いします, ここで止めてください, 整理券
8. **Asking for directions**: すみません、〜はどこですか, 出口, 入口
9. **Understanding the answer**: まっすぐ, 右, 左, 角, 歩いて〜分
10. **Check-in**: チェックインお願いします, 予約した〜です
11. **Requests**: 荷物を預かってもらえますか, 〜をください, 〜が壊れています
12. **Ryokan etiquette**: 畳, スリッパ, 浴衣, 温泉; culture: shoes off, onsen rules

### Earlier plan: Island 4 (restaurants)

1. **Party size**: いらっしゃいませ, 何名様ですか, 一人 / 二人 / 三人
2. **Ordering**: すみません！, これをください, 〜を一つください, お水
3. **Ticket machines**: 食券, 並 / 大盛り, 千円札
4. **Dietary needs and allergies**: アレルギーがあります, 〜が食べられません, common allergens
5. **Paying**: お会計お願いします, 別々で / 一緒で, 〜円になります
6. **Table manners**: いただきます / ごちそうさまでした; culture: no tipping, money goes on the tray

### Earlier plan: Island 5 (small talk)

1. **Where you're from**: どこから来ましたか, 〜から来ました, 〜人です
2. **How long you're staying**: 日本は初めてですか, 一週間です, 旅行です
3. **Compliments**: 日本語が上手ですね, with the modest reply いえいえ、まだまだです; おいしい, きれい
4. **Saying goodbye**: じゃあね / またね, ありがとうございました, used at the end of a conversation

## Quest types

Every quest run (dodge's and shoot's levels, matching, in between, bridge) starts zoomed out to `QUEST_ZOOM` 0.55 (`useQuestZoom` in `training.ts` → GameScene `zoomRequest`); the player can still pinch / scroll after. The timer is a clock at the top left for the whole run (`timerClock.tsx`): its hand starts at 12 and goes round once, back to 12, as the time runs out. In the dodge quest the catch count (`current/quota`) is a box right of the clock, not on the player's name tag.


- **Catch** (`questIsland.tsx`), **shoot** (`shootQuestIsland.tsx`), **dodge** (`dodgeQuestIsland.tsx`): blocks with the target kana.
- **Shoot details** (`shootQuestIsland.tsx`, `shootTraining.ts`, copied from `../ikko`): Ryuuko walks left and right; catching the target gives a bullet (max 5, a level starts with 0, shown as bullet icons under the clock), touching a wrong block does nothing, shooting a wrong block refunds one. Ryuuko's hp is 5 hearts at the bottom; each hit plays the damage sound and 5 hits clear the level; time running out fails it. `/MobDev/QuestShoot`. Set up in /IslandEditor as type `shoot` with a kana target; the quest page and /MobDev's saved islands open it.
- **Particle** (`particleQuestIsland.tsx`): island 3. A sentence with a blank on the sign, catch the wood piece with the right particle. Spec: island-3.spec.json (`../ikko/docs/island-3.spec.json`).
- **Matching** (`matchingQuestIsland.tsx`, issue #8): こそあど on the dodge dojo. Ryuuko's bubble shows a word, red / blue / green areas appear with English meanings, and when the 3 s timer runs out the player's feet must be in the right one (正解！ → next word; wrong → 違うわよ！ and the same word again). One quest per group (`kosoado.ts`): demonstrative pronouns これ・それ・あれ・どれ, pre-noun adjectivals この・その・あの・どの, adverbs こう・そう・ああ・どう, adjectival nouns こんな・そんな・あんな・どんな. Set up in /IslandEditor as type `matching` with a group target (`{ "group": "pronoun" }` in `quests.target`); the quest page and /MobDev's saved islands open it, `/MobDev/QuestMatching?group=<key>` plays one directly.
- **In between** (`inBetweenQuestIsland.tsx`, issue #12): a sentence with one word missing is laid out on the dodge dojo's floor, one tile per character with an equal gap before, between and after them. The player carries the missing word (name tag + a card at the top with the sentence in English, "I like this fish" with "this" in red); when the 5 s timer runs out their feet must be in the gap where the word fits (正解！ → next sentence; wrong → 違うわよ！ and the same one again). Test quest: 私は＿さかながすき with この (stand between は and さ), at `/MobDev/QuestInBetween`. Not on the quest page or in /IslandEditor yet.
- **Bridge** (`bridgeQuestIsland.tsx`): the matching quest's words and meanings, crossed over spikes. The player, Ryuuko and Hiroko stand at the bottom left of the dojo, a strip of spikes (`public/img/spike.png`, 4 rows) runs wall to wall above them; outside the run it is solid, so they can't walk into it, and three meaning areas wait above that. Ryuuko's bubble shows the word; within the 10 s timer the player draws a line (finger or mouse) from themselves to an area and walks it as a bridge. The right area: across, 正解！, next word. A wrong one: the bridge vanishes where it crosses the middle of the spikes, the player drops, the screen blacks out, and they start over next to Ryuuko with the same word. Running out of time counts as wrong. `/MobDev/QuestBridge?group=<key>`. Set up in /IslandEditor as type `bridge` with a group target, like matching; the quest page and /MobDev's saved islands open it.
- **Left or Right** (`leftRightQuestIsland.tsx`): walk up a small room into the red or blue door in its back wall with the verb's meaning ([scene](scenes/hallway.md)). Spec: [left-or-right.spec.json](../../docs/specs/left-or-right.spec.json). `/MobDev/QuestDoor`. Set up in /IslandEditor as type `door`; the quest page and /MobDev's saved islands open it. The run always uses `buildRun()` from `verbs.ts`: the editor's answer / decoys target is saved but not read yet.

## Reward Points



## Player Status








