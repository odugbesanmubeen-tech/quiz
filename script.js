const quizData = {
  "Mathematics": [
    { q: "Solve for x: 3x - 7 = 14", options: ["5", "7", "21", "3"], ans: 1 },
    { q: "What is the value of π (pi) to two decimal places?", options: ["3.12", "3.14", "3.16", "3.18"], ans: 1 },
    { q: "What is the area of a triangle with base 10cm and height 6cm?", options: ["60 cm²", "30 cm²", "16 cm²", "36 cm²"], ans: 1 },
    { q: "Simplify: 2³ × 2²", options: ["16", "32", "64", "10"], ans: 1 },
    { q: "The sum of angles in a quadrilateral is:", options: ["180°", "270°", "360°", "90°"], ans: 2 }
  ],
  "English Language": [
    { q: "Choose the word nearest in meaning to 'Benevolent':", options: ["Cruel", "Kind", "Selfish", "Angry"], ans: 1 },
    { q: "Identify the figure of speech: 'The wind whispered through the trees.'", options: ["Simile", "Metaphor", "Personification", "Hyperbole"], ans: 2 },
    { q: "Neither the teacher nor the students ___ present yesterday.", options: ["was", "were", "is", "are"], ans: 1 },
    { q: "Which of these is a correct spelling?", options: ["Accomodation", "Accommodation", "Acommodation", "Accomodasion"], ans: 1 },
    { q: "A word that modifies a verb, adjective, or another adverb is a/an:", options: ["Noun", "Preposition", "Adverb", "Conjunction"], ans: 2 }
  ],
  "Biology": [
    { q: "Which organelle is known as the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondrion", "Chloroplast"], ans: 2 },
    { q: "What gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], ans: 2 },
    { q: "Which blood cells help the body fight infections?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], ans: 1 },
    { q: "What is the basic functional unit of the kidney?", options: ["Neuron", "Nephron", "Alveolus", "Villus"], ans: 1 },
    { q: "Which vitamin is produced when human skin is exposed to sunlight?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], ans: 3 }
  ],
  "Chemistry": [
    { q: "What is the chemical symbol for Sodium?", options: ["So", "Sd", "Na", "S"], ans: 2 },
    { q: "What is the pH value of pure neutral water at 25°C?", options: ["0", "5", "7", "14"], ans: 2 },
    { q: "Which gas turns limewater milky?", options: ["Oxygen", "Carbon(IV) oxide", "Hydrogen", "Chlorine"], ans: 1 },
    { q: "Atoms of the same element with different mass numbers are called:", options: ["Isomers", "Isotopes", "Allotropes", "Polymers"], ans: 1 },
    { q: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"], ans: 2 }
  ],
  "Physics": [
    { q: "What is the SI unit of Force?", options: ["Joule", "Watt", "Newton", "Pascal"], ans: 2 },
    { q: "Which instrument is used to measure electric current?", options: ["Voltmeter", "Ammeter", "Barometer", "Thermometer"], ans: 1 },
    { q: "Energy possessed by a body due to its motion is called:", options: ["Potential energy", "Kinetic energy", "Chemical energy", "Thermal energy"], ans: 1 },
    { q: "What is the speed of light in a vacuum?", options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10⁵ m/s", "3 × 10¹⁰ m/s"], ans: 1 },
    { q: "Which law states that extension is proportional to applied force?", options: ["Ohm's Law", "Boyle's Law", "Hooke's Law", "Newton's First Law"], ans: 2 }
  ],
  "Economics": [
    { q: "The basic economic problem of all societies is:", options: ["Inflation", "Scarcity", "Unemployment", "Taxation"], ans: 1 },
    { q: "The next best alternative forgone when a choice is made is:", options: ["Scale of preference", "Opportunity cost", "Marginal utility", "Fixed cost"], ans: 1 },
    { q: "When demand exceeds supply, price tends to:", options: ["Fall", "Remain constant", "Rise", "Disappear"], ans: 2 },
    { q: "Which of these is a reward for Capital?", options: ["Rent", "Wages", "Interest", "Profit"], ans: 2 },
    { q: "A market structure with only one seller is called a:", options: ["Oligopoly", "Monopoly", "Perfect competition", "Duopoly"], ans: 1 }
  ],
  "Government": [
    { q: "A system of government by the people for the people is:", options: ["Monarchy", "Oligarchy", "Democracy", "Autocracy"], ans: 2 },
    { q: "The arm of government responsible for making laws is the:", options: ["Executive", "Judiciary", "Legislature", "Civil Service"], ans: 2 },
    { q: "The principle of separation of powers was popularized by:", options: ["Karl Marx", "Montesquieu", "Aristotle", "Plato"], ans: 1 },
    { q: "A constitution that cannot be easily amended is described as:", options: ["Flexible", "Unwritten", "Rigid", "Federal"], ans: 2 },
    { q: "The power of the court to declare a law unconstitutional is:", options: ["Veto power", "Judicial review", "Impeachment", "Prerogative"], ans: 1 }
  ],
  "Literature-in-English": [
    { q: "A poem of fourteen lines is called a:", options: ["Ballad", "Sonnet", "Elegy", "Ode"], ans: 1 },
    { q: "The central character in a literary work is the:", options: ["Antagonist", "Protagonist", "Narrator", "Foil"], ans: 1 },
    { q: "A play that ends in sorrow or death of the hero is a:", options: ["Comedy", "Farce", "Tragedy", "Satire"], ans: 2 },
    { q: "Repetition of initial consonant sounds in a line of poetry is:", options: ["Assonance", "Alliteration", "Onomatopoeia", "Rhyme"], ans: 1 },
    { q: "The time and place in which a story occurs is its:", options: ["Plot", "Theme", "Setting", "Climax"], ans: 2 }
  ],
  "Geography": [
    { q: "The imaginary line dividing the Earth into Northern and Southern Hemispheres is the:", options: ["Prime Meridian", "Tropic of Cancer", "Equator", "International Date Line"], ans: 2 },
    { q: "Rocks formed from cooled molten magma are called:", options: ["Sedimentary", "Metamorphic", "Igneous", "Limestone"], ans: 2 },
    { q: "Which instrument is used to measure atmospheric pressure?", options: ["Hygrometer", "Anemometer", "Barometer", "Rain gauge"], ans: 2 },
    { q: "The largest continent in the world by land area is:", options: ["Africa", "North America", "Asia", "Europe"], ans: 2 },
    { q: "Rotation of the Earth on its axis causes:", options: ["Seasons", "Day and night", "Eclipses", "Tides"], ans: 1 }
  ],
  "Agricultural Science": [
    { q: "The best soil type for general crop production is:", options: ["Sandy soil", "Clay soil", "Loamy soil", "Silt"], ans: 2 },
    { q: "Crops grown primarily to be sold for profit are called:", options: ["Food crops", "Cash crops", "Cover crops", "Forage crops"], ans: 1 },
    { q: "Which nutrient is essential for leafy green growth in plants?", options: ["Potassium", "Phosphorus", "Nitrogen", "Calcium"], ans: 2 },
    { q: "The removal of topsoil by wind or water is known as:", options: ["Leaching", "Erosion", "Mulching", "Irrigation"], ans: 1 },
    { q: "Rearing of bees for honey production is called:", options: ["Aquaculture", "Apiculture", "Horticulture", "Silviculture"], ans: 1 }
  ],
  "Civic Education": [
    { q: "The quality of being honest and having strong moral principles is:", options: ["Apathy", "Integrity", "Nepotism", "Tribalism"], ans: 1 },
    { q: "Which of these is a fundamental human right?", options: ["Right to life", "Right to tax evasion", "Right to vandalize", "Right to trespass"], ans: 0 },
    { q: "Lack of interest in political activities is called:", options: ["Political culture", "Political apathy", "Civil disobedience", "Nationalism"], ans: 1 },
    { q: "The green color in the Nigerian flag represents:", options: ["Peace", "Agriculture and natural wealth", "Unity", "Strength"], ans: 1 },
    { q: "Traffic lights showing Amber (Yellow) instruct drivers to:", options: ["Stop immediately", "Go fast", "Get ready / slow down", "Reverse"], ans: 2 }
  ],
  "ICT / Computer Studies": [
    { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], ans: 0 },
    { q: "Which of the following is an input device?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], ans: 2 },
    { q: "Temporary memory that loses its data when power is turned off is:", options: ["ROM", "Hard Disk", "RAM", "Flash Drive"], ans: 2 },
    { q: "HTML is primarily used to:", options: ["Style web pages", "Structure web pages", "Manage databases", "Compile C++ code"], ans: 1 },
    { q: "1 Gigabyte (GB) is approximately equal to:", options: ["1024 Bytes", "1024 Kilobytes", "1024 Megabytes", "1024 Terabytes"], ans: 2 }
  ]
};

const welcomeSec = document.getElementById("w");
const quizSec = document.getElementById("q");
const resultSec = document.getElementById("r");
const categorySelect = document.getElementById("c");
const startBtn = document.getElementById("st");
const restartBtn = document.getElementById("re");
const progressText = document.getElementById("pg");
const scoreText = document.getElementById("sc");
const timerText = document.getElementById("tm");
const progressBar = document.getElementById("bar");
const questionText = document.getElementById("qt");
const optionsDiv = document.getElementById("op");
const resultTitle = document.getElementById("rs");
const resultMsg = document.getElementById("msg");
const resultEmoji = document.getElementById("emoji");

const TIME_PER_QUESTION = 15;

let currentQuestions = [];
let currentIndex = 0;
let currentCorrect = 0; // index of the correct button after options are shuffled
let score = 0;
let timer = null;
let timeLeft = TIME_PER_QUESTION;

// Fisher-Yates shuffle (returns a new array)
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

Object.keys(quizData).forEach(subject => {
  const opt = document.createElement("option");
  opt.value = subject;
  opt.textContent = subject;
  categorySelect.appendChild(opt);
});

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", () => {
  clearInterval(timer);
  progressBar.style.width = "0%";
  resultSec.hidden = true;
  welcomeSec.hidden = false;
});

function startQuiz() {
  const selectedSubject = categorySelect.value;
  currentQuestions = shuffle(quizData[selectedSubject]);
  currentIndex = 0;
  score = 0;
  scoreText.textContent = score;

  welcomeSec.hidden = true;
  resultSec.hidden = true;
  quizSec.hidden = false;
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = TIME_PER_QUESTION;
  timerText.textContent = timeLeft;

  const qObj = currentQuestions[currentIndex];
  const total = currentQuestions.length;

  progressText.textContent = `Question ${currentIndex + 1}/${total}`;
  progressBar.style.width = `${(currentIndex / total) * 100}%`;
  questionText.textContent = qObj.q;
  optionsDiv.innerHTML = "";

  // Shuffle options but remember which one is correct
  const shuffled = shuffle(
    qObj.options.map((text, i) => ({ text, correct: i === qObj.ans }))
  );
  currentCorrect = shuffled.findIndex(o => o.correct);

  shuffled.forEach((o, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = o.text;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    optionsDiv.appendChild(btn);
  });

  timer = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      handleTimeout();
    }
  }, 1000);
}

function handleAnswer(selectedIndex, selectedBtn) {
  clearInterval(timer);
  const allBtns = optionsDiv.querySelectorAll(".option-btn");
  allBtns.forEach(btn => (btn.disabled = true));

  if (selectedIndex === currentCorrect) {
    selectedBtn.classList.add("correct");
    score++;
    scoreText.textContent = score;
  } else {
    selectedBtn.classList.add("wrong");
    allBtns[currentCorrect].classList.add("correct");
  }
  setTimeout(nextStep, 1100);
}

function handleTimeout() {
  const allBtns = optionsDiv.querySelectorAll(".option-btn");
  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === currentCorrect) btn.classList.add("correct");
  });
  setTimeout(nextStep, 1100);
}

function nextStep() {
  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  progressBar.style.width = "100%";
  quizSec.hidden = true;
  resultSec.hidden = false;

  const total = currentQuestions.length;
  const percent = Math.round((score / total) * 100);
  resultTitle.textContent = `You scored ${score} out of ${total} (${percent}%)`;

  if (percent >= 80) {
    resultEmoji.textContent = "🏆";
    resultMsg.textContent = "Excellent work! You've mastered this subject.";
  } else if (percent >= 50) {
    resultEmoji.textContent = "👍";
    resultMsg.textContent = "Good effort! A little more revision and you'll ace it.";
  } else {
    resultEmoji.textContent = "📚";
    resultMsg.textContent = "Keep studying and try again!";
  }
}