import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  Query,
} from '@nestjs/common';
import { CharacterService } from './character.service';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { Character } from './entities/character.entity';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { createDataWithMetaData, HandleMetaDataPage } from 'src/metadata/method-metadata';
import { MetaData, ResponseData } from 'src/metadata/global-type';
import { CharacterResponseDto } from './dto/character-response.dto';

@UseInterceptors(CacheInterceptor)
@ApiTags('Characters')
@Controller('character')
export class CharacterController {
  pageSize = 20;
  constructor(private readonly characterService: CharacterService) {}

  @Post()
  @ApiCreatedResponse({
    description: 'The character has been successfully created.',
    type: Character,
  })
  create(@Body() createCharacterDto: CreateCharacterDto) {
    return this.characterService.create(createCharacterDto);
  }

  // TODO : FIX RETOUR
  // @Get()
  // @ApiCreatedResponse({
  //   description: 'The characters has been successfully fetched.',
  //   type: Character,
  // })
  // async findAll(@Query('page') page: number): Promise<ResponseData<CharacterResponseDto[]>> {
  //   const metaData: MetaData = HandleMetaDataPage(page, this.pageSize)
  //   const charactersData = await this.characterService.findAll();
  //   const totalDoc: number = charactersData.length;
  //   const data = createDataWithMetaData(charactersData, metaData, totalDoc);
  //   return data;
  // }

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
