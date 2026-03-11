import { Test, TestingModule } from '@nestjs/testing';
import { SurveyService } from './survey.service';
import { PrismaService } from '../database/prisma.service';

describe('SurveyService', () => {
  let service: SurveyService;
  let prisma: PrismaService;

  const mockPrisma = {
    survey: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    response: {
      create: jest.fn(),
    },
    question: {
      findMany: jest.fn(),
    },
    answer: {
      count: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SurveyService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<SurveyService>(SurveyService);
    prisma = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
  });

  it('Should be defined', () => {
    expect(service).toBeDefined();
  });

  it('Should create a survey', async () => {
    const dto = {
      title: 'Encuesta 1',
      description: 'Desc',
      status: 'active',
      questions: [{ title: 'Q1', type: 'text', options: [{ text: 'O1' }] }],
    };
    mockPrisma.survey.create.mockResolvedValue({ id: '1', ...dto });
    const result = await service.create(dto);
    expect(prisma.survey.create).toHaveBeenCalledWith(expect.any(Object));
    expect(result.id).toBe('1');
  });

  it('Should read one survey', async () => {
    mockPrisma.survey.findUnique.mockResolvedValue({
      id: '1',
      title: 'Encuesta 1',
    });
    const result = await service.readOne('1');
    expect(prisma.survey.findUnique).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: '1' },
      }),
    );
    expect(result?.id).toBe('1');
  });

  it('Should read all surveys', async () => {
    mockPrisma.survey.findMany.mockResolvedValue([{ id: '1' }]);
    const result = await service.readAll();
    expect(prisma.survey.findMany).toHaveBeenCalled();
    expect(result.length).toBe(1);
  });

  it('Should update a survey', async () => {
    const dto = { title: 'Updated', description: 'Desc', questions: [] };
    mockPrisma.survey.update.mockResolvedValue({ id: '1', ...dto });
    const result = await service.update('1', dto);
    expect(prisma.survey.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: '1' },
        data: expect.any(Object),
      }),
    );
    expect(result.title).toBe('Updated');
  });

  it('Should delete a survey', async () => {
    mockPrisma.survey.delete.mockResolvedValue({ id: '1' });
    const result = await service.delete('1');
    expect(prisma.survey.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(result.id).toBe('1');
  });

  it('Should submit a response', async () => {
    const dto = {
      surveyId: '1',
      answers: [{ questionId: 'q1', optionId: 'o1' }],
    };
    mockPrisma.response.create.mockResolvedValue({ id: 'r1', ...dto });
    const result = await service.submitResponse(dto);
    expect(prisma.response.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.any(Object),
      }),
    );
    expect(result.id).toBe('r1');
  });

  it('Should get survey results', async () => {
    mockPrisma.question.findMany.mockResolvedValue([
      { id: 'q1', title: 'Q1', options: [{ id: 'o1', text: 'O1' }] },
    ]);
    mockPrisma.answer.count.mockResolvedValue(5);
    const result = await service.getResults('1');
    expect(prisma.question.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { surveyId: '1' },
      }),
    );
    expect(prisma.answer.count).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { optionId: 'o1' },
      }),
    );
    expect(result[0].options[0].count).toBe(5);
  });
});
