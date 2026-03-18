/*
  Warnings:

  - You are about to drop the column `course` on the `Recipe` table. All the data in the column will be lost.
  - Changed the type of `name` on the `Diet` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `type` to the `Recipe` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "RecipeType" AS ENUM ('Entrée', 'Plat', 'Dessert');

-- CreateEnum
CREATE TYPE "RecipeDiet" AS ENUM ('Végétarien', 'Flexitarien', 'Végan', 'Cétogène', 'Sans Lactose', 'Sans Gluten');

-- AlterTable
ALTER TABLE "Diet" DROP COLUMN "name",
ADD COLUMN     "name" "RecipeDiet" NOT NULL;

-- AlterTable
ALTER TABLE "Recipe" DROP COLUMN "course",
ADD COLUMN     "type" "RecipeType" NOT NULL;
