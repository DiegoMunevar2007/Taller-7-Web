import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { FinanceService } from './finance.service';
import { CompoundDto } from './dto/compound.dto';
import { ApiKeyGuard } from 'src/auth/api-key.guard';

@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) { }

  @Post('compound')
  @UseGuards(ApiKeyGuard)
  async compound(@Body() dto: CompoundDto) {
    return this.financeService.compound(dto);
  }
}
