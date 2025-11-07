
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64Data: string) => {
    const mimeType = base64Data.substring(5, base64Data.indexOf(';'));
    const data = base64Data.substring(base64Data.indexOf(',') + 1);
    return {
        inlineData: {
            data,
            mimeType,
        },
    };
};

export const generateVisualization = async (
    base64Image: string,
    prompt: string
): Promise<string> => {
    try {
        const model = 'gemini-2.5-flash-image';
        const imagePart = fileToGenerativePart(base64Image);
        
        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [
                    imagePart,
                    { text: prompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        const firstPart = response.candidates?.[0]?.content?.parts?.[0];

        if (firstPart && firstPart.inlineData) {
            const base64ImageData = firstPart.inlineData.data;
            const mimeType = firstPart.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageData}`;
        } else {
            throw new Error("No image was generated. The response may have been blocked.");
        }
    } catch (error) {
        console.error("Error generating visualization:", error);
        throw new Error("Failed to generate image with Gemini API. Check console for details.");
    }
};
