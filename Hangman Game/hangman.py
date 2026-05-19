import random

words = [
    "python",
    "apple",
    "house",
    "movie",
    "river"
]

MAX_INCORRECT = 6

def choose_word(word_list):
    return random.choice(word_list)


def display_progress(word, guessed_letters):
    display = ""
    for letter in word:
        if letter in guessed_letters:
            display += letter
        else:
            display += "_"
    return display


def play_hangman():
    word = choose_word(words)
    guessed_letters = []
    incorrect_guesses = 0

    print("Welcome to Hangman!")
    print(f"You have {MAX_INCORRECT} incorrect guesses.")

    while incorrect_guesses < MAX_INCORRECT:
        current_state = display_progress(word, guessed_letters)
        print("\nWord:", " ".join(current_state))
        print(f"Incorrect guesses left: {MAX_INCORRECT - incorrect_guesses}")

        guess = input("Guess a letter: ").strip().lower()
        if len(guess) != 1 or not guess.isalpha():
            print("Please enter a single letter.")
            continue

        if guess in guessed_letters:
            print(f"You already guessed '{guess}'. Try another letter.")
            continue

        guessed_letters.append(guess)

        if guess in word:
            print(f"Good job! '{guess}' is in the word.")
        else:
            incorrect_guesses += 1
            print(f"Sorry, '{guess}' is not in the word.")

        if all(letter in guessed_letters for letter in word):
            print("\nCongratulations! You guessed the word:", word)
            break

    else:
        print("\nGame over. You ran out of guesses.")
        print("The word was:", word)


if __name__ == "__main__":
    play_hangman()
