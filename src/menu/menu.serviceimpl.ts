import { Injectable, NotFoundException } from '@nestjs/common';
import { MenuRepository } from './contract/menu.repository';
import { CreateMenuDto } from './dto/create-menu.dto';

@Injectable()
export class MenuServiceImpl {
  constructor(private readonly menuRepo: MenuRepository) {}

  async create(dto: CreateMenuDto) {
    let depth = 1;

    if (dto.parentId) {
      const parent = await this.menuRepo.findById(dto.parentId);

      if (!parent) throw new NotFoundException('Parent menu not found');

      depth = parent.depth + 1;
    }

    return this.menuRepo.create({
      ...dto,
      depth,
    });
  }

  findAll() {
    return this.menuRepo.findAll();
  }

  async findOne(id: string) {
    const menu = await this.menuRepo.findById(id);

    if (!menu) throw new NotFoundException('Menu not found');

    return menu;
  }

  update(id: string, dto: any) {
    return this.menuRepo.update(id, dto);
  }

  remove(id: string) {
    return this.menuRepo.delete(id);
  }

  async move(id: string, parentId?: string) {
    let depth = 0;

    if (parentId) {
      const parent = await this.menuRepo.findById(parentId);

      if (!parent) {
        throw new NotFoundException('Parent menu not found');
      }

      depth = parent.depth + 1;
    }

    return this.menuRepo.move(id, {
      depth,
      parent: parentId ? { connect: { id: parentId } } : { disconnect: true },
    });
  }
  async reorder(id: string, newOrder: number) {
    const menu = await this.menuRepo.findById(id);

    if (!menu) {
      throw new NotFoundException('Menu not found');
    }

    return this.menuRepo.reorder(id, newOrder);
  }
}
