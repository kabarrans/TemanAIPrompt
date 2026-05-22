
export enum Language {
  INDONESIAN = 'id',
  ENGLISH = 'en'
}

export enum OutputFormat {
  TEXT = 'text',
  JSON = 'json'
}

export enum MediaMode {
  IMAGE = 'image',
  VIDEO = 'video'
}

export type PromptStyle = 'auto' | 'photorealistic' | 'digital_art' | 'anime' | 'cinematic' | 'cyberpunk' | 'oil_painting';

export interface PromptConfig {
  style: PromptStyle;
  strength: number; // 0.1 to 1.0 (temperature)
  faceConsistency: boolean;
  sceneDetection: boolean;
}

export interface PromptResult {
  textPrompt: string;
  jsonPrompt: string;
  videoImagePrompt?: string;
  metadata?: {
    lightingInfo?: string;
    styleDetected?: string;
  };
}

export interface AppTranslation {
  title: string;
  subtitle: string;
  uploadLabel: string;
  generateBtn: string;
  generating: string;
  copySuccess: string;
  downloadLabel: string;
  settingsTitle: string;
  styles: Record<PromptStyle, string>;
  labels: {
    style: string;
    strength: string;
    faceLock: string;
    sceneDetection: string;
    creative: string;
    precise: string;
    apiKeyLabel: string;
    apiKeyHint: string;
    apiKeyPlaceholder: string;
    apiKeyStatusDefault: string;
    apiKeyStatusCustom: string;
    apiKeyTutorialTitle: string;
    apiKeyTutorialStep1: string;
    apiKeyTutorialStep2: string;
    apiKeyTutorialStep3: string;
    apiKeyRequiredWarning: string;
    videoImagePromptTab: string;
    videoPromptTab: string;
  };
  modes: {
    image: string;
    video: string;
  };
  formats: {
    text: string;
    json: string;
  };
  errors: {
    noMedia: string;
    apiError: string;
    wrongType: string;
  };
}

export const translations: Record<Language, AppTranslation> = {
  [Language.ENGLISH]: {
    title: "Teman AI - Dapatkan Prompt",
    subtitle: "Dapatkan Prompt Hanya Dengan Satu Klik",
    uploadLabel: "Click to upload or drag and drop",
    generateBtn: "Generate Expert Prompt",
    generating: "Analyzing media details...",
    copySuccess: "Copied!",
    downloadLabel: "Download JSON",
    settingsTitle: "Expert Settings",
    styles: {
      auto: "Auto Detect",
      photorealistic: "Photorealistic",
      digital_art: "Digital Art",
      anime: "Anime / Manga",
      cinematic: "Cinematic Movie",
      cyberpunk: "Cyberpunk / Neon",
      oil_painting: "Oil Painting"
    },
    labels: {
      style: "Preferred Style",
      strength: "Prompt Creativity",
      faceLock: "Face Consistency Lock",
      sceneDetection: "Auto Scene Detection",
      creative: "Creative",
      precise: "Precise",
      apiKeyLabel: "Gemini API Key (Optional)",
      apiKeyHint: "Enter your own Gemini API Key to bypass query limits. It stores safely in your local browser.",
      apiKeyPlaceholder: "AIzaSy...",
      apiKeyStatusDefault: "Default Key",
      apiKeyStatusCustom: "Own Key",
      apiKeyTutorialTitle: "How to get a Gemini API Key:",
      apiKeyTutorialStep1: "1. Open Google AI Studio",
      apiKeyTutorialStep2: "2. Click 'Create API Key'",
      apiKeyTutorialStep3: "3. Copy & paste it above",
      apiKeyRequiredWarning: "⚠️ Note: To avoid query limits or errors, please enter your own Gemini API Key in the settings panel.",
      videoImagePromptTab: "Start-Frame Image Prompt",
      videoPromptTab: "Video Sequence Prompt"
    },
    modes: {
      image: "Image Mode",
      video: "Video Mode"
    },
    formats: {
      text: "Text Prompt",
      json: "JSON Prompt"
    },
    errors: {
      noMedia: "Please upload a file first.",
      apiError: "Failed to generate prompt. Please try again.",
      wrongType: "Incorrect file type for selected mode."
    }
  },
  [Language.INDONESIAN]: {
    title: "Teman AI - Dapatkan Prompt",
    subtitle: "Dapatkan Prompt Hanya Dengan Satu Klik",
    uploadLabel: "Klik untuk unggah atau seret file",
    generateBtn: "Hasilkan Prompt Pakar",
    generating: "Menganalisis detail media...",
    copySuccess: "Disalin!",
    downloadLabel: "Unduh JSON",
    settingsTitle: "Pengaturan Pakar",
    styles: {
      auto: "Deteksi Otomatis",
      photorealistic: "Fotorealistik",
      digital_art: "Seni Digital",
      anime: "Anime / Manga",
      cinematic: "Film Sinematik",
      cyberpunk: "Cyberpunk / Neon",
      oil_painting: "Lukisan Cat Minyak"
    },
    labels: {
      style: "Gaya Pilihan",
      strength: "Kreativitas Prompt",
      faceLock: "Kunci Konsistensi Wajah",
      sceneDetection: "Deteksi Adegan Otomatis",
      creative: "Kreatif",
      precise: "Presisi",
      apiKeyLabel: "API Key Gemini (Opsional)",
      apiKeyHint: "Masukkan API Key Gemini Anda sendiri untuk menghindari limit. Tersimpan aman di browser Anda.",
      apiKeyPlaceholder: "AIzaSy...",
      apiKeyStatusDefault: "Key Default",
      apiKeyStatusCustom: "Key Sendiri",
      apiKeyTutorialTitle: "Cara mendapatkan API Key Gemini:",
      apiKeyTutorialStep1: "1. Buka Google AI Studio",
      apiKeyTutorialStep2: "2. Klik 'Create API Key'",
      apiKeyTutorialStep3: "3. Salin & tempel di atas",
      apiKeyRequiredWarning: "⚠️ Peringatan: Anda WAJIB mengisi API Key Gemini Anda sendiri di menu pengaturan sebelah kiri agar aplikasi berjalan lancar dan terhindar dari batas limit kuota.",
      videoImagePromptTab: "Prompt Gambar Awal",
      videoPromptTab: "Prompt Sekuens Video"
    },
    modes: {
      image: "Mode Gambar",
      video: "Mode Video"
    },
    formats: {
      text: "Prompt Teks",
      json: "Prompt JSON"
    },
    errors: {
      noMedia: "Harap unggah file terlebih dahulu.",
      apiError: "Gagal menghasilkan prompt. Silakan coba lagi.",
      wrongType: "Jenis file tidak sesuai dengan mode terpilih."
    }
  }
};
