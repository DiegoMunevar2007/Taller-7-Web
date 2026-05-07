import { Module } from '@nestjs/common';
import { BankService } from './bank.service';
import { BankController } from './bank.controller';
import { AuthModule } from 'src/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Account } from './entity/account.entity';
import { Loan } from './entity/loan.entity';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Account, Loan])],
  controllers: [BankController],
  providers: [BankService],
})
export class BankModule { }
