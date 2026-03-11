import { CreateQuestionDto } from './create-question';

export class CreateSurveyFullDto {
  title: string;
  description?: string;
  status: string;
  questions: CreateQuestionDto[];
}
