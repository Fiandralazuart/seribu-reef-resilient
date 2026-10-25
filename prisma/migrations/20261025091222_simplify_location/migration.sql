/*
  Warnings:

  - You are about to drop the column `capacity_limit` on the `locations` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `locations` table. All the data in the column will be lost.
  - You are about to drop the column `last_status_update` on the `locations` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `locations` table. All the data in the column will be lost.
  - You are about to drop the column `operational_status` on the `locations` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "locations" DROP COLUMN "capacity_limit",
DROP COLUMN "description",
DROP COLUMN "last_status_update",
DROP COLUMN "name",
DROP COLUMN "operational_status";
