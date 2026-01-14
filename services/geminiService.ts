
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

// Always create a new instance right before making an API call to ensure it uses the most up-to-date API key.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const chatWithPro = async (message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'You are an intelligent assistant for the Tamil Nadu Weighing Scale Association. You help members with regulatory compliance, technical troubleshooting for scales, and association queries. Be professional, accurate, and helpful.',
    },
  });
  const result = await chat.sendMessage({ message });
  return result.text;
};

export const getComplianceHelp = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: query,
    config: {
      tools: [{ googleSearch: {} }],
      systemInstruction: 'Search for the latest legal metrology rules and weighing scale regulations in India/Tamil Nadu.',
    },
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const generateMemberBanner = async (businessName: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [
        { text: `A professional corporate promotional banner for a company named "${businessName}" specializing in high-precision industrial weighing scales. Modern, minimalist, blue and white color scheme.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
        imageSize: "1K"
      }
    }
  });

  let imageUrl = '';
  // Iterate through parts to find the image part, as instructed by guidelines.
  for (const part of response.candidates?.[0]?.content.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }
  return imageUrl;
};

export const analyzeComplianceDocument = async (base64Data: string, mimeType: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Data, mimeType } },
        { text: "Analyze this weighing scale license or certification. Extract the expiry date, certificate number, and verify if it matches official Tamil Nadu Legal Metrology standards." }
      ]
    },
  });
  return response.text;
};
