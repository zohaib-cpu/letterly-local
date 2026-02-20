import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { DB_TABLES } from '../../config/db-tables';
import { BookmarkType } from './bookmark-type.entity';

@Entity({
  name: DB_TABLES.BOOKMARK,
})
export class Bookmark {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => Bookmark, { nullable: true })
  @JoinColumn()
  bookmarkFolder: Bookmark;

  @ManyToOne(() => BookmarkType, { nullable: true })
  @JoinColumn()
  bookmarkType: BookmarkType;

  @OneToMany(() => Bookmark, (bookmark) => bookmark.bookmarkFolder)
  bookmarks: Bookmark[];

  @Column({ nullable: true })
  bookmarkRelationId: number;

  @Column()
  bookmarkName: string;

  @Column()
  bookmark: string;

  @Column({ default: 0, nullable: true })
  order: number;
}
