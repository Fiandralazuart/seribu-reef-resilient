-- CreateTable
CREATE TABLE "bmkg_areas" (
    "id" UUID NOT NULL,
    "adm1" TEXT NOT NULL,
    "adm2" TEXT NOT NULL,
    "adm3" TEXT NOT NULL,
    "adm4" TEXT NOT NULL,
    "province" TEXT NOT NULL,
    "regency" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "village" TEXT NOT NULL,

    CONSTRAINT "bmkg_areas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "bmkg_areas_adm4_key" ON "bmkg_areas"("adm4");

-- CreateIndex
CREATE INDEX "bmkg_areas_province_regency_district_village_idx" ON "bmkg_areas"("province", "regency", "district", "village");
