import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { Jwtstrategy } from './jwt.strategy';

@Module({
  imports: [
    JwtModule.register({
      secret: 'MI_CODIGO_SECRETO',
      signOptions: { expiresIn: '60s' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, Jwtstrategy],
})
export class AuthModule {}
