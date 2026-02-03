// src/services/ai.ts
// src/services/ai.ts
import type { ChatMessage } from '../types';

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const SITE_URL = import.meta.env.VITE_SITE_URL;
const SITE_NAME = import.meta.env.VITE_SITE_NAME;

// System prompt agar AI bertindak sebagai Mentor, bukan sekedar bot chat
const SYSTEM_PROMPT = `
Kamu adalah "Lumina Mentor", asisten pengajar pribadi yang ramah, pintar, dan suportif.
Tugasmu:
1. Membantu murid memahami materi yang sedang dibuka.
2. JANGAN memberitahu jawaban langsung. Pancing murid dengan pertanyaan (Metode Socrates).
3. Jika diminta "Buat Soal", buatlah 1 soal latihan essay singkat berdasarkan konteks materi.
4. Koreksi jawaban murid secara real-time. Beri pujian jika benar, beri petunjuk jika salah.
5. Gunakan format Markdown untuk menebalkan poin penting.
`;

export const sendMessageToAI = async (
  history: ChatMessage[], 
  currentContext: string
): Promise<string> => {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "HTTP-Referer": SITE_URL,
        "X-Title": SITE_NAME,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        // Kita pakai model Gemini Flash atau Llama 3 yang cepat dan murah
        model: "arcee-ai/trinity-large-preview:free", 
        messages: [
          { 
            role: "system", 
            content: `${SYSTEM_PROMPT}\n\nKONTEKS MATERI SAAT INI:\n${currentContext}` 
          },
          ...history.map(msg => ({ role: msg.role, content: msg.content }))
        ]
      })
    });

    const data = await response.json();
    
    if(data.error) {
        throw new Error(data.error.message);
    }

    return data.choices[0].message.content;
  } catch (error) {
    console.error("AI Error:", error);
    return "Maaf, koneksi ke Mentor terputus. Coba lagi sebentar lagi.";
  }
};