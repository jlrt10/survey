import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class SurveyService {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.survey.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status,
        questions: {
          create: data.questions.map((question) => ({
            title: question.title,
            type: question.type,
            order: 0,
            options: {
              create: question.options.map((option) => ({
                text: option.text,
              })),
            },
          })),
        },
      },
      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });
  }

  readOne(id: string) {
    return this.prisma.survey.findUnique({
      where: { id },
      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });
  }

  readAll() {
    return this.prisma.survey.findMany({
      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });
  }

  update(id: string, data: any) {
    return this.prisma.survey.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        questions: {
          deleteMany: {},
          create: data.questions.map((question) => ({
            title: question.title,
            type: question.type,
            order: 0,
            options: {
              create: question.options.map((option) => ({
                text: option.text,
              })),
            },
          })),
        },
      },
    });
  }

  delete(id: string) {
    return this.prisma.survey.delete({
      where: { id },
    });
  }

  async submitResponse(data: any) {
    return this.prisma.response.create({
      data: {
        surveyId: data.surveyId,
        answers: {
          create: data.answers.map((answer) => ({
            questionId: answer.questionId,
            optionId: answer.optionId || null,
            textAnswer: answer.textAnswer || null,
          })),
        },
      },
    });
  }

  async getResults(surveyId: string) {
    const questions = await this.prisma.question.findMany({
      where: {
        surveyId,
      },
      include: {
        options: true,
      },
    });

    const results: any = [];

    for (const question of questions) {
      const optionsResults: any = [];
      for (const option of question.options) {
        const count = await this.prisma.answer.count({
          where: {
            optionId: option.id,
          },
        });
        optionsResults.push({
          option: option.text,
          count,
        });
      }
      results.push({
        question: question.title,
        options: optionsResults,
      });
    }

    return results;
  }
}
