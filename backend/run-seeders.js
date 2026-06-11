"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var testing_1 = require("@nestjs/testing");
var prisma_module_1 = require("./src/prisma/prisma.module");
var prisma_service_1 = require("./src/prisma/prisma.service");
var recommendation_module_1 = require("./src/modules/recommendation/recommendation.module");
var recommendation_service_1 = require("./src/modules/recommendation/recommendation.service");
var search_module_1 = require("./src/modules/search/search.module");
var search_service_1 = require("./src/modules/search/search.service");
var _04_parking_clusters_1 = require("./prisma/seeders/04-parking-clusters");
var _05_parking_rates_1 = require("./prisma/seeders/05-parking-rates");
var _06_availability_records_1 = require("./prisma/seeders/06-availability-records");
function runSeeders() {
    return __awaiter(this, void 0, void 0, function () {
        var moduleRef, prisma, searchService, recommendationService, cCount, rCount, aCount, targets, _i, targets_1, target, q, r, entityId, recs, e_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, testing_1.Test.createTestingModule({
                        imports: [prisma_module_1.PrismaModule, recommendation_module_1.RecommendationModule, search_module_1.SearchModule]
                    }).compile()];
                case 1:
                    moduleRef = _a.sent();
                    prisma = moduleRef.get(prisma_service_1.PrismaService);
                    searchService = moduleRef.get(search_service_1.SearchService);
                    recommendationService = moduleRef.get(recommendation_service_1.RecommendationService);
                    console.log('--- STARTING PHASE 4.2.2 EXECUTION ---\n');
                    // 1. Run Seeders
                    return [4 /*yield*/, (0, _04_parking_clusters_1.seedParkingClusters)(prisma)];
                case 2:
                    // 1. Run Seeders
                    _a.sent();
                    return [4 /*yield*/, (0, _05_parking_rates_1.seedParkingRates)(prisma)];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, (0, _06_availability_records_1.seedAvailabilityRecords)(prisma)];
                case 4:
                    _a.sent();
                    console.log('\n--- VALIDATION COUNTS ---');
                    return [4 /*yield*/, prisma.parkingCluster.count()];
                case 5:
                    cCount = _a.sent();
                    return [4 /*yield*/, prisma.parkingRate.count()];
                case 6:
                    rCount = _a.sent();
                    return [4 /*yield*/, prisma.availabilityRecord.count()];
                case 7:
                    aCount = _a.sent();
                    console.log('ParkingCluster: ' + cCount);
                    console.log('ParkingRate: ' + rCount);
                    console.log('AvailabilityRecord: ' + aCount);
                    console.log('\n--- SMOKE TEST ---');
                    targets = ['Inorbit Mall Vashi', 'BKC', 'Airport T2'];
                    _i = 0, targets_1 = targets;
                    _a.label = 8;
                case 8:
                    if (!(_i < targets_1.length)) return [3 /*break*/, 15];
                    target = targets_1[_i];
                    console.log('[Target: ' + target + ']');
                    _a.label = 9;
                case 9:
                    _a.trys.push([9, 12, , 13]);
                    q = 'SELECT id, name, category, latitude, longitude FROM "PointOfInterest" WHERE name % $1 OR aliases ?| array[$1] LIMIT 1';
                    return [4 /*yield*/, prisma.$queryRawUnsafe(q, target)];
                case 10:
                    r = _a.sent();
                    if (r.length === 0) {
                        console.log('  ❌ No anchor POI found.');
                        return [3 /*break*/, 14];
                    }
                    entityId = typeof r[0].id === 'bigint' ? r[0].id.toString() : r[0].id;
                    return [4 /*yield*/, recommendationService.search('POI', entityId)];
                case 11:
                    recs = _a.sent();
                    console.log('  ✓ Status: ' + recs.status);
                    if (recs.results && recs.results.length > 0) {
                        console.log('  ✓ Top Recommendation: ' + recs.results[0].clusterName);
                        console.log('    Reason: ' + recs.results[0].recommendationReason);
                        console.log('    Score Breakdown: ', recs.results[0].scoreBreakdown);
                    }
                    return [3 /*break*/, 13];
                case 12:
                    e_1 = _a.sent();
                    console.log('  ❌ Error: ' + e_1.message);
                    return [3 /*break*/, 13];
                case 13:
                    console.log('');
                    _a.label = 14;
                case 14:
                    _i++;
                    return [3 /*break*/, 8];
                case 15: return [4 /*yield*/, prisma.$disconnect()];
                case 16:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
runSeeders().catch(console.error);
