const questions = [
    // Matemática
    {
        question: "Quanto é 8 x 7?",
        options: [54, 56, 58, 60],
        answer: 56
    },
    {
        question: "Qual é a raiz quadrada de 144?",
        options: [10, 12, 14, 16],
        answer: 12
    },
    {
        question: "Quanto é 12 dividido por 3?",
        options: [2, 3, 4, 5],
        answer: 4
    },
    {
        question: "Quanto é 15 + 29?",
        options: [44, 45, 46, 47],
        answer: 44
    },
    {
        question: "Qual é o valor de 5²?",
        options: [20, 25, 30, 35],
        answer: 25
    },
    {
        question: "Quanto é 36 ÷ 6?",
        options: [4, 5, 6, 7],
        answer: 6
    },
    {
        question: "Quanto é 18 - 9?",
        options: [7, 8, 9, 10],
        answer: 9
    },
    {
        question: "Quanto é 50 + 25?",
        options: [70, 75, 80, 85],
        answer: 75
    },
    {
        question: "Qual é o valor de 9²?",
        options: [70, 75, 80, 81],
        answer: 81
    },
    {
        question: "Quanto é 24 ÷ 4?",
        options: [4, 5, 6, 7],
        answer: 6
    },

    // Português
    {
        question: "Qual a forma correta da palavra: 'Açúcar' ou 'Açucar'?",
        options: ['Açúcar', 'Açucar', 'Açuca', 'Açoccar'],
        answer: 'Açúcar'
    },
    {
        question: "Qual destas palavras é um verbo?",
        options: ['Correr', 'Cavalo', 'Rápido', 'Feliz'],
        answer: 'Correr'
    },
    {
        question: "Qual a forma correta de escrever: 'Pôde' ou 'Pode'?",
        options: ['Pôde', 'Pode', 'Podem', 'Poder'],
        answer: 'Pôde'
    },
    {
        question: "Qual é o plural de 'cão'?",
        options: ['Cães', 'Cãos', 'Cãeses', 'Cãees'],
        answer: 'Cães'
    },
    {
        question: "Qual a palavra que está escrita corretamente?",
        options: ['Apreçar', 'Apreçar', 'Apresar', 'Apreçar'],
        answer: 'Apreçar'
    },
    {
        question: "Qual a forma correta de escrever a palavra?",
        options: ['Fazendo', 'Fazendo', 'Fazendo', 'Fazendo'],
        answer: 'Fazendo'
    },
    {
        question: "Qual das palavras é um adjetivo?",
        options: ['Feliz', 'Correr', 'Faz', 'Fábrica'],
        answer: 'Feliz'
    },
    {
        question: "Qual é o plural de 'luz'?",
        options: ['Luzes', 'Luz', 'Luze', 'Luzes'],
        answer: 'Luzes'
    },
    {
        question: "Como se escreve corretamente a palavra 'citação'?",
        options: ['Citaçao', 'Citaçâo', 'Citação', 'Citaçâo'],
        answer: 'Citação'
    },
    {
        question: "Qual é o gênero da palavra 'livro'?",
        options: ['Masculino', 'Feminino', 'Neutro', 'Nenhum'],
        answer: 'Masculino'
    }
];

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {
    const question = questions[currentQuestionIndex];
    const questionContainer = document.getElementById('question-container');
    const answersContainer = document.getElementById('answers-container');

    questionContainer.innerHTML = `<p>${question.question}</p>`;

    answersContainer.innerHTML = '';
    question.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('answer-button');
        button.innerText = option;
        button.onclick = () => checkAnswer(option);
        answersContainer.appendChild(button);
    });
}

function checkAnswer(selectedOption) {
    const correctAnswer = questions[currentQuestionIndex].answer;

    if (selectedOption === correctAnswer) {
        score++;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const questionContainer = document.getElementById('question-container');
    const answersContainer = document.getElementById('answers-container');
    const scoreContainer = document.getElementById('score');

    questionContainer.innerHTML = `<p>Fim do Quiz!</p>`;
    answersContainer.innerHTML = '';
    scoreContainer.innerHTML = `Sua pontuação final é: ${score} de ${questions.length}`;
}

function nextQuestion() {
    if (currentQuestionIndex === 0) {
        showQuestion();
    }
}

nextQuestion();
