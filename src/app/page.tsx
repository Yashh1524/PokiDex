"use client";

import { DetailModal } from "@/components/DetailModal";
import { PokemonCard } from "@/components/PokemonCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  getAllPokemonNames,
  getPokemonByType,
  getPokemonList,
  getPokemonTypes,
} from "@/lib/api";
import { cn } from "@/lib/utils";
import { useFavoriteStore } from "@/store/favorites";
import { PokemonListResult, TypeListResult } from "@/types/pokemon";
import { ChevronLeft, ChevronRight, Filter, Heart, Search, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [allPokemon, setAllPokemon] = useState<PokemonListResult[]>([]);
  const [displayedPokemon, setDisplayedPokemon] = useState<PokemonListResult[]>([]);
  const [types, setTypes] = useState<TypeListResult[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [viewMode, setViewMode] = useState<"all" | "favorites">("all");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { favorites } = useFavoriteStore();

  // Initial Data Fetch
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        const [allRes, typesRes] = await Promise.all([
          getAllPokemonNames(),
          getPokemonTypes(),
        ]);
        setAllPokemon(allRes);
        setTypes(typesRes.results);
        setError(null);
      } catch (err) {
        setError("Failed to load Pokemon data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Filtering Logic
  useEffect(() => {
    const filterPokemon = async () => {
      let result = allPokemon;

      // 1. Filter by View Mode (Favorites)
      if (viewMode === "favorites") {
        result = result.filter((p) => favorites.includes(p.name));
      }

      // 2. Filter by Type
      if (selectedType) {
        try {
          setLoading(true);
          const typeData = await getPokemonByType(selectedType);
          const typePokemonNames = new Set(typeData.pokemon.map((p) => p.pokemon.name));
          result = result.filter((p) => typePokemonNames.has(p.name));
        } catch (err) {
          console.error("Failed to filter by type");
        } finally {
          setLoading(false);
        }
      }

      // 3. Filter by Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter((p) => p.name.toLowerCase().includes(query));
      }

      setDisplayedPokemon(result);
      setCurrentPage(1); // Reset to first page on filter change
    };

    if (allPokemon.length > 0) {
      filterPokemon();
    }
  }, [allPokemon, searchQuery, selectedType, viewMode, favorites]);

  // Pagination
  const paginatedPokemon = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return displayedPokemon.slice(start, start + itemsPerPage);
  }, [displayedPokemon, currentPage]);

  const totalPages = Math.ceil(displayedPokemon.length / itemsPerPage);

  const handlePokemonClick = (name: string) => {
    setSelectedPokemon(name);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
              P
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">
              Pokedex <span className="text-primary">Lite</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "all" ? "primary" : "ghost"}
              onClick={() => setViewMode("all")}
              size="sm"
            >
              All
            </Button>
            <Button
              variant={viewMode === "favorites" ? "primary" : "ghost"}
              onClick={() => setViewMode("favorites")}
              size="sm"
              className="gap-2"
            >
              <Heart className={cn("w-4 h-4", viewMode === "favorites" && "fill-current")} />
              <span className="hidden sm:inline">Favorites</span>
              <span className="bg-background/20 px-1.5 rounded-md text-xs">
                {favorites.length}
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search Pokemon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="relative w-full md:w-64">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full h-11 rounded-xl border border-input bg-background pl-10 pr-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring appearance-none cursor-pointer hover:bg-accent/50 transition-colors"
            >
              <option value="">All Types</option>
              {types.map((t) => (
                <option key={t.name} value={t.name} className="capitalize">
                  {t.name}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronLeft className="w-4 h-4 -rotate-90 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Content */}
        {error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
              <RefreshCw className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">Something went wrong</h3>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        ) : loading && displayedPokemon.length === 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-2xl bg-secondary/50 animate-pulse" />
            ))}
          </div>
        ) : displayedPokemon.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">No Pokemon Found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-8">
              {paginatedPokemon.map((p) => (
                <PokemonCard
                  key={p.name}
                  pokemon={p}
                  onClick={() => handlePokemonClick(p.name)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                <div className="flex items-center gap-1 mx-2">
                  <span className="text-sm font-medium">Page {currentPage}</span>
                  <span className="text-sm text-muted-foreground">of {totalPages}</span>
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </main>

      <DetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pokemonName={selectedPokemon}
      />
    </div>
  );
}
