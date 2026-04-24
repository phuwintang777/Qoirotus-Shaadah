// script.js
const vocabulary = {
    beginner: [
        { word: 'Accommodate', type: 'verb', definition: 'To provide lodging or sufficient space for.', example: 'The hotel can accommodate up to 500 guests.' },
        { word: 'Benefit', type: 'noun', definition: 'An advantage or profit gained from something.', example: 'Enjoy the benefits of being a member.' },
        { word: 'Concept', type: 'noun', definition: 'An abstract idea; a general notion.', example: 'Structuralism is a difficult concept.' },
        { word: 'Data', type: 'noun', definition: 'Facts and statistics collected together for reference or analysis.', example: 'There is very little data available.' },
        { word: 'Establish', type: 'verb', definition: 'Set up (an organization, system, or set of rules) on a firm or permanent basis.', example: 'The British established a rich trade with Portugal.' }
    ],
    intermediate: [
        { word: 'Ambiguous', type: 'adjective', definition: 'Open to more than one interpretation; having a double meaning.', example: 'The election result was ambiguous.' },
        { word: 'Contradict', type: 'verb', definition: 'Deny the truth of (a statement) by asserting the opposite.', example: 'The survey appears to contradict the industry\'s claims.' },
        { word: 'Evaluate', type: 'verb', definition: 'Form an idea of the amount, number, or value of; assess.', example: 'When you evaluate any hammer, look for balance.' },
        { word: 'Hypothesis', type: 'noun', definition: 'A supposition or proposed explanation made on the basis of limited evidence as a starting point for further investigation.', example: 'Professional astronomers attacked him for popularizing an unconfirmed hypothesis.' },
        { word: 'Incorporate', type: 'verb', definition: 'Take in or contain (something) as part of a whole; include.', example: 'He has incorporated in his proposals a large number of measures.' }
    ],
    advanced: [
        { word: 'Paradigm', type: 'noun', definition: 'A typical example or pattern of something; a model.', example: 'There is a new paradigm for public art in this country.' },
        { word: 'Ephemeral', type: 'adjective', definition: 'Lasting for a very short time.', example: 'Fashions are ephemeral.' },
        { word: 'Ubiquitous', type: 'adjective', definition: 'Present, appearing, or found everywhere.', example: 'His ubiquitous influence was felt by all the family.' },
        { word: 'Pragmatic', type: 'adjective', definition: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.', example: 'A pragmatic approach to politics.' },
        { word: 'Esoteric', type: 'adjective', definition: 'Intended for or likely to be understood by only a small number of people with a specialized knowledge or interest.', example: 'Esoteric philosophical debates.' }
    ]
};

let currentLevel = 'beginner';
let currentIndex = 0;
let isFlipped = false;

const cardContainer = document.getElementById('flashcard-container');
const cardInner = document.getElementById('card-inner');
const wordText = document.getElementById('word-text');
const wordType = document.getElementById('word-type');
const definitionText = document.getElementById('definition-text');
const exampleText = document.getElementById('example-text');
const currentLevelText = document.getElementById('current-level-text');
const cardCounter = document.getElementById('card-counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const levelBtns = document.querySelectorAll('.level-btn');

function updateCard() {
    const data = vocabulary[currentLevel];
    const currentWord = data[currentIndex];
    
    // Temporarily remove flip if it's flipped to avoid seeing the back update
    if (isFlipped) {
        cardInner.classList.remove('is-flipped');
        isFlipped = false;
        setTimeout(() => setCardContent(currentWord, data.length), 300); // Wait for unflip animation
    } else {
        setCardContent(currentWord, data.length);
    }
}

function setCardContent(wordObj, totalCards) {
    wordText.textContent = wordObj.word;
    wordType.textContent = wordObj.type;
    definitionText.textContent = wordObj.definition;
    exampleText.textContent = wordObj.example;
    
    currentLevelText.textContent = currentLevel;
    cardCounter.textContent = `${currentIndex + 1} / ${totalCards}`;

    // Disable/Enable buttons
    prevBtn.disabled = currentIndex === 0;
    prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
    prevBtn.style.cursor = currentIndex === 0 ? 'not-allowed' : 'pointer';

    nextBtn.disabled = currentIndex === totalCards - 1;
    nextBtn.style.opacity = currentIndex === totalCards - 1 ? '0.5' : '1';
    nextBtn.style.cursor = currentIndex === totalCards - 1 ? 'not-allowed' : 'pointer';
}

// Event Listeners
cardContainer.addEventListener('click', () => {
    isFlipped = !isFlipped;
    cardInner.classList.toggle('is-flipped');
});

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent card from flipping when clicking button
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentIndex < vocabulary[currentLevel].length - 1) {
        currentIndex++;
        updateCard();
    }
});

levelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active styling
        levelBtns.forEach(b => {
            b.classList.remove('active');
            b.classList.remove('text-white');
            b.classList.add('text-slate-300');
            b.querySelector('.active-bg').classList.add('opacity-0', 'scale-95');
        });
        
        btn.classList.add('active');
        btn.classList.remove('text-slate-300');
        btn.classList.add('text-white');
        btn.querySelector('.active-bg').classList.remove('opacity-0', 'scale-95');

        // Update data
        currentLevel = btn.getAttribute('data-level');
        currentIndex = 0;
        updateCard();
    });
});

// Initialize
updateCard();
