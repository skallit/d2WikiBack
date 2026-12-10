import { ApiProperty } from '@nestjs/swagger';
import { Skill } from 'src/skill/entities/skill.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, JoinColumn } from 'typeorm';

@Entity()
export class Character {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column()
  name: string;

  @ApiProperty()
  @Column()
  image: string;

  @ApiProperty()
  @Column()
  description: string;

  @ApiProperty({type: () => [Skill]})
  @OneToMany(() => Skill, (skill) => skill.character, {
    cascade: true
  })
  skills: Skill[];
}
