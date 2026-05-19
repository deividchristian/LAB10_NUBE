"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Character } from "../types/rickandmorty";

export default function SearchCharacters({ initialCharacters }: { initialCharacters: Character[] }) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [results, setResults] = useState<Character[]>(initialCharacters);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!name && !status) {
      setResults(initialCharacters);
      return;
    }

    const fetchFiltered = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams({ name, status }).toString();
        const res = await fetch(`https://rickandmortyapi.com/api/character/?${query}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data.results);
        } else {
          setResults([]);
        }
      } catch (error) {
        // Silenciamos el error para que la pantalla de Next.js no "explote" 
        // si la API nos bloquea temporalmente por exceso de peticiones.
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceFetch = setTimeout(fetchFiltered, 400);
    return () => clearTimeout(debounceFetch);
  }, [name, status, initialCharacters]);

  return (
    <div>
      {/* Buscador Profesional */}
      <div className="bg-[#202329] p-6 rounded-xl shadow-lg mb-10 border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Buscar personaje..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-gray-800 text-white p-4 rounded-lg border border-gray-600 focus:outline-none focus:border-[#97ce4c] focus:ring-1 focus:ring-[#97ce4c] transition"
          />
          
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full bg-gray-800 text-white p-4 rounded-lg border border-gray-600 focus:outline-none focus:border-[#97ce4c] focus:ring-1 focus:ring-[#97ce4c] transition appearance-none"
          >
            <option value="">Cualquier Estado</option>
            <option value="alive">Vivo (Alive)</option>
            <option value="dead">Muerto (Dead)</option>
            <option value="unknown">Desconocido</option>
          </select>
        </div>
      </div>

      {/* Resultados en Cuadrícula Ordenada */}
      {loading ? (
        <div className="text-center p-10 text-[#97ce4c] text-xl font-bold">
          Cargando datos...
        </div>
      ) : results.length === 0 ? (
        <div className="text-center p-10 text-red-400 text-xl font-bold bg-[#202329] rounded-xl border border-red-900">
          No se encontraron resultados o la API de Rick and Morty está saturada.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((character) => (
            <Link key={character.id} href={`/${character.id}`} className="block group">
              <div className="bg-[#202329] rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#97ce4c]/20 transition-all duration-300 h-full border border-gray-700 hover:border-[#97ce4c]">
                
                {/* Imagen Cuadrada de Borde a Borde */}
                <div className="relative w-full h-64 overflow-hidden bg-gray-800">
                  <Image
                    fill
                    src={character.image}
                    alt={character.name}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={true}
                    unoptimized={true}
                  />
                </div>

                {/* Información Limpia de la Tarjeta */}
                <div className="p-5">
                  <h3 className="text-2xl font-bold text-white mb-2 truncate group-hover:text-[#97ce4c] transition-colors">
                    {character.name}
                  </h3>
                  
                  {/* Fila de Estado: Semáforo (Vivo/Muerto) */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`w-3 h-3 rounded-full ${
                      character.status === 'Alive' ? 'bg-green-500' : 
                      character.status === 'Dead' ? 'bg-red-500' : 
                      'bg-gray-500'
                    }`}></span>
                    <span className="text-white text-sm font-medium">
                      {character.status} - {character.species}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide">
                    ID de Sujeto: #{character.id}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}