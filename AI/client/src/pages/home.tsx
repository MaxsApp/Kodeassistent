import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SearchInput from "@/components/search-input";
import CodeResults from "@/components/code-results";
import InstallationGuide from "@/components/installation-guide";
import CodeExplanation from "@/components/code-explanation";
import AppRunner from "@/components/app-runner";
import { Card, CardContent } from "@/components/ui/card";
import { CodeResponse, ChatResponse } from "@shared/schema";
import { Code, Search, GraduationCap, Languages } from "lucide-react";

export default function Home() {
  const [codeResponse, setCodeResponse] = useState<CodeResponse | null>(null);
  const [chatResponse, setChatResponse] = useState<ChatResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearchResults = (response: CodeResponse) => {
    setCodeResponse(response);
    setChatResponse(null); // Clear chat when showing code
  };

  const handleChatResponse = (response: ChatResponse) => {
    setChatResponse(response);
    setCodeResponse(null); // Clear code when showing chat
  };

  const handleSearchStart = () => {
    setIsLoading(true);
  };

  const handleSearchEnd = () => {
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Beskriv hva du trenger på norsk - få kjørende apper
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Skriv "lag en kalkulator" så får du en fungerende kalkulator. Skriv "lag en nettside" så lages nettsiden. Helt gratis og ubegrenset!
          </p>
        </div>

        {/* Search Section */}
        <SearchInput 
          onSearchResults={handleSearchResults}
          onChatResponse={handleChatResponse}
          onSearchStart={handleSearchStart}
          onSearchEnd={handleSearchEnd}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 text-blue-600">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <span>Tenker<span className="loading-dots"></span></span>
            </div>
          </div>
        )}

        {/* Chat Response */}
        {chatResponse && !isLoading && (
          <div className="mt-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">AI</span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="text-sm text-gray-500">
                      {new Date(chatResponse.timestamp).toLocaleTimeString('no-NO', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                    <div className="text-gray-900 whitespace-pre-wrap leading-relaxed">
                      {chatResponse.message}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Results Section */}
        {codeResponse && !isLoading && (
          <div className="space-y-8 mt-8">
            {/* App Runner - Main Feature */}
            <AppRunner response={codeResponse} />
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Code Results */}
              <div className="lg:col-span-2">
                <CodeResults response={codeResponse} />
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <InstallationGuide steps={codeResponse.installationSteps || []} />
                <CodeExplanation explanations={codeResponse.codeExplanation || []} />
              
                {/* Related Resources */}
                {codeResponse.relatedResources && codeResponse.relatedResources.length > 0 && (
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Search className="text-blue-600 mr-2" size={20} />
                        Relaterte ressurser
                      </h3>
                      
                      <div className="space-y-3">
                        {codeResponse.relatedResources.map((resource, index) => (
                          <a 
                            key={index}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            data-testid={`link-resource-${index}`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-900">{resource.title}</span>
                              <Code className="text-gray-400" size={16} />
                            </div>
                            {resource.description && (
                              <p className="text-xs text-gray-600 mt-1">{resource.description}</p>
                            )}
                          </a>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Features Section */}
        {!codeResponse && !chatResponse && !isLoading && (
          <div className="mt-16 mb-12">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Hvordan KodeAssistent hjelper deg
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Languages className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Norsk språkforståelse</h3>
                <p className="text-gray-600">Beskriv dine behov på norsk - AI forstår og finner relevant kode</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Intelligent kodesøk</h3>
                <p className="text-gray-600">Finn relevante kodeeksempler og løsninger for ditt prosjekt</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="text-yellow-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Læring og forklaring</h3>
                <p className="text-gray-600">Få detaljerte forklaringer på norsk om hvordan koden fungerer</p>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
