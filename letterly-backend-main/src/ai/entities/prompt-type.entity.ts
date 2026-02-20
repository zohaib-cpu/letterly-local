import { Column, Entity, Generated, PrimaryGeneratedColumn } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.PROMPT_TYPE,
})
export class PromptType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ unique: true })
  promptType: string;

  @Column()
  @Generated('increment')
  order: number;
}
