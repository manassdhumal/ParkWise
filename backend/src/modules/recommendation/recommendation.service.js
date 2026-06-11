"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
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
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecommendationService = void 0;
var common_1 = require("@nestjs/common");
var RecommendationService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var RecommendationService = _classThis = /** @class */ (function () {
        function RecommendationService_1(prisma) {
            this.prisma = prisma;
        }
        RecommendationService_1.prototype.getRadiusByCategory = function (category) {
            switch (category) {
                case 'RETAIL': return 300;
                case 'HEALTHCARE': return 500;
                case 'TRANSPORT': return 1000;
                case 'SPORTS': return 2000;
                case 'AIRPORT': return 3000;
                default: return 500;
            }
        };
        RecommendationService_1.prototype.search = function (entityType, entityId, userId, anonymousId) {
            return __awaiter(this, void 0, void 0, function () {
                var latitude, longitude, radius, locationNodeId, entity, entity, discoveryQuery, clusterIds, clusters, scoredResults, top10;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            latitude = null;
                            longitude = null;
                            radius = 500;
                            locationNodeId = null;
                            if (!(entityType === 'LOCATION')) return [3 /*break*/, 2];
                            return [4 /*yield*/, this.prisma.locationNode.findUnique({
                                    where: { id: entityId },
                                })];
                        case 1:
                            entity = _a.sent();
                            if (!entity)
                                throw new common_1.NotFoundException('Location not found');
                            latitude = entity.latitude;
                            longitude = entity.longitude;
                            locationNodeId = entity.id;
                            return [3 /*break*/, 4];
                        case 2:
                            if (!(entityType === 'POI')) return [3 /*break*/, 4];
                            return [4 /*yield*/, this.prisma.pointOfInterest.findUnique({
                                    where: { id: BigInt(entityId) },
                                })];
                        case 3:
                            entity = _a.sent();
                            if (!entity)
                                throw new common_1.NotFoundException('POI not found');
                            latitude = Number(entity.latitude);
                            longitude = Number(entity.longitude);
                            radius = this.getRadiusByCategory(entity.category);
                            locationNodeId = entity.locationNodeId;
                            _a.label = 4;
                        case 4:
                            if (!latitude || !longitude) {
                                throw new common_1.NotFoundException('Entity coordinates missing');
                            }
                            return [4 /*yield*/, this.prisma.$queryRaw(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n      SELECT \n        id as \"clusterId\",\n        ST_Distance(geom, ST_SetSRID(ST_MakePoint(", ", ", "), 4326)::geography) as \"distanceMeters\"\n      FROM \"ParkingCluster\"\n      WHERE ST_DWithin(\n        geom, \n        ST_SetSRID(ST_MakePoint(", ", ", "), 4326)::geography, \n        ", "\n      ) AND \"isActive\" = true\n    "], ["\n      SELECT \n        id as \"clusterId\",\n        ST_Distance(geom, ST_SetSRID(ST_MakePoint(", ", ", "), 4326)::geography) as \"distanceMeters\"\n      FROM \"ParkingCluster\"\n      WHERE ST_DWithin(\n        geom, \n        ST_SetSRID(ST_MakePoint(", ", ", "), 4326)::geography, \n        ", "\n      ) AND \"isActive\" = true\n    "])), longitude, latitude, longitude, latitude, radius)];
                        case 5:
                            discoveryQuery = _a.sent();
                            if (!(!discoveryQuery || discoveryQuery.length === 0)) return [3 /*break*/, 7];
                            return [4 /*yield*/, this._logSearch(entityType, entityId, latitude, longitude, userId, anonymousId, locationNodeId, 0)];
                        case 6:
                            _a.sent();
                            return [2 /*return*/, { status: 'NO_PARKING_FOUND' }];
                        case 7:
                            clusterIds = discoveryQuery.map(function (d) { return d.clusterId; });
                            return [4 /*yield*/, this.prisma.parkingCluster.findMany({
                                    where: { id: { in: clusterIds } },
                                    include: {
                                        parkingRates: true,
                                        availabilityRecords: {
                                            orderBy: { recordedAt: 'desc' },
                                            take: 1
                                        }
                                    }
                                })];
                        case 8:
                            clusters = _a.sent();
                            scoredResults = clusters.map(function (cluster) {
                                var discoveryData = discoveryQuery.find(function (d) { return d.clusterId === cluster.id; });
                                var distanceMeters = discoveryData ? discoveryData.distanceMeters : radius;
                                // Distance Score (0-1)
                                var distanceScore = Math.max(0, 1 - (distanceMeters / radius));
                                // Availability Score (0-1)
                                var availabilityScore = 0.5; // default unknown
                                var availabilityDesc = 'UNKNOWN';
                                if (cluster.availabilityRecords && cluster.availabilityRecords.length > 0) {
                                    var record = cluster.availabilityRecords[0];
                                    if (record.status === 'AVAILABLE') {
                                        availabilityScore = 1.0;
                                        availabilityDesc = 'AVAILABLE';
                                    }
                                    else if (record.status === 'FULL') {
                                        availabilityScore = 0.0;
                                        availabilityDesc = 'FULL';
                                    }
                                    else if (record.occupancyPercentage) {
                                        availabilityScore = 1 - (Number(record.occupancyPercentage) / 100);
                                        availabilityDesc = (100 - Number(record.occupancyPercentage)).toString() + '% FREE';
                                    }
                                }
                                // Price Score (0-1)
                                var priceScore = 0.5; // default avg
                                var priceDesc = 'UNKNOWN';
                                if (cluster.parkingRates && cluster.parkingRates.length > 0) {
                                    var hasFree = cluster.parkingRates.some(function (r) { return r.isFree; });
                                    if (hasFree) {
                                        priceScore = 1.0;
                                        priceDesc = 'FREE';
                                    }
                                    else {
                                        // Simplistic formula for MVP: assumes 100 INR is "expensive"
                                        var minPrice = Math.min.apply(Math, cluster.parkingRates.filter(function (r) { return r.basePrice; }).map(function (r) { return Number(r.basePrice); }));
                                        if (minPrice !== Infinity) {
                                            priceScore = Math.max(0, 1 - (minPrice / 100));
                                            priceDesc = minPrice.toString() + ' INR';
                                        }
                                    }
                                }
                                // Reliability Score (0-1)
                                var reliabilityScore = cluster.verificationStatus === 'VERIFIED' ? 1.0 : 0.5;
                                var totalScore = (distanceScore * 0.40) + (availabilityScore * 0.30) + (priceScore * 0.20) + (reliabilityScore * 0.10);
                                // Heuristic generation for recommendationReason
                                var reasonChunks = [];
                                if (distanceScore > 0.8)
                                    reasonChunks.push('Closest');
                                else if (distanceScore > 0.5)
                                    reasonChunks.push('Nearby');
                                if (reliabilityScore === 1.0)
                                    reasonChunks.push('verified parking');
                                else
                                    reasonChunks.push('unverified parking');
                                if (availabilityScore > 0.8)
                                    reasonChunks.push('with high availability');
                                else if (availabilityScore > 0.4)
                                    reasonChunks.push('with moderate availability');
                                else
                                    reasonChunks.push('with low availability');
                                if (priceScore > 0.8)
                                    reasonChunks.push('and low pricing.');
                                else if (priceScore > 0.4)
                                    reasonChunks.push('and moderate pricing.');
                                else
                                    reasonChunks.push('and premium pricing.');
                                var recommendationReason = reasonChunks.join(' ');
                                return {
                                    clusterId: cluster.id,
                                    clusterName: cluster.name,
                                    score: Number(totalScore.toFixed(3)),
                                    distanceMeters: Math.round(distanceMeters),
                                    availability: availabilityDesc,
                                    price: priceDesc,
                                    reliability: cluster.verificationStatus,
                                    recommendationReason: recommendationReason,
                                    scoreBreakdown: {
                                        distance: Number(distanceScore.toFixed(2)),
                                        availability: Number(availabilityScore.toFixed(2)),
                                        price: Number(priceScore.toFixed(2)),
                                        reliability: Number(reliabilityScore.toFixed(2)),
                                    }
                                };
                            });
                            scoredResults.sort(function (a, b) { return b.score - a.score; });
                            top10 = scoredResults.slice(0, 10);
                            return [4 /*yield*/, this._logSearch(entityType, entityId, latitude, longitude, userId, anonymousId, locationNodeId, top10.length)];
                        case 9:
                            _a.sent();
                            return [2 /*return*/, {
                                    status: 'SUCCESS',
                                    results: top10
                                }];
                    }
                });
            });
        };
        RecommendationService_1.prototype._logSearch = function (entityType, entityId, lat, lng, userId, anonymousId, locationNodeId, resultCount) {
            return __awaiter(this, void 0, void 0, function () {
                var e_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 2, , 3]);
                            return [4 /*yield*/, this.prisma.searchLog.create({
                                    data: {
                                        searchType: entityType === 'POI' ? 'LANDMARK' : 'AREA',
                                        queryText: entityId, // Ideally would pass real text name
                                        resultCount: resultCount,
                                        hasResults: resultCount > 0,
                                        latitude: lat,
                                        longitude: lng,
                                        userId: userId,
                                        anonymousId: anonymousId || 'anonymous',
                                        locationNodeId: locationNodeId,
                                    }
                                })];
                        case 1:
                            _a.sent();
                            return [3 /*break*/, 3];
                        case 2:
                            e_1 = _a.sent();
                            console.error('Failed to log search:', e_1);
                            return [3 /*break*/, 3];
                        case 3: return [2 /*return*/];
                    }
                });
            });
        };
        return RecommendationService_1;
    }());
    __setFunctionName(_classThis, "RecommendationService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        RecommendationService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return RecommendationService = _classThis;
}();
exports.RecommendationService = RecommendationService;
var templateObject_1;
