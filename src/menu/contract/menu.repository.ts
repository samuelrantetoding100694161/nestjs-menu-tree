import { MenuEntity } from '../entities/menu.entity';
import { CreateMenuDto } from '../dto/create-menu.dto';
import { UpdateMenuDto } from '../dto/update-menu.dto';
import { Menu, Prisma } from '@prisma/client';

export abstract class MenuRepository {
  abstract create(data: Prisma.MenuCreateInput): Promise<Menu>;

  abstract findAll(): Promise<Menu[]>;

  abstract findById(id: string): Promise<Menu | null>;

  abstract update(id: string, data: Prisma.MenuUpdateInput): Promise<Menu>;

  abstract delete(id: string): Promise<void>;

  abstract move(id: string, data: Prisma.MenuUpdateInput): Promise<Menu>;

  abstract reorder(id: string, order: number): Promise<Menu>;

  abstract findByParentId(parentId: string | null): Promise<Menu[]>;
}
