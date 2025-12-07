import {
    PokemonDetail,
    PokemonListResponse,
    TypeDetailResponse,
    TypeListResponse,
} from "@/types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemonList(
    limit: number = 20,
    offset: number = 0
): Promise<PokemonListResponse> {
    const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    if (!res.ok) throw new Error("Failed to fetch pokemon list");
    return res.json();
}

export async function getPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
    const res = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
    if (!res.ok) throw new Error(`Failed to fetch pokemon: ${nameOrId}`);
    return res.json();
}

export async function getPokemonTypes(): Promise<TypeListResponse> {
    const res = await fetch(`${BASE_URL}/type`);
    if (!res.ok) throw new Error("Failed to fetch types");
    return res.json();
}

export async function getPokemonByType(type: string): Promise<TypeDetailResponse> {
    const res = await fetch(`${BASE_URL}/type/${type}`);
    if (!res.ok) throw new Error(`Failed to fetch type: ${type}`);
    return res.json();
}

export async function getAllPokemonNames(): Promise<{ name: string; url: string }[]> {
    const res = await fetch(`${BASE_URL}/pokemon?limit=2000`);
    if (!res.ok) throw new Error("Failed to fetch all pokemon");
    const data = await res.json();
    return data.results;
}
