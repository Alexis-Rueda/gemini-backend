import { Injectable } from '@nestjs/common';
import { Content, GoogleGenAI } from '@google/genai';
import { BasicPromptDto, ChatPromptDto, ImageGenerationDto, OrthographyDto, PokemonHelperDto, ProsConsDiscusserDto, TranslateDto, TriviaQuestionDto } from './dtos';
import { basicPromptStreamUseCase, basicPromptUseCase, chatPromptStreamUseCase, 
  getPokemonHelpUseCase, getTriviaQuestionUseCase, 
  imageGenerationUseCase, orthographyCheckUseCase, 
  prosConsDiscusserUseCase,
  prosConsStreamUseCase,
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
  
}