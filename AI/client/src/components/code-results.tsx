import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, Expand, Check, Terminal, Code } from "lucide-react";
import { CodeResponse } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface CodeResultsProps {
  response: CodeResponse;
}

export default function CodeResults({ response }: CodeResultsProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { toast } = useToast();

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(response.code);
      setIsCopied(true);
      toast({
        title: "Kopiert!",
        description: "Koden er kopiert til utklippstavlen.",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Feil",
        description: "Kunne ikke kopiere kode til utklippstavlen.",
        variant: "destructive",
      });
    }
  };

  const handleDownloadCode = () => {
    const blob = new Blob([response.code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = response.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Lastet ned!",
      description: `Filen ${response.fileName} er lastet ned.`,
    });
  };

  const getLanguageIcon = (language: string) => {
    switch (language.toLowerCase()) {
      case "python":
        return <Terminal size={16} className="text-blue-500" />;
      default:
        return <Code size={16} className="text-gray-500" />;
    }
  };

  const displayCode = isExpanded ? response.code : response.code.slice(0, 800);
  const shouldShowExpand = response.code.length > 800;

  return (
    <div className="space-y-6">
      <Card className="shadow-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900" data-testid="text-code-title">
              Foreslått kode
            </h3>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="flex items-center space-x-1">
                {getLanguageIcon(response.language)}
                <span className="capitalize">{response.language}</span>
              </Badge>
            </div>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-2" data-testid="text-filename">
              {response.fileName}
            </h4>
            <p className="text-sm text-gray-600 mb-4" data-testid="text-explanation">
              {response.explanation}
            </p>
          </div>

          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-green-400 font-mono">
              <code data-testid="code-content">
                {displayCode}
                {!isExpanded && shouldShowExpand && (
                  <span className="text-gray-500">...</span>
                )}
              </code>
            </pre>
          </div>

          <div className="mt-4 flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyCode}
              className="flex items-center space-x-2"
              data-testid="button-copy-code"
            >
              {isCopied ? <Check size={16} /> : <Copy size={16} />}
              <span>{isCopied ? "Kopiert!" : "Kopier kode"}</span>
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadCode}
              className="flex items-center space-x-2"
              data-testid="button-download-code"
            >
              <Download size={16} />
              <span>Last ned</span>
            </Button>
            
            {shouldShowExpand && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center space-x-2"
                data-testid="button-expand-code"
              >
                <Expand size={16} />
                <span>{isExpanded ? "Vis mindre" : "Vis full kode"}</span>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
