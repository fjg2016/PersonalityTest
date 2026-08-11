// 应用状态
const state = {
    currentPage: 'start',
    currentQuestion: 0,
    answers: {},
    questions: [] // 本次测试抽取的题目
};

// DOM 元素
const elements = {
    startPage: document.getElementById('start'),
    quizPage: document.getElementById('quiz'),
    resultPage: document.getElementById('result'),
    startBtn: document.getElementById('startBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    restartBtn: document.getElementById('restartBtn'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    resultEmoji: document.getElementById('resultEmoji'),
    resultCode: document.getElementById('resultCode'),
    resultName: document.getElementById('resultName'),
    resultSlogan: document.getElementById('resultSlogan'),
    resultDescription: document.getElementById('resultDescription'),
    resultTraits: document.getElementById('resultTraits'),
    funFactsList: document.getElementById('funFactsList'),
    careerList: document.getElementById('careerList')
};

// 初始化事件监听
function initEventListeners() {
    elements.startBtn.addEventListener('click', startQuiz);
    elements.prevBtn.addEventListener('click', prevQuestion);
    elements.nextBtn.addEventListener('click', nextQuestion);
    elements.restartBtn.addEventListener('click', restartQuiz);
}

// 切换页面
function switchPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName).classList.add('active');
    state.currentPage = pageName;
}

// 开始测试
function startQuiz() {
    state.currentQuestion = 0;
    state.answers = {};
    state.questions = getRandomQuestions(); // 随机抽取题目
    switchPage('quiz');
    showQuestion();
}

// 显示题目
function showQuestion() {
    const question = state.questions[state.currentQuestion];
    elements.questionText.textContent = question.text;

    // 更新进度
    const progress = ((state.currentQuestion + 1) / state.questions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    elements.progressText.textContent = `${state.currentQuestion + 1} / ${state.questions.length}`;
    
    // 渲染选项
    elements.optionsContainer.innerHTML = '';
    
    const optionA = createOptionButton('A', question.optionA);
    const optionB = createOptionButton('B', question.optionB);
    
    elements.optionsContainer.appendChild(optionA);
    elements.optionsContainer.appendChild(optionB);
    
    // 如果已经选择过，高亮显示
    if (state.answers[question.id]) {
        const selectedBtn = elements.optionsContainer.querySelector(`[data-option="${state.answers[question.id]}"]`);
        if (selectedBtn) {
            selectedBtn.classList.add('selected');
        }
    }
    
    // 更新按钮状态
    elements.prevBtn.disabled = state.currentQuestion === 0;
    elements.nextBtn.disabled = !state.answers[question.id];
    
    // 最后一题时改变按钮文字
    if (state.currentQuestion === state.questions.length - 1) {
        elements.nextBtn.textContent = '查看结果';
    } else {
        elements.nextBtn.textContent = '下一题';
    }
}

// 创建选项按钮
function createOptionButton(option, text) {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.textContent = text;
    button.dataset.option = option;
    button.addEventListener('click', () => selectOption(option));
    return button;
}

// 选择选项
function selectOption(option) {
    const question = state.questions[state.currentQuestion];
    state.answers[question.id] = option;
    
    // 更新UI
    elements.optionsContainer.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    elements.optionsContainer.querySelector(`[data-option="${option}"]`).classList.add('selected');
    
    elements.nextBtn.disabled = false;
}

// 上一题
function prevQuestion() {
    if (state.currentQuestion > 0) {
        state.currentQuestion--;
        showQuestion();
    }
}

// 下一题
function nextQuestion() {
    if (!state.answers[state.questions[state.currentQuestion].id]) {
        return;
    }

    if (state.currentQuestion < state.questions.length - 1) {
        state.currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
}

// 计算结果
function calculateResult() {
    const counts = {
        E: 0, I: 0,
        S: 0, N: 0,
        T: 0, F: 0,
        J: 0, P: 0
    };

    state.questions.forEach(question => {
        const answer = state.answers[question.id];
        if (!answer) return;

        const dimension = question.dimension;
        if (answer === 'A') {
            counts[dimension[0]]++;
        } else {
            counts[dimension[1]]++;
        }
    });
    
    const type = 
        (counts.E >= counts.I ? 'E' : 'I') +
        (counts.S >= counts.N ? 'S' : 'N') +
        (counts.T >= counts.F ? 'T' : 'F') +
        (counts.J >= counts.P ? 'J' : 'P');
    
    return type;
}

// 显示结果
function showResult() {
    const type = calculateResult();
    const result = personalityTypes[type];
    
    elements.resultEmoji.textContent = result.emoji;
    elements.resultCode.textContent = type;
    elements.resultName.textContent = result.name;
    elements.resultSlogan.textContent = result.slogan;
    elements.resultDescription.textContent = result.description;
    
    // 渲染特征标签
    elements.resultTraits.innerHTML = '';
    result.traits.forEach(trait => {
        const tag = document.createElement('span');
        tag.className = 'trait-tag';
        tag.textContent = trait;
        elements.resultTraits.appendChild(tag);
    });
    
    // 渲染趣味小特点
    elements.funFactsList.innerHTML = '';
    result.funFacts.forEach(fact => {
        const li = document.createElement('li');
        li.textContent = fact;
        elements.funFactsList.appendChild(li);
    });
    
    elements.careerList.textContent = result.careers;
    
    switchPage('result');
}

// 重新测试
function restartQuiz() {
    state.currentQuestion = 0;
    state.answers = {};
    switchPage('start');
}

// 初始化应用
initEventListeners();
