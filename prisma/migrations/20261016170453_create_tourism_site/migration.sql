-- CreateEnum
CREATE TYPE "tourism_status" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

-- CreateTable
CREATE TABLE "tourismsite" (
    "id" UUID NOT NULL,
    "location_id" UUID NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "description" TEXT,
    "category" VARCHAR(100) NOT NULL,
    "address" TEXT,
    "image_url" TEXT,
    "status" "tourism_status" NOT NULL DEFAULT 'DRAFT',
    "operational_status" "OperationalStatus" NOT NULL DEFAULT 'ACTIVE',
    "capacity_limit" INTEGER,
    "opening_time" TIME,
    "closing_time" TIME,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "tourismsite_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "tourismsite_location_id_idx" ON "tourismsite"("location_id");

-- CreateIndex
CREATE INDEX "tourismsite_status_idx" ON "tourismsite"("status");

-- CreateIndex
CREATE INDEX "tourismsite_operational_status_idx" ON "tourismsite"("operational_status");

-- AddForeignKey
ALTER TABLE "tourismsite" ADD CONSTRAINT "tourismsite_location_id_fkey" FOREIGN KEY ("location_id") REFERENCES "locations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
