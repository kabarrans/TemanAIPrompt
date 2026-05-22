
import { GoogleGenAI, Type } from "@google/genai";
import { Language, PromptResult, PromptConfig, MediaMode } from "../types";

const PROMPT_INSTRUCTION = (lang: Language, config: PromptConfig, mode: MediaMode) => {
  if (mode === MediaMode.VIDEO) {
    return `
You are an expert prompt engineer. Analyze the attached video and extract:
1. An incredibly detailed IMAGE prompt to recreate the starting/opening frame of this video.
2. A detailed, professional VIDEO generation prompt to recreate the motion sequence from the uploaded video. It must include a second-by-second timeline breakdown (e.g., [0s-2s], [2s-4s], etc.) of the camera kinetics, subject dynamics, physics, and lighting changes.

USER PREFERENCES:
- Language: ${lang === Language.ENGLISH ? 'English' : 'Indonesian'}
- Preferred Style Override: ${config.style}
- Face Consistency Focus: ${config.faceConsistency ? 'YES (Provide extremely detailed facial descriptions)' : 'Standard'}
- Scene Detection: ${config.sceneDetection ? 'YES (Describe transitions, camera movement, speed, action)' : 'General'}

STRICT OUTPUT FORMAT:
You MUST provide the response in exactly three parts, separated by "|||SEP|||". Do not write any other headers or prose outside of this structure.

Part 1: The IMAGE generation prompt (to create the starting frame image of the video).
Part 2: The VIDEO & SOUND generation prompt. This MUST be a masterclass prompt for video generators (like Sora, Runaway Gen-3, Luma, Kling) that explicitly provides a structured second-by-second chronicle of events (e.g., "[0s - 1s]: ...", "[1s - 2s]: ...") detailing focal shifts, specific scale movements, physics, speeds, transitions, actions, and environmental atmospheric changes matching the uploaded video. Underneath the video timeline, you MUST add an explicit section titled "**SOUND/AUDIO DESIGN PROMPT**" designed for AI sound generator engines (like ElevenLabs SFX, Suno, Udio) describing relevant environmental sound effects, background hums, synchronous movement noises, audio transitions, and background score characteristics to sync beautifully with the video actions.
Part 3: A raw JSON object with keys:
{
  "image_starting_prompt": "Prompt for reproducing the first frame image",
  "video_generation_prompt": "Prompt for producing the video motion/effects with second-by-second motion highlights",
  "subject": "Detailed subject description and timeline behavior",
  "environment": "Setting and background details with dynamic changes",
  "style": "Specific art/photography/cinematographic style",
  "lighting": "Advanced lighting analysis (direction, temperature, intensity and potential changes)",
  "color_palette": "Hex codes or detailed color names",
  "composition": "Framing, angle, lens choice, and camera kinetics",
  "face_details": "Precise facial descriptions and expressions (if applicable)",
  "mood": "Emotional atmosphere",
  "negative_prompt": "What to avoid"
}
`;
  } else {
    return `
You are an expert prompt engineer. Analyze the attached image and extract a detailed, consistent AI prompt.

USER PREFERENCES:
- Language: ${lang === Language.ENGLISH ? 'English' : 'Indonesian'}
- Preferred Style Override: ${config.style}
- Face Consistency Focus: ${config.faceConsistency ? 'YES (Provide extremely detailed facial feature descriptions: eye color, shape, bone structure, skin texture, unique identifiers)' : 'Standard'}

STRICT OUTPUT FORMAT:
You MUST provide the response in exactly two parts, separated by "|||SEP|||". Do not write any other headers or prose outside of this structure.

Part 1: A narrative, master prompt designed for high-end AI generators.
Part 2: A raw JSON object with keys:
{
  "subject": "Detailed subject description",
  "environment": "Setting and background details",
  "style": "Specific art/photography style",
  "lighting": "Advanced lighting analysis (direction, temperature, intensity)",
  "color_palette": "Hex codes or detailed color names",
  "composition": "Framing, angle, and camera specs",
  "face_details": "Precise facial descriptions (if applicable)",
  "technical_settings": "Lens, shutter, aperture, or render engine specs",
  "mood": "Emotional atmosphere",
  "negative_prompt": "What to avoid"
}
`;
  }
};

export const analyzeMedia = async (
  file: File,
  language: Language,
  config: PromptConfig,
  customApiKey?: string,
  mode: MediaMode = MediaMode.IMAGE
): Promise<PromptResult> => {
  const apiKey = customApiKey || process.env.API_KEY;
  if (!apiKey) throw new Error("API Key is missing. Silakan masukkan API Key Anda.");

  const ai = new GoogleGenAI({ apiKey });
  
  const base64Data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: {
      parts: [
        { text: PROMPT_INSTRUCTION(language, config, mode) },
        { inlineData: { data: base64Data, mimeType: file.type } },
      ],
    },
    config: {
      temperature: config.strength,
      topP: 0.8,
    }
  });

  const rawText = response.text || "";
  const parts = rawText.split("|||SEP|||");

  if (mode === MediaMode.VIDEO) {
    let videoImagePrompt = "";
    let textPrompt = "";
    let jsonPromptRaw = "";
    
    if (parts.length >= 3) {
      videoImagePrompt = parts[0].trim();
      textPrompt = parts[1].trim();
      jsonPromptRaw = parts.slice(2).join("|||SEP|||");
    } else if (parts.length === 2) {
      videoImagePrompt = parts[0].trim();
      textPrompt = parts[1].trim();
    } else {
      textPrompt = rawText;
    }

    let jsonPrompt = "{}";
    const firstBrace = jsonPromptRaw.indexOf('{');
    const lastBrace = jsonPromptRaw.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      jsonPrompt = jsonPromptRaw.substring(firstBrace, lastBrace + 1);
    } else {
      const fb = rawText.indexOf('{');
      const lb = rawText.lastIndexOf('}');
      if (fb !== -1 && lb !== -1 && lb > fb) {
        jsonPrompt = rawText.substring(fb, lb + 1);
      }
    }

    return {
      textPrompt: textPrompt,
      jsonPrompt: jsonPrompt,
      videoImagePrompt: videoImagePrompt
    };
  } else {
    const textPrompt = parts[0] || "";
    const jsonPromptRaw = parts.slice(1).join("|||SEP|||");

    let jsonPrompt = "{}";
    const firstBrace = jsonPromptRaw.indexOf('{');
    const lastBrace = jsonPromptRaw.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      jsonPrompt = jsonPromptRaw.substring(firstBrace, lastBrace + 1);
    } else {
      const fb = rawText.indexOf('{');
      const lb = rawText.lastIndexOf('}');
      if (fb !== -1 && lb !== -1 && lb > fb) {
        jsonPrompt = rawText.substring(fb, lb + 1);
      }
    }

    return {
      textPrompt: textPrompt.trim() || rawText.split('{')[0].trim(),
      jsonPrompt: jsonPrompt.trim(),
    };
  }
};
