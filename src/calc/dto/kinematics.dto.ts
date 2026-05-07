import { IsNumber } from "class-validator";

export class KinematicsDto {
    @IsNumber()
    v0: number;

    @IsNumber()
    a: number;

    @IsNumber()
    t: number;
}