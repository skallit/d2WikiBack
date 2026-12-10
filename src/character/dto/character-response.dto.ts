import { ApiProperty } from '@nestjs/swagger';
import { Expose, Exclude } from 'class-transformer';
import { IsString } from 'class-validator';
import type { Skill } from 'src/skill/entities/skill.entity';

@Exclude()
export class CharacterResponseDto {
  @ApiProperty()
  @IsString()
  @Expose()
  id: string;

  @ApiProperty()
  @IsString()
  @Expose()
  name: string;

  @ApiProperty()
  @IsString()
  @Expose()
  image: string;

  @ApiProperty()
  @IsString()
  @Expose()
  description: string;

  @ApiProperty({ type: [Object] })
  @Expose()
  skills: Skill[];
}