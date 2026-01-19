import * as path from 'path';
import * as fs from 'fs';

import { Injectable, NotFoundException } from '@nestjs/common';
import { Content, GoogleGenAI } from '@google/genai';
import { AudioToTextDto, BasicPromptDto, ChatPromptDto, ImageGenerationDto, OrthographyDto, PokemonHelperDto, ProsConsDiscusserDto, TextToAudioDto, TranslateDto, TriviaQuestionDto } from './dtos';
import { audioToTextUseCase, basicPromptStreamUseCase, basicPromptUseCase, chatPromptStreamUseCase, 
  getPokemonHelpUseCase, getTriviaQuestionUseCase, 
  imageGenerationUseCase, orthographyCheckUseCase, 
  prosConsDiscusserUseCase,
  prosConsStreamUseCase,
  textToAudioUseCase,
  translateUseCase} from './use-cases';

@Injectable()
export class GeminiService {
  private ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  private chatHistory = new Map<string, Content[]>();

  // Servicios del curso con Flutter y NestJS
  async basicPrompt(basicPromptDto: BasicPromptDto) {
    return basicPromptUseCase(this.ai, basicPromptDto);
  }

  async basicPromptStream(basicPromptDto: BasicPromptDto) {
    return basicPromptStreamUseCase(this.ai, basicPromptDto);
  }

  async chatStream(chatPromptDto: ChatPromptDto) {
    const chatHistory = this.getChatHistory(chatPromptDto.chatId);
    return chatPromptStreamUseCase(this.ai, chatPromptDto, {
      history: chatHistory,
    });
  }

  saveMessage(chatId: string, message: Content) {
    const messages = this.getChatHistory(chatId);
    messages.push(message);
    this.chatHistory.set(chatId, messages);
  }

  getChatHistory(chatId: string) {
    return structuredClone(this.chatHistory.get(chatId) ?? []);
  }

  imageGeneration(imageGenerationDto: ImageGenerationDto) {
    return imageGenerationUseCase(this.ai, imageGenerationDto);
  }

  getGeneratedImage(fileId: string) {
    const filePath = path.resolve(
      __dirname,
      '../../public/ai-images/',
      `${fileId}.png`,
    );

    const wasFound = fs.existsSync(filePath);
    if (!wasFound) throw new NotFoundException(`File ${fileId} not found`);

    return filePath;
  }

  getPokemonHelp(pokemonHelperDto: PokemonHelperDto) {
    return getPokemonHelpUseCase(this.ai, pokemonHelperDto);
  }

  getTriviaQuestion(triviaQuestionDto: TriviaQuestionDto) {
    return getTriviaQuestionUseCase(this.ai, triviaQuestionDto);
  }

  // Servicios del curso con Angular y NestJS
  async orthographyCheck(orthographyDto: OrthographyDto) {
    return orthographyCheckUseCase(this.ai, orthographyDto);
  }

  async prosConsDicusser({ prompt }: ProsConsDiscusserDto) {
    return await prosConsDiscusserUseCase(this.ai, { prompt });
  }

  async prosConsDiscusserStream({ prompt }: ProsConsDiscusserDto) {
    return await prosConsStreamUseCase(this.ai, { prompt });
  }

  async translate(translateDto: TranslateDto) {
    return await translateUseCase(this.ai, translateDto);
  }
  
  async textToAudio(textToAudioDto: TextToAudioDto) {
    return await textToAudioUseCase(this.ai, textToAudioDto);
  }

  async textToAudioGetter(fileId: string) {
    const filePath = path.resolve(
      __dirname,
      '../../public/ai-audio/',
      `${fileId}.wav`,
    );

    const wasFound = fs.existsSync(filePath);
    if (!wasFound) throw new NotFoundException(`File ${fileId} not found`);

    return filePath;
  }

  async audioToText(audioFile: Express.Multer.File, audioToTextDto: AudioToTextDto) {
    const { prompt } = audioToTextDto;
    return await audioToTextUseCase(this.ai, { prompt, audioFile });
  }
  
}