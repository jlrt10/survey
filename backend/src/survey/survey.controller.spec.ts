import { Test, TestingModule } from '@nestjs/testing';
import { SurveyController } from './survey.controller';
import { SurveyService } from './survey.service';

describe('SurveyController', () => {
  let controller: SurveyController;
  let service: SurveyService;

  const mockSurveyService = {
    create: jest.fn(),
    readOne: jest.fn(),
    readAll: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    submitResponse: jest.fn(),
    getResults: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SurveyController],
      providers: [
        {
          provide: SurveyService,
          useValue: mockSurveyService,
        },
      ],
    }).compile();
    controller = module.get<SurveyController>(SurveyController);
    service = module.get<SurveyService>(SurveyService);
    jest.clearAllMocks();
  });

  it('Should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('Should call service.create', async () => {
    const dto = { title: 'Encuesta prueba' };
    mockSurveyService.create.mockResolvedValue('created');
    const result = await controller.create(dto);
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toBe('created');
  });

  it('Should call service.readOne', async () => {
    mockSurveyService.readOne.mockResolvedValue('survey1');
    const result = await controller.readOne('1');
    expect(service.readOne).toHaveBeenCalledWith('1');
    expect(result).toBe('survey1');
  });

  it('Should call service.readAll', async () => {
    mockSurveyService.readAll.mockResolvedValue(['survey1', 'survey2']);
    const result = await controller.readAll();
    expect(service.readAll).toHaveBeenCalled();
    expect(result).toEqual(['survey1', 'survey2']);
  });

  it('Should call service.update', async () => {
    const dto = { title: 'Actualizada' };
    mockSurveyService.update.mockResolvedValue('updated');
    const result = await controller.update('1', dto);
    expect(service.update).toHaveBeenCalledWith('1', dto);
    expect(result).toBe('updated');
  });

  it('Should call service.delete', async () => {
    mockSurveyService.delete.mockResolvedValue('deleted');
    const result = await controller.delete('1');
    expect(service.delete).toHaveBeenCalledWith('1');
    expect(result).toBe('deleted');
  });

  it('Should call service.submitResponse', async () => {
    const dto = { surveyId: '1', answers: [] };
    mockSurveyService.submitResponse.mockResolvedValue('submitted');
    const result = await controller.submitResponse(dto);
    expect(service.submitResponse).toHaveBeenCalledWith(dto);
    expect(result).toBe('submitted');
  });

  it('Should call service.getResults', async () => {
    mockSurveyService.getResults.mockResolvedValue('results');
    const result = await controller.getResults('1');
    expect(service.getResults).toHaveBeenCalledWith('1');
    expect(result).toBe('results');
  });
});
