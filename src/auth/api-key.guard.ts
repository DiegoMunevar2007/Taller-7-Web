import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Injectable()
export class ApiKeyGuard implements CanActivate {
    constructor(private readonly auth: AuthService) {
    }

    canActivate(ctx: ExecutionContext): boolean {
        const req = ctx.switchToHttp().getRequest();
        const key = req.headers['x-api-key'];
        if (!key || !this.auth.isValidKey(key)) {
            throw new UnauthorizedException("Llave invalida");
        }
        return true;
    }
}