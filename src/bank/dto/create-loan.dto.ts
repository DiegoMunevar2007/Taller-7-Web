import { IsNumber, Max, Min } from "class-validator";

export class CreateLoanDto {
    @IsNumber()
    @Min(1)
    amount: number;

    @IsNumber()
    @Min(0)
    @Max(1)
    rate: number;

    @IsNumber()
    @Min(1)
    termMonths: number;
}