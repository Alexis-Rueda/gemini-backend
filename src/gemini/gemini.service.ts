import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { BasicPromptDto, OrthographyDto } from './dtos';
import { basicPromptStreamUseCase, basicPromptUseCase, orthographyCheckUseCase } from './use-cases';

@Injectable()
export class GeminiService {
  private ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  async basicPrompt(basicPromptDto: BasicPromptDto) {
    return basicPromptUseCase(this.ai, basicPromptDto);
  }

  async basicPromptStream(basicPromptDto: BasicPromptDto) {
    return basicPromptStreamUseCase(this.ai, basicPromptDto);
  }

  async orthographyCheck(orthographyDto: OrthographyDto) {
    return orthographyCheckUseCase(this.ai, orthographyDto);
  }
}