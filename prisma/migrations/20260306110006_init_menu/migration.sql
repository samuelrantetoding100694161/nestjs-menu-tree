/*
  Warnings:

  - A unique constraint covering the columns `[parentId,order]` on the table `Menu` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Menu" ALTER COLUMN "order" SET DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX "Menu_parentId_order_key" ON "Menu"("parentId", "order");
