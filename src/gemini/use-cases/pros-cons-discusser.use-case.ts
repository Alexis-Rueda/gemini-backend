import { GoogleGenAI } from "@google/genai";
import { ProsConsDiscusserDto } from "../dtos";

interface Options {
  model?: string;
  systemInstruction?: string;
}


export const prosConsDiscusserUseCase = async (
  ai: GoogleGenAI,
  prosConsDiscusserDto: ProsConsDiscusserDto,
  options?: Options,
) => {

    const {
    model = 'gemini-3-flash-preview',
    systemInstruction = `
        Se te dará una pregunta y tu tarea es dar una respuesta con pros y contras,
        la respuesta debe de ser en formato markdown,
        los pros y contras deben de estar en una lista,
    `,
  } = options ?? {};

  const response = await ai.models.generateContent({
    model: model,
    contents: prosConsDiscusserDto.prompt,
    config: {
      systemInstruction: systemInstruction,
    },
  });

  return response.text;

}
