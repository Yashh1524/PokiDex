"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { useFavoriteStore } from "@/store/favorites";
import { PokemonListResult } from "@/types/pokemon";
import { Heart } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PokemonCardProps {
    pokemon: PokemonListResult;
    onClick: () => void;
}

export function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
    const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore();

    const id = useMemo(() => {
        const parts = pokemon.url.split("/");
        return parts[parts.length - 2];
    }, [pokemon.url]);

    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    const isFav = isFavorite(pokemon.name);

    const toggleFavorite = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isFav) {
            removeFavorite(pokemon.name);
        } else {
            addFavorite(pokemon.name);
        }
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
        >
            <Card
                className="group cursor-pointer relative bg-gradient-to-br from-card to-secondary/30 border-border/50"
                onClick={onClick}
            >
                <button
                    onClick={toggleFavorite}
                    className={cn(
                        "absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300",
                        isFav
                            ? "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                            : "bg-black/5 text-muted-foreground hover:bg-black/10 hover:text-red-400 dark:bg-white/5 dark:hover:bg-white/10"
                    )}
                >
                    <Heart className={cn("w-5 h-5", isFav && "fill-current")} />
                </button>

                <CardContent className="p-4 flex flex-col items-center">
                    <div className="relative w-32 h-32 mb-4 transition-transform duration-300 group-hover:scale-110">
                        <Image
                            src={imageUrl}
                            alt={pokemon.name}
                            fill
                            className="object-contain drop-shadow-xl"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority={false}
                        />
                    </div>

                    <div className="text-center w-full">
                        <span className="text-xs font-mono text-muted-foreground mb-1 block">
                            #{id.padStart(3, "0")}
                        </span>
                        <h3 className="text-lg font-bold capitalize tracking-tight group-hover:text-primary transition-colors">
                            {pokemon.name}
                        </h3>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
