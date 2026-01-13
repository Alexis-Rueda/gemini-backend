import { GoogleGenAI } from '@google/genai';
import { OrthographyDto } from '../dtos';

interface Options {
  model?: string;
  systemInstruction?: string;
}

export const orthographyCheckUseCase = async (
  ai: GoogleGenAI,
  orthographyDto: OrthographyDto,
  options?: Options,
) => {

    const {
    model = 'gemini-3-flash-preview',
    systemInstruction = `
        Te serán proveídos textos en español con posibles errores ortográficos y gramaticales,
        Las palabras usadas deben de existir en el diccionario de la Real Academia Española,
        Debes de responder en formato JSON, 
        tu tarea es corregirlos y retornar información soluciones, 
        también debes de dar un porcentaje de acierto por el usuario,
        
        Si no hay errores, debes de retornar un mensaje de felicitaciones.

        Ejemplo de salida (sólo regresa el objeto JSON, nada más):
        {
          userScore: number,
          errors: string[], // ['error -> solución']
          message: string, //  Usa emojis y texto para felicitar al usuario
        }
    `,
  } = options ?? {};

  const response = await ai.models.generateContent({
    model: model,
    contents: orthographyDto.prompt,
    config: {
      systemInstruction: systemInstruction,
    },
  });

  return JSON.parse(response.text ?? '{}');

}