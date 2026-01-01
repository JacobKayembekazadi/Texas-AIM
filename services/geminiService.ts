
import { GoogleGenAI, Modality } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBookSummary = async (bookTitle: string, author: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a concise, professional educational summary (max 150 words) for the textbook "${bookTitle}" by ${author}. Focus on key learning objectives and accessibility features likely present in this Texas AIM material.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Summary currently unavailable. Please contact the TEA administrator.";
  }
};

export const getSimulatedChapter = async (bookTitle: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short excerpt (about 200 words) from the first chapter of a school textbook titled "${bookTitle}". Include one educational diagram description (alt-text style) in a blockquote. Format with professional headers.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating chapter:", error);
    return "Chapter content loading failed.";
  }
};

export const generateAudio = async (text: string, voice: string = 'Kore'): Promise<Uint8Array | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Read the following educational text clearly and at a steady pace: ${text.substring(0, 1000)}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return decode(base64Audio);
    }
    return null;
  } catch (error) {
    console.error("Error generating audio:", error);
    return null;
  }
};

// Helper for decoding base64 to Uint8Array (Standard implementation)
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Helper to decode raw PCM to AudioBuffer
export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
