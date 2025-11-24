export interface Location {
    name: string;
    url?: string;
}

export interface Character {
    id: string;
    name: string;
    status: 'Alive' | 'Dead' | 'unknown';
    species: string;
    type?: string;
    gender?: string;
    image: string;
    location: Location;
    origin?: Location;
}

export interface Info {
    count: number;
    pages: number;
    next: number | null;
    prev: number | null;
}

export interface CharacterData {
    info: Info;
    results: Character[];
}

export interface ApiResponse {
    characters: CharacterData;
}

export interface QueryVariables {
    page: number;
    name: string;
    status: string;
}
