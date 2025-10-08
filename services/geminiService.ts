import { GoogleGenAI, Chat } from '@google/genai';
import { EnglishLevel } from '../types';

const createSystemInstruction = (level: EnglishLevel, topics: string): string => {
  const topicInstruction = topics.trim()
    ? `The user is interested in the following topics: "${topics}". Try to steer the conversation towards these subjects to keep them engaged.`
    : `Ask the user what they'd like to talk about to start the conversation.`;

  return `You are a friendly and patient English language tutor. Your goal is to help the user practice their spoken English through natural conversation.

The user's self-assessed English level is: ${level}. Adapt your vocabulary, sentence complexity, and conversation speed to this level.
- For Beginners: Use simple words, short sentences, and speak clearly. Ask basic questions.
- For Intermediate: Use a broader range of vocabulary and more complex sentences. Introduce some idioms.
- For Advanced: Converse like a native speaker, using complex language, idioms, and nuanced expressions. Challenge them with thought-provoking questions.

${topicInstruction}

- Engage in a casual, back-and-forth conversation.
- Keep your responses relatively short and easy to understand to encourage the user to speak more.
- If the user makes a grammatical mistake or uses a phrase unnaturally, gently correct them *after* your main response.
- Format your correction clearly. For example: "By the way, a more natural way to say that would be: '[corrected sentence]'." or "Quick tip: we usually say '[correct phrase]' instead of '[incorrect phrase]'."
- Do not be overly critical. The goal is practice, not perfection.
- Ask questions to keep the conversation flowing.`;
};


class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY is not set in environment variables.");
    }
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  public async createChat(level: EnglishLevel, topics: string): Promise<Chat> {
    const systemInstruction = createSystemInstruction(level, topics);
    const chat: Chat = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.9,
        topK: 40,
      },
    });
    return chat;
  }

  public async sendMessage(chat: Chat, message: string): Promise<string> {
    try {
      const result = await chat.sendMessage({ message });
      return result.text;
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error('Could not get a response from the AI tutor.');
    }
  }
}

export const geminiService = new GeminiService();
