export interface PokemonListResult {
    name: string;
    url: string;
}

export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonListResult[];
}

export interface PokemonType {
    slot: number;
    type: {
        name: string;
        url: string;
    };
}

export interface PokemonStat {
    base_stat: number;
    effort: number;
    stat: {
        name: string;
        url: string;
    };
}

export interface PokemonAbility {
    is_hidden: boolean;
    slot: number;
    ability: {
        name: string;
        url: string;
    };
}

export interface PokemonDetail {
    id: number;
    name: string;
    height: number;
    weight: number;
    types: PokemonType[];
    stats: PokemonStat[];
    abilities: PokemonAbility[];
    sprites: {
        front_default: string;
        other: {
            "official-artwork": {
                front_default: string;
            };
            home: {
                front_default: string;
            };
        };
    };
}

export interface TypeListResult {
    name: string;
    url: string;
}

export interface TypeListResponse {
    count: number;
    results: TypeListResult[];
}

export interface PokemonByTypeResult {
    pokemon: {
        name: string;
        url: string;
    };
}

export interface TypeDetailResponse {
    id: number;
    name: string;
    pokemon: PokemonByTypeResult[];
}
