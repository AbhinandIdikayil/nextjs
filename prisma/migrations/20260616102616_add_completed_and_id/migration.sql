-- AlterTable
ALTER TABLE "todo" ADD CONSTRAINT "todo_pkey" PRIMARY KEY ("id");

-- DropIndex
DROP INDEX "todo_id_key";
