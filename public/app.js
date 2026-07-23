let currentQuestions = [];
let currentIndex = 0;
let score = 0;

const loader = document.getElementById('loader');
const questionCard = document.getElementById('question-card');
const resultCard = document.getElementById('result-card');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreEl = document.getElementById('score');
const currentQEl = document.getElementById('current-q');
const totalQEl = document.getElementById('total-q');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

async function fetchQuestions() {
    try {
        // Intenta obtener las preguntas de la API de Workers
        const res = await fetch('/api/questions');
        if(!res.ok) throw new Error("Fallback a archivo estático");
        currentQuestions = await res.json();
    } catch(e) {
        // Si no hay backend (modo dev sin fetch al index.ts), usa el archivo directamente
        const res = await fetch('questions.json');
        const data = await res.json();
        currentQuestions = data.sort(() => 0.5 - Math.random()).slice(0, 10);
    }
    startQuiz();
}

function startQuiz() {
    currentIndex = 0;
    score = 0;
    scoreEl.innerText = score;
    totalQEl.innerText = currentQuestions.length;
    loader.classList.add('hidden');
    resultCard.classList.add('hidden');
    questionCard.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const q = currentQuestions[currentIndex];
    questionText.innerText = q.question;
    currentQEl.innerText = currentIndex + 1;
    optionsContainer.innerHTML = '';

    // Mezclar la opción correcta con las incorrectas
    const options = [...q.incorrect, q.correct].sort(() => 0.5 - Math.random());

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = opt;
        btn.onclick = () => selectOption(btn, opt === q.correct);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(btn, isCorrect) {
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    // Deshabilitar todos los botones una vez que se responde
    buttons.forEach(b => b.disabled = true);

    if (isCorrect) {
        btn.classList.add('correct');
        score++;
        scoreEl.innerText = score;
    } else {
        btn.classList.add('wrong');
        // Mostrar cuál era la correcta
        buttons.forEach(b => {
            if (b.innerText === currentQuestions[currentIndex].correct) {
                b.classList.add('correct');
            }
        });
    }

    // Esperar 1.5 segundos y pasar a la siguiente pregunta
    setTimeout(() => {
        currentIndex++;
        if (currentIndex < currentQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    questionCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
    finalScoreEl.innerText = score;
}

restartBtn.addEventListener('click', () => {
    resultCard.classList.add('hidden');
    loader.classList.remove('hidden');
    fetchQuestions();
});

// Iniciar el juego
fetchQuestions();
