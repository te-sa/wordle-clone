import { useEffect } from "react";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      console.log(event.key);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    }
  }, [])
  return <div className="flex flex-col items-center gap-[62px]">
    <WordleBoard/>
    <KeyBoard />
  </div>
}

export function WordleBoard() {
  return <div className="grid grid-cols-5">
    {Array.from({ length: 25 }).map(idx =>
      <LetterSquare/>
    )}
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
        <Key symbol={key} />
      )
    }
  </div>
}

export function LastKeyRow({ keys } : { keys: string}) {
  return <div className="flex gap-1.5">
    <EnterKey />
    {
      keys.split('').map(key =>
        <Key symbol={key} />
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
  empty: 'bg-[#FFFFFF]',
}

export function LetterSquare({letter, status = "empty"} : { letter?: string, status?: "correct" | "present" | "absent" | "empty" }) {
  const bgColor = colors[status];

  return <div className={`w-[62px] h-[62px] border border-[#d3d6da] flex items-center justify-center m-1 ${bgColor}`}>
    {letter && <p className="text-white text-4xl">{letter}</p>}
  </div>
}
