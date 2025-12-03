import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type TaskPriority = 'low' | 'medium' | 'high';

@Entity('tasks')
export class Task {
  @ApiProperty({ example: 1, description: 'Task ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Buy groceries', description: 'Task title' })
  @Column({ length: 255 })
  title: string;

  @ApiPropertyOptional({
    example: 'Milk, bread, eggs',
    description: 'Task description',
  })
  @Column({ type: 'text', nullable: true })
  description?: string;

  @ApiPropertyOptional({
    example: '2025-12-31',
    description: 'Due date in YYYY-MM-DD format',
  })
  @Column({ type: 'date', nullable: true })
  dueDate?: string;

  @ApiProperty({ example: false, description: 'Completion status' })
  @Column({ default: false })
  completed: boolean;

  @ApiProperty({
    example: 'medium',
    enum: ['low', 'medium', 'high'],
    description: 'Task priority',
  })
  @Column({ type: 'varchar', length: 10, default: 'medium' })
  priority: TaskPriority;

  @ApiProperty({
    example: '2024-01-01T00:00:00.000Z',
    description: 'Creation timestamp',
  })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({
    example: '2024-01-01T00:00:00.000Z',
    description: 'Last update timestamp',
  })
  @UpdateDateColumn()
  updatedAt: Date;
}

