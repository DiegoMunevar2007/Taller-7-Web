import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CalcService } from './calc.service';
import { CircleQueryDto } from './dto/circlequery.dto';
import { ApiKeyGuard } from 'src/auth/api-key.guard';
import { KinematicsDto } from './dto/kinematics.dto';

@Controller('calc')
export class CalcController {
  constructor(private readonly calcService: CalcService) { }

  @Get('circle')
  async circle(@Body() dto: CircleQueryDto) {
    return this.calcService.circle(dto);
  }

  @Post('kinematics')
  @UseGuards(ApiKeyGuard)
  async kinematics(@Body() dto: KinematicsDto) {
    return this.calcService.kinematics(dto);
  }
}
