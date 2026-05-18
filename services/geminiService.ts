
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async getChatResponse(prompt: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[]) {
    const chat = this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: "You are DevMind AI, an elite coding assistant. Provide clean, efficient, and well-documented code. Be concise but educational. Use Markdown for formatting.",
      }
    });

    const response = await chat;
    return response.text;
  }

  async analyzeCode(code: string, language: string) {
    const prompt = `Analyze this ${language} code for bugs, performance issues, and best practice violations. Provide a structured response with: 1. Bugs found, 2. Suggested Fixes, 3. Improved Code. \n\nCode:\n${code}`;
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 4000 }
      }
    });
    return response.text;
  }

  async generateStudyPath(topic: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a structured study session for learning ${topic}. Return a JSON object following this schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            codeExample: { type: Type.STRING },
            exercises: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "content", "exercises"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  }

  async generateProjectIdeas(skills: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 3 innovative project ideas for a developer with skills in: ${skills}. Return a JSON array of objects.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              stack: { type: Type.ARRAY, items: { type: Type.STRING } },
              complexity: { type: Type.STRING, enum: ["Beginner", "Intermediate", "Advanced"] }
            },
            required: ["title", "description", "stack", "complexity"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  }
}

export const gemini = new GeminiService();
