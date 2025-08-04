import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Terminal, Info, AlertTriangle, CheckCircle, Copy } from "lucide-react";
import { InstallationStep } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface InstallationGuideProps {
  steps: InstallationStep[];
}

export default function InstallationGuide({ steps }: InstallationGuideProps) {
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCopyCommand = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCommand(command);
      toast({
        title: "Kopiert!",
        description: "Kommandoen er kopiert til utklippstavlen.",
      });
      setTimeout(() => setCopiedCommand(null), 2000);
    } catch (error) {
      toast({
        title: "Feil",
        description: "Kunne ikke kopiere kommando.",
        variant: "destructive",
      });
    }
  };

  const getStepIcon = (type: string) => {
    switch (type) {
      case "info":
        return <Info size={16} className="text-blue-500" />;
      case "warning":
        return <AlertTriangle size={16} className="text-yellow-500" />;
      case "success":
        return <CheckCircle size={16} className="text-green-500" />;
      case "command":
      default:
        return <Terminal size={16} className="text-blue-500" />;
    }
  };

  const getStepBorderColor = (type: string) => {
    switch (type) {
      case "info":
        return "border-blue-500";
      case "warning":
        return "border-yellow-500";
      case "success":
        return "border-green-500";
      case "command":
      default:
        return "border-blue-500";
    }
  };

  if (steps.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Terminal className="text-blue-600 mr-2" size={20} />
          Installasjonsveiledning
        </h3>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`border-l-4 pl-4 ${getStepBorderColor(step.type)}`}
              data-testid={`step-${index}`}
            >
              <div className="flex items-center space-x-2 mb-2">
                {getStepIcon(step.type)}
                <h4 className="font-medium text-gray-900" data-testid={`text-step-title-${index}`}>
                  {step.title}
                </h4>
                <Badge variant="outline" className="text-xs">
                  Steg {step.step}
                </Badge>
              </div>
              
              <p className="text-sm text-gray-600 mb-2" data-testid={`text-step-description-${index}`}>
                {step.description}
              </p>
              
              {step.command && (
                <div className="bg-gray-100 rounded p-2 font-mono text-sm flex items-center justify-between">
                  <code data-testid={`code-step-command-${index}`}>{step.command}</code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyCommand(step.command!)}
                    className="ml-2 h-6 w-6 p-0"
                    data-testid={`button-copy-command-${index}`}
                  >
                    {copiedCommand === step.command ? (
                      <CheckCircle size={12} className="text-green-500" />
                    ) : (
                      <Copy size={12} />
                    )}
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        {steps.some(step => step.type === "success") && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center text-sm text-green-800">
              <CheckCircle size={16} className="mr-2" />
              <span data-testid="text-success-message">
                Følg stegene over for å komme i gang med koden
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
