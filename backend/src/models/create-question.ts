import { CreateOptionDto } from './create-option';

export class CreateQuestionDto {
  title: string;
  type: string;
  options: CreateOptionDto[];
}
