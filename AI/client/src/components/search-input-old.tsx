import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CodeResponse, ChatResponse } from "@shared/schema";

interface SearchInputProps {
  onSearchResults: (response: CodeResponse) => void;
  onSearchStart: () => void;
  onSearchEnd: () => void;
}

export default function SearchInput({ onSearchResults, onSearchStart, onSearchEnd }: SearchInputProps) {
  const [query, setQuery] = useState("");
  const { toast } = useToast();

  const searchMutation = useMutation({
    mutationFn: async (searchQuery: string) => {
      const response = await apiRequest("POST", "/api/code/generate", {
        query: searchQuery,
        language: null,
      });
      return response.json();
    },
    onMutate: () => {
      onSearchStart();
    },
    onSuccess: (data) => {
      if (data.success) {
        onSearchResults(data.data);
        toast({
          title: "Kode generert!",
          description: "AI har generert kode basert på din forespørsel.",
        });
      } else {
        throw new Error(data.error || "Ukjent feil");
      }
    },
    onError: (error) => {
      toast({
        title: "Feil",
        description: error instanceof Error ? error.message : "Kunne ikke generere kode. Prøv igjen.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      onSearchEnd();
    },
  });

  const handleSearch = () => {
    if (!query.trim()) {
      toast({
        title: "Tom forespørsel",
        description: "Skriv inn hva du vil lage eller hvilken funksjonalitet du trenger.",
        variant: "destructive",
      });
      return;
    }

    searchMutation.mutate(query.trim());
  };

  const handlePopularSearch = (searchText: string) => {
    setQuery(searchText);
    searchMutation.mutate(searchText);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleSearch();
    }
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4">
          <Label htmlFor="search-input" className="block text-sm font-medium text-gray-700 mb-2">
            Beskriv hva du vil lage eller hvilken funksjonalitet du trenger
          </Label>
          <div className="relative">
            <Textarea
              id="search-input"
              placeholder="Eksempel: Jeg vil lage en nettside som viser værdata for norske byer..."
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-24"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={searchMutation.isPending}
              data-testid="input-search-query"
            />
            <Button
              onClick={handleSearch}
              disabled={searchMutation.isPending || !query.trim()}
              className="absolute bottom-3 right-3 bg-blue-600 text-white hover:bg-blue-700"
              data-testid="button-search"
            >
              <Search size={16} className="mr-2" />
              <span>{searchMutation.isPending ? "Søker..." : "Søk"}</span>
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-1">Trykk Ctrl+Enter for å søke</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-500">Populære søk:</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePopularSearch("Lag en Python-app som henter værdata fra yr.no")}
            disabled={searchMutation.isPending}
            data-testid="button-popular-weather"
          >
            Værdata Python
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePopularSearch("Lag React komponenter for en todo-liste")}
            disabled={searchMutation.isPending}
            data-testid="button-popular-react"
          >
            React komponenter
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePopularSearch("Vis meg hvordan jeg kan integrere med en REST API i JavaScript")}
            disabled={searchMutation.isPending}
            data-testid="button-popular-api"
          >
            API integration
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
