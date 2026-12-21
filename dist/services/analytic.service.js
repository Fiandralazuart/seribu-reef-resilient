"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../utils/prisma");
/* =========================================================
   DATE UTILITIES
========================================================= */
const getDateRange = (startDate, endDate) => {
    const now = new Date();
    // Default range: 6 bulan termasuk bulan saat ini
    const defaultStart = new Date(now);
    defaultStart.setMonth(defaultStart.getMonth() - 5);
    defaultStart.setDate(1);
    defaultStart.setHours(0, 0, 0, 0);
    const start = startDate ? new Date(startDate) : defaultStart;
    const end = endDate ? new Date(endDate) : now;
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    return {
        startDate: start,
        endDate: end,
    };
};
const getMonthKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return `${year}-${month}`;
};
const getMonthLabel = (date) => {
    return date.toLocaleDateString("id-ID", {
        month: "short",
        year: "numeric",
    });
};
const generateMonths = (startDate, endDate) => {
    const months = [];
    const current = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    const lastMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
    while (current <= lastMonth) {
        months.push({
            key: getMonthKey(current),
            label: getMonthLabel(current),
        });
        current.setMonth(current.getMonth() + 1);
    }
    return months;
};
/* =========================================================
   MAIN ANALYTICS SERVICE
========================================================= */
const getDashboardAnalytics = async ({ startDate, endDate, destinationId, }) => {
    /* =======================================================
     DATE RANGE
  ======================================================= */
    const dateRange = getDateRange(startDate, endDate);
    const months = generateMonths(dateRange.startDate, dateRange.endDate);
    /* =======================================================
     VISIT DATA

     Hanya TripReport berstatus TERVERIFIKASI
     yang dihitung sebagai data kunjungan.
  ======================================================= */
    const tripReports = await prisma_1.prisma.tripReport.findMany({
        where: {
            status: "TERVERIFIKASI",
            visitDate: {
                gte: dateRange.startDate,
                lte: dateRange.endDate,
            },
            ...(destinationId
                ? {
                    destinationId,
                }
                : {}),
        },
        select: {
            id: true,
            destinationId: true,
            visitDate: true,
            visitorCount: true,
        },
        orderBy: {
            visitDate: "asc",
        },
    });
    /* =======================================================
     REPORT DATA

     Report trend menggunakan createdAt dan mencakup
     semua status laporan.
  ======================================================= */
    const reportRecords = await prisma_1.prisma.tripReport.findMany({
        where: {
            createdAt: {
                gte: dateRange.startDate,
                lte: dateRange.endDate,
            },
            ...(destinationId
                ? {
                    destinationId,
                }
                : {}),
        },
        select: {
            id: true,
            createdAt: true,
            status: true,
            destinationId: true,
        },
        orderBy: {
            createdAt: "asc",
        },
    });
    /* =======================================================
     DESTINATION IDS FROM VERIFIED VISITS

     Destination dihitung berdasarkan destinasi unik
     yang muncul dalam TripReport terverifikasi.
  ======================================================= */
    const destinationIds = new Set();
    for (const report of tripReports) {
        destinationIds.add(report.destinationId);
    }
    /* =======================================================
     DESTINATION DATA

     Query destinasi yang memiliki kunjungan pada periode.
     Tidak dibatasi status PUBLISHED.
  ======================================================= */
    const visitedDestinations = await prisma_1.prisma.tourismSite.findMany({
        where: {
            id: {
                in: Array.from(destinationIds),
            },
        },
        select: {
            id: true,
            name: true,
            operationalStatus: true,
        },
    });
    /* =======================================================
     ALL DESTINATIONS FOR OPERATIONAL STATUS

     Data status operasional diambil dari TourismSite.
     Jika destinationId digunakan, data dibatasi ke destinasi
     tersebut.
  ======================================================= */
    const allDestinations = await prisma_1.prisma.tourismSite.findMany({
        where: {
            ...(destinationId
                ? {
                    id: destinationId,
                }
                : {}),
        },
        select: {
            id: true,
            name: true,
            operationalStatus: true,
        },
    });
    /* =======================================================
     DESTINATION NAME MAP
  ======================================================= */
    const destinationNameMap = {};
    for (const destination of allDestinations) {
        destinationNameMap[destination.id] = destination.name;
    }
    for (const destination of visitedDestinations) {
        destinationNameMap[destination.id] = destination.name;
    }
    /* =======================================================
     SUMMARY: TOTAL VISITORS
  ======================================================= */
    let totalVisitors = 0;
    for (const report of tripReports) {
        totalVisitors += report.visitorCount;
    }
    /* =======================================================
     SUMMARY: TOTAL DESTINATIONS

     Jumlah destinationId unik dari TripReport terverifikasi.
  ======================================================= */
    const totalDestinations = destinationIds.size;
    /* =======================================================
     SUMMARY: AVERAGE VISITORS PER MONTH
  ======================================================= */
    const averageVisitors = months.length > 0 ? Math.round(totalVisitors / months.length) : 0;
    /* =======================================================
     DESTINATION COMPARISON

     Agregasi visitor berdasarkan destinationId.
  ======================================================= */
    const visitorMap = {};
    // Initialize destination visitor data
    for (const destinationIdKey of destinationIds) {
        visitorMap[destinationIdKey] = {
            destinationId: destinationIdKey,
            destinationName: destinationNameMap[destinationIdKey] ?? "Unknown Destination",
            visitors: 0,
        };
    }
    // Aggregate visitor count
    for (const report of tripReports) {
        const reportDestinationId = report.destinationId;
        if (visitorMap[reportDestinationId]) {
            visitorMap[reportDestinationId].visitors += report.visitorCount;
        }
    }
    // Convert map to array
    const destinationComparison = [];
    for (const destinationIdKey of Object.keys(visitorMap)) {
        destinationComparison.push(visitorMap[destinationIdKey]);
    }
    // Sort highest visitor first
    destinationComparison.sort((a, b) => b.visitors - a.visitors);
    /* =======================================================
     TOP DESTINATION
  ======================================================= */
    const topDestination = destinationComparison.length > 0 ? destinationComparison[0] : null;
    /* =======================================================
     VISITOR TREND
  ======================================================= */
    const visitorMonthMap = {};
    // Initialize all months
    for (const month of months) {
        visitorMonthMap[month.key] = 0;
    }
    // Aggregate visitors by month
    for (const report of tripReports) {
        const monthKey = getMonthKey(report.visitDate);
        if (visitorMonthMap[monthKey] !== undefined) {
            visitorMonthMap[monthKey] += report.visitorCount;
        }
    }
    // Build visitor trend
    const visitorTrend = [];
    for (const month of months) {
        visitorTrend.push({
            month: month.key,
            label: month.label,
            visitors: visitorMonthMap[month.key],
        });
    }
    /* =======================================================
     VISIT DISTRIBUTION BY DAY
  ======================================================= */
    const dayNames = [
        "Minggu",
        "Senin",
        "Selasa",
        "Rabu",
        "Kamis",
        "Jumat",
        "Sabtu",
    ];
    const visitDayMap = {};
    // Initialize weekdays
    for (const day of dayNames) {
        visitDayMap[day] = 0;
    }
    // Aggregate visitor count by weekday
    for (const report of tripReports) {
        const dayIndex = report.visitDate.getDay();
        const dayName = dayNames[dayIndex];
        visitDayMap[dayName] += report.visitorCount;
    }
    // Build visit distribution
    const visitDistribution = [];
    for (const day of dayNames) {
        visitDistribution.push({
            day,
            visitors: visitDayMap[day],
        });
    }
    /* =======================================================
     REPORT TREND

     Menghitung jumlah TripReport berdasarkan createdAt.
     Semua status laporan ikut dihitung.
  ======================================================= */
    const reportMonthMap = {};
    // Initialize months
    for (const month of months) {
        reportMonthMap[month.key] = 0;
    }
    // Aggregate report count by month
    for (const report of reportRecords) {
        const monthKey = getMonthKey(report.createdAt);
        if (reportMonthMap[monthKey] !== undefined) {
            reportMonthMap[monthKey]++;
        }
    }
    // Build report trend
    const reportTrend = [];
    for (const month of months) {
        reportTrend.push({
            month: month.key,
            label: month.label,
            reports: reportMonthMap[month.key],
        });
    }
    /* =======================================================
     OPERATIONAL STATUS

     Menghitung status operasional destinasi berdasarkan
     seluruh TourismSite (atau destinasi terpilih).
  ======================================================= */
    const operationalStatusMap = {};
    for (const destination of allDestinations) {
        const status = String(destination.operationalStatus);
        if (operationalStatusMap[status] === undefined) {
            operationalStatusMap[status] = 0;
        }
        operationalStatusMap[status]++;
    }
    const operationalStatus = [];
    for (const status of Object.keys(operationalStatusMap)) {
        operationalStatus.push({
            status,
            count: operationalStatusMap[status],
        });
    }
    /* =======================================================
     RETURN DATA
  ======================================================= */
    return {
        filters: {
            startDate: dateRange.startDate,
            endDate: dateRange.endDate,
            destinationId: destinationId ?? null,
        },
        summary: {
            totalVisitors,
            totalDestinations,
            averageVisitors,
            topDestination,
        },
        visitorTrend,
        destinationComparison,
        visitDistribution,
        reportTrend,
        operationalStatus,
    };
};
exports.default = {
    getDashboardAnalytics,
};
//# sourceMappingURL=analytic.service.js.map