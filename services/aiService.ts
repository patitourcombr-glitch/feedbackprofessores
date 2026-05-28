import { GoogleGenerativeAI } from "@google/generative-ai";

export const generateThankYouMessage = async (teacherName: string, comments: string): Promise<string> => {
  try {
    // A chave será injetada pelo Vite via define no vite.config.ts
    // @ts-ignore
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
        console.warn("API Key não configurada.");
        return `Obrigado, ${teacherName}! Recebemos seu feedback com carinho.`;
    }

    // Usando a biblioteca estável (@google/generative-ai)
    const genAI = new GoogleGenerativeAI(apiKey);
    // Modelo rápido e eficiente
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Você é a Pati, dona da agência de turismo pedagógico "Patitour".
      O professor(a) ${teacherName} acabou de preencher um formulário de feedback.
      Comentário: "${comments || '(sem comentários)'}".
      Escreva um agradecimento curto (máximo 2 frases), caloroso e personalizado.
      Termine com "Com carinho, Pati."
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text || `Obrigado, ${teacherName}! Recebemos seu feedback com carinho.`;
    
  } catch (error) {
    console.error("Erro ao gerar mensagem IA:", error);
    // Mensagem de fallback caso dê erro (sempre funciona)
    return `Obrigado, ${teacherName}! Sua opinião é muito importante para a Patitour.`;
  }
};