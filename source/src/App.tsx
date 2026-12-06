import React, { useState } from 'react';
import {
    Callout, Caption, Closing, Facts, FileCard, FileButton, Group, Header,
    Link, NavLink, Paragraph, Photos, Route, Routes, Text, useLocalState,
} from './files-shim';
import { alphabet, kazakhLetters, numberWords, scenarios, totalPhrases, NumberWord, QuizQuestion, Scenario } from './data';
import hero from './photos/hero.jpg';

function speak(text: string) {
    try {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ru-RU';
        u.rate = 0.85;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
    } catch {
        // Device speech is optional; ignore failures.
    }
}

function ListenButton({ text, compact }: { text: string; compact?: boolean }) {
    const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (!supported) return null;
    return <FileButton variant="ghost" compact={compact ?? true} onClick={() => speak(text)}>Listen</FileButton>;
}

type Known = Record<string, boolean>;
type Scores = Record<string, number>;

interface Persist {
    known: Known;
    setKnown: (k: Known) => void;
    scores: Scores;
    setScores: (s: Scores) => void;
    ready: boolean;
    savedMessage: string;
}

function shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function buildAlphabetQuiz(): QuizQuestion[] {
    return shuffle(alphabet).slice(0, 10).map((letter) => {
        const distractors = shuffle(alphabet.filter((l) => l.cyrillic !== letter.cyrillic)).slice(0, 3).map((l) => l.sound);
        const options = shuffle([letter.sound, ...distractors]);
        return { prompt: `What sound does ${letter.cyrillic} ${letter.lower} make?`, options, answer: options.indexOf(letter.sound) };
    });
}

function buildNumberQuiz(): QuizQuestion[] {
    const picked = shuffle(numberWords.filter((n) => n.value <= 100)).slice(0, 10);
    return picked.map((n) => {
        const pool = shuffle(numberWords.filter((w) => w.value !== n.value)).slice(0, 3).map((w) => String(w.value));
        const options = shuffle([String(n.value), ...pool]);
        return { prompt: `Which number is "${n.ru}" (${n.translit})?`, options, answer: options.indexOf(String(n.value)) };
    });
}

function Quiz({ quizId, title, questions, persist }: { quizId: string; title: string; questions: QuizQuestion[]; persist: Persist }) {
    const [round, setRound] = useState(0);
    const [idx, setIdx] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [done, setDone] = useState(false);
    const best = persist.scores[quizId];

    const pick = (i: number) => {
        if (picked !== null) return;
        setPicked(i);
        if (i === questions[idx].answer) setScore((s) => s + 1);
    };
    const next = () => {
        if (idx + 1 >= questions.length) {
            const finalScore = score;
            setDone(true);
            if (persist.ready && (best === undefined || finalScore > best)) {
                persist.setScores({ ...persist.scores, [quizId]: finalScore });
            }
        } else {
            setIdx(idx + 1);
            setPicked(null);
        }
    };
    const restart = () => {
        setRound((r) => r + 1);
        setIdx(0);
        setPicked(null);
        setScore(0);
        setDone(false);
    };

    if (done) {
        return <div className="rk-quiz">
            <Paragraph><strong>{title}: you scored {score} out of {questions.length}.</strong></Paragraph>
            <Caption>{best !== undefined ? `Best so far on this device: ${Math.max(best, score)} of ${questions.length}.` : 'Finish a round to save your best score on this device.'}</Caption>
            <FileButton variant="secondary" onClick={restart}>Try again</FileButton>
        </div>;
    }
    const q = questions[idx];
    return <div className="rk-quiz" key={round}>
        <Caption>Question {idx + 1} of {questions.length}{best !== undefined ? ` · best ${best}` : ''}</Caption>
        <Paragraph><strong>{q.prompt}</strong></Paragraph>
        <div className="rk-options">
            {q.options.map((opt, i) => {
                let cls = 'rk-option';
                if (picked !== null) {
                    if (i === q.answer) cls += ' rk-correct';
                    else if (i === picked) cls += ' rk-wrong';
                }
                return <button key={opt} type="button" className={cls} onClick={() => pick(i)}>{opt}</button>;
            })}
        </div>
        {picked !== null && (
            <div className="rk-quiz-next">
                <Caption>{picked === q.answer ? 'Correct.' : `The answer is "${q.options[q.answer]}".`}</Caption>
                <FileButton variant="primary" onClick={next}>{idx + 1 >= questions.length ? 'See score' : 'Next'}</FileButton>
            </div>
        )}
    </div>;
}

function LetterCard({ letter }: { letter: typeof alphabet[number] }) {
    const [flipped, setFlipped] = useState(false);
    return (
        <button type="button" className={`rk-letter${flipped ? ' rk-letter-flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
            {flipped ? (
                <span className="rk-letter-back">
                    <span className="rk-letter-sound">{letter.sound}</span>
                    <span className="rk-letter-example">{letter.example} ({letter.exampleMeaning})</span>
                    <span className="rk-letter-name">Letter name: {letter.name}</span>
                </span>
            ) : (
                <span className="rk-letter-front">
                    <span className="rk-letter-big">{letter.cyrillic}</span>
                    <span className="rk-letter-lower">{letter.lower}</span>
                </span>
            )}
        </button>
    );
}

function PhraseCard({ phrase, persist }: { phrase: Scenario['phrases'][number]; persist: Persist }) {
    const [revealed, setRevealed] = useState(false);
    const known = !!persist.known[phrase.id];
    const toggleKnown = () => {
        if (!persist.ready) return;
        persist.setKnown({ ...persist.known, [phrase.id]: !known });
    };
    return (
        <div className={`rk-phrase${known ? ' rk-phrase-known' : ''}`}>
            <div className="rk-phrase-top">
                <span className="rk-phrase-ru">{phrase.ru}</span>
                <ListenButton text={phrase.ru} />
            </div>
            <span className="rk-phrase-translit">{phrase.translit}</span>
            {revealed ? (
                <span className="rk-phrase-en">{phrase.en}</span>
            ) : (
                <button type="button" className="rk-reveal" onClick={() => setRevealed(true)}>Show English</button>
            )}
            <div className="rk-phrase-actions">
                <FileButton variant={known ? 'secondary' : 'ghost'} compact selected={known} onClick={toggleKnown}>
                    {known ? 'Got it' : 'Mark as learned'}
                </FileButton>
            </div>
        </div>
    );
}

function Overview({ persist }: { persist: Persist }) {
    const knownCount = Object.values(persist.known).filter(Boolean).length;
    const quizEntries = Object.entries(persist.scores);
    return <>
        <Photos label="Arriving in Astana" items={[{ src: hero, alt: 'Illustration of a traveller with a backpack looking over the Astana skyline, with Cyrillic letters on signposts' }]} />
        <Caption>Illustration, not a photo. The skyline is Astana, with the Baiterek tower and Khan Shatyr tent.</Caption>
        <Group label="Your progress" heading>
            <Facts items={[
                { label: 'Phrases learned', value: `${knownCount} of ${totalPhrases}` },
                { label: 'Quizzes finished', value: quizEntries.length > 0 ? `${quizEntries.length}` : 'None yet' },
                { label: 'Progress saved', value: 'On this device only' },
            ]} />
            <Caption>{persist.savedMessage}</Caption>
        </Group>
        <Group label="How to use this" heading>
            <Text>
                <Paragraph>This site teaches Russian from zero, built around one trip: travelling to Kazakhstan and living there for a few months. Everything is in three steps.</Paragraph>
                <Paragraph>First, learn the alphabet so you can read street signs and menus. Then drill phrases for each situation, from passport control to the bazaar. Last, practise numbers so prices in tenge make sense. Ten minutes a day on your phone is enough; your progress is saved on this device.</Paragraph>
                <Paragraph>Tap Listen on any phrase to hear it read aloud by your phone in Russian. Tap a letter card to flip it and see its sound.</Paragraph>
            </Text>
            <div className="rk-nav-cards">
                <Link className="file-button is-compact" data-variant="primary" to="/alphabet">1. The alphabet</Link>
                <Link className="file-button is-compact" data-variant="primary" to="/phrases">2. Travel phrases</Link>
                <Link className="file-button is-compact" data-variant="primary" to="/numbers">3. Numbers and money</Link>
            </div>
        </Group>
        <Group label="Russian in Kazakhstan" heading>
            <Text>
                <Paragraph>Kazakh is the state language, and Russian is used everywhere in daily life: signs, shops, taxis, and official business are bilingual. In Astana and Almaty you can get by entirely in Russian, which is why this site teaches Russian first. Kazakh courtesy words are a warm bonus.</Paragraph>
                <Paragraph>Prices are in tenge, written with the symbol ₸. Cards are widely accepted in the cities; cash helps at bazaars, where a little bargaining is normal.</Paragraph>
            </Text>
            <Facts items={[
                { label: 'Emergency (any)', value: '112' },
                { label: 'Ambulance', value: '103' },
                { label: 'Police', value: '102' },
                { label: 'Fire', value: '101' },
                { label: 'Currency', value: 'Tenge (₸)' },
            ]} />
            <Callout title="Good to know" tone="note">Emergency numbers are free from any phone. Save your accommodation address in Russian to show taxi drivers.</Callout>
        </Group>
    </>;
}

function AlphabetPage({ persist }: { persist: Persist }) {
    const [questions] = useState<QuizQuestion[]>(() => buildAlphabetQuiz());
    return <>
        <Group label="The Cyrillic alphabet" heading>
            <Text>
                <Paragraph>Russian uses 33 letters. About a third look familiar from English, a third look familiar but sound different, and the rest are new. Tap any card to flip it and see the sound with an example word. Learn five letters a day and you can read signs within a week.</Paragraph>
            </Text>
            <div className="rk-letter-grid">
                {alphabet.map((l) => <LetterCard key={l.cyrillic} letter={l} />)}
            </div>
        </Group>
        <Group label="Watch out: false friends" heading>
            <Facts items={[
                { label: 'В looks like B', value: 'sounds like V' },
                { label: 'Н looks like H', value: 'sounds like N' },
                { label: 'Р looks like P', value: 'sounds like R' },
                { label: 'С looks like C', value: 'sounds like S' },
                { label: 'У looks like Y', value: 'sounds like OO' },
                { label: 'Х looks like X', value: 'sounds like KH' },
            ]} />
        </Group>
        <Group label="Kazakh letters on signs" heading>
            <Text>
                <Paragraph>Kazakh adds nine letters to the same alphabet, so signs like ҚАЗАҚСТАН mix both sets. You do not need to read Kazakh, but recognising these letters stops them looking like typos.</Paragraph>
            </Text>
            <div className="rk-letter-grid">
                {kazakhLetters.map((k) => (
                    <div key={k.cyrillic} className="rk-letter rk-letter-kz">
                        <span className="rk-letter-front">
                            <span className="rk-letter-big">{k.cyrillic}</span>
                            <span className="rk-letter-kz-note">{k.note}</span>
                        </span>
                    </div>
                ))}
            </div>
        </Group>
        <Group label="Alphabet quiz" heading>
            <Quiz quizId="alphabet" title="Alphabet quiz" questions={questions} persist={persist} />
        </Group>
    </>;
}

function PhrasesPage({ persist }: { persist: Persist }) {
    const [scenarioId, setScenarioId] = useState(scenarios[0].id);
    const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
    const knownIn = scenario.phrases.filter((p) => persist.known[p.id]).length;
    return <>
        <Group label="Pick a situation" heading>
            <div className="rk-scenario-picker">
                {scenarios.map((s) => {
                    const k = s.phrases.filter((p) => persist.known[p.id]).length;
                    return (
                        <button key={s.id} type="button"
                            className={`rk-scenario${s.id === scenarioId ? ' rk-scenario-active' : ''}`}
                            onClick={() => setScenarioId(s.id)}>
                            <span className="rk-scenario-title">{s.title}</span>
                            <span className="rk-scenario-count">{k}/{s.phrases.length}</span>
                        </button>
                    );
                })}
            </div>
        </Group>
        <Group label={scenario.title} heading>
            <Text><Paragraph>{scenario.blurb} Tap Show English to check yourself, then mark the phrase as learned when you can say it from memory.</Paragraph></Text>
            <div className="rk-phrase-list">
                {scenario.phrases.map((p) => <PhraseCard key={p.id} phrase={p} persist={persist} />)}
            </div>
            <Caption>{knownIn} of {scenario.phrases.length} marked as learned in this set.</Caption>
        </Group>
        <Group label={`${scenario.title} quiz`} heading>
            <Quiz key={scenario.id} quizId={`phrases-${scenario.id}`} title={scenario.title} questions={scenario.quiz} persist={persist} />
        </Group>
    </>;
}

function NumbersPage({ persist }: { persist: Persist }) {
    const [questions] = useState<QuizQuestion[]>(() => buildNumberQuiz());
    const [price, setPrice] = useState<NumberWord | null>(null);
    const [guess, setGuess] = useState('');
    const [priceResult, setPriceResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
    const [spoken, setSpoken] = useState<NumberWord | null>(null);
    const [hearGuess, setHearGuess] = useState('');
    const [hearResult, setHearResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

    const newPrice = () => {
        const base = numberWords.filter((n) => n.value >= 1 && n.value <= 10 || n.value === 20 || n.value === 50 || n.value === 100);
        setPrice(base[Math.floor(Math.random() * base.length)]);
        setGuess('');
        setPriceResult('idle');
    };
    const checkPrice = () => {
        if (!price) return;
        setPriceResult(parseInt(guess, 10) === price.value ? 'correct' : 'wrong');
    };
    const newHear = () => {
        const n = numberWords[Math.floor(Math.random() * numberWords.length)];
        setSpoken(n);
        setHearGuess('');
        setHearResult('idle');
        speak(n.ru);
    };
    const checkHear = () => {
        if (!spoken) return;
        setHearResult(parseInt(hearGuess, 10) === spoken.value ? 'correct' : 'wrong');
    };

    return <>
        <Group label="The numbers" heading>
            <Text>
                <Paragraph>Learn 0 to 10 first, then the tens. Russian builds other prices by stacking them: twenty-five is двадцать пять, literally twenty-five. Tap a card to hear it.</Paragraph>
            </Text>
            <div className="rk-number-grid">
                {numberWords.map((n) => (
                    <button key={n.value} type="button" className="rk-number" onClick={() => speak(n.ru)}>
                        <span className="rk-number-value">{n.value}</span>
                        <span className="rk-number-ru">{n.ru}</span>
                        <span className="rk-number-translit">{n.translit}</span>
                    </button>
                ))}
            </div>
        </Group>
        <Group label="Read the price tag" heading>
            <Text><Paragraph>A price appears in tenge. Type the number you read, then check.</Paragraph></Text>
            <div className="rk-lab">
                {price ? (
                    <>
                        <div className="rk-price">{price.ru} ₸ <ListenButton text={price.ru} /></div>
                        <div className="rk-lab-row">
                            <input className="rk-input" inputMode="numeric" placeholder="Type the number" value={guess}
                                onChange={(e) => { setGuess(e.target.value); setPriceResult('idle'); }}
                                onKeyDown={(e) => { if (e.key === 'Enter') checkPrice(); }} />
                            <FileButton variant="primary" onClick={checkPrice}>Check</FileButton>
                        </div>
                        {priceResult === 'correct' && <Caption>Correct, {price.ru} is {price.value}. Prices are in tenge.</Caption>}
                        {priceResult === 'wrong' && <Caption>Not quite. {price.ru} ({price.translit}) is {price.value}.</Caption>}
                    </>
                ) : <Caption>Press New price to start.</Caption>}
                <FileButton variant="secondary" onClick={newPrice}>{price ? 'Another price' : 'New price'}</FileButton>
            </div>
        </Group>
        <Group label="Hear the number" heading>
            <Text><Paragraph>Your phone reads a Russian number aloud. Type what you hear. This is what prices sound like at a bazaar.</Paragraph></Text>
            <div className="rk-lab">
                {spoken ? (
                    <>
                        <div className="rk-lab-row">
                            <FileButton variant="ghost" onClick={() => speak(spoken.ru)}>Hear it again</FileButton>
                            <input className="rk-input" inputMode="numeric" placeholder="Type the number" value={hearGuess}
                                onChange={(e) => { setHearGuess(e.target.value); setHearResult('idle'); }}
                                onKeyDown={(e) => { if (e.key === 'Enter') checkHear(); }} />
                            <FileButton variant="primary" onClick={checkHear}>Check</FileButton>
                        </div>
                        {hearResult === 'correct' && <Caption>Correct, that was {spoken.ru}, {spoken.value}.</Caption>}
                        {hearResult === 'wrong' && <Caption>That was {spoken.ru} ({spoken.translit}), {spoken.value}.</Caption>}
                    </>
                ) : <Caption>Press Play a number to start.</Caption>}
                <FileButton variant="secondary" onClick={newHear}>{spoken ? 'Play another' : 'Play a number'}</FileButton>
            </div>
        </Group>
        <Group label="Numbers quiz" heading>
            <Quiz quizId="numbers" title="Numbers quiz" questions={questions} persist={persist} />
        </Group>
    </>;
}

export function App() {
    const [known, setKnownRaw, knownSaved] = useLocalState<Known>('ruskz-known.v1', {});
    const [scores, setScoresRaw, scoresSaved] = useLocalState<Scores>('ruskz-scores.v1', {});
    const persist: Persist = {
        known,
        setKnown: (k) => { if (knownSaved.ready) setKnownRaw(k); },
        scores,
        setScores: (s) => { if (scoresSaved.ready) setScoresRaw(s); },
        ready: knownSaved.ready && scoresSaved.ready,
        savedMessage: knownSaved.message || scoresSaved.message,
    };
    return <FileCard>
        <Header title="Russian for your months in Kazakhstan"
            fact={`${alphabet.length} letters · ${totalPhrases} phrases · 3 quizzes`}
            intro="A beginner course for one trip: read the alphabet, speak the situations, and handle prices in tenge before you land." />
        <nav className="file-nav" aria-label="Site sections">
            <NavLink to="/" end>Start</NavLink>
            <NavLink to="/alphabet">Alphabet</NavLink>
            <NavLink to="/phrases">Phrases</NavLink>
            <NavLink to="/numbers">Numbers</NavLink>
        </nav>
        <Routes>
            <Route path="/" element={<Overview persist={persist} />} />
            <Route path="/alphabet" element={<AlphabetPage persist={persist} />} />
            <Route path="/phrases" element={<PhrasesPage persist={persist} />} />
            <Route path="/numbers" element={<NumbersPage persist={persist} />} />
        </Routes>
        <Closing>Progress stays on this device. Nothing here is shared or sent anywhere.</Closing>
    </FileCard>;
}
