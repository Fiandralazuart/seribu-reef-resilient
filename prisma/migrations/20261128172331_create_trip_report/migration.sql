-- CreateEnum
CREATE TYPE "TripReportStatus" AS ENUM ('MENUNGGU', 'TERVERIFIKASI', 'PERLU_PERBAIKAN', 'DITOLAK');

-- CreateEnum
CREATE TYPE "CoralCondition" AS ENUM ('BAIK', 'SEDANG', 'BURUK', 'TIDAK_DIAMATI');

-- CreateEnum
CREATE TYPE "WaterCondition" AS ENUM ('JERNIH', 'AGAK_KERUH', 'KERUH', 'TIDAK_DIAMATI');

-- CreateEnum
CREATE TYPE "MarineWasteLevel" AS ENUM ('TIDAK_ADA', 'RENDAH', 'SEDANG', 'TINGGI', 'TIDAK_DIAMATI');

-- CreateEnum
CREATE TYPE "WeatherCondition" AS ENUM ('CERAH', 'CERAH_BERAWAN', 'BERAWAN', 'HUJAN', 'BADAI', 'LAINNYA');

-- CreateTable
CREATE TABLE "trip_reports" (
    "id" UUID NOT NULL,
    "report_code" TEXT NOT NULL,
    "trip_id" TEXT,
    "guide_id" TEXT NOT NULL,
    "destination_id" UUID NOT NULL,
    "visit_date" DATE NOT NULL,
    "visitor_count" INTEGER NOT NULL,
    "weather_condition" "WeatherCondition" NOT NULL,
    "coral_condition" "CoralCondition" NOT NULL,
    "water_condition" "WaterCondition" NOT NULL,
    "marine_waste_level" "MarineWasteLevel" NOT NULL,
    "action_taken" TEXT,
    "observation_notes" TEXT,
    "status" "TripReportStatus" NOT NULL DEFAULT 'MENUNGGU',
    "submitted_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewed_at" TIMESTAMP(3),
    "reviewer_id" TEXT,
    "review_notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "trip_reports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_report_photos" (
    "id" UUID NOT NULL,
    "trip_report_id" UUID NOT NULL,
    "photo_url" TEXT NOT NULL,
    "caption" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trip_report_photos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_report_reviews" (
    "id" UUID NOT NULL,
    "trip_report_id" UUID NOT NULL,
    "reviewer_id" TEXT NOT NULL,
    "status" "TripReportStatus" NOT NULL,
    "notes" TEXT,
    "reviewed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trip_report_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "trip_reports_report_code_key" ON "trip_reports"("report_code");

-- CreateIndex
CREATE INDEX "trip_reports_guide_id_idx" ON "trip_reports"("guide_id");

-- CreateIndex
CREATE INDEX "trip_reports_destination_id_idx" ON "trip_reports"("destination_id");

-- CreateIndex
CREATE INDEX "trip_reports_status_idx" ON "trip_reports"("status");

-- CreateIndex
CREATE INDEX "trip_reports_visit_date_idx" ON "trip_reports"("visit_date");

-- CreateIndex
CREATE INDEX "trip_reports_submitted_at_idx" ON "trip_reports"("submitted_at");

-- CreateIndex
CREATE INDEX "trip_report_photos_trip_report_id_idx" ON "trip_report_photos"("trip_report_id");

-- CreateIndex
CREATE INDEX "trip_report_reviews_trip_report_id_idx" ON "trip_report_reviews"("trip_report_id");

-- CreateIndex
CREATE INDEX "trip_report_reviews_reviewer_id_idx" ON "trip_report_reviews"("reviewer_id");

-- CreateIndex
CREATE INDEX "trip_report_reviews_reviewed_at_idx" ON "trip_report_reviews"("reviewed_at");

-- AddForeignKey
ALTER TABLE "trip_reports" ADD CONSTRAINT "trip_reports_guide_id_fkey" FOREIGN KEY ("guide_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_reports" ADD CONSTRAINT "trip_reports_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "tourismsite"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_reports" ADD CONSTRAINT "trip_reports_reviewer_id_fkey" FOREIGN KEY ("reviewer_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_report_photos" ADD CONSTRAINT "trip_report_photos_trip_report_id_fkey" FOREIGN KEY ("trip_report_id") REFERENCES "trip_reports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_report_reviews" ADD CONSTRAINT "trip_report_reviews_trip_report_id_fkey" FOREIGN KEY ("trip_report_id") REFERENCES "trip_reports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_report_reviews" ADD CONSTRAINT "trip_report_reviews_reviewer_id_fkey" FOREIGN KEY ("reviewer_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
