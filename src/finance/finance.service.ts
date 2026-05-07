import { Injectable } from '@nestjs/common';
import { CompoundDto } from './dto/compound.dto';

@Injectable()
export class FinanceService {

    async compound(dto: CompoundDto) {
        const { principal, rate, n, t } = dto;
        const cantidad = principal * (1 + rate / n) ** (n * t);
        return {
            amount: cantidad
        }
    }

}
