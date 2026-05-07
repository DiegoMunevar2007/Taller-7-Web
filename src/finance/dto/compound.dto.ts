import { IsNumber, Min } from "class-validator";

export class CompoundDto {
    @IsNumber()
    @Min(0)
    principal: number;

    @IsNumber()
    @Min(0)
    rate: number;

    @IsNumber()
    @Min(0)
    n: number;

    @IsNumber()
    @Min(0)
    t: number;
}