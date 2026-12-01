export type BookLine = { jp: string, romaji: string, en: string, note?: string }
// one row of a book: the Japanese, its romaji and its English. note is an
// optional small line under it (a hint, or which kana the word teaches)

export type Book = { id: number, title: string, description: string, lines: BookLine[] }
export type Shelf = { id: number, name: string, color: string, books: Book[] }
// id is the number in the URL (/Library/<shelf id>/<book id>), so it stays
// fixed when the order changes. color is the shelf's book spines in the
// scene and the cover color in its modal

const kanaRow = (id: number, row: string, words: [string, string, string, string][]): Book => ({
    id,
    title: `The ${row} row`,
    description: `Learn ${words.map(w => w[0]).join(' ')} with one easy word for each.`,
    lines: words.map(([kana, word, romaji, en]) => ({ jp: word, romaji, en, note: `${kana} as in ${word}` })),
})
// a kana-row book: one line per kana, its easy word, romaji and English;
// the note says which kana the word shows off

export const SHELVES: Shelf[] = [
    {
        id: 1, name: 'あいうえお', color: '#2f5bb7', books: [
            kanaRow(1, 'あ', [['あ', 'あめ', 'ame', 'rain'], ['い', 'いぬ', 'inu', 'dog'], ['う', 'うみ', 'umi', 'sea'], ['え', 'えき', 'eki', 'station'], ['お', 'おちゃ', 'ocha', 'tea']]),
            kanaRow(2, 'か', [['か', 'かさ', 'kasa', 'umbrella'], ['き', 'きのこ', 'kinoko', 'mushroom'], ['く', 'くるま', 'kuruma', 'car'], ['け', 'けいたい', 'keitai', 'cell phone'], ['こ', 'こども', 'kodomo', 'child']]),
            kanaRow(3, 'さ', [['さ', 'さかな', 'sakana', 'fish'], ['し', 'しお', 'shio', 'salt'], ['す', 'すし', 'sushi', 'sushi'], ['せ', 'せんせい', 'sensei', 'teacher'], ['そ', 'そら', 'sora', 'sky']]),
            kanaRow(4, 'た', [['た', 'たまご', 'tamago', 'egg'], ['ち', 'ちず', 'chizu', 'map'], ['つ', 'つき', 'tsuki', 'moon'], ['て', 'て', 'te', 'hand'], ['と', 'とり', 'tori', 'bird']]),
            kanaRow(5, 'な', [['な', 'なつ', 'natsu', 'summer'], ['に', 'にく', 'niku', 'meat'], ['ぬ', 'ぬの', 'nuno', 'cloth'], ['ね', 'ねこ', 'neko', 'cat'], ['の', 'のり', 'nori', 'seaweed']]),
            kanaRow(6, 'は', [['は', 'はな', 'hana', 'flower'], ['ひ', 'ひと', 'hito', 'person'], ['ふ', 'ふね', 'fune', 'boat'], ['へ', 'へや', 'heya', 'room'], ['ほ', 'ほし', 'hoshi', 'star']]),
        ],
    },
    {
        id: 2, name: 'easy words', color: '#2f8a6b', books: [
            { id: 1, title: 'Hello!', description: 'Greetings you can use every day.', lines: [
                { jp: 'おはよう', romaji: 'ohayou', en: 'good morning' },
                { jp: 'こんにちは', romaji: 'konnichiwa', en: 'hello' },
                { jp: 'こんばんは', romaji: 'konbanwa', en: 'good evening' },
                { jp: 'ありがとう', romaji: 'arigatou', en: 'thank you' },
                { jp: 'さようなら', romaji: 'sayounara', en: 'goodbye' },
            ] },
            { id: 2, title: 'Food', description: 'Things to eat and drink.', lines: [
                { jp: 'ごはん', romaji: 'gohan', en: 'rice, a meal' },
                { jp: 'パン', romaji: 'pan', en: 'bread' },
                { jp: 'みず', romaji: 'mizu', en: 'water' },
                { jp: 'りんご', romaji: 'ringo', en: 'apple' },
                { jp: 'たまご', romaji: 'tamago', en: 'egg' },
            ] },
            { id: 3, title: 'Family', description: 'The people at home.', lines: [
                { jp: 'おかあさん', romaji: 'okaasan', en: 'mother' },
                { jp: 'おとうさん', romaji: 'otousan', en: 'father' },
                { jp: 'おねえさん', romaji: 'oneesan', en: 'older sister' },
                { jp: 'おにいさん', romaji: 'oniisan', en: 'older brother' },
                { jp: 'ともだち', romaji: 'tomodachi', en: 'friend' },
            ] },
            { id: 4, title: 'Numbers', description: 'Count from one to five.', lines: [
                { jp: 'いち', romaji: 'ichi', en: 'one' },
                { jp: 'に', romaji: 'ni', en: 'two' },
                { jp: 'さん', romaji: 'san', en: 'three' },
                { jp: 'よん', romaji: 'yon', en: 'four' },
                { jp: 'ご', romaji: 'go', en: 'five' },
            ] },
            { id: 5, title: 'Colors', description: 'Name the colors around you.', lines: [
                { jp: 'あか', romaji: 'aka', en: 'red' },
                { jp: 'あお', romaji: 'ao', en: 'blue' },
                { jp: 'きいろ', romaji: 'kiiro', en: 'yellow' },
                { jp: 'しろ', romaji: 'shiro', en: 'white' },
                { jp: 'くろ', romaji: 'kuro', en: 'black' },
            ] },
            { id: 6, title: 'Animals', description: 'Animals you might meet.', lines: [
                { jp: 'いぬ', romaji: 'inu', en: 'dog' },
                { jp: 'ねこ', romaji: 'neko', en: 'cat' },
                { jp: 'とり', romaji: 'tori', en: 'bird' },
                { jp: 'さかな', romaji: 'sakana', en: 'fish' },
                { jp: 'うま', romaji: 'uma', en: 'horse' },
            ] },
        ],
    },
    {
        id: 3, name: 'easy verbs', color: '#c8302a', books: [
            { id: 1, title: 'Eat and drink', description: 'Verbs for meal time.', lines: [
                { jp: 'たべる', romaji: 'taberu', en: 'to eat' },
                { jp: 'のむ', romaji: 'nomu', en: 'to drink' },
                { jp: 'つくる', romaji: 'tsukuru', en: 'to make' },
            ] },
            { id: 2, title: 'Come and go', description: 'Verbs for moving around.', lines: [
                { jp: 'いく', romaji: 'iku', en: 'to go' },
                { jp: 'くる', romaji: 'kuru', en: 'to come' },
                { jp: 'かえる', romaji: 'kaeru', en: 'to go home' },
                { jp: 'あるく', romaji: 'aruku', en: 'to walk' },
            ] },
            { id: 3, title: 'See and hear', description: 'Verbs for your eyes and ears.', lines: [
                { jp: 'みる', romaji: 'miru', en: 'to see, to watch' },
                { jp: 'きく', romaji: 'kiku', en: 'to listen' },
                { jp: 'よむ', romaji: 'yomu', en: 'to read' },
            ] },
            { id: 4, title: 'Talk and write', description: 'Verbs for words.', lines: [
                { jp: 'はなす', romaji: 'hanasu', en: 'to speak' },
                { jp: 'いう', romaji: 'iu', en: 'to say' },
                { jp: 'かく', romaji: 'kaku', en: 'to write' },
            ] },
            { id: 5, title: 'Every day', description: 'Verbs for your daily life.', lines: [
                { jp: 'おきる', romaji: 'okiru', en: 'to wake up' },
                { jp: 'ねる', romaji: 'neru', en: 'to sleep' },
                { jp: 'する', romaji: 'suru', en: 'to do' },
                { jp: 'かう', romaji: 'kau', en: 'to buy' },
            ] },
        ],
    },
    {
        id: 4, name: 'grammar', color: '#8a5a2e', books: [
            { id: 1, title: 'は: the topic', description: 'は (said "wa") marks what you are talking about.', lines: [
                { jp: 'わたしは がくせいです', romaji: 'watashi wa gakusei desu', en: 'I am a student', note: 'は is read "wa" here' },
                { jp: 'これは ねこです', romaji: 'kore wa neko desu', en: 'This is a cat' },
            ] },
            { id: 2, title: 'です: polite "is"', description: 'です ends a sentence politely.', lines: [
                { jp: 'がくせいです', romaji: 'gakusei desu', en: '(I) am a student' },
                { jp: 'おいしいです', romaji: 'oishii desu', en: '(It) is tasty' },
            ] },
            { id: 3, title: 'の: of / \'s', description: 'の joins two nouns, like "\'s" in English.', lines: [
                { jp: 'わたしの ほん', romaji: 'watashi no hon', en: 'my book' },
                { jp: 'ともだちの いぬ', romaji: 'tomodachi no inu', en: 'my friend\'s dog' },
            ] },
            { id: 4, title: 'を: the object', description: 'を (said "o") marks the thing a verb acts on.', lines: [
                { jp: 'パンを たべる', romaji: 'pan o taberu', en: 'eat bread', note: 'を is read "o"' },
                { jp: 'みずを のむ', romaji: 'mizu o nomu', en: 'drink water' },
            ] },
            { id: 5, title: 'に: to / at', description: 'に points at a place or a time.', lines: [
                { jp: 'がっこうに いく', romaji: 'gakkou ni iku', en: 'go to school' },
                { jp: 'しちじに おきる', romaji: 'shichiji ni okiru', en: 'wake up at seven' },
            ] },
            { id: 6, title: 'か: questions', description: 'か at the end turns a sentence into a question.', lines: [
                { jp: 'がくせいですか', romaji: 'gakusei desu ka', en: 'Are you a student?' },
                { jp: 'おいしいですか', romaji: 'oishii desu ka', en: 'Is it tasty?' },
            ] },
        ],
    },
    { id: 5, name: 'TBD', color: '#7a7a7a', books: [] },
]
// the library's five shelves, left to right in the scene: kana rows with an
// easy word per kana, easy words, easy verbs, grammar, and a fifth shelf
// left empty until its topic is decided (its modal says "no books yet").
// Plain data, so the scene (client) and the book page (server) both read it

export const findBook = (shelfId: number, bookId: number) => {
    const shelf = SHELVES.find(s => s.id === shelfId)
    const book = shelf?.books.find(b => b.id === bookId)
    return shelf && book ? { shelf, book } : undefined
}
// the shelf and book behind /Library/<shelf>/<book>; undefined = no such
// book, and the page answers 404
