import { createPartFromUri, createUserContent, GoogleGenAI } from "@google/genai";

interface Options {
    prompt?: string;
    audioFile: Express.Multer.File;
}


export const audioToTextUseCase = async (ai: GoogleGenAI, options: Options) => {

    const { prompt, audioFile } = options;

    const myfile = await ai.files.upload({
        file: audioFile.path,
        config: { mimeType: audioFile.mimetype },
    });

    const instructions = prompt ?? "Generate a transcript of the speech.";

    const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: createUserContent([
            createPartFromUri(myfile.uri!, myfile.mimeType!),
            { text: instructions  + " Do not give other information, only the instructions." },
        ]),
        config: {
            responseMimeType: "text/plain",
        }
    });
    
    return { transcript: result.text };

  
}