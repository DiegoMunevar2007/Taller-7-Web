import { Body, Controller, Logger, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name)
  constructor(private readonly authService: AuthService,
  ) { }

  @Post('register')
  register(@Body() dto: RegisterDto) {
    this.logger.log('Registrando user:', dto);
    return this.authService.register(dto);
  }
}
