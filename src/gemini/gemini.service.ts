import { Injectable } from '@nestjs/common';

@Injectable()
export class GeminiService {

    basicPrompt(): string {
        return 'Hello from GeminiService!';
    }

}
