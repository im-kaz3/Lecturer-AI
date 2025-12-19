import { GoogleGenAI, Modality } from "@google/genai";
import { VoiceName } from "../types";

// Ensure API key is available
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-to-prevent-crash' });

export const generateLectureAudio = async (
  text: string,
  styleInstruction: string,
  voice: VoiceName = VoiceName.Fenrir
): Promise<string> => {
  if (!apiKey) throw new Error("API Key not found.");

  // Combining style and content into a single prompt for the model
  // The system instruction pattern can also be used, but direct prompting works well for specific delivery instructions.
  const prompt = `
Style Instruction: ${styleInstruction}

Content to read:
${text}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice },
          },
        },
      },
    });

    const candidate = response.candidates?.[0];
    const audioPart = candidate?.content?.parts?.[0];

    if (!audioPart || !audioPart.inlineData || !audioPart.inlineData.data) {
      throw new Error("No audio data returned from the model.");
    }

    return audioPart.inlineData.data;
  } catch (error) {
    console.error("Gemini TTS Error:", error);
    throw error;
  }
};