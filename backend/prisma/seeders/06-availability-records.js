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
exports.seedAvailabilityRecords = seedAvailabilityRecords;
var client_1 = require("@prisma/client");
function seedAvailabilityRecords(prisma) {
    return __awaiter(this, void 0, void 0, function () {
        var defaultSource, clusters, availCount, _i, clusters_1, cluster, occupancy, status_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Seeding AvailabilityRecords...');
                    return [4 /*yield*/, prisma.dataSource.findFirst()];
                case 1:
                    defaultSource = _a.sent();
                    if (!!defaultSource) return [3 /*break*/, 3];
                    return [4 /*yield*/, prisma.dataSource.create({
                            data: { name: 'Seed Dummy Source', slug: 'seed-dummy', sourceType: 'MUNICIPAL_API', isActive: true }
                        })];
                case 2:
                    defaultSource = _a.sent();
                    _a.label = 3;
                case 3: return [4 /*yield*/, prisma.parkingCluster.findMany()];
                case 4:
                    clusters = _a.sent();
                    availCount = 0;
                    _i = 0, clusters_1 = clusters;
                    _a.label = 5;
                case 5:
                    if (!(_i < clusters_1.length)) return [3 /*break*/, 8];
                    cluster = clusters_1[_i];
                    occupancy = 50;
                    if (cluster.name.includes('BKC')) {
                        occupancy = Math.floor(Math.random() * 15) + 80; // 80 to 95%
                    }
                    else if (cluster.name.includes('Airport T2')) {
                        occupancy = Math.floor(Math.random() * 20) + 50; // 50 to 70%
                    }
                    else if (cluster.name.includes('Inorbit Mall')) {
                        occupancy = Math.floor(Math.random() * 40) + 40; // 40 to 80%
                    }
                    else if (cluster.clusterType === 'ON_STREET') {
                        occupancy = Math.floor(Math.random() * 80) + 10; // highly variable 10 to 90%
                    }
                    status_1 = client_1.AvailabilityStatus.AVAILABLE;
                    if (occupancy >= 95)
                        status_1 = client_1.AvailabilityStatus.FULL;
                    return [4 /*yield*/, prisma.availabilityRecord.create({
                            data: {
                                clusterId: cluster.id,
                                dataSourceId: defaultSource.id,
                                recordType: client_1.AvailabilityRecordType.LIVE,
                                status: status_1,
                                occupancyPercentage: occupancy,
                                confidenceScore: Math.floor(Math.random() * 20) + 80, // 80 to 100
                            }
                        })];
                case 6:
                    _a.sent();
                    availCount++;
                    _a.label = 7;
                case 7:
                    _i++;
                    return [3 /*break*/, 5];
                case 8:
                    console.log('Successfully seeded ' + availCount + ' AvailabilityRecords.');
                    return [2 /*return*/, availCount];
            }
        });
    });
}
