import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Search, MessageCircle, Code } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CodeResponse, ChatResponse } from "@shared/schema";

interface SearchInputProps {
  onSearchResults: (response: CodeResponse) => void;
  onChatResponse: (response: ChatResponse) => void;
  onSearchStart: () => void;
  onSearchEnd: () => void;
}

export default function SearchInput({ onSearchResults, onChatResponse, onSearchStart, onSearchEnd }: SearchInputProps) {
  const [query, setQuery] = useState("");
  const { toast } = useToast();

  // Function to determine if query is a build request
  const isBuildRequest = (query: string): boolean => {
    const lowerQuery = query.toLowerCase().trim();
    return (
      lowerQuery.includes('lag ') || 
      lowerQuery.includes('bygg ') || 
      lowerQuery.includes('skap ') || 
      lowerQuery.includes('lage ') ||
      lowerQuery.includes('kalkulator') ||
      lowerQuery.includes('calculator') ||
      lowerQuery.includes('nettside') ||
      lowerQuery.includes('webside') ||
      lowerQuery.includes('spill') ||
      lowerQuery.includes('game') ||
      lowerQuery.includes('todo') ||
      lowerQuery.includes('oppgave') ||
      lowerQuery.includes('liste')
    );
  };

  const chatMutation = useMutation({
    mutationFn: async (searchQuery: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        query: searchQuery,
      });
      return response.json();
    },
    onMutate: () => {
      onSearchStart();
    },
    onSuccess: (data) => {
      if (data.success) {
        onChatResponse(data.data);
        toast({
          title: "Svar mottatt!",
          description: "AI-assistenten har svart på spørsmålet ditt.",
        });
      } else {
        throw new Error(data.error || "Ukjent feil");
      }
    },
    onError: (error) => {
      toast({
        title: "Feil",
        description: error instanceof Error ? error.message : "Kunne ikke få svar. Prøv igjen.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      onSearchEnd();
    },
  });

  const buildMutation = useMutation({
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
          title: "App bygget!",
          description: "AI har bygget appen din og den kjører nå!",
        });
      } else {
        throw new Error(data.error || "Ukjent feil");
      }
    },
    onError: (error) => {
      toast({
        title: "Feil",
        description: error instanceof Error ? error.message : "Kunne ikke bygge app. Prøv igjen.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      onSearchEnd();
    },
  });

  const handleSubmit = () => {
    if (!query.trim()) {
      toast({
        title: "Tom forespørsel",
        description: "Skriv inn hva du vil snakke om eller bygge.",
        variant: "destructive",
      });
      return;
    }

    const trimmedQuery = query.trim();
    
    // Determine if this is a build or chat request
    if (isBuildRequest(trimmedQuery)) {
      buildMutation.mutate(trimmedQuery);
    } else {
      chatMutation.mutate(trimmedQuery);
    }
  };

  const handlePopularSearch = (searchText: string) => {
    setQuery(searchText);
    if (isBuildRequest(searchText)) {
      buildMutation.mutate(searchText);
    } else {
      chatMutation.mutate(searchText);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleSubmit();
    }
  };

  const isLoading = chatMutation.isPending || buildMutation.isPending;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <Label htmlFor="search-input" className="text-lg font-semibold text-gray-900">
              Hva kan jeg hjelpe deg med i dag?
            </Label>
            <div className="space-y-2">
              <Textarea
                id="search-input"
                placeholder="Spør meg om noe, eller si 'lag en kalkulator' for å bygge apper..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyPress}
                className="min-h-[120px] text-base resize-none"
                data-testid="input-search"
              />
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  Trykk Ctrl+Enter for å sende
                </p>
                <Button 
                  onClick={handleSubmit}
                  disabled={!query.trim() || isLoading}
                  className="px-8"
                  data-testid="button-submit"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      {isBuildRequest(query) ? "Bygger..." : "Svarer..."}
                    </>
                  ) : (
                    <>
                      <Search className="mr-2" size={16} />
                      Send
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handlePopularSearch("Hei! Hva kan du hjelpe meg med?")}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <MessageCircle className="text-blue-600" size={20} />
              <div>
                <h3 className="font-semibold text-gray-900">Start en samtale</h3>
                <p className="text-sm text-gray-600">Snakk med AI-assistenten din</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handlePopularSearch("lag en kalkulator")}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Code className="text-green-600" size={20} />
              <div>
                <h3 className="font-semibold text-gray-900">Bygg en app</h3>
                <p className="text-sm text-gray-600">Lag en fungerende kalkulator</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Popular Searches */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 text-center">Populære forespørsler</h3>
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            "Hva klokka er det?",
            "Kan du huske ting om meg?",
            "lag en nettside",
            "skap et memory-spill",
            "lag en oppgaveliste",
            "Hva kan du hjelpe meg med?"
          ].map((search, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handlePopularSearch(search)}
              disabled={isLoading}
              className="text-sm"
              data-testid={`button-popular-${index}`}
            >
              {search}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}