import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateCodeResponse } from "./services/openai";
import { enhancedAI } from "./services/ai-enhanced";
import { insertCodeRequestSchema, ChatResponse } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Chat conversation endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { query } = req.body;
      
      if (!query || typeof query !== 'string') {
        return res.status(400).json({
          success: false,
          error: "Spørsmål må være en gyldig tekst"
        });
      }
      
      // Enhanced AI chat response
      const chatResponse = enhancedAI.generateSmartChatResponse(query.toLowerCase().trim());
      
      res.json({
        success: true,
        data: chatResponse
      });
    } catch (error) {
      console.error("Error in /api/chat:", error);
      res.status(500).json({
        success: false,
        error: "En feil oppstod under samtalen"
      });
    }
  });
  
  // Generate code response
  app.post("/api/code/generate", async (req, res) => {
    try {
      const validatedData = insertCodeRequestSchema.parse(req.body);
      
      // Generate enhanced AI response
      const aiResponse = enhancedAI.generateAdvancedCode(validatedData.query);
      
      // Store the request and response
      const codeRequest = await storage.createCodeRequest(validatedData);
      
      res.json({
        success: true,
        data: aiResponse,
        requestId: codeRequest.id
      });
    } catch (error) {
      console.error("Error in /api/code/generate:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "En ukjent feil oppstod"
      });
    }
  });

  // Get recent code requests
  app.get("/api/code/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const requests = await storage.getRecentCodeRequests(limit);
      
      res.json({
        success: true,
        data: requests
      });
    } catch (error) {
      console.error("Error in /api/code/recent:", error);
      res.status(500).json({
        success: false,
        error: "Kunne ikke hente tidligere forespørsler"
      });
    }
  });

  // Get specific code request
  app.get("/api/code/:id", async (req, res) => {
    try {
      const request = await storage.getCodeRequest(req.params.id);
      
      if (!request) {
        return res.status(404).json({
          success: false,
          error: "Forespørsel ikke funnet"
        });
      }
      
      res.json({
        success: true,
        data: request
      });
    } catch (error) {
      console.error("Error in /api/code/:id:", error);
      res.status(500).json({
        success: false,
        error: "Kunne ikke hente forespørsel"
      });
    }
  });

  // Health check endpoint
  app.get("/health", (req, res) => {
    res.status(200).json({ 
      status: "healthy", 
      timestamp: new Date().toISOString(),
      service: "KodeAssistent API"
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Function to generate conversational responses
function generateChatResponse(query: string): string {
  // Check for time-related queries
  if (query.includes('klokka') || query.includes('klokken') || query.includes('tid')) {
    return `Jeg kan ikke vise nøyaktig tid siden jeg kjører på serveren. Du kan se tiden din på enheten din, eller jeg kan bygge en klokke-app for deg hvis du skriver "lag en klokke". Hva annet kan jeg hjelpe med?`;
  }
  
  // Check for weather queries
  if (query.includes('vær') || query.includes('temperatur') || query.includes('regn') || query.includes('sol')) {
    return `For værmelding kan du sjekke yr.no eller storm.no - de har nøyaktige prognoser for hele Norge. Jeg kan ikke hente værdata, men kan diskutere andre ting med deg. Hva annet lurer du på?`;
  }
  
  // Check for news queries
  if (query.includes('nyheter') || query.includes('nyhet') || query.includes('aktuelt') || query.includes('skjer')) {
    return `For siste nyheter kan du sjekke nrk.no, vg.no, eller dagbladet.no. Jeg kan ikke hente sanntidsnyheter, men kan diskutere emner og ideer med deg. Hva tenker du på?`;
  }
  
  // Check for specific information queries
  if (query.includes('hvor') || query.includes('når') || query.includes('pris') || query.includes('koster')) {
    return `For spesifikk informasjon som steder, tider eller priser anbefaler jeg å sjekke Google, prisjakt.no eller andre aktuelle nettsider. Jeg kan ikke hente sanntidsdata, men kan hjelpe med å diskutere emnet. Fortell meg mer om hva du lurer på!`;
  }
  
  // Check for greeting
  if (query.includes('hei') || query.includes('hallo') || query.includes('god morgen') || query.includes('god dag')) {
    return `Hei! Hyggelig å møte deg. Jeg er KodeAssistent - din norske AI-assistent. Jeg kan både ha vanlige samtaler med deg og bygge apper når du ber om det. Hva kan jeg hjelpe deg med i dag?`;
  }
  
  // Check for app building requests
  if (query.includes('lag ') || query.includes('bygg ') || query.includes('skap ') || query.includes('lage ')) {
    return `Det høres ut som du vil at jeg skal bygge noe! For å bygge apper, skriv mer spesifikt hva du vil ha - for eksempel "lag en kalkulator" eller "skap en nettside". Da vil jeg bygge det for deg!`;
  }
  
  // Check for memory/AI questions
  if (query.includes('huske') || query.includes('minne') || query.includes('ai')) {
    return `Ja, jeg kan huske ting fra samtalen vår! Jeg er laget for å være en intelligent samtalepartner som forstår kontekst og kan bygge apper på norsk. Fortell meg gjerne om deg selv så kan jeg huske det til neste gang vi snakker.`;
  }
  
  // Check for help queries
  if (query.includes('hjelp') || query.includes('kan du') || query.includes('hva kan')) {
    return `Jeg kan gjøre mange ting:
    
• Ha normale samtaler på norsk
• Svare på spørsmål og gi informasjon  
• Huske ting du forteller meg
• Bygge kjørende apper når du ber om det (kalkulatorer, nettsider, spill, etc.)

Hva vil du gjøre i dag?`;
  }
  
  // Check for programming/tech questions
  if (query.includes('programer') || query.includes('kode') || query.includes('utvikl') || query.includes('javascript') || query.includes('html')) {
    return `Jeg elsker å snakke om programmering! Jeg kan forklare konsepter, diskutere teknikker, eller bygge fungerende apper for deg. Hva vil du lære om eller skal jeg lage noe for deg?`;
  }
  
  // Check for learning questions
  if (query.includes('lære') || query.includes('forstå') || query.includes('forklar') || query.includes('hvordan')) {
    return `Jeg kan hjelpe med å forklare ting! Jeg kan diskutere konsepter, gi eksempler, og svare på spørsmål om mange emner. Hva vil du lære mer om?`;
  }
  
  // Check for personal questions
  if (query.includes('hvem er du') || query.includes('hva er du')) {
    return `Jeg er KodeAssistent - en AI-assistent laget spesielt for norske brukere. Jeg kan ha samtaler på norsk og bygge fungerende webapplikasjoner basert på det du ber om. Hyggelig å møte deg!`;
  }
  
  // Default conversational response - more engaging and specific
  const responses = [
    `Interessant tema! Jeg kan diskutere mange ting med deg eller bygge apper når du trenger det. Kan du utdype litt mer hva du tenker på?`,
    `Det høres spennende ut! Som din norske AI-assistent kan jeg både samtale og lage apper. Fortell meg mer - hva vil du gjøre eller snakke om?`,
    `Jeg er her for å hjelpe! Enten det er samtaler, spørsmål eller app-bygging. Hva står på programmet i dag?`
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}
