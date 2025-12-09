/*
  Warnings:

  - You are about to drop the column `peachToken` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[ghlAccountId]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "peachToken",
ADD COLUMN     "ghlAccountName" TEXT,
ADD COLUMN     "ghlRefreshToken" TEXT,
ADD COLUMN     "peachApiKey" TEXT,
ADD COLUMN     "peachMerchantId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "User_ghlAccountId_key" ON "User"("ghlAccountId");
