import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common';
import { MenuRepository } from './contract/menu.repository';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';

@Injectable()
export class MenuServiceImpl {
  constructor(private readonly menuRepo: MenuRepository) {}

  async create(dto: CreateMenuDto) {
    try {
      let depth = 1;
      let order = 0;

      if (dto.parentId) {
        // find parent menu
        const parent = await this.menuRepo.findById(dto.parentId);
        if (!parent) throw new NotFoundException('Parent menu not found');
        depth = parent.depth + 1;

        // find current max order among siblings
        const siblings = await this.menuRepo.findByParentId(dto.parentId);
        order =
          siblings.length > 0
            ? Math.max(...siblings.map((m) => m.order ?? 0)) + 1
            : 0;
      } else {
        // root menu: check all menus with null parentId
        const rootMenus = await this.menuRepo.findByParentId(null);
        order =
          rootMenus.length > 0
            ? Math.max(...rootMenus.map((m) => m.order ?? 0)) + 1
            : 0;
      }

      return await this.menuRepo.create({ ...dto, depth, order });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        error.message || 'Failed to create menu',
      );
    }
  }

  async findAll() {
    try {
      return await this.menuRepo.findAll();
    } catch (error) {
      throw new InternalServerErrorException(
        error.message || 'Failed to fetch menus',
      );
    }
  }

  async findOne(id: string) {
    try {
      const menu = await this.menuRepo.findById(id);
      if (!menu) throw new NotFoundException('Menu not found');
      return menu;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        error.message || 'Failed to fetch menu',
      );
    }
  }

  async update(id: string, dto: UpdateMenuDto) {
    try {
      return await this.menuRepo.update(id, dto);
    } catch (error) {
      throw new InternalServerErrorException(
        error.message || 'Failed to update menu',
      );
    }
  }

  async remove(id: string) {
    try {
      return await this.menuRepo.delete(id);
    } catch (error) {
      throw new InternalServerErrorException(
        error.message || 'Failed to delete menu',
      );
    }
  }

  async move(id: string, parentId?: string | null) {
    try {
      const menu = await this.menuRepo.findById(id);
      if (!menu) {
        throw new NotFoundException('Menu not found');
      }

      if (parentId && parentId === id) {
        throw new BadRequestException('Menu cannot be its own parent');
      }

      if ((menu.parentId || null) === (parentId || null)) {
        return menu;
      }

      let depth = 0;

      if (parentId) {
        const parent = await this.menuRepo.findById(parentId);

        if (!parent) {
          throw new NotFoundException('Parent menu not found');
        }

        depth = parent.depth + 1;
      }

      return await this.menuRepo.move(id, {
        depth,
        parent: parentId ? { connect: { id: parentId } } : { disconnect: true },
      });
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to move menu',
      );
    }
  }

  async reorder(id: string, newOrder: number) {
    try {
      const menu = await this.menuRepo.findById(id);
      if (!menu) throw new NotFoundException('Menu not found');
      return await this.menuRepo.reorder(id, newOrder);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        error.message || 'Failed to reorder menu',
      );
    }
  }
}
