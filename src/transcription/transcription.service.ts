import { Injectable } from '@nestjs/common';
import { CreateTranscriptionDto } from './dto/create-transcription.dto';
import { UpdateTranscriptionDto } from './dto/update-transcription.dto';
import { OpenAI } from 'openai';
import * as fs from 'fs';
@Injectable()
export class TranscriptionService {
  async create(createTranscriptionDto: CreateTranscriptionDto) {
    const openai = new OpenAI();
    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(createTranscriptionDto.audioUrl),
      model: "gpt-4o-transcribe",
    });
    console.log(transcription);
    return transcription;
  }

  findAll() {
    return `This action returns all transcription`;
  }

  findOne(id: number) {
    return `This action returns a #${id} transcription`;
  }

  update(id: number, updateTranscriptionDto: UpdateTranscriptionDto) {
    return `This action updates a #${id} transcription`;
  }

  remove(id: number) {
    return `This action removes a #${id} transcription`;
  }
}
