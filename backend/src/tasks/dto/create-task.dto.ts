import {
  IsString,
  IsOptional,
  IsBoolean,
  IsIn,
  IsDateString,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({ example: 'Buy groceries', description: 'Task title' })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiPropertyOptional({
    example: 'Milk, bread, eggs',
    description: 'Task description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: '2025-12-31',
    description: 'Due date in YYYY-MM-DD format',
  })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional({ example: false, description: 'Completion status' })
  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @ApiPropertyOptional({
    example: 'medium',
    enum: ['low', 'medium', 'high'],
    description: 'Task priority',
    default: 'medium',
  })
  @IsOptional()
  @IsIn(['low', 'medium', 'high'])
  priority?: 'low' | 'medium' | 'high';
}

