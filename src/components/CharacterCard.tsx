import { MapPin } from 'lucide-react';
import type { Character } from '../types/types';

interface CharacterCardProps {
    character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Alive':
                return 'bg-green-500';
            case 'Dead':
                return 'bg-red-500';
            default:
                return 'bg-gray-400';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={character.image}
                    alt={character.name}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(character.status)}`} />
                    {character.status}
                </div>
            </div>
            <div className="p-4 flex-1 flex flex-col gap-2">
                <h3 className="text-lg font-bold text-slate-800 leading-tight">{character.name}</h3>
                <p className="text-sm text-slate-500 font-medium">{character.species}</p>

                <div className="mt-auto pt-4 flex items-start gap-2 text-slate-600 text-xs">
                    <MapPin size={14} className="mt-0.5 shrink-0" />
                    <span>Last known: {character.location.name}</span>
                </div>
            </div>
        </div>
    );
}
