import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Square, RefreshCw } from "lucide-react";
import { CodeResponse } from "@shared/schema";

interface AppRunnerProps {
  response: CodeResponse;
}

export default function AppRunner({ response }: AppRunnerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [appContent, setAppContent] = useState<string | null>(null);

  const handleRunApp = () => {
    setIsRunning(true);
    
    // Determine what kind of app to run based on the response
    if (response.language === "html" || response.code.includes("<!DOCTYPE html>")) {
      // Run HTML/CSS/JS apps directly
      setAppContent(response.code);
    } else if (response.language === "javascript") {
      // Create a simple HTML wrapper for JavaScript
      const htmlWrapper = `
<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript App</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 20px;
            background: #f5f5f5;
        }
        .output {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            margin-top: 20px;
        }
        .console {
            background: #1a1a1a;
            color: #00ff00;
            padding: 15px;
            border-radius: 6px;
            font-family: 'Courier New', monospace;
            white-space: pre-wrap;
            max-height: 300px;
            overflow-y: auto;
        }
    </style>
</head>
<body>
    <h1>JavaScript Applikasjon</h1>
    <button onclick="runCode()">Kjør Kode</button>
    <div class="output">
        <h3>Output:</h3>
        <div id="console" class="console"></div>
    </div>
    
    <script>
        // Override console.log to show output in our div
        const originalLog = console.log;
        const consoleDiv = document.getElementById('console');
        
        console.log = function(...args) {
            const message = args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
            ).join(' ');
            consoleDiv.textContent += message + '\\n';
            originalLog.apply(console, args);
        };
        
        function runCode() {
            consoleDiv.textContent = '';
            try {
                ${response.code.replace(/console\.log/g, 'console.log')}
            } catch (error) {
                console.log('Feil: ' + error.message);
            }
        }
        
        // Auto-run the code when page loads
        window.onload = function() {
            runCode();
        };
    </script>
</body>
</html>`;
      setAppContent(htmlWrapper);
    } else if (response.language === "python") {
      // Create a Python simulator in HTML/JS
      const pythonSimulator = createPythonSimulator(response.code);
      setAppContent(pythonSimulator);
    } else {
      // For other languages, create a code viewer
      const codeViewer = createCodeViewer(response);
      setAppContent(codeViewer);
    }
  };

  const handleStopApp = () => {
    setIsRunning(false);
    setAppContent(null);
  };

  const handleRestartApp = () => {
    handleStopApp();
    setTimeout(() => handleRunApp(), 100);
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Kjør Applikasjon
          </h3>
          <div className="flex space-x-2">
            {!isRunning ? (
              <Button 
                onClick={handleRunApp}
                className="flex items-center space-x-2"
                data-testid="button-run-app"
              >
                <Play size={16} />
                <span>Kjør</span>
              </Button>
            ) : (
              <>
                <Button 
                  variant="outline"
                  onClick={handleRestartApp}
                  className="flex items-center space-x-2"
                  data-testid="button-restart-app"
                >
                  <RefreshCw size={16} />
                  <span>Restart</span>
                </Button>
                <Button 
                  variant="destructive"
                  onClick={handleStopApp}
                  className="flex items-center space-x-2"
                  data-testid="button-stop-app"
                >
                  <Square size={16} />
                  <span>Stopp</span>
                </Button>
              </>
            )}
          </div>
        </div>

        {!isRunning && (
          <div className="text-center py-8 text-gray-500">
            <Play size={48} className="mx-auto mb-4 text-gray-300" />
            <p>Klikk "Kjør" for å starte applikasjonen din</p>
          </div>
        )}

        {isRunning && appContent && (
          <div className="border rounded-lg overflow-hidden bg-white">
            <div className="bg-gray-100 px-4 py-2 text-sm text-gray-600 border-b">
              Applikasjonen kjører...
            </div>
            <div className="h-96 overflow-auto">
              <iframe
                srcDoc={appContent}
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin allow-forms"
                title="Running Application"
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function createPythonSimulator(code: string): string {
  return `
<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Python Simulator</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 20px;
            background: #f5f5f5;
            margin: 0;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
        }
        .python-output {
            background: #1a1a1a;
            color: #00ff00;
            padding: 20px;
            border-radius: 8px;
            font-family: 'Courier New', monospace;
            white-space: pre-wrap;
            margin-top: 20px;
            min-height: 200px;
        }
        .input-section {
            margin-top: 20px;
        }
        input[type="text"] {
            width: 100%;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 16px;
        }
        button {
            background: #4CAF50;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin-top: 10px;
        }
        button:hover {
            background: #45a049;
        }
        .code-display {
            background: #f8f8f8;
            border: 1px solid #ddd;
            padding: 15px;
            border-radius: 4px;
            margin-bottom: 20px;
            font-family: 'Courier New', monospace;
            white-space: pre-wrap;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🐍 Python Applikasjon Simulator</h1>
        
        <div class="code-display">${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        
        <button onclick="runPython()">▶️ Kjør Python Kode</button>
        
        <div class="input-section" id="inputSection" style="display: none;">
            <label for="userInput">Input:</label>
            <input type="text" id="userInput" placeholder="Skriv inn verdi...">
            <button onclick="submitInput()">Send</button>
        </div>
        
        <div class="python-output" id="output">Klikk 'Kjør Python Kode' for å starte...</div>
    </div>
    
    <script>
        let outputDiv = document.getElementById('output');
        let inputSection = document.getElementById('inputSection');
        let userInputField = document.getElementById('userInput');
        let awaitingInput = false;
        let inputResolver = null;
        
        function print(...args) {
            const message = args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
            ).join(' ');
            outputDiv.textContent += message + '\\n';
        }
        
        function input(prompt = '') {
            return new Promise((resolve) => {
                if (prompt) print(prompt);
                awaitingInput = true;
                inputResolver = resolve;
                inputSection.style.display = 'block';
                userInputField.focus();
            });
        }
        
        function submitInput() {
            if (awaitingInput && inputResolver) {
                const value = userInputField.value;
                print(value);
                awaitingInput = false;
                inputSection.style.display = 'none';
                userInputField.value = '';
                inputResolver(value);
                inputResolver = null;
            }
        }
        
        userInputField.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                submitInput();
            }
        });
        
        async function runPython() {
            outputDiv.textContent = '>>> Starter Python program...\\n\\n';
            
            try {
                // Simulate Python execution
                ${convertPythonToJS(code)}
            } catch (error) {
                print('Python Error: ' + error.message);
            }
        }
    </script>
</body>
</html>`;
}

function convertPythonToJS(pythonCode: string): string {
  // Basic Python to JavaScript conversion for demonstration
  let jsCode = pythonCode;
  
  // Replace Python print with our print function
  jsCode = jsCode.replace(/print\(/g, 'print(');
  
  // Replace input() with our input function
  jsCode = jsCode.replace(/input\(/g, 'await input(');
  
  // Convert Python f-strings to template literals (basic)
  jsCode = jsCode.replace(/f"([^"]+)"/g, (match, content) => {
    return '`' + content.replace(/{([^}]+)}/g, '${$1}') + '`';
  });
  
  // Convert range() to array (basic)
  jsCode = jsCode.replace(/range\((\d+)\)/g, 'Array.from({length: $1}, (_, i) => i)');
  
  // Convert len() to .length
  jsCode = jsCode.replace(/len\(([^)]+)\)/g, '$1.length');
  
  // Add basic Python function simulation
  jsCode = `
    // Python-like functions
    function range(start, stop, step = 1) {
      if (stop === undefined) { stop = start; start = 0; }
      const result = [];
      for (let i = start; i < stop; i += step) {
        result.push(i);
      }
      return result;
    }
    
    function len(obj) {
      return obj.length;
    }
    
    // Execute the converted Python code
    ${jsCode}
  `;
  
  return jsCode;
}

function createCodeViewer(response: CodeResponse): string {
  return `
<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kode Visning</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 20px;
            background: #f5f5f5;
            margin: 0;
        }
        .container {
            max-width: 1000px;
            margin: 0 auto;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .header {
            background: #2d3748;
            color: white;
            padding: 20px;
        }
        .code-block {
            background: #1a202c;
            color: #e2e8f0;
            padding: 20px;
            font-family: 'Courier New', monospace;
            overflow-x: auto;
            white-space: pre-wrap;
            font-size: 14px;
            line-height: 1.5;
        }
        .explanation {
            padding: 20px;
            border-top: 1px solid #e2e8f0;
        }
        .badge {
            background: #4a5568;
            color: white;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            display: inline-block;
            margin-bottom: 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="badge">${response.language.toUpperCase()}</div>
            <h1>${response.fileName}</h1>
        </div>
        
        <div class="code-block">${response.code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        
        <div class="explanation">
            <h3>Forklaring:</h3>
            <p>${response.explanation}</p>
        </div>
    </div>
</body>
</html>`;
}