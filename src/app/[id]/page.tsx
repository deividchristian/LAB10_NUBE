import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Character, CharacterResponse } from "../../types/rickandmorty";

interface CharacterPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 },
  });

  if (!res.ok) notFound();
  return res.json();
}

export async function generateStaticParams() {
  try {
    const res = await fetch("https://rickandmortyapi.com/api/character");
    if (!res.ok) return []; 
    
    const data: CharacterResponse = await res.json();
    return data.results.map((character) => ({
      id: character.id.toString(),
    }));
  } catch (error) {

    return [];
  }
}

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-700">
        
        <div className="bg-gradient-to-r from-green-600 to-blue-600 p-8 flex flex-col items-center">
          <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-gray-900 shadow-xl mb-4 bg-gray-800">
            <Image
              src={character.image}
              alt={character.name}
              fill
              className="object-cover"
              priority={true}
              sizes="(max-width: 768px) 100vw, 200px"
              unoptimized={true}
            />
          </div>
          <h1 className="text-5xl font-bold text-white capitalize text-center drop-shadow-md">
            {character.name}
          </h1>
          <div className="flex gap-4 mt-4">
            <span className={`px-4 py-1 rounded-full text-sm font-bold ${character.status === 'Alive' ? 'bg-green-500 text-gray-900' : character.status === 'Dead' ? 'bg-red-500 text-white' : 'bg-gray-500 text-white'}`}>
              {character.status}
            </span>
            <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold">
              {character.species}
            </span>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-green-400 mb-2">Información Básica</h3>
              <div className="bg-gray-900 p-4 rounded-xl border border-gray-700 space-y-2">
                <p><strong className="text-gray-400">Género:</strong> {character.gender}</p>
                <p><strong className="text-gray-400">Tipo:</strong> {character.type || "Desconocido"}</p>
                <p><strong className="text-gray-400">ID:</strong> #{character.id}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-green-400 mb-2">Ubicaciones</h3>
              <div className="bg-gray-900 p-4 rounded-xl border border-gray-700 space-y-2">
                <p><strong className="text-gray-400">Origen:</strong> {character.origin.name}</p>
                <p><strong className="text-gray-400">Visto por última vez:</strong> {character.location.name}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-green-400 mb-2">Datos Adicionales</h3>
            <div className="bg-gray-900 p-4 rounded-xl border border-gray-700 space-y-2 flex flex-col md:flex-row justify-between">
              <p><strong className="text-gray-400">Apariciones en episodios:</strong> {character.episode.length}</p>
              <p><strong className="text-gray-400">Creado en la DB:</strong> {new Date(character.created).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-800 border-t border-gray-700 flex justify-center">
          <Link
            href="/"
            className="bg-green-500 hover:bg-green-400 text-gray-900 font-bold py-3 px-8 rounded-full transition-colors shadow-lg"
          >
            ← Volver al Buscador
          </Link>
        </div>
      </div>
    </div>
  );
}