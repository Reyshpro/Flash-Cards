const questions = [
  { id: 1, question: "What is a variable in programming?" },
  { id: 2, question: "What does 'HTML' stand for?" },
  { id: 3, question: "What is the difference between '==' and '===' in JavaScript?" },
  { id: 4, question: "What is a function?" },
  { id: 5, question: "What is the purpose of CSS?" },
  { id: 6, question: "What is an array?" },
  { id: 7, question: "What is a loop used for?" },
  { id: 8, question: "What is the difference between 'let' and 'const' in JavaScript?" },
  { id: 9, question: "What does 'API' stand for?" },
  { id: 10, question: "What is an object in JavaScript?" },
  { id: 11, question: "What is a class in programming?" },
  { id: 12, question: "What is inheritance in OOP?" },
  { id: 13, question: "What is the difference between null and undefined in JavaScript?" },
  { id: 14, question: "What is a promise in JavaScript?" },
  { id: 15, question: "What is the difference between synchronous and asynchronous code?" },
  { id: 16, question: "What is recursion?" },
  { id: 17, question: "What is the difference between var, let, and const?" },
  { id: 18, question: "What is a callback function?" },
  { id: 19, question: "What is DOM in web development?" },
  { id: 20, question: "What is the difference between == and != operators in JavaScript?" }
];

const answers = [
  { id: 1, answer: "A variable is a named storage that holds data which can be changed during program execution." },
  { id: 2, answer: "HTML stands for HyperText Markup Language." },
  { id: 3, answer: "'==' checks for value equality, while '===' checks for both value and type equality." },
  { id: 4, answer: "A function is a reusable block of code that performs a specific task." },
  { id: 5, answer: "CSS is used to style and format the layout of web pages." },
  { id: 6, answer: "An array is a collection of elements stored in a single variable." },
  { id: 7, answer: "A loop is used to execute a block of code multiple times." },
  { id: 8, answer: "'let' allows reassignment, 'const' creates a constant that cannot be reassigned." },
  { id: 9, answer: "API stands for Application Programming Interface." },
  { id: 10, answer: "An object is a collection of key-value pairs representing properties and methods." },
  { id: 11, answer: "A class is a blueprint for creating objects with predefined properties and methods." },
  { id: 12, answer: "Inheritance allows a class to acquire properties and methods from another class." },
  { id: 13, answer: "Null represents no value, undefined represents a variable that has been declared but not assigned." },
  { id: 14, answer: "A promise is an object representing the eventual completion or failure of an asynchronous operation." },
  { id: 15, answer: "Synchronous code runs sequentially, asynchronous code can run without blocking the main thread." },
  { id: 16, answer: "Recursion is when a function calls itself to solve a problem." },
  { id: 17, answer: "'var' is function-scoped, 'let' and 'const' are block-scoped; 'const' cannot be reassigned." },
  { id: 18, answer: "A callback function is a function passed as an argument to another function to be executed later." },
  { id: 19, answer: "DOM (Document Object Model) is a representation of HTML elements that can be manipulated with JavaScript." },
  { id: 20, answer: "'==' checks for value equality, '!=' checks for value inequality (not equal)." }
];

let currentIndex = 0;
const previous = document.querySelector('.previous-btn');
const next = document.querySelector('.next-btn');
const showAnswer = document.querySelector('.show-answer');
const progressFill = document.querySelector('.progress-fill');
let solved = document.querySelector('.solved');
let solvedNum = 1;

const card = document.getElementById('card');
const front = document.getElementById('content-front');
const back = document.getElementById('content-back');

function loadQuestion(index) {
  front.innerHTML = `<p>${questions[index].question}</p>`;
  back.innerHTML = `<p>${answers[index].answer}</p>`;
}

// Initialize first question
document.addEventListener('DOMContentLoaded', () => {
  loadQuestion(currentIndex);
});

// Show answer button
showAnswer.addEventListener('click', () => {
  card.classList.toggle('flipped');
  showAnswer.textContent = card.classList.contains('flipped') ? "Show Question" : "Show Answer";
});

// Next / Previous buttons
function updateCard(direction) {
  card.classList.remove('flipped'); // reset flip
  card.classList.remove('animate-next', 'animate-prev');
  void card.offsetWidth; 
  card.classList.add(direction === 'next' ? 'animate-next' : 'animate-prev');

  loadQuestion(currentIndex);

  // Update progress
  progressFill.style.width = ((currentIndex + 1) / questions.length) * 100 + "%";
  solvedNum = currentIndex + 1;
  solved.innerHTML = `${solvedNum}`;
}

previous.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateCard('prev');
  }
});

next.addEventListener('click', () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    updateCard('next');
  }
});
