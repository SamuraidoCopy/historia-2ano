const studyTopics = {
  navegacoes: {
    label: 'Grandes Navegações',
    illustration: 'illustration-ship',
    cards: [
      {
        title: 'Chegada ao Brasil',
        text: 'Pedro Álvares Cabral chegou ao Brasil em 22 de abril de 1500, navegando com caravelas portuguesas.',
      },
      {
        title: 'Primeiros nomes',
        text: 'No começo, os portugueses chamaram o Brasil de Ilha de Vera Cruz. Depois, o nome mudou para Terra de Santa Cruz.',
      },
      {
        title: 'Por que navegar?',
        text: 'Muitos portugueses vieram porque queriam ensinar a religião católica, buscar riquezas e encontrar novas terras.',
      },
      {
        title: 'Mar Tenebroso',
        text: 'Alguns navegadores tinham medo do oceano. Eles chamavam o mar desconhecido de Mar Tenebroso.',
      },
    ],
  },
  instrumentos: {
    label: 'Vida no mar e instrumentos',
    illustration: 'illustration-compass',
    cards: [
      {
        title: 'Perigos da viagem',
        text: 'As viagens eram difíceis. Havia medo, tempestades, calmarias e doenças como o escorbuto.',
      },
      {
        title: 'Bússola',
        text: 'A bússola ajudava os navegadores a encontrar direções no mar.',
      },
      {
        title: 'Mapas e astrolábio',
        text: 'Mapas e astrolábio ajudavam a observar caminhos e posições durante a viagem.',
      },
      {
        title: 'Caravela',
        text: 'A caravela era uma embarcação usada em muitas viagens marítimas.',
      },
      {
        title: 'Cabotagem',
        text: 'Cabotagem é navegar perto da costa, sem perder a terra de vista.',
      },
      {
        title: 'Comida a bordo',
        text: 'Nos navios, a comida podia ser simples: biscoito duro, peixe salgado, água em barris, vinho e azeite.',
      },
    ],
  },
  indigenas: {
    label: 'Povos indígenas',
    illustration: 'illustration-people',
    cards: [
      {
        title: 'Quem vivia aqui?',
        text: 'Quando os portugueses chegaram, a terra que hoje é o Brasil já era habitada por muitos povos indígenas.',
      },
      {
        title: 'Tupis no litoral',
        text: 'A apostila destaca os Tupis, que habitavam o litoral e viviam em aldeias com malocas.',
      },
      {
        title: 'Modo de vida',
        text: 'Muitos grupos pescavam, caçavam, plantavam mandioca, produziam farinha e preparavam cauim.',
      },
      {
        title: 'Organização',
        text: 'Algumas aldeias tinham chefes chamados morubixabas ou tuxauas, e líderes religiosos chamados pajés.',
      },
      {
        title: 'Respeito',
        text: 'Cada povo indígena tem sua história, sua língua, seus costumes e seu jeito de viver. Devemos estudar com respeito.',
      },
    ],
  },
  hans: {
    label: 'História de Hans Staden',
    illustration: 'illustration-book',
    cards: [
      {
        title: 'Quem foi Hans Staden?',
        text: 'Hans Staden foi um alemão que veio ao Brasil e viveu uma experiência difícil com os Tupinambás.',
      },
      {
        title: 'Prisioneiro',
        text: 'Segundo a apostila, Hans Staden foi capturado, ficou preso por um tempo e depois conseguiu voltar para a Europa.',
      },
      {
        title: 'Trocas e costumes',
        text: 'Ele estranhou objetos e costumes que não conhecia, como cachimbos, flechas, redes, pinturas e trocas de trabalho por mercadorias.',
      },
      {
        title: 'Um livro conhecido',
        text: 'Depois de voltar para a Alemanha, Hans Staden registrou seus relatos em um livro que ficou conhecido na Europa.',
      },
    ],
  },
};

const sortingFacts = [
  { text: 'Ensinar a religião católica', group: 'motivos' },
  { text: 'Buscar riquezas', group: 'motivos' },
  { text: 'Encontrar novas terras', group: 'motivos' },
  { text: 'Bússola', group: 'instrumentos' },
  { text: 'Mapas', group: 'instrumentos' },
  { text: 'Astrolábio', group: 'instrumentos' },
  { text: 'Caravela', group: 'instrumentos' },
  { text: 'Cabotagem', group: 'instrumentos' },
  { text: 'Povos indígenas', group: 'pessoas' },
  { text: 'Pedro Álvares Cabral', group: 'pessoas' },
  { text: 'Hans Staden', group: 'pessoas' },
  { text: 'Pajés e morubixabas', group: 'pessoas' },
];

const quizQuestions = [
  {
    question: 'Quem chegou ao Brasil em 22 de abril de 1500?',
    options: [
      'Pedro Álvares Cabral',
      'Hans Staden',
      'Um pajé',
      'Um morubixaba',
    ],
    answer: 'Pedro Álvares Cabral',
  },
  {
    question: 'Qual foi um dos primeiros nomes dados ao Brasil?',
    options: ['Ilha de Vera Cruz', 'Ilha do Biscoito', 'Terra da Bússola', 'Mar Tenebroso'],
    answer: 'Ilha de Vera Cruz',
  },
  {
    question: 'O que era o Mar Tenebroso para muitos navegadores?',
    options: ['O mar desconhecido que causava medo', 'Uma aldeia indígena', 'Uma comida salgada', 'Um instrumento de mapa'],
    answer: 'O mar desconhecido que causava medo',
  },
  {
    question: 'Qual instrumento ajudava a encontrar direções no mar?',
    options: ['Bússola', 'Pincel', 'Tambor', 'Tesoura'],
    answer: 'Bússola',
  },
  {
    question: 'O que é cabotagem?',
    options: ['Navegar perto da costa', 'Dormir em rede', 'Plantar mandioca', 'Escrever um relato'],
    answer: 'Navegar perto da costa',
  },
  {
    question: 'Quem já vivia no Brasil antes da chegada dos portugueses?',
    options: ['Muitos povos indígenas', 'Somente viajantes alemães', 'Apenas marinheiros', 'Ninguém'],
    answer: 'Muitos povos indígenas',
  },
  {
    question: 'Segundo a apostila, que povo indígena habitava o litoral?',
    options: ['Tupis', 'Portugueses', 'Alemães', 'Marinheiros'],
    answer: 'Tupis',
  },
  {
    question: 'Como eram chamados alguns líderes religiosos indígenas?',
    options: ['Pajés', 'Caravelas', 'Bússolas', 'Mapas'],
    answer: 'Pajés',
  },
  {
    question: 'Quem foi Hans Staden?',
    options: [
      'Um alemão que escreveu relatos sobre sua experiência no Brasil',
      'O comandante das caravelas de 1500',
      'Um instrumento de navegação',
      'Um alimento dos navios',
    ],
    answer: 'Um alemão que escreveu relatos sobre sua experiência no Brasil',
  },
];

const groupTotals = sortingFacts.reduce((totals, fact) => {
  totals[fact.group] = (totals[fact.group] || 0) + 1;
  return totals;
}, {});

let activeTopic = 'navegacoes';
let activeCardIndex = 0;
let selectedFact = null;
let sortingCounts = { motivos: 0, instrumentos: 0, pessoas: 0 };
let currentQuestionIndex = 0;
let quizScore = 0;
let answeredCurrentQuestion = false;

const els = {
  app: document.getElementById('app'),
  calmToggle: document.getElementById('calm-toggle'),
  tabs: document.querySelectorAll('.tab'),
  routineSteps: document.querySelectorAll('.routine-step'),
  historyCard: document.getElementById('history-card'),
  cardIllustration: document.getElementById('card-illustration'),
  topicLabel: document.getElementById('topic-label'),
  cardTitle: document.getElementById('card-title'),
  cardText: document.getElementById('card-text'),
  repeatCard: document.getElementById('repeat-card'),
  prevCard: document.getElementById('prev-card'),
  nextCard: document.getElementById('next-card'),
  cardStrip: document.getElementById('card-strip'),
  factPool: document.getElementById('fact-pool'),
  dropZones: document.querySelectorAll('.drop-zone'),
  sortingFeedback: document.getElementById('sorting-feedback'),
  resetSorting: document.getElementById('reset-sorting'),
  quizProgressFill: document.getElementById('quiz-progress-fill'),
  questionCount: document.getElementById('question-count'),
  questionText: document.getElementById('question-text'),
  quizOptions: document.getElementById('quiz-options'),
  quizFeedback: document.getElementById('quiz-feedback'),
  nextQuestion: document.getElementById('next-question'),
  scoreLine: document.getElementById('score-line'),
  restartAll: document.getElementById('restart-all'),
};

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function updateRoutine(step) {
  els.routineSteps.forEach((item) => {
    item.classList.toggle('is-active', item.dataset.step === String(step));
  });
}

function renderCard() {
  const topic = studyTopics[activeTopic];
  const card = topic.cards[activeCardIndex];
  els.cardIllustration.className = `card-illustration ${topic.illustration}`;
  els.topicLabel.textContent = topic.label;
  els.cardTitle.textContent = card.title;
  els.cardText.textContent = card.text;
  renderCardStrip();
}

function renderCardStrip() {
  els.cardStrip.innerHTML = '';
  studyTopics[activeTopic].cards.forEach((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `mini-card${index === activeCardIndex ? ' is-current' : ''}`;
    button.textContent = card.title;
    button.addEventListener('click', () => {
      activeCardIndex = index;
      renderCard();
      updateRoutine(1);
    });
    els.cardStrip.appendChild(button);
  });
}

function setTopic(topicKey) {
  activeTopic = topicKey;
  activeCardIndex = 0;
  els.tabs.forEach((tab) => {
    const isSelected = tab.dataset.topic === topicKey;
    tab.classList.toggle('is-selected', isSelected);
    tab.setAttribute('aria-selected', String(isSelected));
  });
  renderCard();
}

function moveCard(direction) {
  const cards = studyTopics[activeTopic].cards;
  activeCardIndex = (activeCardIndex + direction + cards.length) % cards.length;
  renderCard();
  updateRoutine(1);
}

function repeatIdea() {
  els.historyCard?.focus();
  els.cardText.animate?.(
    [
      { backgroundColor: 'rgba(231, 161, 59, 0)' },
      { backgroundColor: 'rgba(231, 161, 59, 0.24)' },
      { backgroundColor: 'rgba(231, 161, 59, 0)' },
    ],
    { duration: 700 },
  );
}

function renderSortingGame() {
  selectedFact = null;
  sortingCounts = { motivos: 0, instrumentos: 0, pessoas: 0 };
  els.factPool.innerHTML = '';
  els.sortingFeedback.textContent = 'Escolha um cartão para começar.';
  els.sortingFeedback.className = 'feedback';

  Object.keys(groupTotals).forEach((group) => {
    document.getElementById(`count-${group}`).textContent = `0 / ${groupTotals[group]}`;
  });

  shuffle(sortingFacts).forEach((fact, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mini-card';
    button.dataset.index = String(index);
    button.dataset.group = fact.group;
    button.textContent = fact.text;
    button.addEventListener('click', () => {
      document.querySelectorAll('#fact-pool .mini-card').forEach((card) => card.classList.remove('is-selected'));
      selectedFact = { fact, button };
      button.classList.add('is-selected');
      els.dropZones.forEach((zone) => zone.classList.add('is-ready'));
      els.sortingFeedback.textContent = `Você escolheu: ${fact.text}. Agora escolha o grupo.`;
      els.sortingFeedback.className = 'feedback';
      updateRoutine(2);
    });
    els.factPool.appendChild(button);
  });
}

function classifySelected(targetGroup) {
  if (!selectedFact) {
    els.sortingFeedback.textContent = 'Primeiro escolha um cartão.';
    els.sortingFeedback.className = 'feedback is-error';
    return;
  }

  const { fact, button } = selectedFact;
  if (fact.group !== targetGroup) {
    els.sortingFeedback.textContent = 'Quase. Leia de novo e tente outro grupo.';
    els.sortingFeedback.className = 'feedback is-error';
    return;
  }

  sortingCounts[targetGroup] += 1;
  document.getElementById(`count-${targetGroup}`).textContent = `${sortingCounts[targetGroup]} / ${groupTotals[targetGroup]}`;
  button.classList.add('is-done');
  button.classList.remove('is-selected');
  button.disabled = true;
  selectedFact = null;
  els.dropZones.forEach((zone) => zone.classList.remove('is-ready'));
  els.sortingFeedback.textContent = 'Muito bem. Esse cartão está no grupo certo.';
  els.sortingFeedback.className = 'feedback is-success';

  const total = Object.values(sortingCounts).reduce((sum, count) => sum + count, 0);
  if (total === sortingFacts.length) {
    els.sortingFeedback.textContent = 'Parabéns! A matéria ficou organizada.';
    updateRoutine(3);
  }
}

function renderQuizQuestion() {
  const question = quizQuestions[currentQuestionIndex];
  answeredCurrentQuestion = false;
  els.nextQuestion.disabled = true;
  els.questionCount.textContent = `Pergunta ${currentQuestionIndex + 1} de ${quizQuestions.length}`;
  els.questionText.textContent = question.question;
  els.quizFeedback.textContent = 'Escolha uma resposta quando estiver pronta.';
  els.quizFeedback.className = 'feedback';
  els.quizOptions.innerHTML = '';
  els.quizProgressFill.style.width = `${(currentQuestionIndex / quizQuestions.length) * 100}%`;

  shuffle(question.options).forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.textContent = option;
    button.addEventListener('click', () => selectQuizAnswer(option, button));
    els.quizOptions.appendChild(button);
  });
}

function selectQuizAnswer(option, button) {
  const question = quizQuestions[currentQuestionIndex];
  if (answeredCurrentQuestion) {
    return;
  }

  button.classList.add('is-selected');

  if (option === question.answer) {
    answeredCurrentQuestion = true;
    quizScore += 1;
    button.classList.add('is-correct');
    els.quizFeedback.textContent = 'Isso mesmo. Você lembrou!';
    els.quizFeedback.className = 'feedback is-success';
    els.nextQuestion.disabled = false;
    document.querySelectorAll('.quiz-option').forEach((optionButton) => {
      optionButton.disabled = true;
    });
  } else {
    button.classList.add('is-wrong');
    button.disabled = true;
    els.quizFeedback.textContent = 'Boa tentativa. Tente outra resposta com calma.';
    els.quizFeedback.className = 'feedback is-error';
  }

  updateRoutine(3);
}

function goToNextQuestion() {
  currentQuestionIndex += 1;
  if (currentQuestionIndex >= quizQuestions.length) {
    finishQuiz();
    return;
  }

  renderQuizQuestion();
}

function finishQuiz() {
  els.quizProgressFill.style.width = '100%';
  els.questionCount.textContent = 'Quiz completo';
  els.questionText.textContent = 'Você terminou o quiz!';
  els.quizOptions.innerHTML = '';
  els.quizFeedback.textContent = 'Agora você pode comemorar ou estudar de novo.';
  els.quizFeedback.className = 'feedback is-success';
  els.nextQuestion.disabled = true;
  els.scoreLine.textContent = `Pontuação: ${quizScore} de ${quizQuestions.length}. O importante foi revisar com calma.`;
  updateRoutine(4);
  document.getElementById('certificate').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function restartAll() {
  activeTopic = 'navegacoes';
  activeCardIndex = 0;
  currentQuestionIndex = 0;
  quizScore = 0;
  setTopic(activeTopic);
  renderSortingGame();
  renderQuizQuestion();
  els.scoreLine.textContent = 'Complete o quiz para ver sua pontuação.';
  updateRoutine(1);
  document.getElementById('explore').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

els.calmToggle.addEventListener('click', () => {
  const isCalm = document.documentElement.classList.toggle('is-calm');
  els.calmToggle.setAttribute('aria-pressed', String(isCalm));
});

els.tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setTopic(tab.dataset.topic);
    updateRoutine(1);
  });
});

els.routineSteps.forEach((step) => {
  step.addEventListener('click', () => updateRoutine(step.dataset.step));
});

els.prevCard.addEventListener('click', () => moveCard(-1));
els.nextCard.addEventListener('click', () => moveCard(1));
els.repeatCard.addEventListener('click', repeatIdea);
els.resetSorting.addEventListener('click', renderSortingGame);
els.dropZones.forEach((zone) => {
  zone.addEventListener('click', () => classifySelected(zone.dataset.group));
});
els.nextQuestion.addEventListener('click', goToNextQuestion);
els.restartAll.addEventListener('click', restartAll);

renderCard();
renderSortingGame();
renderQuizQuestion();
