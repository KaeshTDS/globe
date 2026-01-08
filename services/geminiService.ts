
import { GoogleGenAI, Type } from "@google/genai";
import { CountryInfo, PlaceInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchCountryFacts = async (countryName: string): Promise<CountryInfo> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Tell me about the country: ${countryName}. Make it fun for a 7-year-old kid!`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          capital: { type: Type.STRING },
          funFacts: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Exactly 3 very exciting fun facts."
          },
          food: { type: Type.STRING, description: "A famous yummy food from there." },
          animal: { type: Type.STRING, description: "A cool animal found there." },
          greeting: { type: Type.STRING, description: "How they say 'Hello' there." },
          emoji: { type: Type.STRING, description: "A few emojis representing the country." }
        },
        required: ["name", "capital", "funFacts", "food", "animal", "greeting", "emoji"]
      },
      systemInstruction: "You are a friendly, enthusiastic geography teacher for young children. Use simple, exciting language. Be brief and engaging."
    }
  });

  try {
    const text = response.text.trim();
    return JSON.parse(text) as CountryInfo;
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    throw new Error("Failed to learn about this country!");
  }
};

export const fetchPlaceFacts = async (placeName: string, country: string): Promise<PlaceInfo> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Tell me the magical story of ${placeName} in ${country}. Imagine you are a time-traveler!`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          location: { type: Type.STRING },
          story: { type: Type.STRING, description: "A short, magical story about why this place was built." },
          funFacts: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "3 mind-blowing facts for kids."
          },
          builtBy: { type: Type.STRING, description: "Who built it? Use simple names." },
          age: { type: Type.STRING, description: "How old is it? e.g. 'Over 2,000 years!'" },
          emoji: { type: Type.STRING, description: "A single monument emoji." }
        },
        required: ["name", "location", "story", "funFacts", "builtBy", "age", "emoji"]
      },
      systemInstruction: "You are a time-traveling explorer who loves sharing secrets of the past with curious children. Use words like 'imagine', 'wonder', and 'amazing'."
    }
  });

  try {
    const text = response.text.trim();
    return JSON.parse(text) as PlaceInfo;
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    throw new Error("The time machine broke! Try another place.");
  }
};

export const generatePlaceImage = async (placeName: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A vibrant, high-quality, kid-friendly 3D Pixar-style adventure illustration of ${placeName}. Bright colors, magical atmosphere, historical but friendly. 4k resolution, no text.`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Could not generate a picture of this magical place!");
};
