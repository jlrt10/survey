import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { SurveyService } from './survey.service';

@Controller('surveys')
export class SurveyController {
  constructor(private service: SurveyService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get(':id')
  readOne(@Param('id') id: string) {
    return this.service.readOne(id);
  }

  @Get()
  readAll() {
    return this.service.readAll();
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }

  @Post('response')
  submitResponse(@Body() body: any) {
    return this.service.submitResponse(body);
  }

  @Get(':id/results')
  getResults(@Param('id') id: string) {
    return this.service.getResults(id);
  }
}
