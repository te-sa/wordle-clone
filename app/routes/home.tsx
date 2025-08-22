import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <div>
    <WordRow word="Moist"/>
    <WordRow word="Ferly"/>
    <WordRow word="Crane"/>
    <WordRow word="Ruins"/>
  </div>;
}

const colors: Record<string,string> = {
  correct: 'bg-[#6aaa64]',
  present: 'bg-[#c9b458]',
  absent: 'bg-[#787c7e]',
  empty: 'bg-[#000000]',
}

export function LetterSquare({letter, status = "empty"} : { letter: string, status?: "correct" | "present" | "absent" | "empty" }) {
  const bgColor = colors[status];

  return <div className={`w-[62px] h-[62px] border border-[#d3d6da] flex items-center justify-center m-1 ${bgColor}`}>
    <p className="text-white text-4xl">{letter}</p>
  </div>
}

export function WordRow({word} : {word: string}) {
  return <div className="flex">
    {
      word.split('').map(letter =>
        <LetterSquare letter={letter.toUpperCase()} status="correct"/>
      )
    }
  </div>
}
