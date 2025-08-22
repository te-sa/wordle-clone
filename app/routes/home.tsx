import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/home";
import { useLoaderData } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Wordle" },
    { name: "description", content: "Welcome to my own Wordle implementation!" },
  ];
}

export async function loader() {
  const response = await fetch("http://localhost:5173/valid-words.txt");
  const text = await response.text();
  const lines = text.split('\n').map(line => line.trim()).filter(line => line).sort();
  return lines;
}

const targetWord = "hello";

const DELETE_KEY = "Backspace";
const SUBMIT_KEY = "Enter"

export type LetterStatus = "correct" | "present" | "absent";

export default function Home() {
  const wordBank = useLoaderData();

  const [words, setWords] = useState<string[][]>(Array.from({length: 5}, () => Array(5).fill("")));
  const [positionOfCurrentWord, setPositionOfCurrentWord] = useState(0);

  const [letterStatusMap, setLetterStatusMap] = useState<Map<string, LetterStatus>>(new Map());

  const currentWordPointer = useRef(0);
  const currentLetterPointer = useRef(0);
  const currentWord = useRef("");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isLetter = /^[a-z]$/i.test(event.key);
      const wordIdx = currentWordPointer.current;
      const letterIdx = currentLetterPointer.current;

      if (isLetter && letterIdx < 5) {
        const inputLetter = event.key.toLowerCase();
        setWords(prev => {
          let newWords = prev.map(row => [...row]);
          newWords[wordIdx][letterIdx] = inputLetter;
          return newWords;
        })
        currentWord.current += inputLetter;
        currentLetterPointer.current = currentLetterPointer.current + 1;
      } else if (event.key === SUBMIT_KEY) {
        if (letterIdx === 5) {
          if (wordBank.includes(currentWord.current)) {
            const submittedWord = currentWord.current;
            setLetterStatusMap(prev => {
              const newLetterStatusMap = new Map(prev)
              for (let i = 0; i < submittedWord.length; i++) {
                newLetterStatusMap.set(submittedWord[i], determineLetterStatus(submittedWord[i], targetWord[i], targetWord))
              }
              return newLetterStatusMap;
            });
            currentWordPointer.current++;
            currentLetterPointer.current = 0;
            currentWord.current = "";
            setPositionOfCurrentWord(prev => prev + 1);
          } else {
            window.alert("Not in word list");
          }
        } else {
          window.alert("Not enough letters");
        }
      } else if (event.key === DELETE_KEY && letterIdx > 0) {
        setWords(prev => {
          let newWords = prev.map(row => [...row]);
          newWords[wordIdx][letterIdx - 1] = "";
          return newWords;
        })
        currentWord.current = currentWord.current.slice(0, -1);
        currentLetterPointer.current--;
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    }
  }, [])

  return <div className="flex flex-col items-center gap-[62px]">
    <WordleBoard words={words} positionOfCurrentWord={positionOfCurrentWord} />
    <KeyBoard letterStatusMap={letterStatusMap} />
  </div>
}

function determineLetterStatus(letter: string, correctLetter: string, correctWord: string): LetterStatus  {
    if (letter === correctLetter) {
      return 'correct'
    } else if (correctWord.includes(letter)) {
      return 'present'
    } else {
      return 'absent';
    }
}

export function WordleBoard({ words, positionOfCurrentWord } : { words: string[][], positionOfCurrentWord: number }) {
  return <div className="grid grid-cols-5">
    {words.map((word, i) => 
      word.map((letter, j) => {
        let status = i < positionOfCurrentWord ? determineLetterStatus(letter, targetWord[j], targetWord) : undefined;
        return <LetterSquare key={i + "" + j} letter={letter} status={status}/>
      }
      )
    )}
  </div>;
}

const keysRow1 = 'qwertyuiop'
const keysRow2 = 'asdfghjkl'
const keysRow3 = 'zxcvbnm'

export function KeyBoard({ letterStatusMap } : { letterStatusMap: Map<string, LetterStatus> }) {
  return <div className="flex flex-col items-center gap-1.5 w-[484px] h-[200px]">
    <KeyRow keys={keysRow1} letterStatusMap={letterStatusMap} />
    <KeyRow keys={keysRow2} letterStatusMap={letterStatusMap} />
    <LastKeyRow keys={keysRow3} letterStatusMap={letterStatusMap} />
  </div>;
}

export function KeyRow({ keys, letterStatusMap } : { keys: string, letterStatusMap: Map<string, LetterStatus> }) {
  return <div className="flex gap-1.5">
    {
      keys.split('').map(key =>
        <Key key={key} symbol={key} status={letterStatusMap.get(key)} />
      )
    }
  </div>
}

export function LastKeyRow({ keys, letterStatusMap } : { keys: string, letterStatusMap: Map<string, LetterStatus> }) {
  return <div className="flex gap-1.5">
    <EnterKey />
    {
      keys.split('').map(key =>
        <Key key={key} symbol={key} status={letterStatusMap.get(key)} />
      )
    }
    <DeleteKey />
  </div>
}

export function DeleteKey() {
  return <div className="bg-[#d3d6da] rounded-md">
      <button className="text-3xl h-[58px] w-[66px]" onClick={() => dispatchEvent(new KeyboardEvent('keydown', {'key': DELETE_KEY}))}>⌫</button>
    </div>
}

export function EnterKey() {
  return <div className="bg-[#d3d6da] rounded-md">
      <button className="text-sm font-bold h-[58px] w-[66px]" onClick={() => dispatchEvent(new KeyboardEvent('keydown', {'key': SUBMIT_KEY}))}>ENTER</button>
    </div>
}

export function Key({ symbol, status } : { symbol: string, status?: LetterStatus }) {
  const bgColor = status ? colors[status] : 'bg-[#d3d6da]';

  return <div className={`rounded-md ${bgColor} ${status ? 'text-white' : 'text-black'}`}>
      <button className="text-3xl w-[43px] h-[58px]" onClick={() => dispatchEvent(new KeyboardEvent('keydown', {'key': symbol}))}>
        {symbol}
      </button>
    </div>
}

const colors: Record<string,string> = {
  correct: 'bg-[#6aaa64]',
  present: 'bg-[#c9b458]',
  absent: 'bg-[#787c7e]',
}

export function LetterSquare({letter, status } : { letter?: string, status?: LetterStatus }) {
  const bgColor = status ? colors[status] : undefined;

  return <div className={`w-[62px] h-[62px] flex items-center justify-center m-1 ${bgColor ? bgColor : 'border-2 border-[#d3d6da] bg-[#FFFFFF]'}`}>
    {letter && <p className={`${status ? 'text-white' : 'text-black'} text-4xl`}>{letter.toUpperCase()}</p>}
  </div>
}
