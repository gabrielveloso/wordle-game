import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('game');

  nextPosition = 0;
  wordCounter = 0;
  allTypedLettersSoFar: { letter: string; color: string }[] = [];
  idx = 0;

  finalWord: string = 'grass'; //definir palavra final do wordle

  numberOfLetters: number = 5; //definir número de letras

  //funcao para setar letra no div
  setLetter(wordIndex: number, letterIndex: number, letterTyped: string): void {
    if (letterIndex < this.numberOfLetters) {
      const letterDiv = document.getElementById(`letter-${wordIndex}-${letterIndex}`);
      if (letterDiv) {
        letterDiv.textContent = letterTyped;
      }
      this.nextPosition = letterIndex + 1;
    }
  }

  checkColorLetters(wordIndex: number): void {
    for (let i = 0; i < this.numberOfLetters; i++) {
      const letterDiv = document.getElementById(`letter-${wordIndex}-${i}`);
      if (letterDiv) {
        const letter = letterDiv.textContent || '';
        if (letter === this.finalWord[i]) {
          letterDiv.style.backgroundColor = 'green';
        } else if (this.finalWord.includes(letter)) {
          letterDiv.style.backgroundColor = 'yellow';
        } else {
          letterDiv.style.backgroundColor = 'gray';
        }

        const keyDiv = document.getElementById(`key-${letterDiv!.textContent}`);
        if (keyDiv && keyDiv.style.backgroundColor !== 'green') {
          keyDiv.style.backgroundColor = letterDiv.style.backgroundColor;
        }
      }
    }
  }

  // funcao para obter letra do teclado on keydown
  typeLetter(event: KeyboardEvent): void {
    const letter = event.key;
    if (/^[a-zA-Z]$/.test(letter) && this.nextPosition < this.numberOfLetters) {
      this.setLetter(this.wordCounter, this.nextPosition, letter.toLowerCase());
    } else {
      if (event.key === 'Enter' && this.nextPosition === this.numberOfLetters) {
        this.wordCounter++;
        this.nextPosition = 0;
      }
    }

    this.checkColorLetters(this.wordCounter - 1);
  }
}
