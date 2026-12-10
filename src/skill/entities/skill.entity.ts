import { ApiProperty } from '@nestjs/swagger';
import { Character } from 'src/character/entities/character.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity()
export class Skill {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column()
  name: string;

  @ApiProperty()
  @Column()
  description: string;

  @ApiProperty()
  @Column()
  manaCost: number;

  @ApiProperty()
  @Column()
  characterId: number;

  @ManyToOne(() => Character, (character) => character.skills, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'characterId' })
  character: Character;
}
