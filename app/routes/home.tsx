import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const [words, setWords] = useState<string[]>(["", "", "", "", ""]);
  const currentWordPointer = useRef(0);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isLetter = /^[a-z]$/i.test(event.key);
      if (isLetter) {
        setWords(prev => 
          prev.map((word, idx) => 
            idx === currentWordPointer.current && word.length < 5 ? word + event.key : word
          )
        )
      } else if (event.key === "Enter") {
        currentWordPointer.current++;
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    }
  }, [])

  // console.log(words);
  // console.log(currentWordPointer.current)
  // console.log(words[currentWordPointer.current])

  return <div className="flex flex-col items-center gap-[62px]">
    <WordleBoard currentWord={words[currentWordPointer.current]} submittedWords={words.slice(0,-1)} />
    <KeyBoard />
  </div>
}

export function WordleBoard({ currentWord, submittedWords } : { currentWord: string, submittedWords: string[] }) {
  console.log("currentWord: " + currentWord);
  console.log("submittedWords: " + submittedWords);

  return <div className="grid grid-cols-5">
    {Array.from({ length: 25 }, ((_, idx) =>
      <LetterSquare key={idx} />
    ))}
  </div>;
}

const keysRow1 = 'QWERTYUIOP'
const keysRow2 = 'ASDFGHJKL'
const keysRow3 = 'ZXCVBNM'

export function KeyBoard() {
  return <div className="flex flex-col items-center gap-1.5 w-[484px] h-[200px]">
    <KeyRow keys={keysRow1} />
    <KeyRow keys={keysRow2} />
    <LastKeyRow keys={keysRow3} />
  </div>;
}

export function KeyRow({ keys } : { keys: string}) {
  return <div className="flex gap-1.5">
      {
      keys.split('').map(key =>
        <Key key={key} symbol={key} />
      )
    }
  </div>
}

export function LastKeyRow({ keys } : { keys: string}) {
  return <div className="flex gap-1.5">
    <EnterKey />
    {
      keys.split('').map(key =>
        <Key key={key} symbol={key} />
      )
    }
    <DeleteKey />
  </div>
}

export function EnterKey() {
  return <div className="bg-[#d3d6da] rounded-md">
      <button className="text-3xl h-[58px] px-1">ENTER</button>
    </div>
}

export function DeleteKey() {
  return <div className="bg-[#d3d6da] rounded-md">
      <button className="text-3xl h-[58px] px-1">DELETE</button>
    </div>
}

export function Key({ symbol }:{ symbol: string }) {
  return <div className="bg-[#d3d6da] rounded-md">
      <button className="text-3xl w-[43px] h-[58px]">{symbol}</button>
    </div>
}

const colors: Record<string,string> = {
  correct: 'bg-[#6aaa64]',
  present: 'bg-[#c9b458]',
  absent: 'bg-[#787c7e]',
}

export function LetterSquare({letter, status } : { letter?: string, status?: "correct" | "present" | "absent" }) {
  const bgColor = status ? colors[status] : 'bg-[#FFFFFF]';

  return <div className={`w-[62px] h-[62px] border border-[#d3d6da] flex items-center justify-center m-1 ${bgColor}`}>
    {letter && <p className={`${status ? 'text-white' : 'text-black'} text-4xl`}>{letter.toUpperCase()}</p>}
  </div>
}
