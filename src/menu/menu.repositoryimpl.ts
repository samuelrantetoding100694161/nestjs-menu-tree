import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MenuRepository } from './contract/menu.repository';
import { Menu, Prisma } from '@prisma/client';

@Injectable()
export class MenuRepositoryImpl implements MenuRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.MenuCreateInput) {
    return this.prisma.menu.create({ data });
  }

  async findAll() {
    return this.prisma.menu.findMany({
      orderBy: { order: 'asc' },
      include: {
        parent: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.menu.findUnique({
      where: { id },
      include: {
        parent: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Prisma.MenuUpdateInput) {
    return this.prisma.menu.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.prisma.menu.delete({
      where: { id },
    });
  }

  async move(id: string, data: Prisma.MenuUpdateInput) {
    return this.prisma.menu.update({
      where: { id },
      data,
    });
  }

  async reorder(id: string, order: number) {
    return this.prisma.menu.update({
      where: { id },
      data: { order },
    });
  }

  async findByParentId(parentId: string | null): Promise<Menu[]> {
    return this.prisma.menu.findMany({
      where: { parentId },
      orderBy: { order: 'asc' }, // optional, sorts by order
    });
  }
}
