// ===== Phrase List with Categories (Basic Korean Phrases) =====
const phraseCategories = {
    greetings: [
        { ko: "안녕하세요", en: "Hello (formal/polite)", rom: "an-nyeong-ha-se-yo" },
        { ko: "안녕하십니까", en: "Hello (very formal)", rom: "an-nyeong-ha-sim-ni-kka" },
        { ko: "안녕", en: "Hello (informal)", rom: "an-nyeong" },
        { ko: "잘 지내세요", en: "How are you?", rom: "jal-ji-nae-se-yo" },
        { ko: "오랜만이에요", en: "It's been a while", rom: "o-raen-man-i-e-yo" },
        { ko: "반갑습니다", en: "Nice to meet you (formal)", rom: "ban-gap-seum-ni-da" },
        { ko: "만나서 반가워", en: "Nice to meet you (informal)", rom: "man-na-seo-ban-ga-wo" },
        { ko: "어서 오세요", en: "Welcome", rom: "eo-seo-o-se-yo" },
        { ko: "감사합니다", en: "Thank you (formal)", rom: "gam-sa-ham-ni-da" },
        { ko: "고맙습니다", en: "Thank you (formal)", rom: "go-map-seum-ni-da" },
        { ko: "미안해요", en: "I'm sorry", rom: "mi-an-hae-yo" },
        { ko: "죄송합니다", en: "I'm sorry (formal)", rom: "joe-song-ham-ni-da" },
        { ko: "괜찮아요", en: "It's okay", rom: "gwaen-chan-a-yo" },
        { ko: "천만에요", en: "You're welcome", rom: "cheon-man-e-yo" },
        { ko: "잘 부탁드립니다", en: "Please take good care of me", rom: "jal-bu-tak-deu-rim-ni-da" },
        { ko: "축하해요", en: "Congratulations", rom: "chuk-ha-hae-yo" },
        { ko: "생일 축하해요", en: "Happy birthday", rom: "saeng-il-chuk-ha-hae-yo" },
        { ko: "맛있게 드세요", en: "Enjoy your meal", rom: "ma-sit-ge-deu-se-yo" },
        { ko: "잘 먹겠습니다", en: "I will eat well (before meal)", rom: "jal-meok-get-seum-ni-da" },
        { ko: "잘 먹었습니다", en: "I ate well (after meal)", rom: "jal-meok-eot-seum-ni-da" },
        { ko: "안녕히 계세요", en: "Goodbye (to person staying)", rom: "an-nyeong-hi-gye-se-yo" },
        { ko: "안녕히 가세요", en: "Goodbye (to person leaving)", rom: "an-nyeong-hi-ga-se-yo" },
        { ko: "좋은 아침이에요", en: "Good morning", rom: "jo-eun-a-chim-i-e-yo" },
        { ko: "좋은 밤이에요", en: "Good night", rom: "jo-eun-bam-i-e-yo" },
        { ko: "다음에 봐요", en: "See you later", rom: "da-eum-e-bwa-yo" },
        { ko: "또 만나요", en: "Let's meet again", rom: "tto-man-na-yo" },
        { ko: "환영합니다", en: "Welcome (formal)", rom: "hwan-yeong-ham-ni-da" },
        { ko: "어떻게 지내세요?", en: "How are you doing?", rom: "eo-tteo-ke-ji-nae-se-yo" },
        { ko: "잘 지내요", en: "I'm doing well", rom: "jal-ji-nae-yo" },
        { ko: "고마워요", en: "Thank you (polite)", rom: "go-ma-wo-yo" },
        { ko: "미안합니다", en: "I'm sorry (formal)", rom: "mi-an-ham-ni-da" },
        { ko: "실례합니다", en: "Excuse me", rom: "sil-lye-ham-ni-da" },
        { ko: "괜찮습니다", en: "It's okay (formal)", rom: "gwaen-chan-seum-ni-da" },
        { ko: "아닙니다", en: "It's nothing/no", rom: "a-nim-ni-da" },
        { ko: "오랜만입니다", en: "It's been a while (formal)", rom: "o-raen-man-im-ni-da" },
        { ko: "무엇을 도와 드릴까요?", en: "How can I help you?", rom: "mu-eo-seul-do-wa-deu-ril-kka-yo" },
        { ko: "잘 가요", en: "Goodbye (to person leaving)", rom: "jal-ga-yo" },
        { ko: "어서 와요", en: "Welcome (informal)", rom: "eo-seo-wa-yo" },
        { ko: "안녕히 주무세요", en: "Good night (formal)", rom: "an-nyeong-hi-ju-mu-se-yo" },
        { ko: "새해 복 많이 받으세요", en: "Happy New Year", rom: "sae-hae-bok-ma-ni-ba-deu-se-yo" },
        { ko: "메리 크리스마스", en: "Merry Christmas", rom: "me-ri-keu-ri-seu-ma-seu" },
        { ko: "사랑해요", en: "I love you", rom: "sa-rang-hae-yo" },
        { ko: "축하합니다", en: "Congratulations (formal)", rom: "chuk-ha-ham-ni-da" },
        { ko: "행복하세요", en: "Be happy", rom: "haeng-bok-ha-se-yo" },
        { ko: "건강하세요", en: "Stay healthy", rom: "geon-gang-ha-se-yo" },
        { ko: "좋은 하루 되세요", en: "Have a good day", rom: "jo-eun-ha-ru-doe-se-yo" },
        { ko: "맛있게 드세요", en: "Enjoy your meal", rom: "ma-sit-ge-deu-se-yo" }
    ],
    self_introduction: [
        { ko: "저는 ... 입니다", en: "I am ...", rom: "jeo-neun ... im-ni-da" },
        { ko: "제 이름은 ... 입니다", en: "My name is ...", rom: "je-i-reum-eun ... im-ni-da" },
        { ko: "저는 ... 살입니다", en: "I am ... years old", rom: "jeo-neun ... sal-im-ni-da" },
        { ko: "저는 ... 에서 왔어요", en: "I am from ...", rom: "jeo-neun ... e-seo-wa-sseo-yo" },
        { ko: "저는 한국어를 배우고 있어요", en: "I am learning Korean", rom: "jeo-neun-han-gu-geo-reul-bae-u-go-i-sseo-yo" },
        { ko: "만나서 반갑습니다", en: "Nice to meet you", rom: "man-na-seo-ban-gap-seum-ni-da" },
        { ko: "저는 학생입니다", en: "I am a student", rom: "jeo-neun-hak-saeng-im-ni-da" },
        { ko: "저는 ... 에 살고 있어요", en: "I live in ...", rom: "jeo-neun ... e-sal-go-i-sseo-yo" },
        { ko: "저는 ... 를 좋아해요", en: "I like ...", rom: "jeo-neun ... reul-jo-a-hae-yo" },
        { ko: "직업이 뭐예요?", en: "What is your job?", rom: "ji-geo-bi-mwo-ye-yo" },
        { ko: "이름이 뭐예요?", en: "What is your name?", rom: "i-reum-i-mwo-ye-yo" },
        { ko: "나이가 어떻게 되세요?", en: "How old are you?", rom: "na-i-ga-eo-tteo-ke-doe-se-yo" },
        { ko: "어느 나라 사람이에요?", en: "What country are you from?", rom: "eo-neu-na-ra-sa-ram-i-e-yo" },
        { ko: "어디에서 살아요?", en: "Where do you live?", rom: "eo-di-e-seo-sa-ra-yo" },
        { ko: "취미가 뭐예요?", en: "What is your hobby?", rom: "chwi-mi-ga-mwo-ye-yo" },
        { ko: "형제가 몇 명이에요?", en: "How many siblings do you have?", rom: "hyeong-je-ga-myeot-myeong-i-e-yo" },
        { ko: "가족이 몇 명이에요?", en: "How many people are in your family?", rom: "ga-jo-gi-myeot-myeong-i-e-yo" },
        { ko: "어떤 음식을 좋아하세요?", en: "What kind of food do you like?", rom: "eo-tteon-eum-si-geul-jo-a-ha-se-yo" },
        { ko: "저는 초보자입니다", en: "I am a beginner", rom: "jeo-neun-cho-bo-ja-im-ni-da" },
        { ko: "이것은 무엇입니까?", en: "What is this?", rom: "i-geo-seun-mu-eo-sim-ni-kka" },
        { ko: "이것은 얼마입니까?", en: "How much is this?", rom: "i-geo-seun-eol-ma-im-ni-kka" },
        { ko: "화장실이 어디예요?", en: "Where is the restroom?", rom: "hwa-jang-sil-i-eo-di-ye-yo" },
        { ko: "이해 못 했어요", en: "I don't understand", rom: "i-hae-mot-hae-sseo-yo" },
        { ko: "천천히 말해주세요", en: "Please speak slowly", rom: "cheon-cheon-hi-mal-hae-ju-se-yo" },
        { ko: "영어 할 수 있어요?", en: "Can you speak English?", rom: "yeong-eo-hal-su-i-sseo-yo" },
        { ko: "지금 몇 시예요?", en: "What time is it now?", rom: "ji-geum-myeot-si-ye-yo" },
        { ko: "다음에 만나요", en: "See you next time", rom: "da-eum-e-man-na-yo" },
        { ko: "제 취미는 ... 입니다", en: "My hobby is ...", rom: "je-chwi-mi-neun ... im-ni-da" },
        { ko: "저는 ... 에 관심이 있어요", en: "I am interested in ...", rom: "jeo-neun ... e-gwan-sim-i-i-sseo-yo" },
        { ko: "저는 ... 를 잘 못해요", en: "I am not good at ...", rom: "jeo-neun ... reul-jal-mot-hae-yo" },
        { ko: "저는 ... 를 배우고 싶어요", en: "I want to learn ...", rom: "jeo-neun ... reul-bae-u-go-si-peo-yo" },
        { ko: "저는 여행을 좋아해요", en: "I like traveling", rom: "jeo-neun-yeo-haeng-eul-jo-a-hae-yo" },
        { ko: "저는 책 읽기를 좋아해요", en: "I like reading books", rom: "jeo-neun-chaek-il-gi-reul-jo-a-hae-yo" },
        { ko: "저는 영화 보는 것을 좋아해요", en: "I like watching movies", rom: "jeo-neun-yeong-hwa-bo-neun-geo-seul-jo-a-hae-yo" },
        { ko: "저는 ... 에 살고 있어요", en: "I live in ...", rom: "jeo-neun ... e-sal-go-i-sseo-yo" },
        { ko: "제 직업은 ... 입니다", en: "My job is ...", rom: "je-jik-eo-beun ... im-ni-da" },
        { ko: "만나서 정말 기쁩니다", en: "I am so glad to meet you", rom: "man-na-seo-jeong-mal-gi-ppeum-ni-da" },
        { ko: "잘 부탁드립니다", en: "Please take good care of me", rom: "jal-bu-tak-deu-rim-ni-da" },
        { ko: "무엇을 하고 싶어요?", en: "What do you want to do?", rom: "mu-eo-seul-ha-go-si-peo-yo" },
        { ko: "저는 한국어를 배우고 있어요.", en: "I am learning Korean.", rom: "jeo-neun-han-gu-geo-reul-bae-u-go-i-sseo-yo." },
        { ko: "어디에 가고 싶어요?", en: "Where do you want to go?", rom: "eo-di-e-ga-go-si-peo-yo?" },
        { ko: "오늘 기분이 어때요?", en: "How are you feeling today?", rom: "o-neul-gi-bun-i-eo-ttae-yo?" },
        { ko: "저는 괜찮아요.", en: "I'm okay.", rom: "jeo-neun-gwaen-chan-a-yo." },
        { ko: "이것이 제 전화번호입니다.", en: "This is my phone number.", rom: "i-geot-i-je-jeon-hwa-beon-ho-im-ni-da." },
        { ko: "이것이 제 이메일 주소입니다.", en: "This is my email address.", rom: "i-geot-i-je-i-me-il-ju-so-im-ni-da." },
        { ko: "제 꿈은...입니다.", en: "My dream is...", rom: "je-kkum-eun...im-ni-da." },
        { ko: "저는...살고있습니다.", en: "I live at... years old.", rom: "jeo-neun...sal-go-it-seum-ni-da." },
        { ko: "어디에서 오셨어요?", en: "Where are you from?", rom: "eo-di-e-seo-o-syeot-seo-yo" },
        { ko: "저는...에서 일합니다.", en: "I work at...", rom: "jeo-neun...e-seo-il-ham-ni-da." },
        { ko: "저는 한국 음식을 좋아해요.", en: "I like Korean food.", rom: "jeo-neun-han-guk-eum-si-geul-jo-a-hae-yo." }
    ]
};

let phrases = [];
let shuffledPhrases = [];
let currentPhrase = {};
let buffer = [];

const consonants = { "ㄱ":"g", "ㄲ":"kk", "ㄴ":"n", "ㄷ":"d", "ㄸ":"tt", "ㄹ":"r/l", "ㅁ":"m", "ㅂ":"b", "ㅃ":"pp", "ㅅ":"s", "ㅆ":"ss", "ㅇ":"ng", "ㅈ":"j", "ㅉ":"jj", "ㅊ":"ch", "ㅋ":"k", "ㅌ":"t", "ㅍ":"p", "ㅎ":"h" };
const vowels = { "ㅏ":"a", "ㅐ":"ae", "ㅑ":"ya", "ㅒ":"yae", "ㅓ":"eo", "ㅔ":"e", "ㅕ":"yeo", "ㅖ":"ye", "ㅗ":"o", "ㅛ":"yo", "ㅜ":"u", "ㅠ":"yu", "ㅡ":"eu", "ㅣ":"i" };

let isSynthReady = false;
let synth = window.speechSynthesis;
let voices = [];
let koreanVoice = null;
let lastUserInteraction = 0;

let recognition = null;
let isRecognizing = false;

// ===== Initialization & Setup =====
function initSpeechSynthesis() {
    if (!synth) {
        console.error("Speech Synthesis API not supported on this browser.");
        return;
    }
    synth.onvoiceschanged = () => {
        voices = synth.getVoices();
        koreanVoice = getKoreanVoice();
        isSynthReady = !!koreanVoice;
        if (!isSynthReady) {
            console.warn("Korean voice not found. Speech functionality may not work.");
        } else {
            console.log("Speech synthesis engine ready.");
        }
    };
    voices = synth.getVoices();
    if (voices.length > 0) {
        synth.onvoiceschanged();
    }
}

function getKoreanVoice() {
    const preferredVoices = ["Google 한국의", "Samsung Korean"];
    for (const name of preferredVoices) {
        const voice = voices.find(v => v.name.includes(name) && v.lang.startsWith("ko"));
        if (voice) return voice;
    }
    const fallbackVoice = voices.find(v => v.lang.startsWith("ko"));
    return fallbackVoice || null;
}

function safeSpeak(text) {
    if (!isSynthReady) {
        console.warn("Speech synthesis engine not ready. Skipping playback.");
        return;
    }
    const now = new Date().getTime();
    if (now - lastUserInteraction > 5000) {
         console.warn("User interaction timed out. Audio might be blocked.");
         return;
    }
    try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "ko-KR";
        if (koreanVoice) u.voice = koreanVoice;
        u.rate = 0.6; // 음성 속도 변경
        u.pitch = 1.0;
        u.onend = () => console.log("Speech finished:", text);
        u.onerror = (e) => console.error(`Speech synthesis error:`, e);
        synth.speak(u);
    } catch(e) {
        console.error("Unexpected speech synthesis failure:", e);
    }
}

function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        console.warn("Speech Recognition API not supported. Voice input disabled.");
        document.querySelector('button[onclick="startRecognition()"]').style.display = 'none';
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;

    recognition.onstart = () => {
        isRecognizing = true;
        document.getElementById('message').innerText = "🎤 Speaking...";
        document.getElementById('message').style.color = 'blue';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        console.log('Recognized:', transcript);
        document.getElementById('input').value = transcript;
        checkAnswer(transcript);
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        document.getElementById('message').innerText = `❌ Recognition failed: ${event.error}`;
        document.getElementById('message').style.color = 'red';
        isRecognizing = false;
    };

    recognition.onend = () => {
        isRecognizing = false;
        if (document.getElementById('message').innerText.includes("Speaking")) {
            document.getElementById('message').innerText = "Recognition ended. Try again.";
        }
    };
}

function startRecognition() {
    lastUserInteraction = new Date().getTime();
    if (isRecognizing) {
        recognition.stop();
        return;
    }
    if (recognition) {
        recognition.start();
    }
}

// ===== Game Logic =====
function startGame(category) {
    phrases = [...phraseCategories[category]];
    shufflePhrases();
    document.getElementById("word").innerText = "Game started!";
    setTimeout(nextWord, 500);
}

function shufflePhrases() {
    shuffledPhrases = [...phrases].sort(() => Math.random() - 0.5);
    updateCounter();
}

function updateCounter(){
    document.getElementById("counter").textContent = `Phrases remaining: ${shuffledPhrases.length}`;
}

function nextWord() {
    lastUserInteraction = new Date().getTime();
    if (!shuffledPhrases.length) {
        document.getElementById("word").innerText = "Category complete! Shuffling...";
        shufflePhrases();
        if (!shuffledPhrases.length) {
            document.getElementById("word").innerText = "No phrases available in this category.";
            document.getElementById("translation").innerText = "";
            document.getElementById("romanization").innerText = "";
            return;
        }
    }

    currentPhrase = shuffledPhrases.pop();
    document.getElementById("word").innerText = currentPhrase.ko;
    document.getElementById("translation").innerText = `(${currentPhrase.en})`;
    document.getElementById("romanization").innerText = currentPhrase.rom || "";
    document.getElementById("input").value = "";
    document.getElementById("message").innerText = "";
    document.getElementById("message").style.color = "";
    buffer = [];
    updateCounter();
    setTimeout(() => safeSpeak(currentPhrase.ko), 120);
}

function checkAnswer(userAnswer) {
    lastUserInteraction = new Date().getTime();
    if (!userAnswer) {
        userAnswer = document.getElementById("input").value.trim();
    }

    const messageEl = document.getElementById("message");
    if (!currentPhrase.ko || !userAnswer) return;

    // Robust cleaning: remove all non-Hangul characters
    const cleanString = (str) => {
        // Keep only Hangul syllables and Jamo
        return str.replace(/[^\uAC00-\uD7AF\u3131-\u318E\s]/g, '');
    };

    const cleanedUserAnswer = cleanString(userAnswer);
    const cleanedCorrectAnswer = cleanString(currentPhrase.ko);

    if (cleanedUserAnswer === cleanedCorrectAnswer) {
        messageEl.innerText = "✅ Correct!";
        messageEl.style.color = "green";
        safeSpeak(currentPhrase.ko);
        setTimeout(nextWord, 1400);
    } else {
        messageEl.innerText = `❌ Wrong! The correct answer is: ${currentPhrase.ko}`;
        messageEl.style.color = "red";
        safeSpeak("Try again.");
    }
}

function press(key) {
    lastUserInteraction = new Date().getTime();
    buffer.push(key);
    updateInput();
}

function backspace(){
    lastUserInteraction = new Date().getTime();
    buffer.pop();
    updateInput();
}
function space(){
    lastUserInteraction = new Date().getTime();
    buffer.push(" ");
    updateInput();
}
function enter(){
    lastUserInteraction = new Date().getTime();
    checkAnswer();
}
function updateInput(){
    const Hangul = window.Hangul; // 전역 객체 Hangul을 사용합니다.
    document.getElementById("input").value = Hangul.assemble(buffer);
}
function speakWord(){
    lastUserInteraction = new Date().getTime();
    if (currentPhrase.ko) safeSpeak(currentPhrase.ko);
}

// ===== Keyboard Rendering =====
function renderKeyboard(){
    const cDiv = document.getElementById("consonants");
    const vDiv = document.getElementById("vowels");

    for (const [ko, rom] of Object.entries(consonants)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        cDiv.appendChild(btn);
    }
    for (const [ko, rom] of Object.entries(vowels)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        vDiv.appendChild(btn);
    }
}

// ===== Initialization =====
window.addEventListener("load", () => {
    initSpeechSynthesis();
    initSpeechRecognition();
    renderKeyboard();
    updateCounter();
});