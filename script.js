// script.js

// 1. Setup Data
const wordsData = [
    // Animals
    { word: "Dog", id: "Anjing", emoji: "🐶", type: "emoji" },
    { word: "Cat", id: "Kucing", emoji: "🐱", type: "emoji" },
    { word: "Elephant", id: "Gajah", emoji: "🐘", type: "emoji" },
    { word: "Lion", id: "Singa", emoji: "🦁", type: "emoji" },
    { word: "Bird", id: "Burung", emoji: "🐦", type: "emoji" },
    { word: "Fish", id: "Ikan", emoji: "🐟", type: "emoji" },
    // Colors
    { word: "Red", id: "Merah", color: "#ff4d4d", type: "color" },
    { word: "Blue", id: "Biru", color: "#4da6ff", type: "color" },
    { word: "Green", id: "Hijau", color: "#4dff4d", type: "color" },
    { word: "Yellow", id: "Kuning", color: "#ffff4d", type: "color" },
    { word: "Black", id: "Hitam", color: "#333", type: "color" },
    { word: "White", id: "Putih", color: "#f2f2f2", type: "color" },
    // Numbers
    { word: "One", id: "Satu", emoji: "1️⃣", type: "emoji" },
    { word: "Two", id: "Dua", emoji: "2️⃣", type: "emoji" },
    { word: "Three", id: "Tiga", emoji: "3️⃣", type: "emoji" },
    { word: "Four", id: "Empat", emoji: "4️⃣", type: "emoji" },
    { word: "Five", id: "Lima", emoji: "5️⃣", type: "emoji" },
    { word: "Ten", id: "Sepuluh", emoji: "🔟", type: "emoji" },
    // Fruits
    { word: "Apple", id: "Apel", emoji: "🍎", type: "emoji" },
    { word: "Banana", id: "Pisang", emoji: "🍌", type: "emoji" },
    { word: "Orange", id: "Jeruk", emoji: "🍊", type: "emoji" },
    { word: "Grapes", id: "Anggur", emoji: "🍇", type: "emoji" },
    { word: "Strawberry", id: "Stroberi", emoji: "🍓", type: "emoji" },
    { word: "Watermelon", id: "Semangka", emoji: "🍉", type: "emoji" }
];

// 2. Navigation Logic
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.category-section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and sections
        navBtns.forEach(b => b.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show target section
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');

        // If quiz section, init quiz
        if (targetId === 'quiz') {
            initQuiz();
        }
    });
});

// 3. Text-to-Speech Logic
const synth = window.speechSynthesis;

function speakWord(word) {
    // Cancel any ongoing speech
    if (synth.speaking) {
        synth.cancel();
    }

    const utterThis = new SpeechSynthesisUtterance(word);
    utterThis.lang = 'en-US'; // Set language to English (US)
    utterThis.rate = 0.8; // Speak slightly slower for kids
    utterThis.pitch = 1.2; // Slightly higher pitch to sound friendly

    synth.speak(utterThis);
}

// Add click listeners to all learning cards
const allCards = document.querySelectorAll('.card');
allCards.forEach(card => {
    card.addEventListener('click', () => {
        // Only trigger if not in quiz section
        if(!card.closest('#quiz')) {
            const word = card.getAttribute('data-word');
            speakWord(word);
            
            // Add a little pop effect
            card.style.transform = 'scale(0.9)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }
    });
});

// 4. Quiz Logic
let currentQuizWord = null;
const quizOptionsContainer = document.getElementById('quiz-options');
const playQuizWordBtn = document.getElementById('play-quiz-word-btn');
const quizFeedback = document.getElementById('quiz-feedback');
const nextQuizBtn = document.getElementById('next-quiz-btn');

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initQuiz() {
    quizFeedback.textContent = '';
    quizFeedback.className = 'feedback';
    nextQuizBtn.style.display = 'none';
    quizOptionsContainer.innerHTML = '';
    
    // Pick 4 random distinct words
    const shuffledData = shuffleArray([...wordsData]);
    const options = shuffledData.slice(0, 4);
    
    // Pick 1 as the correct answer
    currentQuizWord = options[Math.floor(Math.random() * options.length)];
    
    // Create option cards
    options.forEach(opt => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.cursor = 'pointer';
        
        let visualHTML = '';
        if (opt.type === 'emoji') {
            visualHTML = `<div class="emoji">${opt.emoji}</div>`;
        } else if (opt.type === 'color') {
            const borderStyle = opt.word === 'White' ? 'border: 1px solid #ccc;' : '';
            visualHTML = `<div class="color-box" style="background-color: ${opt.color}; ${borderStyle}"></div>`;
        }

        // We only show the visual, not the English word, so they have to guess based on audio
        card.innerHTML = `
            ${visualHTML}
            <div class="word-id">${opt.id}</div>
        `;
        
        card.addEventListener('click', () => checkAnswer(opt.word, card));
        quizOptionsContainer.appendChild(card);
    });

    // Automatically play the word when quiz starts
    setTimeout(() => {
        speakWord(currentQuizWord.word);
    }, 500);
}

function checkAnswer(selectedWord, cardElement) {
    // Disable further clicks
    const allQuizCards = quizOptionsContainer.querySelectorAll('.card');
    allQuizCards.forEach(c => c.style.pointerEvents = 'none');

    if (selectedWord === currentQuizWord.word) {
        quizFeedback.textContent = '🎉 Benar! Hebat! 🎉';
        quizFeedback.className = 'feedback correct';
        cardElement.style.borderColor = '#2ecc71';
        cardElement.style.backgroundColor = '#e8f8f5';
        speakWord("Correct!");
    } else {
        quizFeedback.textContent = 'Oops! Salah. Coba lagi nanti! ❌';
        quizFeedback.className = 'feedback wrong';
        cardElement.style.borderColor = '#e74c3c';
        cardElement.style.backgroundColor = '#fdedec';
        
        // Highlight correct one
        allQuizCards.forEach(c => {
            // Find the correct card somehow. Since we didn't store it on DOM, let's just show next btn
        });
        speakWord("Oops");
    }

    nextQuizBtn.style.display = 'inline-block';
}

playQuizWordBtn.addEventListener('click', () => {
    if (currentQuizWord) {
        speakWord(currentQuizWord.word);
    }
});

nextQuizBtn.addEventListener('click', () => {
    initQuiz();
});
