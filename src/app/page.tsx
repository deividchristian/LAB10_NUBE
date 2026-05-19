import { CharacterResponse } from "../types/rickandmorty";
import SearchCharacters from "../components/SearchCharacters";

async function getCharacters(): Promise<CharacterResponse> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache", 
  });
  if (!res.ok) throw new Error("Error saltando de dimensión");
  return res.json();
}

export default async function HomePage() {
  const data = await getCharacters();
  const initialCharacters = data.results;

  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col items-center justify-center mb-12">
          <h1 className="text-6xl md:text-8xl font-bold rm-title mb-2 text-center tracking-wider">
            PORTAL D-97
          </h1>
          <p className="text-gray-300 font-semibold tracking-widest uppercase text-sm md:text-base">
            Base de Datos Oficial
          </p>
        </header>

        <SearchCharacters initialCharacters={initialCharacters} />
      </div>
    </main>
  );
}