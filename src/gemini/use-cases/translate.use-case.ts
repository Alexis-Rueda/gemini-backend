import { GoogleGenAI } from '@google/genai';
import { TranslateDto } from '../dtos';

interface Options {
  model?: string;
  systemInstruction?: string;
}

export const translateUseCase = async (
  ai: GoogleGenAI,
  translateDto: TranslateDto,
  options?: Options,
) => {
  const { prompt, lang } = translateDto;
  const {
    model = 'gemini-3-flash-preview',
    systemInstruction = `
      Se te dará un texto y tu tarea es traducirlo al idioma especificado,
      la respuesta debe de ser en formato markdown.
    `,
  } = options ?? {};

  const response = await ai.models.generateContent({
    model: model,
    contents: `Traduce el siguiente texto al idioma ${lang}:${ prompt }`,
    config: {
      systemInstruction: systemInstruction,
    },
  });

  return { message: response.text };
};