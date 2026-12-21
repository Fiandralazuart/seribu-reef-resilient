"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.locationIdSchema = exports.updateLocationSchema = exports.createLocationSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const locationFields = {
    address: zod_1.default.string().nullable().optional(),
    latitude: zod_1.default
        .number()
        .min(-90, "Latitude minimal -90")
        .max(90, "Latitude maksimal 90"),
    longitude: zod_1.default
        .number()
        .min(-180, "Longitude minimal -180")
        .max(180, "Longitude maksimal 180"),
};
// Validasi untuk membuat lokasi
exports.createLocationSchema = zod_1.default.object(locationFields);
// Validasi untuk memperbarui lokasi
exports.updateLocationSchema = exports.createLocationSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, "Minimal satu field harus diisi");
// Validasi parameter ID
exports.locationIdSchema = zod_1.default.object({
    id: zod_1.default.uuid(),
});
//# sourceMappingURL=location.validate.js.map