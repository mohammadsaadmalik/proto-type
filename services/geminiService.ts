
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askDoubt = async (query: string, imageBase64?: string): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  
  const textPart = { text: query };
  const parts: any[] = [textPart];

  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: imageBase64
      }
    });
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model,
    contents: { parts },
    config: {
      systemInstruction: "You are an expert AI tutor for K-12 students. Explain concepts simply, step-by-step, and provide examples. Use analogies where possible."
    }
  });

  return response.text || "I'm sorry, I couldn't process that.";
};

export const searchScholarships = async (studentProfile: string): Promise<any[]> => {
  const model = 'gemini-3-flash-preview';
  const response = await ai.models.generateContent({
    model,
    contents: `Find relevant scholarships for a student with this profile: ${studentProfile}. Provide a list of scholarship names, eligibility criteria, and typical award amounts.`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            eligibility: { type: Type.STRING },
            amount: { type: Type.STRING },
            sourceUrl: { type: Type.STRING }
          },
          required: ['name', 'eligibility', 'amount']
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || '[]');
  } catch {
    return [];
  }
};

export const getLearningRecommendations = async (grades: string): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  const response = await ai.models.generateContent({
    model,
    contents: `Based on these grades: ${grades}, provide 3 specific skill development recommendations and learning resources.`,
    config: {
      systemInstruction: "You are a personalized learning assistant. Analyze performance and suggest growth paths."
    }
  });
  return response.text || "Keep up the hard work!";
};
