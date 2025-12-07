"use client";

import { Button } from "@/components/ui/Button";
import { getPokemonDetail } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useFavoriteStore } from "@/store/favorites";
import { PokemonDetail } from "@/types/pokemon";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X, Activity, Shield, Zap, Ruler, Weight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface DetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    pokemonName: string | null;
}

const typeColors: Record<string, string> = {
    normal: "bg-neutral-400",
    fire: "bg-orange-500",
    water: "bg-blue-500",
    electric: "bg-yellow-400",
    grass: "bg-green-500",
    ice: "bg-cyan-300",
    fighting: "bg-red-700",
    poison: "bg-purple-500",
    ground: "bg-amber-600",
    flying: "bg-indigo-400",
    psychic: "bg-pink-500",
    bug: "bg-lime-500",
    rock: "bg-stone-500",
    ghost: "bg-violet-700",
    dragon: "bg-indigo-600",
    steel: "bg-slate-400",
    fairy: "bg-pink-300",
};

export function DetailModal({ isOpen, onClose, pokemonName }: DetailModalProps) {
    const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
    const [loading, setLoading] = useState(false);
    const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore();

    useEffect(() => {
        if (isOpen && pokemonName) {
            setLoading(true);
            getPokemonDetail(pokemonName)
                .then(setPokemon)
                .catch((err) => console.error(err))
                .finally(() => setLoading(false));
        } else {
            setPokemon(null);
        }
    }, [isOpen, pokemonName]);

    if (!isOpen) return null;

    const isFav = pokemon ? isFavorite(pokemon.name) : false;

    const toggleFavorite = () => {
        if (!pokemon) return;
        if (isFav) {
            removeFavorite(pokemon.name);
        } else {
            addFavorite(pokemon.name);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-card border border-border/50 shadow-2xl"
                    >
                        {loading || !pokemon ? (
                            <div className="flex h-96 items-center justify-center">
                                <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                            </div>
                        ) : (
                            <div className="flex flex-col md:flex-row h-full max-h-[85vh] md:max-h-[600px] overflow-y-auto md:overflow-hidden">
                                {/* Visual Side */}
                                <div className={cn(
                                    "relative flex-shrink-0 w-full md:w-1/2 p-8 flex flex-col items-center justify-center overflow-hidden",
                                    typeColors[pokemon.types[0].type.name] || "bg-neutral-500"
                                )}>
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="relative z-10 w-48 h-48 md:w-64 md:h-64 drop-shadow-2xl"
                                    >
                                        <Image
                                            src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
                                            alt={pokemon.name}
                                            fill
                                            className="object-contain"
                                        />
                                    </motion.div>

                                    <div className="relative z-10 mt-6 flex gap-2">
                                        {pokemon.types.map((t) => (
                                            <span
                                                key={t.type.name}
                                                className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white font-bold text-sm uppercase tracking-wider border border-white/10"
                                            >
                                                {t.type.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Info Side */}
                                <div className="flex-1 p-6 md:p-8 bg-card text-card-foreground overflow-y-auto">
                                    <div className="flex items-start justify-between mb-6">
                                        <div>
                                            <span className="text-sm font-mono text-muted-foreground">
                                                #{String(pokemon.id).padStart(3, "0")}
                                            </span>
                                            <h2 className="text-3xl font-bold capitalize tracking-tight">{pokemon.name}</h2>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={toggleFavorite}
                                                className={cn("rounded-full", isFav && "text-red-500 hover:text-red-600 bg-red-500/10")}
                                            >
                                                <Heart className={cn("w-6 h-6", isFav && "fill-current")} />
                                            </Button>
                                            <Button size="icon" variant="ghost" onClick={onClose} className="rounded-full">
                                                <X className="w-6 h-6" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="p-4 rounded-2xl bg-secondary/50 flex items-center gap-3">
                                            <Ruler className="w-5 h-5 text-muted-foreground" />
                                            <div>
                                                <p className="text-xs text-muted-foreground">Height</p>
                                                <p className="font-semibold">{pokemon.height / 10} m</p>
                                            </div>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-secondary/50 flex items-center gap-3">
                                            <Weight className="w-5 h-5 text-muted-foreground" />
                                            <div>
                                                <p className="text-xs text-muted-foreground">Weight</p>
                                                <p className="font-semibold">{pokemon.weight / 10} kg</p>
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                        <Activity className="w-5 h-5 text-primary" />
                                        Base Stats
                                    </h3>

                                    <div className="space-y-3 mb-8">
                                        {pokemon.stats.map((stat) => (
                                            <div key={stat.stat.name} className="space-y-1">
                                                <div className="flex justify-between text-sm">
                                                    <span className="capitalize text-muted-foreground">
                                                        {stat.stat.name.replace("-", " ")}
                                                    </span>
                                                    <span className="font-bold">{stat.base_stat}</span>
                                                </div>
                                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${Math.min(stat.base_stat, 100)}%` }}
                                                        transition={{ duration: 1, ease: "easeOut" }}
                                                        className={cn(
                                                            "h-full rounded-full",
                                                            stat.base_stat > 90 ? "bg-green-500" :
                                                                stat.base_stat > 60 ? "bg-primary" :
                                                                    "bg-yellow-500"
                                                        )}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                        <Zap className="w-5 h-5 text-yellow-500" />
                                        Abilities
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {pokemon.abilities.map((a) => (
                                            <span
                                                key={a.ability.name}
                                                className="px-3 py-1 rounded-lg bg-secondary text-sm capitalize"
                                            >
                                                {a.ability.name.replace("-", " ")}
                                                {a.is_hidden && <span className="ml-1 text-xs text-muted-foreground">(Hidden)</span>}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
