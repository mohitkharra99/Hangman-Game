const words = ["python", "apple", "house", "movie", "river"];
const maxIncorrectGuesses = 6;

const wordDisplay = document.getElementById('word-display');
const messageText = document.getElementById('message');
const remainingText = document.getElementById('remaining');
const guessedText = document.getElementById('guessed');
const letterInput = document.getElementById('letter-input');
const guessButton = document.getElementById('guess-button');
const resetButton = document.getElementById('reset-button');

let secretWord = '';
let guessedLetters = [];
let incorrectGuesses = 0;

function chooseWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function getDisplayWord() {
  return secretWord
    .split('')
    .map(letter => (guessedLetters.includes(letter) ? letter : '_'))
    .join(' ');
}

function updateBoard() {
  wordDisplay.textContent = getDisplayWord();
  remainingText.textContent = maxIncorrectGuesses - incorrectGuesses;
  guessedText.textContent = guessedLetters.length ? guessedLetters.join(', ') : 'None';
}

function showMessage(text, isError = false) {
  messageText.textContent = text;
  messageText.style.color = isError ? '#b00020' : '#222';
}

function checkWin() {
  return secretWord.split('').every(letter => guessedLetters.includes(letter));
}

function handleGuess() {
  const guess = letterInput.value.trim().toLowerCase();
  letterInput.value = '';

  if (!guess || guess.length !== 1 || !/[a-z]/.test(guess)) {
    showMessage('Please enter a single letter.', true);
    return;
  }

  if (guessedLetters.includes(guess)) {
    showMessage(`You already guessed '${guess}'.`, true);
    return;
  }

  guessedLetters.push(guess);

  if (secretWord.includes(guess)) {
    showMessage(`Good job! '${guess}' is in the word.`);
  } else {
    incorrectGuesses += 1;
    showMessage(`Sorry, '${guess}' is not in the word.`, true);
  }

  updateBoard();

  if (checkWin()) {
    showMessage(`Congratulations! You guessed the word: ${secretWord}`);
    guessButton.disabled = true;
    letterInput.disabled = true;
  } else if (incorrectGuesses >= maxIncorrectGuesses) {
    showMessage(`Game over. The word was: ${secretWord}`, true);
    wordDisplay.textContent = secretWord.split('').join(' ');
    guessButton.disabled = true;
    letterInput.disabled = true;
  }
}

function resetGame() {
  secretWord = chooseWord();
  guessedLetters = [];
  incorrectGuesses = 0;
  guessButton.disabled = false;
  letterInput.disabled = false;
  showMessage('Guess a letter to start.');
  updateBoard();
  letterInput.focus();
}

guessButton.addEventListener('click', handleGuess);
letterInput.addEventListener('keyup', event => {
  if (event.key === 'Enter') {
    handleGuess();
  }
});
resetButton.addEventListener('click', resetGame);

resetGame();
