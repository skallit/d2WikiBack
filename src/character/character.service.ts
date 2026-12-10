import { Injectable } from '@nestjs/common';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';
import { Character } from './entities/character.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CharacterService {
  constructor(
    @InjectRepository(Character)
    private readonly characterRepository: Repository<Character>,
  ) {}

  create(createClasseDto: CreateCharacterDto) {
    const classe: Character = new Character();
    classe.name = createClasseDto.name;
    classe.description = createClasseDto.description;
    classe.image = createClasseDto.image;
    return this.characterRepository.save(classe);
  }

  async findAll(): Promise<Character[]> { 
    return await this.characterRepository.find();
  }

  async findOne(id: number): Promise<Character | null> {
    return await this.characterRepository.findOne({ where: {id}, relations: {skills: true},});
  }

  update(id: number, updateclasseDto: UpdateCharacterDto) {
    const classe: Character = new Character();
    classe.name = updateclasseDto.name;
    classe.description = updateclasseDto.description;
    classe.image = updateclasseDto.image;
    classe.id = id;
    return this.characterRepository.save(classe);
  }

  remove(id: number) {
    return this.characterRepository.delete(id);
  }
}
