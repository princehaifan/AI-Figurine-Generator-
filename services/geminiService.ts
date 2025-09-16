
import { GoogleGenAI, Modality } from "@google/genai";

const BASE_PROMPT = `Create a 1/7 scale commercialized figurine of the characters in the picture, in a realistic style, in a real environment. The figurine is placed on a computer desk. The figurine has a round transparent acrylic base, with no text on the base. The content on the computer screen is a 3D modeling process of this figúrine. Next to the computer screen a toy packaging box, designed reminiscent of high-qu figures, printed with packaging features illustrations. Conclusion style collectible hal artwork. Generate image dimensional flat`;

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Helper function to convert File to a base64 string and format it for the API
const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            // Remove the data URL prefix
            resolve(reader.result.split(',')[1]);
        } else {
            reject(new Error("Failed to read file as data URL."));
        }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
  
  const data = await base64EncodedDataPromise;
  return {
    inlineData: { data, mimeType: file.type },
  };
};

export const generateFigurineImage = async (imageFile: File, aspectRatio: string): Promise<string> => {
    try {
        const imagePart = await fileToGenerativePart(imageFile);
        
        // Add aspect ratio instruction to the prompt
        const fullPrompt = `${BASE_PROMPT}. The final output image must have a ${aspectRatio} aspect ratio.`;
        const textPart = { text: fullPrompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [imagePart, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                const mimeType = part.inlineData.mimeType;
                return `data:${mimeType};base64,${base64ImageBytes}`;
            }
        }

        // Check for text response if no image is found, which could be a safety policy response
        const textResponse = response.text;
        if (textResponse) {
             throw new Error(`API returned a text response instead of an image: ${textResponse}`);
        }

        throw new Error("No image was generated. The response may have been blocked or empty.");

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error) {
            // Re-throw with a more user-friendly message
            throw new Error(error.message);
        }
        throw new Error("An unknown error occurred during image generation.");
    }
};
