/*
  Warnings:

  - You are about to drop the column `userId` on the `UserPreferences` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userPreferenceId]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "public"."UserPreferences" DROP CONSTRAINT "UserPreferences_userId_fkey";

-- DropIndex
DROP INDEX "public"."UserPreferences_userId_key";

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "userPreferenceId" TEXT;

-- AlterTable
ALTER TABLE "public"."UserPreferences" DROP COLUMN "userId",
ADD COLUMN     "smsUpdates" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "theme" TEXT NOT NULL DEFAULT 'light';

-- CreateIndex
CREATE UNIQUE INDEX "User_userPreferenceId_key" ON "public"."User"("userPreferenceId");

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_userPreferenceId_fkey" FOREIGN KEY ("userPreferenceId") REFERENCES "public"."UserPreferences"("id") ON DELETE SET NULL ON UPDATE CASCADE;
