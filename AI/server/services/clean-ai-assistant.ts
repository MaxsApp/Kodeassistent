// Clean AI Assistant - Pure conversation focused
export function generateCleanAIAssistant(): string {
  return `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI-Assistent</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            height: 90vh;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }
        
        .header {
            background: linear-gradient(90deg, #667eea, #764ba2);
            color: white;
            padding: 20px;
            text-align: center;
        }
        
        .chat-container {
            flex: 1;
            display: flex;
            flex-direction: column;
            padding: 20px;
        }
        
        .messages {
            flex: 1;
            overflow-y: auto;
            margin-bottom: 20px;
            padding: 10px;
        }
        
        .message {
            margin-bottom: 15px;
            padding: 12px 16px;
            border-radius: 18px;
            max-width: 80%;
            word-wrap: break-word;
        }
        
        .user-message {
            background: #667eea;
            color: white;
            margin-left: auto;
        }
        
        .ai-message {
            background: #f1f3f4;
            color: #333;
            margin-right: auto;
        }
        
        .input-area {
            display: flex;
            gap: 10px;
            align-items: flex-end;
        }
        
        textarea {
            flex: 1;
            padding: 12px 16px;
            border: 2px solid #e1e5e9;
            border-radius: 25px;
            resize: none;
            font-family: inherit;
            font-size: 16px;
            max-height: 120px;
            outline: none;
        }
        
        textarea:focus {
            border-color: #667eea;
        }
        
        .send-btn {
            padding: 12px 24px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: background 0.3s;
        }
        
        .send-btn:hover {
            background: #5a6fd8;
        }
        
        .welcome-message {
            text-align: center;
            padding: 40px 20px;
            color: #666;
        }
        
        .welcome-icon {
            font-size: 60px;
            margin-bottom: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🤖 Min AI-Assistent</h1>
            <p>Din personlige samtale-partner</p>
        </div>
        
        <div class="chat-container">
            <div class="messages" id="messages">
                <div class="welcome-message">
                    <div class="welcome-icon">👋</div>
                    <h2>Hei! Jeg er din personlige AI-assistent</h2>
                    <p>Jeg husker informasjon om deg og liker å ha normale samtaler. Fortell meg om deg selv!</p>
                </div>
            </div>
            
            <div class="input-area">
                <textarea id="messageInput" placeholder="Skriv din melding her..."></textarea>
                <button class="send-btn" type="button">Send</button>
            </div>
        </div>
    </div>
    
    <script>
        let memory = JSON.parse(localStorage.getItem('ai_memory') || '{}');
        const messagesContainer = document.getElementById('messages');
        const messageInput = document.getElementById('messageInput');
        
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.className = \`message \${sender}-message\`;
            messageDiv.textContent = text;
            messagesContainer.appendChild(messageDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        
        function sendMessage() {
            const message = messageInput.value.trim();
            if (!message) return;
            
            addMessage(message, 'user');
            messageInput.value = '';
            
            // Learn from user input
            extractAndRememberInfo(message);
            
            setTimeout(() => {
                const response = generateResponse(message);
                addMessage(response, 'ai');
            }, 500);
        }
        
        function generateResponse(message) {
            const lowerMsg = message.toLowerCase();
            
            // Personal questions
            if (lowerMsg.includes('hvem er jeg') || lowerMsg.includes('hva heter jeg')) {
                if (memory.name || memory.age || memory.location || memory.job || (memory.likes && memory.likes.length > 0)) {
                    const details = [];
                    if (memory.name) details.push(\`Du heter \${memory.name}\`);
                    if (memory.age) details.push(\`du er \${memory.age} år gammel\`);
                    if (memory.location) details.push(\`du bor i \${memory.location}\`);
                    if (memory.job) details.push(\`du jobber som \${memory.job}\`);
                    if (memory.likes && memory.likes.length > 0) {
                        details.push(\`du liker \${memory.likes.join(', ')}\`);
                    }
                    return \`Ifølge det jeg husker: \${details.join(', ')}.\`;
                } else {
                    return 'Jeg vet ikke så mye om deg ennå. Fortell meg litt om deg selv! Hva heter du?';
                }
            }
            
            // Time and date
            if (lowerMsg.includes('tid') || lowerMsg.includes('klokka')) {
                return \`Det er \${new Date().toLocaleTimeString('no-NO')} nå.\`;
            }
            
            if (lowerMsg.includes('dato') || lowerMsg.includes('i dag')) {
                return \`I dag er det \${new Date().toLocaleDateString('no-NO', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                })}.\`;
            }
            
            // Weather
            if (lowerMsg.includes('vær')) {
                const location = memory.location || '';
                if (location) {
                    return \`Jeg kan ikke sjekke værmeldingen direkte, men jeg husker at du bor i \${location}. Hvordan er været der du er akkurat nå?\`;
                } else {
                    return 'Jeg kan ikke sjekke værmeldingen, men hvis du forteller meg hvor du bor kan jeg huske det. Hvor bor du?';
                }
            }
            
            // Greetings
            if (lowerMsg.includes('hei') || lowerMsg.includes('hallo')) {
                const greeting = memory.name ? \`Hei \${memory.name}!\` : 'Hei der!';
                const timeGreeting = new Date().getHours() < 12 ? 'God morgen!' : new Date().getHours() < 18 ? 'God dag!' : 'God kveld!';
                return \`\${greeting} \${timeGreeting} Hyggelig å høre fra deg. Hvordan har du det i dag?\`;
            }
            
            // Capabilities  
            if (lowerMsg.includes('hva kan du') || lowerMsg.includes('kan du')) {
                return 'Jeg er din personlige AI-assistent! Jeg kan ha normale samtaler med deg, huske informasjon om deg, svare på spørsmål om tid og dato, og gi råd og støtte. Jeg fokuserer på å være en god samtalepartner. Hva vil du snakke om?';
            }
            
            // Thanks
            if (lowerMsg.includes('takk')) {
                const responses = [
                    'Bare hyggelig! Jeg er her når du trenger meg.',
                    'Ingen årsak! Det var gøy å hjelpe.',
                    'Du er snill som takker! Er det noe mer jeg kan hjelpe med?'
                ];
                return responses[Math.floor(Math.random() * responses.length)];
            }
            
            // App building redirect
            if (lowerMsg.includes('lag') && (lowerMsg.includes('kalkulator') || lowerMsg.includes('app') || lowerMsg.includes('program'))) {
                return 'For å lage programmer og applikasjoner, gå tilbake til hovedsiden og skriv din forespørsel der. Her fokuserer jeg på samtaler og personlig assistanse. Hva kan jeg hjelpe deg med i dag?';
            }
            
            // Default responses
            const responses = [
                'Det høres interessant ut! Kan du fortelle meg mer om det?',
                'Jeg forstår. Hvordan har du det med den situasjonen?',
                'Det er noe jeg kan relatere til. Hva tenker du om det?',
                'Takk for at du deler det med meg. Hvordan føler du deg om det?',
                'Interessant! Jeg liker å høre dine tanker om slike ting.',
                'Det låter som noe viktig for deg. Vil du snakke mer om det?'
            ];
            
            return responses[Math.floor(Math.random() * responses.length)];
        }
        
        function extractAndRememberInfo(message) {
            const lowerMsg = message.toLowerCase();
            
            // Extract name
            if (lowerMsg.includes('jeg heter') || lowerMsg.includes('mitt navn er')) {
                const nameMatch = message.match(/(?:jeg heter|mitt navn er)\\s+([a-zA-ZæøåÆØÅ\\s]+?)(?:\\s|$|[,.!?])/i);
                if (nameMatch) {
                    memory.name = nameMatch[1].trim();
                    localStorage.setItem('ai_memory', JSON.stringify(memory));
                }
            }
            
            // Extract age
            if (lowerMsg.includes('år')) {
                const ageMatch = message.match(/(?:jeg er|er)\\s*(\\d+)\\s*år/i);
                if (ageMatch) {
                    memory.age = parseInt(ageMatch[1]);
                    localStorage.setItem('ai_memory', JSON.stringify(memory));
                }
            }
            
            // Extract location
            if (lowerMsg.includes('jeg bor') || lowerMsg.includes('jeg kommer fra')) {
                const locationMatch = message.match(/(?:jeg bor i|jeg kommer fra)\\s+([^,.!?]+)/i);
                if (locationMatch) {
                    memory.location = locationMatch[1].trim();
                    localStorage.setItem('ai_memory', JSON.stringify(memory));
                }
            }
            
            // Extract job
            if (lowerMsg.includes('jeg jobber')) {
                const jobMatch = message.match(/jeg jobber som\\s+([^,.!?]+)/i);
                if (jobMatch) {
                    memory.job = jobMatch[1].trim();
                    localStorage.setItem('ai_memory', JSON.stringify(memory));
                }
            }
            
            // Extract likes
            if (lowerMsg.includes('jeg liker')) {
                const likeMatch = message.match(/jeg liker\\s+(.+)/i);
                if (likeMatch) {
                    if (!memory.likes) memory.likes = [];
                    const newLike = likeMatch[1].replace(/[.!?]$/, '').trim();
                    if (!memory.likes.includes(newLike)) {
                        memory.likes.push(newLike);
                        localStorage.setItem('ai_memory', JSON.stringify(memory));
                    }
                }
            }
        }
        
        // Event listeners
        document.querySelector('.send-btn').addEventListener('click', sendMessage);
        
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
        
        // Auto-resize textarea
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    </script>
</body>
</html>`;
}