/*
  Warnings:

  - You are about to drop the column `layananId` on the `transaksi` table. All the data in the column will be lost.
  - You are about to drop the `layanan` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `bungaId` to the `transaksi` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `transaksi` DROP FOREIGN KEY `Transaksi_layananId_fkey`;

-- DropForeignKey
ALTER TABLE `transaksi` DROP FOREIGN KEY `Transaksi_userId_fkey`;

-- AlterTable
ALTER TABLE `transaksi` DROP COLUMN `layananId`,
    ADD COLUMN `bungaId` INTEGER NOT NULL;

-- DropTable
DROP TABLE `layanan`;

-- CreateTable
CREATE TABLE `bunga` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL,
    `stok` INTEGER NOT NULL,
    `gambar` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `transaksi` ADD CONSTRAINT `transaksi_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `transaksi` ADD CONSTRAINT `transaksi_bungaId_fkey` FOREIGN KEY (`bungaId`) REFERENCES `bunga`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
