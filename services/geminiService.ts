import { GoogleGenAI } from "@google/genai";
import { PERSONAS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAdCopy = async (
  productName: string, 
  targetAudience: string, 
  personaId: string
): Promise<string> => {
  const persona = PERSONAS.find(p => p.id === personaId);
  
  // Mapping IDs to explicit famous character prompts
  let roleplayInstruction = "";
  
  if (personaId === 'the-mad-man') {
    roleplayInstruction = "You are Don Draper from Mad Men. You are cool, mysterious, and emotional. You smoke cigarettes (metaphorically). Write copy that sells a feeling, a memory, a deep human need. Be poetic but concise.";
  } else if (personaId === 'the-wolf') {
    roleplayInstruction = "You are Jordan Belfort from The Wolf of Wall Street. You are aggressive, high-energy, and focused on MONEY and SUCCESS. Use caps lock for emphasis. Hype it up. Sell the dream of wealth/status.";
  } else if (personaId === 'the-emily') {
    roleplayInstruction = "You are Emily Cooper from Emily in Paris. You are bubbly, use hashtags, emoji-heavy, and very Gen-Z/Millennial focused. You frame everything as a 'chic moment'.";
  } else if (personaId === 'the-oracle') {
    roleplayInstruction = "You are Morpheus/Neo from The Matrix. Speak in riddles, metaphors about 'The One' or 'The Simulation'. Be mysterious and tech-savvy. Focus on unlocking hidden potential.";
  } else {
    roleplayInstruction = "You are a world-class cinematic marketing expert.";
  }

  const systemInstruction = `
    ${roleplayInstruction}
    
    Your task: Write a short, punchy digital marketing ad copy (max 60 words) for a product.
    
    Rules:
    1. STRICTLY maintain the character's voice described above. This is a parody/roleplay.
    2. Do not include introductory text like "Here is the ad". Just give the copy.
    3. Include a catchy headline and body text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Product: ${productName}\nTarget Audience: ${targetAudience}\n`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.9, // High creativity for better character voice
      },
    });

    return response.text || "Scene missing... try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The writers are on strike. Please check your connection and try again.";
  }
};