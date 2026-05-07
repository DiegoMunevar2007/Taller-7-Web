import { Injectable } from '@nestjs/common';
import { CircleQueryDto } from './dto/circlequery.dto';
import { KinematicsDto } from './dto/kinematics.dto';

@Injectable()
export class CalcService {

    async circle(dto: CircleQueryDto) {
        return {
            area: Math.PI * dto.radius ** 2,
            perimeter: 2 * Math.PI * dto.radius
        }
    }

    async kinematics(dto: KinematicsDto) {
        const { v0, a, t } = dto;
        return {
            velocity: v0 + a * t,
            distance: v0 * t + 0.5 * a * t ** 2
        }
    }
}
