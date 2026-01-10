import { Injectable } from '@nestjs/common';
import { Content, GoogleGenAI } from '@google/genai';
import { BasicPromptDto, ChatPromptDto, ImageGenerationDto, OrthographyDto, PokemonHelperDto } from './dtos';
import { basicPromptStreamUseCase, basicPromptUseCase, chatPromptStreamUseCase, 
  getPokemonHelpUseCase, getTriviaQuestionUseCase, 
  imageGenerationUseCase, orthographyCheckUseCase } from './use-cases';
import { TriviaQuestionDto } from './dtos/trivia-question.dto';

@Injectable()
export class GeminiService {
  private ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  private chatHistory = new Map<string, Content[]>();

  async basicPrompt(basicPromptDto: BasicPromptDto) {
    return basicPromptUseCase(this.ai, basicPromptDto);
  }

  async basicPromptStream(basicPromptDto: BasicPromptDto) {
    return basicPromptStreamUseCase(this.ai, basicPromptDto);
  }

  async orthographyCheck(orthographyDto: OrthographyDto) {
    return orthographyCheckUseCase(this.ai, orthographyDto);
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
}