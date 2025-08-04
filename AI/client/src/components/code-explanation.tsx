import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { CodeExplanation as CodeExplanationType } from "@shared/schema";

interface CodeExplanationProps {
  explanations: CodeExplanationType[];
}

export default function CodeExplanation({ explanations }: CodeExplanationProps) {
  if (explanations.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Lightbulb className="text-blue-600 mr-2" size={20} />
          Kodeforklaring
        </h3>

        <div className="space-y-4 text-sm">
          {explanations.map((explanation, index) => (
            <div key={index} data-testid={`explanation-${index}`}>
              <h4 className="font-medium text-gray-900 mb-1" data-testid={`text-concept-${index}`}>
                {explanation.concept}
              </h4>
              <p className="text-gray-600" data-testid={`text-description-${index}`}>
                {explanation.description}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
