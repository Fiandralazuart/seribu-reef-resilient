-- CreateEnum
CREATE TYPE "emergency_category" AS ENUM ('MEDICAL_ACCIDENT', 'NATURAL_CONDITION', 'SAFETY_SECURITY', 'ENVIRONMENT', 'OTHER');

-- CreateEnum
CREATE TYPE "emergency_urgency" AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- CreateEnum
CREATE TYPE "emergency_status" AS ENUM ('OPEN', 'ACKNOWLEDGED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED');

-- CreateTable
CREATE TABLE "emergency_reports" (
    "id" UUID NOT NULL,
    "report_code" VARCHAR(30) NOT NULL,
    "category" "emergency_category" NOT NULL,
    "urgency" "emergency_urgency" NOT NULL DEFAULT 'MEDIUM',
    "description" TEXT NOT NULL,
    "specific_location" VARCHAR(255),
    "initial_action" TEXT,
    "photo_url" TEXT,
    "destination_id" UUID NOT NULL,
    "reporter_id" TEXT NOT NULL,
    "handled_by_id" TEXT,
    "status" "emergency_status" NOT NULL DEFAULT 'OPEN',
    "handling_notes" TEXT,
    "acknowledged_at" TIMESTAMPTZ,
    "resolved_at" TIMESTAMPTZ,
    "closed_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "emergency_reports_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "emergency_reports_report_code_key" ON "emergency_reports"("report_code");

-- CreateIndex
CREATE INDEX "emergency_reports_destination_id_idx" ON "emergency_reports"("destination_id");

-- CreateIndex
CREATE INDEX "emergency_reports_reporter_id_idx" ON "emergency_reports"("reporter_id");

-- CreateIndex
CREATE INDEX "emergency_reports_handled_by_id_idx" ON "emergency_reports"("handled_by_id");

-- CreateIndex
CREATE INDEX "emergency_reports_status_idx" ON "emergency_reports"("status");

-- CreateIndex
CREATE INDEX "emergency_reports_category_idx" ON "emergency_reports"("category");

-- CreateIndex
CREATE INDEX "emergency_reports_urgency_idx" ON "emergency_reports"("urgency");

-- CreateIndex
CREATE INDEX "emergency_reports_created_at_idx" ON "emergency_reports"("created_at");

-- AddForeignKey
ALTER TABLE "emergency_reports" ADD CONSTRAINT "emergency_reports_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "tourismsite"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "emergency_reports" ADD CONSTRAINT "emergency_reports_reporter_id_fkey" FOREIGN KEY ("reporter_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "emergency_reports" ADD CONSTRAINT "emergency_reports_handled_by_id_fkey" FOREIGN KEY ("handled_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
