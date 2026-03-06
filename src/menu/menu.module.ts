import { Module } from '@nestjs/common';
import { MenuController } from './menu.controller';
import { MenuService } from './contract/menu.service';
import { MenuServiceImpl } from './menu.serviceimpl';
import { MenuRepository } from './contract/menu.repository';
import { MenuRepositoryImpl } from './menu.repositoryimpl';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [MenuController],
  providers: [
    PrismaService,
    { provide: MenuService, useClass: MenuServiceImpl },
    { provide: MenuRepository, useClass: MenuRepositoryImpl },
  ],
})
export class MenuModule {}
