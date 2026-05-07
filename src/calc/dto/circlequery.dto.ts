import { Type } from "class-transformer";
import { IsNumber, Min } from "class-validator";

export class CircleQueryDto {
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    radius: number;
}