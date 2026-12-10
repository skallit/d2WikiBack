import { Module } from '@nestjs/common';
import { CharacterService as CharacterService } from './character.service';
import { CharacterController as CharacterController } from './character.controller';
import { Character } from './entities/character.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [TypeOrmModule.forFeature([Character]), CacheModule.register()],
  controllers: [CharacterController],
  providers: [CharacterService],
})
export class CharacterModule {}
