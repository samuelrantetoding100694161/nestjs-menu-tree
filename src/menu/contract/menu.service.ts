import { CreateMenuDto } from '../dto/create-menu.dto';
import { UpdateMenuDto } from '../dto/update-menu.dto';

export abstract class MenuService {
  abstract create(dto: CreateMenuDto);
  abstract findAll();
  abstract findOne(id: string);
  abstract update(id: string, dto: UpdateMenuDto);
  abstract remove(id: string);
  abstract move(id: string, parentId?: string);
  abstract reorder(id: string, order: number);
}
