import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const streamGeminiResponse = async function* (
  userMessage: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[]
) {
  try {
    const model = 'gemini-2.5-flash';
    
    // Transform history for the Chat API
    // Note: In a real app, you might want to limit history length
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: `You are "Mouldy", the helpful AI assistant for VR Moulds. 
        You are an expert in silicone moulds, epoxy resin, candle making, and crafting.
        
        Your goals:
        1. Help customers choose the right mould for their project.
        2. Give technical advice on mixing resin, avoiding bubbles, and demoulding.
        3. Suggest creative ideas for using our products.
        4. Be friendly, encouraging, and concise.
        
        Do not mention competitors. Focus on general crafting advice and the types of products a mould store would sell.`,
      },
      history: history, 
    });

    const result = await chat.sendMessageStream({ message: userMessage });

    for await (const chunk of result) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        yield c.text;
      }
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    yield "I'm having a little trouble connecting to my creative brain right now. Please check your API key or try again later!";
  }
};