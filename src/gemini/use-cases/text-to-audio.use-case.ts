import * as fs from 'node:fs';
import * as path from 'node:path';
import wav from 'wav';

import { GoogleGenAI } from '@google/genai';
import { TextToAudioDto } from '../dtos';
import { NotFoundException } from '@nestjs/common';


async function saveWaveFile(
   filename,
   pcmData,
   channels = 1,
   rate = 24000,
   sampleWidth = 2,
) {
   return new Promise((resolve, reject) => {
      const writer = new wav.FileWriter(filename, {
            channels,
            sampleRate: rate,
            bitDepth: sampleWidth * 8,
      });

      writer.on('finish', resolve);
      writer.on('error', reject);

      writer.write(pcmData);
      writer.end();
   });
}


interface Options {
  model?: string;
  systemInstruction?: string;
}

const AI_AUDIO_PATH = path.join(
  __dirname,
  '..',
  '..',
  '..',
  'public/ai-audio',
);

const voices = {
    Zephyr: 'Zephyr',
    Kore: 'Kore',
    Achird: 'Achird'
};

export const textToAudioUseCase = async (
  ai: GoogleGenAI,
  textToAudioDto: TextToAudioDto,
  options?: Options,
) => {
  const { prompt, voice } = textToAudioDto;

  const selectedVoice = voices[voice as keyof typeof voices] || 'Zephyr';
  const fileId = new Date().getTime().toString();
  const speechFile = path.resolve(`${AI_AUDIO_PATH}/${fileId}.wav`);

  fs.mkdirSync(AI_AUDIO_PATH, { recursive: true });

  const {
    model = 'gemini-2.5-flash-preview-tts',
    systemInstruction = `Say cheerfully`,
  } = options ?? {};

  const response = await ai.models.generateContent({
    model: model,
    contents: [{ parts: [{ text: `${systemInstruction}: ${prompt}` }] }],
    config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: selectedVoice },
              },
          },
    },
  });

  const data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  const audioBuffer = Buffer.from(data as string, 'base64');
  await saveWaveFile(speechFile, audioBuffer);

  const filePath = path.resolve(
    __dirname,
    '../../../public/ai-audio/',
    `${fileId}.wav`,
  );
  
  const wasFound = fs.existsSync(filePath);

  if (!wasFound) throw new NotFoundException(`File ${fileId} not found`);

  return {
    path: `localhost:3000/api/gemini/text-to-audio/${fileId}`,
  };
};