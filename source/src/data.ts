export interface Letter {
    cyrillic: string;
    lower: string;
    name: string;
    sound: string;
    example: string;
    exampleMeaning: string;
}

export const alphabet: Letter[] = [
    { cyrillic: 'А', lower: 'а', name: 'a', sound: 'a as in father', example: 'Астана', exampleMeaning: 'Astana' },
    { cyrillic: 'Б', lower: 'б', name: 'be', sound: 'b as in bus', example: 'банк', exampleMeaning: 'bank' },
    { cyrillic: 'В', lower: 'в', name: 've', sound: 'v as in van', example: 'вода', exampleMeaning: 'water' },
    { cyrillic: 'Г', lower: 'г', name: 'ge', sound: 'g as in go', example: 'город', exampleMeaning: 'city' },
    { cyrillic: 'Д', lower: 'д', name: 'de', sound: 'd as in door', example: 'дом', exampleMeaning: 'house' },
    { cyrillic: 'Е', lower: 'е', name: 'ye', sound: 'ye as in yes', example: 'еда', exampleMeaning: 'food' },
    { cyrillic: 'Ё', lower: 'ё', name: 'yo', sound: 'yo as in yawn', example: 'ёж', exampleMeaning: 'hedgehog' },
    { cyrillic: 'Ж', lower: 'ж', name: 'zhe', sound: 'zh, like the s in measure', example: 'журнал', exampleMeaning: 'magazine' },
    { cyrillic: 'З', lower: 'з', name: 'ze', sound: 'z as in zoo', example: 'здание', exampleMeaning: 'building' },
    { cyrillic: 'И', lower: 'и', name: 'i', sound: 'ee as in see', example: 'игра', exampleMeaning: 'game' },
    { cyrillic: 'Й', lower: 'й', name: 'short i', sound: 'y as in boy', example: 'йогурт', exampleMeaning: 'yogurt' },
    { cyrillic: 'К', lower: 'к', name: 'ka', sound: 'k as in kite', example: 'кофе', exampleMeaning: 'coffee' },
    { cyrillic: 'Л', lower: 'л', name: 'el', sound: 'l as in lamp', example: 'лимон', exampleMeaning: 'lemon' },
    { cyrillic: 'М', lower: 'м', name: 'em', sound: 'm as in map', example: 'метро', exampleMeaning: 'metro' },
    { cyrillic: 'Н', lower: 'н', name: 'en', sound: 'n as in net', example: 'нет', exampleMeaning: 'no' },
    { cyrillic: 'О', lower: 'о', name: 'o', sound: 'o as in more', example: 'окно', exampleMeaning: 'window' },
    { cyrillic: 'П', lower: 'п', name: 'pe', sound: 'p as in pen', example: 'привет', exampleMeaning: 'hi' },
    { cyrillic: 'Р', lower: 'р', name: 'er', sound: 'rolled r', example: 'ресторан', exampleMeaning: 'restaurant' },
    { cyrillic: 'С', lower: 'с', name: 'es', sound: 's as in sun', example: 'спасибо', exampleMeaning: 'thank you' },
    { cyrillic: 'Т', lower: 'т', name: 'te', sound: 't as in top', example: 'такси', exampleMeaning: 'taxi' },
    { cyrillic: 'У', lower: 'у', name: 'u', sound: 'oo as in boot', example: 'улица', exampleMeaning: 'street' },
    { cyrillic: 'Ф', lower: 'ф', name: 'ef', sound: 'f as in fun', example: 'фото', exampleMeaning: 'photo' },
    { cyrillic: 'Х', lower: 'х', name: 'kha', sound: 'kh, like the ch in loch', example: 'хлеб', exampleMeaning: 'bread' },
    { cyrillic: 'Ц', lower: 'ц', name: 'tse', sound: 'ts as in cats', example: 'цена', exampleMeaning: 'price' },
    { cyrillic: 'Ч', lower: 'ч', name: 'che', sound: 'ch as in chair', example: 'чай', exampleMeaning: 'tea' },
    { cyrillic: 'Ш', lower: 'ш', name: 'sha', sound: 'sh as in shop', example: 'шапка', exampleMeaning: 'hat' },
    { cyrillic: 'Щ', lower: 'щ', name: 'shcha', sound: 'shch, soft long sh', example: 'щи', exampleMeaning: 'cabbage soup' },
    { cyrillic: 'Ъ', lower: 'ъ', name: 'hard sign', sound: 'no sound, separates letters', example: 'подъезд', exampleMeaning: 'entrance' },
    { cyrillic: 'Ы', lower: 'ы', name: 'y', sound: 'no English match, deep i', example: 'ты', exampleMeaning: 'you (informal)' },
    { cyrillic: 'Ь', lower: 'ь', name: 'soft sign', sound: 'no sound, softens the letter before it', example: 'мать', exampleMeaning: 'mother' },
    { cyrillic: 'Э', lower: 'э', name: 'e', sound: 'e as in bed', example: 'это', exampleMeaning: 'this' },
    { cyrillic: 'Ю', lower: 'ю', name: 'yu', sound: 'yu as in you', example: 'юг', exampleMeaning: 'south' },
    { cyrillic: 'Я', lower: 'я', name: 'ya', sound: 'ya as in yard', example: 'я', exampleMeaning: 'I' },
];

export const kazakhLetters: { cyrillic: string; note: string }[] = [
    { cyrillic: 'Ә', note: 'a as in cat' },
    { cyrillic: 'Ғ', note: 'a throaty g' },
    { cyrillic: 'Қ', note: 'a deep k' },
    { cyrillic: 'Ң', note: 'ng as in song' },
    { cyrillic: 'Ө', note: 'like the eu in French peur' },
    { cyrillic: 'Ұ', note: 'a deep oo' },
    { cyrillic: 'Ү', note: 'like the u in French tu' },
    { cyrillic: 'Һ', note: 'a breathy h' },
    { cyrillic: 'І', note: 'i as in sit' },
];

export interface Phrase {
    id: string;
    ru: string;
    translit: string;
    en: string;
}

export interface Scenario {
    id: string;
    title: string;
    blurb: string;
    phrases: Phrase[];
    quiz: QuizQuestion[];
}

export interface QuizQuestion {
    prompt: string;
    options: string[];
    answer: number;
}

export const scenarios: Scenario[] = [
    {
        id: 'arrival',
        title: 'Arrival and border',
        blurb: 'Landing in Astana or Almaty, passport control, and the first taxi.',
        phrases: [
            { id: 'ar1', ru: 'Здравствуйте', translit: 'ZDRAH-vstvooy-tye', en: 'Hello (formal)' },
            { id: 'ar2', ru: 'Я из Сингапура', translit: 'ya iz sin-ga-POO-ra', en: 'I am from Singapore' },
            { id: 'ar3', ru: 'Вот мой паспорт', translit: 'vot moy PAS-part', en: 'Here is my passport' },
            { id: 'ar4', ru: 'Я здесь как турист', translit: 'ya zdyes\' kak too-REEST', en: 'I am here as a tourist' },
            { id: 'ar5', ru: 'Спасибо', translit: 'spa-SEE-ba', en: 'Thank you' },
            { id: 'ar6', ru: 'Пожалуйста', translit: 'pa-ZHAL-sta', en: 'Please, and you are welcome' },
            { id: 'ar7', ru: 'Где выдача багажа?', translit: 'gdye VY-da-cha ba-ga-ZHA', en: 'Where is baggage claim?' },
            { id: 'ar8', ru: 'Мне нужно такси', translit: 'mnye noozh-NA tak-SEE', en: 'I need a taxi' },
        ],
        quiz: [
            { prompt: 'How do you say a formal hello?', options: ['Привет', 'Здравствуйте', 'Пока', 'Спасибо'], answer: 1 },
            { prompt: '"Spa-SEE-ba" means...', options: ['Please', 'Goodbye', 'Thank you', 'Excuse me'], answer: 2 },
            { prompt: 'Which phrase asks for baggage claim?', options: ['Где выдача багажа?', 'Мне нужно такси', 'Вот мой паспорт', 'Я из Сингапура'], answer: 0 },
            { prompt: '"Pa-ZHAL-sta" means...', options: ['Sorry', 'Yes', 'No', 'Please'], answer: 3 },
        ],
    },
    {
        id: 'transport',
        title: 'Getting around',
        blurb: 'Taxis, buses, and trains between cities.',
        phrases: [
            { id: 'tr1', ru: 'Сколько стоит до центра?', translit: 'SKOL-ka STO-it da TSEN-tra', en: 'How much is it to the city centre?' },
            { id: 'tr2', ru: 'Остановите здесь, пожалуйста', translit: 'a-sta-na-VEE-tye zdyes\' pa-ZHAL-sta', en: 'Please stop here' },
            { id: 'tr3', ru: 'Где автобусная остановка?', translit: 'gdye af-TO-boos-na-ya a-sta-NOF-ka', en: 'Where is the bus stop?' },
            { id: 'tr4', ru: 'Один билет до Алматы', translit: 'a-DEEN bee-LYET da al-ma-TY', en: 'One ticket to Almaty' },
            { id: 'tr5', ru: 'Это далеко?', translit: 'E-ta da-lye-KO', en: 'Is it far?' },
            { id: 'tr6', ru: 'Налево, направо, прямо', translit: 'na-LYE-va, na-PRA-va, PRYA-ma', en: 'Left, right, straight ahead' },
            { id: 'tr7', ru: 'Я потерялся', translit: 'ya pa-tye-RYAL-sya', en: 'I am lost (male speaker)' },
            { id: 'tr8', ru: 'Какой это автобус?', translit: 'ka-KOY E-ta af-TO-boos', en: 'Which bus is this?' },
        ],
        quiz: [
            { prompt: 'How do you ask the price to the city centre?', options: ['Это далеко?', 'Сколько стоит до центра?', 'Где автобусная остановка?', 'Какой это автобус?'], answer: 1 },
            { prompt: '"Na-LYE-va" means...', options: ['Right', 'Straight', 'Left', 'Stop'], answer: 2 },
            { prompt: 'Which phrase buys one ticket to Almaty?', options: ['Один билет до Алматы', 'Я потерялся', 'Остановите здесь', 'Это далеко?'], answer: 0 },
            { prompt: 'To ask a taxi to stop here, say...', options: ['Это далеко?', 'Я потерялся', 'Направо', 'Остановите здесь, пожалуйста'], answer: 3 },
        ],
    },
    {
        id: 'food',
        title: 'Food and cafes',
        blurb: 'Ordering, asking about dishes, and paying the bill.',
        phrases: [
            { id: 'fo1', ru: 'Меню, пожалуйста', translit: 'me-NYOO pa-ZHAL-sta', en: 'The menu, please' },
            { id: 'fo2', ru: 'Что вы посоветуете?', translit: 'shto vy pa-sa-VYE-too-ye-tye', en: 'What do you recommend?' },
            { id: 'fo3', ru: 'Это острое?', translit: 'E-ta OS-tra-ye', en: 'Is this spicy?' },
            { id: 'fo4', ru: 'Без мяса, пожалуйста', translit: 'byez MYA-sa pa-ZHAL-sta', en: 'Without meat, please' },
            { id: 'fo5', ru: 'Чай с молоком', translit: 'chay s ma-la-KOM', en: 'Tea with milk' },
            { id: 'fo6', ru: 'Счёт, пожалуйста', translit: 'schyot pa-ZHAL-sta', en: 'The bill, please' },
            { id: 'fo7', ru: 'Очень вкусно!', translit: 'O-chyen\' FKOOS-na', en: 'Very tasty!' },
            { id: 'fo8', ru: 'Что такое бешбармак?', translit: 'shto ta-KO-ye besh-bar-MAK', en: 'What is beshbarmak? (the national dish)' },
        ],
        quiz: [
            { prompt: 'How do you ask for the bill?', options: ['Меню, пожалуйста', 'Чай с молоком', 'Счёт, пожалуйста', 'Без мяса'], answer: 2 },
            { prompt: '"E-ta OS-tra-ye?" asks...', options: ['Is this spicy?', 'Is this sweet?', 'Is this fresh?', 'Is this hot?'], answer: 0 },
            { prompt: 'To order tea with milk, say...', options: ['Что вы посоветуете?', 'Счёт, пожалуйста', 'Меню, пожалуйста', 'Чай с молоком'], answer: 3 },
            { prompt: '"O-chyen\' FKOOS-na" means...', options: ['Too expensive', 'Very tasty', 'No meat', 'The check, please'], answer: 1 },
        ],
    },
    {
        id: 'home',
        title: 'Home and daily life',
        blurb: 'For a stay of a few months: the apartment, laundry, and the neighbourhood.',
        phrases: [
            { id: 'ho1', ru: 'Я снимаю квартиру', translit: 'ya snee-MA-yu kvar-TEE-roo', en: 'I am renting an apartment' },
            { id: 'ho2', ru: 'Где ближайший супермаркет?', translit: 'gdye blee-ZHAY-shiy soo-per-MAR-ket', en: 'Where is the nearest supermarket?' },
            { id: 'ho3', ru: 'У вас есть Wi-Fi?', translit: 'oo vas yest\' Wi-Fi', en: 'Do you have Wi-Fi?' },
            { id: 'ho4', ru: 'Не работает интернет', translit: 'nye ra-BO-ta-yet in-ter-NYET', en: 'The internet is not working' },
            { id: 'ho5', ru: 'Можно ключ?', translit: 'MOZH-na klyooch', en: 'May I have the key?' },
            { id: 'ho6', ru: 'Который час?', translit: 'ko-TO-ryy chas', en: 'What time is it?' },
            { id: 'ho7', ru: 'Я останусь на месяц', translit: 'ya os-TA-noos\' na MYE-syats', en: 'I will stay for a month' },
            { id: 'ho8', ru: 'Где можно постирать?', translit: 'gdye MOZH-na pas-tee-RAT\'', en: 'Where can I do laundry?' },
        ],
        quiz: [
            { prompt: 'How do you say you are renting an apartment?', options: ['Я останусь на месяц', 'Я снимаю квартиру', 'Можно ключ?', 'Который час?'], answer: 1 },
            { prompt: '"NYE ra-BO-ta-yet in-ter-NYET" means...', options: ['The Wi-Fi is fast', 'Where is the internet?', 'Do you have Wi-Fi?', 'The internet is not working'], answer: 3 },
            { prompt: 'Which phrase asks for the nearest supermarket?', options: ['Где ближайший супермаркет?', 'Где можно постирать?', 'Можно ключ?', 'Который час?'], answer: 0 },
            { prompt: '"Ko-TO-ryy chas?" asks...', options: ['Which floor?', 'What time is it?', 'Which key?', 'How long?'], answer: 1 },
        ],
    },
    {
        id: 'shopping',
        title: 'Shopping and money',
        blurb: 'Prices, bargaining at the bazaar, and paying in tenge.',
        phrases: [
            { id: 'sh1', ru: 'Сколько это стоит?', translit: 'SKOL-ka E-ta STO-it', en: 'How much does this cost?' },
            { id: 'sh2', ru: 'Это дорого', translit: 'E-ta DO-ra-ga', en: 'That is expensive' },
            { id: 'sh3', ru: 'Можно подешевле?', translit: 'MOZH-na pa-dye-SHEV-lye', en: 'Can you make it cheaper?' },
            { id: 'sh4', ru: 'Я просто смотрю', translit: 'ya PROS-ta smot-RYOO', en: 'I am just looking' },
            { id: 'sh5', ru: 'Вы принимаете карту?', translit: 'vy pree-nee-MA-ye-tye KAR-too', en: 'Do you take cards?' },
            { id: 'sh6', ru: 'Можно сдачу?', translit: 'MOZH-na ZDA-choo', en: 'May I have my change?' },
            { id: 'sh7', ru: 'Где обмен валюты?', translit: 'gdye ab-MYEN va-LYOO-ty', en: 'Where is the currency exchange?' },
            { id: 'sh8', ru: 'Это тенге?', translit: 'E-ta TYEN-gye', en: 'Is that in tenge?' },
        ],
        quiz: [
            { prompt: 'How do you ask the price of something?', options: ['Это дорого', 'Можно сдачу?', 'Сколько это стоит?', 'Я просто смотрю'], answer: 2 },
            { prompt: '"MOZH-na pa-dye-SHEV-lye?" asks...', options: ['For a cheaper price', 'For a bag', 'For change', 'For a receipt'], answer: 0 },
            { prompt: 'To say you are just looking, say...', options: ['Где обмен валюты?', 'Это тенге?', 'Вы принимаете карту?', 'Я просто смотрю'], answer: 3 },
            { prompt: '"E-ta DO-ra-ga" means...', options: ['It is cheap', 'That is expensive', 'It is free', 'I will take it'], answer: 1 },
        ],
    },
    {
        id: 'help',
        title: 'Health and help',
        blurb: 'Pharmacies, doctors, and what to say when words fail.',
        phrases: [
            { id: 'he1', ru: 'Помогите!', translit: 'pa-ma-GEE-tye', en: 'Help!' },
            { id: 'he2', ru: 'Мне плохо', translit: 'mnye PLO-kha', en: 'I feel unwell' },
            { id: 'he3', ru: 'Где аптека?', translit: 'gdye ap-TYE-ka', en: 'Where is the pharmacy?' },
            { id: 'he4', ru: 'Мне нужен врач', translit: 'mnye NOO-zhen vrach', en: 'I need a doctor' },
            { id: 'he5', ru: 'Я не говорю по-русски', translit: 'ya nye ga-va-RYOO pa-ROOS-kee', en: 'I do not speak Russian' },
            { id: 'he6', ru: 'Вы говорите по-английски?', translit: 'vy ga-va-REE-tye pa-an-GLEYS-kee', en: 'Do you speak English?' },
            { id: 'he7', ru: 'Повторите, пожалуйста', translit: 'paf-ta-REE-tye pa-ZHAL-sta', en: 'Please repeat that' },
            { id: 'he8', ru: 'Медленнее, пожалуйста', translit: 'MYED-len-nye-ye pa-ZHAL-sta', en: 'Slower, please' },
        ],
        quiz: [
            { prompt: 'How do you ask where the pharmacy is?', options: ['Мне нужен врач', 'Где аптека?', 'Мне плохо', 'Помогите!'], answer: 1 },
            { prompt: '"Ya nye ga-va-RYOO pa-ROOS-kee" means...', options: ['I am learning Russian', 'Speak Russian, please', 'I do not speak Russian', 'I love Russian'], answer: 2 },
            { prompt: 'To ask someone to repeat, say...', options: ['Медленнее, пожалуйста', 'Мне плохо', 'Вы говорите по-английски?', 'Повторите, пожалуйста'], answer: 3 },
            { prompt: '"Mnye NOO-zhen vrach" means...', options: ['I need a doctor', 'I need a taxi', 'I feel great', 'Call an ambulance'], answer: 0 },
        ],
    },
    {
        id: 'smalltalk',
        title: 'Small talk',
        blurb: 'Meeting people: greetings, names, and goodbyes.',
        phrases: [
            { id: 'sm1', ru: 'Привет!', translit: 'pree-VYET', en: 'Hi! (informal)' },
            { id: 'sm2', ru: 'Как дела?', translit: 'kak dye-LA', en: 'How are you?' },
            { id: 'sm3', ru: 'Хорошо, спасибо', translit: 'kha-ra-SHO spa-SEE-ba', en: 'Good, thank you' },
            { id: 'sm4', ru: 'Меня зовут...', translit: 'mye-NYA za-VOOT', en: 'My name is...' },
            { id: 'sm5', ru: 'Приятно познакомиться', translit: 'pree-YAT-na paz-na-KO-meet\'-sya', en: 'Nice to meet you' },
            { id: 'sm6', ru: 'До свидания', translit: 'da svee-DA-nee-ya', en: 'Goodbye (formal)' },
            { id: 'sm7', ru: 'Пока!', translit: 'pa-KA', en: 'Bye! (informal)' },
            { id: 'sm8', ru: 'Извините', translit: 'eez-vee-NEE-tye', en: 'Excuse me, or sorry' },
        ],
        quiz: [
            { prompt: 'How do you introduce your name?', options: ['Как дела?', 'Извините', 'Меня зовут...', 'До свидания'], answer: 2 },
            { prompt: '"Kak dye-LA?" means...', options: ['What is your name?', 'Where are you from?', 'See you later', 'How are you?'], answer: 3 },
            { prompt: 'A formal goodbye is...', options: ['До свидания', 'Пока!', 'Привет!', 'Хорошо'], answer: 0 },
            { prompt: '"Pree-YAT-na paz-na-KO-meet\'-sya" means...', options: ['Sorry', 'Nice to meet you', 'Good night', 'How are you?'], answer: 1 },
        ],
    },
    {
        id: 'tech-ai',
        title: 'Tech and AI talk',
        blurb: 'Meeting people in AI, education and tech: what you do, what you want to see, and how to follow up.',
        phrases: [
            { id: 'ta1', ru: 'Я работаю в сфере технологий', translit: 'ya ra-BO-ta-yu v SFYE-rye tyekh-na-LO-gee', en: 'I work in technology' },
            { id: 'ta2', ru: 'Я занимаюсь искусственным интеллектом', translit: 'ya za-nee-MA-yus\' ees-koos-STVYEN-nym een-tyel-LYEK-tam', en: 'I work on artificial intelligence' },
            { id: 'ta3', ru: 'Я изучаю ИИ в образовании', translit: 'ya ee-zoo-CHA-yu ee-EE v ab-ra-za-VA-nee-ee', en: 'I study AI in education' },
            { id: 'ta4', ru: 'Что вы думаете об ИИ?', translit: 'shto vy DOO-ma-ye-tye ab ee-EE', en: 'What do you think about AI?' },
            { id: 'ta5', ru: 'Как школы используют ИИ?', translit: 'kak SHKO-ly ees-POL\'-zoo-yoot ee-EE', en: 'How do schools use AI?' },
            { id: 'ta6', ru: 'Можно посмотреть демонстрацию?', translit: 'MOZH-na pas-mat-RYET\' dye-man-STRA-tsy-yu', en: 'May I see a demo?' },
            { id: 'ta7', ru: 'Можно обменяться контактами?', translit: 'MOZH-na ab-mye-NYAT\'-sya kan-TAK-ta-mee', en: 'May we exchange contacts?' },
            { id: 'ta8', ru: 'Пришлите мне презентацию, пожалуйста', translit: 'preesh-LEE-tye mnye pre-zyen-TA-tsy-yu pa-ZHAL-sta', en: 'Please send me the presentation' },
        ],
        quiz: [
            { prompt: 'How do you say "I work in technology"?', options: ['Я работаю в сфере технологий', 'Я изучаю ИИ', 'Где демонстрация?', 'Я из Сингапура'], answer: 0 },
            { prompt: '"ee-EE" is the Russian abbreviation for...', options: ['Internet', 'AI (artificial intelligence)', 'Email', 'Engineer'], answer: 1 },
            { prompt: 'To ask for a demo, say...', options: ['Можно посмотреть демонстрацию?', 'Как школы используют ИИ?', 'Пришлите мне презентацию', 'Можно ключ?'], answer: 0 },
            { prompt: '"MOZH-na ab-mye-NYAT\'-sya kan-TAK-ta-mee" means...', options: ['May we exchange contacts?', 'Where is the exit?', 'How much is it?', 'I am lost'], answer: 0 },
        ],
    },
    {
        id: 'devices',
        title: 'Phone, SIM and apps',
        blurb: 'SIM cards, mobile data, charging, and paying by QR code.',
        phrases: [
            { id: 'dv1', ru: 'Мне нужна SIM-карта', translit: 'mnye noozh-NA seem-KAR-ta', en: 'I need a SIM card' },
            { id: 'dv2', ru: 'Сколько стоит мобильный интернет?', translit: 'SKOL-ka STO-it ma-BEEL\'-nyy een-ter-NYET', en: 'How much is mobile data?' },
            { id: 'dv3', ru: 'Какой пароль от Wi-Fi?', translit: 'ka-KOY pa-ROL\' at Wi-Fi', en: 'What is the Wi-Fi password?' },
            { id: 'dv4', ru: 'Мой телефон разрядился', translit: 'moy tye-lye-FON raz-rya-DEEL-sya', en: 'My phone has run out of battery' },
            { id: 'dv5', ru: 'Где можно зарядить телефон?', translit: 'gdye MOZH-na za-rya-DEET\' tye-lye-FON', en: 'Where can I charge my phone?' },
            { id: 'dv6', ru: 'Мне нужен переходник для розетки', translit: 'mnye NOO-zhen pye-rye-KHOD-neek dlya ra-ZYET-kee', en: 'I need a plug adapter' },
            { id: 'dv7', ru: 'Можно оплатить по QR-коду?', translit: 'MOZH-na ap-la-TEET\' pa koo-AR-ko-doo', en: 'Can I pay by QR code?' },
            { id: 'dv8', ru: 'Приложение не работает', translit: 'pree-la-ZHE-nee-ye nye ra-BO-ta-yet', en: 'The app is not working' },
        ],
        quiz: [
            { prompt: 'Which phrase asks for a SIM card?', options: ['Мне нужна SIM-карта', 'Где можно зарядить телефон?', 'Приложение не работает', 'Какой пароль от Wi-Fi?'], answer: 0 },
            { prompt: '"Gdye MOZH-na za-rya-DEET\' tye-lye-FON" means...', options: ['Where can I buy a phone?', 'Where can I charge my phone?', 'Where is the Wi-Fi?', 'Who is calling?'], answer: 1 },
            { prompt: 'To ask about paying by QR code, say...', options: ['Можно оплатить по QR-коду?', 'Можно сдачу?', 'Это тенге?', 'Меню, пожалуйста'], answer: 0 },
            { prompt: '"Pree-la-ZHE-nee-ye nye ra-BO-ta-yet" means...', options: ['The app is free', 'The app is new', 'The app is not working', 'I like this app'], answer: 2 },
        ],
    },
    {
        id: 'web3',
        title: 'Blockchain and Web3',
        blurb: 'Talking about wallets, smart contracts and meetups, and one safety rule worth knowing in any language.',
        phrases: [
            { id: 'w31', ru: 'Я работаю в Web3', translit: 'ya ra-BO-ta-yu v veb-TREE', en: 'I work in Web3' },
            { id: 'w32', ru: 'Что такое блокчейн?', translit: 'shto ta-KO-ye blok-CHEYN', en: 'What is blockchain?' },
            { id: 'w33', ru: 'У меня есть криптокошелёк', translit: 'oo mye-NYA yest\' KREEP-ta-ka-sha-LYOK', en: 'I have a crypto wallet' },
            { id: 'w34', ru: 'Это смарт-контракт', translit: 'E-ta smart-kan-TRAKT', en: 'This is a smart contract' },
            { id: 'w35', ru: 'Я разрабатываю децентрализованное приложение', translit: 'ya raz-ra-BA-ty-va-yu dye-tsen-tra-lee-ZO-van-na-ye pree-la-ZHE-nee-ye', en: 'I am building a decentralised app' },
            { id: 'w36', ru: 'Какие здесь правила для криптовалют?', translit: 'ka-KEE-ye zdyes\' PRA-vee-la dlya kreep-ta-va-LYOOT', en: 'What are the rules for cryptocurrencies here?' },
            { id: 'w37', ru: 'Где проходит митап по блокчейну?', translit: 'gdye pra-KHO-deet mee-TAP pa blok-CHEY-noo', en: 'Where is the blockchain meetup?' },
            { id: 'w38', ru: 'Никому не сообщайте секретную фразу', translit: 'nee-ka-MOO nye sa-ap-SHCHAY-tye syek-RYET-noo-yu FRA-zoo', en: 'Never share your secret recovery phrase' },
        ],
        quiz: [
            { prompt: '"Shto ta-KO-ye blok-CHEYN" means...', options: ['What is blockchain?', 'Where is the bank?', 'What is the price?', 'Who is the speaker?'], answer: 0 },
            { prompt: 'Which phrase means "I have a crypto wallet"?', options: ['Это смарт-контракт', 'У меня есть криптокошелёк', 'Я работаю в Web3', 'Где митап?'], answer: 1 },
            { prompt: 'To ask about local crypto rules, say...', options: ['Какие здесь правила для криптовалют?', 'Где обмен валюты?', 'Сколько это стоит?', 'Я просто смотрю'], answer: 0 },
            { prompt: '"Nee-ka-MOO nye sa-ap-SHCHAY-tye syek-RYET-noo-yu FRA-zoo" warns you to...', options: ['Pay in cash', 'Never share your secret recovery phrase', 'Check the price', 'Sign the contract'], answer: 1 },
        ],
    },
    {
        id: 'conference',
        title: 'Conferences and hackathons',
        blurb: 'Registering, presenting your team, and thanking the audience.',
        phrases: [
            { id: 'cf1', ru: 'Где проходит конференция?', translit: 'gdye pra-KHO-deet kan-fye-RYEN-tsy-ya', en: 'Where is the conference held?' },
            { id: 'cf2', ru: 'Где зарегистрироваться?', translit: 'gdye za-ree-gee-stree-RO-vat\'-sya', en: 'Where do I register?' },
            { id: 'cf3', ru: 'Я участник хакатона', translit: 'ya oo-CHAST-neek kha-ka-TO-na', en: 'I am a hackathon participant' },
            { id: 'cf4', ru: 'Мы команда из Сингапура', translit: 'my ka-MAN-da iz sin-ga-POO-ra', en: 'We are a team from Singapore' },
            { id: 'cf5', ru: 'Когда мой доклад?', translit: 'kag-DA moy da-KLAD', en: 'When is my talk?' },
            { id: 'cf6', ru: 'Код открыт на GitHub', translit: 'kod at-KRYT na GitHub', en: 'The code is open on GitHub' },
            { id: 'cf7', ru: 'У нас есть вопрос к вам', translit: 'oo nas yest\' vap-ROS k vam', en: 'We have a question for you' },
            { id: 'cf8', ru: 'Спасибо за внимание', translit: 'spa-SEE-ba za vnee-MA-nee-ye', en: 'Thank you for your attention' },
        ],
        quiz: [
            { prompt: 'How do you ask where to register?', options: ['Где зарегистрироваться?', 'Когда мой доклад?', 'Где проходит конференция?', 'Это далеко?'], answer: 0 },
            { prompt: '"My ka-MAN-da iz sin-ga-POO-ra" means...', options: ['I am lost', 'We are a team from Singapore', 'We need a taxi', 'The code is open'], answer: 1 },
            { prompt: '"Kag-DA moy da-KLAD" means...', options: ['Where is my bag?', 'When is my talk?', 'What time is it?', 'How are you?'], answer: 1 },
            { prompt: 'To close a presentation, say...', options: ['Спасибо за внимание', 'Повторите, пожалуйста', 'Я потерялся', 'Счёт, пожалуйста'], answer: 0 },
        ],
    },
];

export interface NumberWord {
    value: number;
    ru: string;
    translit: string;
}

export const numberWords: NumberWord[] = [
    { value: 0, ru: 'ноль', translit: 'nol\'' },
    { value: 1, ru: 'один', translit: 'a-DEEN' },
    { value: 2, ru: 'два', translit: 'dva' },
    { value: 3, ru: 'три', translit: 'tree' },
    { value: 4, ru: 'четыре', translit: 'che-TY-rye' },
    { value: 5, ru: 'пять', translit: 'pyat\'' },
    { value: 6, ru: 'шесть', translit: 'shest\'' },
    { value: 7, ru: 'семь', translit: 'syem\'' },
    { value: 8, ru: 'восемь', translit: 'VO-syem\'' },
    { value: 9, ru: 'девять', translit: 'DYE-vyat\'' },
    { value: 10, ru: 'десять', translit: 'DYE-syat\'' },
    { value: 20, ru: 'двадцать', translit: 'DVAD-tsat\'' },
    { value: 30, ru: 'тридцать', translit: 'TREED-tsat\'' },
    { value: 40, ru: 'сорок', translit: 'SO-rak' },
    { value: 50, ru: 'пятьдесят', translit: 'pyat-dye-SYAT' },
    { value: 60, ru: 'шестьдесят', translit: 'shest-dye-SYAT' },
    { value: 70, ru: 'семьдесят', translit: 'SYEM-dye-syat' },
    { value: 80, ru: 'восемьдесят', translit: 'VO-syem-dye-syat' },
    { value: 90, ru: 'девяносто', translit: 'dye-vya-NOS-ta' },
    { value: 100, ru: 'сто', translit: 'sto' },
    { value: 1000, ru: 'тысяча', translit: 'TY-sya-cha' },
];

export const totalPhrases = scenarios.reduce((n, s) => n + s.phrases.length, 0);
