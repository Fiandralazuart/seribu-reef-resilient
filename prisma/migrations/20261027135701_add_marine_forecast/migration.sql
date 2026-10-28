-- CreateTable
CREATE TABLE "marine_areas" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "noSurat" TEXT,
    "namaPrakirawan" TEXT,
    "namaStasiun" TEXT,
    "alamatStasiun" TEXT,
    "telpStasiun" TEXT,
    "emailStasiun" TEXT,
    "issued" TIMESTAMP(3),
    "validFrom" TIMESTAMP(3),
    "validTo" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "marine_areas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "marine_forecasts" (
    "id" SERIAL NOT NULL,
    "areaId" INTEGER NOT NULL,
    "time" TIMESTAMP(3) NOT NULL,
    "weather" TEXT,
    "tempAvg" DOUBLE PRECISION,
    "rhAvg" DOUBLE PRECISION,
    "windFrom" TEXT,
    "windSpeed" DOUBLE PRECISION,
    "windGust" DOUBLE PRECISION,
    "waveCat" TEXT,
    "waveHeight" DOUBLE PRECISION,
    "currentTo" TEXT,
    "currentSpeed" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "marine_forecasts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "marine_areas_code_key" ON "marine_areas"("code");

-- CreateIndex
CREATE INDEX "marine_forecasts_time_idx" ON "marine_forecasts"("time");

-- CreateIndex
CREATE UNIQUE INDEX "marine_forecasts_areaId_time_key" ON "marine_forecasts"("areaId", "time");

-- AddForeignKey
ALTER TABLE "marine_forecasts" ADD CONSTRAINT "marine_forecasts_areaId_fkey" FOREIGN KEY ("areaId") REFERENCES "marine_areas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
