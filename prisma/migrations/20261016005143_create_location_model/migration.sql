-- CreateEnum
CREATE TYPE "OperationalStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'MAINTENANCE');

-- CreateEnum
CREATE TYPE "WeatherDataType" AS ENUM ('FORECAST', 'HISTORICAL');

-- CreateTable
CREATE TABLE "locations" (
    "id" UUID NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "description" TEXT,
    "address" TEXT,
    "latitude" DECIMAL(10,7) NOT NULL,
    "longitude" DECIMAL(10,7) NOT NULL,
    "capacity_limit" INTEGER,
    "operational_status" "OperationalStatus" NOT NULL DEFAULT 'ACTIVE',
    "last_status_update" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "locations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "weather_logs" (
    "id" UUID NOT NULL,
    "location_id" UUID NOT NULL,
    "temperature" DECIMAL(5,2),
    "humidity" DECIMAL(5,2),
    "wind_speed" DECIMAL(6,2),
    "weather_condition" VARCHAR(100),
    "wave_height" DECIMAL(5,2),
    "recorded_at" TIMESTAMPTZ NOT NULL,
    "source" VARCHAR(100),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_type" "WeatherDataType" NOT NULL DEFAULT 'HISTORICAL',
    "provider" VARCHAR(100) NOT NULL,
    "issued_at" TIMESTAMPTZ,
    "valid_at" TIMESTAMPTZ,
    "fetched_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "weather_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "weather_logs_location_id_recorded_at_idx" ON "weather_logs"("location_id", "recorded_at");

-- AddForeignKey
ALTER TABLE "weather_logs" ADD CONSTRAINT "weather_logs_location_id_fkey" FOREIGN KEY ("location_id") REFERENCES "locations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
