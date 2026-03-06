export class MenuEntity {
  id: string;
  name: string;
  parentId?: string;
  depth: number;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
