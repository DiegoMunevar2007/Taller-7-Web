import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { BankService } from './bank.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { ApiKeyGuard } from 'src/auth/api-key.guard';
import { CreateLoanDto } from './dto/create-loan.dto';

@Controller('bank')
export class BankController {
  constructor(private readonly bankService: BankService) { }

  @Post("accounts")
  @UseGuards(ApiKeyGuard)
  async createAccount(@Body() dto: CreateAccountDto) {
    return this.bankService.createAccount(dto);
  }

  @Get("accounts/:id")
  @UseGuards(ApiKeyGuard)

  async getAccount(@Param('id', ParseIntPipe) id: number) {
    return this.bankService.findAccount(id);
  }

  @Get("accounts")
  @UseGuards(ApiKeyGuard)
  async getAccounts() {
    return this.bankService.findAccounts();
  }

  @Post("accounts/:id/loans")
  @UseGuards(ApiKeyGuard)
  async createLoan(@Param('id', ParseIntPipe) accountId: number, @Body() dto: CreateLoanDto) {
    return this.bankService.createLoan(accountId, dto);
  }

  @Get("accounts/:id/loans")
  @UseGuards(ApiKeyGuard)
  async getLoans(@Param('id', ParseIntPipe) accountId: number) {
    return this.bankService.findLoans(accountId);
  }
}
