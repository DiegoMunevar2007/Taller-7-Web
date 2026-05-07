import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateAccountDto {
    @IsString()
    @IsNotEmpty()
    owner: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    balance?: number;
}