import { CreateMenuDto } from '../dto/create-menu.dto';
import { UpdateMenuDto } from '../dto/update-menu.dto';
import { MenuEntity } from '../entities/menu.entity';

export abstract class MenuService {
  abstract create(dto: CreateMenuDto): Promise<MenuEntity>;
  abstract findAll(): Promise<MenuEntity[]>;
  abstract findOne(id: string): Promise<MenuEntity | null>;
  abstract update(id: string, dto: UpdateMenuDto): Promise<MenuEntity>;
  abstract remove(id: string): Promise<void>;
  abstract move(id: string, parentId?: string): Promise<MenuEntity>;
  abstract reorder(id: string, order: number): Promise<MenuEntity>;
}
