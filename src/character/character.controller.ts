import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
} from '@nestjs/common';
import { CharacterService } from './character.service';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { Character } from './entities/character.entity';
import { CacheInterceptor } from '@nestjs/cache-manager';

@UseInterceptors(CacheInterceptor)
@ApiTags('Characters')
@Controller('character')
export class CharacterController {
  constructor(private readonly characterService: CharacterService) {}

  @Post()
  @ApiCreatedResponse({
    description: 'The character has been successfully created.',
    type: Character,
  })
  create(@Body() createCharacterDto: CreateCharacterDto) {
    return this.characterService.create(createCharacterDto);
  }

  @Get()
  @ApiCreatedResponse({
    description: 'The characters has been successfully fetched.',
    type: Character,
  })
  async findAll() {
    return await this.characterService.findAll();
  }

  @Get(':id')
  @ApiCreatedResponse({
    description: 'The characters has been successfully fetched.',
    type: Character,
  })
  async findOne(@Param('id') id: string) {
    return await this.characterService.findOne(+id);
  }

  @Patch(':id')
  @ApiCreatedResponse({
    description: 'The characters has been successfully updated.',
    type: Character,
  })
  update(@Param('id') id: string, @Body() updateCharacterDto: UpdateCharacterDto) {
    return this.characterService.update(+id, updateCharacterDto);
  }

  @Delete(':id')
  @ApiCreatedResponse({
    description: 'The characters has been successfully deleted.',
    type: Character,
  })
  remove(@Param('id') id: string) {
    return this.characterService.remove(+id);
  }
}
