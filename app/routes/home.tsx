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

export function LetterSquare({letter} : { letter: string}) {
  return <div className="w-[50px] h-[50px] border border-gray-700 flex items-center justify-center">
    <p>{letter}</p>
  </div>
}

export function WordRow({word} : {word: string}) {
  return <div className="flex">
    {
      word.split('').map(letter =>
        <LetterSquare letter={letter.toUpperCase()}/>
      )
    }
  </div>
}