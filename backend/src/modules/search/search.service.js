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
exports.SearchService = void 0;
var common_1 = require("@nestjs/common");
var client_1 = require("@prisma/client");
var SearchService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var SearchService = _classThis = /** @class */ (function () {
        function SearchService_1(prisma) {
            this.prisma = prisma;
        }
        SearchService_1.prototype.autocomplete = function (query) {
            return __awaiter(this, void 0, void 0, function () {
                var results;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!query || query.length < 3) {
                                throw new common_1.BadRequestException('Query must be at least 3 characters long');
                            }
                            return [4 /*yield*/, this.prisma.$queryRaw(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n      SELECT \n        entity_type as \"entityType\",\n        entity_id as \"entityId\",\n        name,\n        aliases,\n        relevance_score as \"relevanceScore\",\n        (similarity(name, ", ") * 0.4) + ((relevance_score / 100.0) * 0.6) AS \"rankingScore\"\n      FROM \"SearchEntity_MV\"\n      WHERE \n        name % ", " OR \n        aliases ?| array[", "]\n      ORDER BY \"rankingScore\" DESC\n      LIMIT 10\n    "], ["\n      SELECT \n        entity_type as \"entityType\",\n        entity_id as \"entityId\",\n        name,\n        aliases,\n        relevance_score as \"relevanceScore\",\n        (similarity(name, ", ") * 0.4) + ((relevance_score / 100.0) * 0.6) AS \"rankingScore\"\n      FROM \"SearchEntity_MV\"\n      WHERE \n        name % ", " OR \n        aliases ?| array[", "]\n      ORDER BY \"rankingScore\" DESC\n      LIMIT 10\n    "])), query, query, query)];
                        case 1:
                            results = _a.sent();
                            return [2 /*return*/, results];
                    }
                });
            });
        };
        SearchService_1.prototype.resolve = function (entityType, entityId, userId, anonymousId) {
            return __awaiter(this, void 0, void 0, function () {
                var entity, latitude, longitude, locationNodeId, e_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            entity = null;
                            latitude = null;
                            longitude = null;
                            locationNodeId = null;
                            if (!(entityType === 'LOCATION')) return [3 /*break*/, 2];
                            return [4 /*yield*/, this.prisma.locationNode.findUnique({
                                    where: { id: entityId },
                                    include: { parent: true }
                                })];
                        case 1:
                            entity = _a.sent();
                            if (entity) {
                                latitude = entity.latitude;
                                longitude = entity.longitude;
                                locationNodeId = entity.id;
                            }
                            return [3 /*break*/, 5];
                        case 2:
                            if (!(entityType === 'POI')) return [3 /*break*/, 4];
                            return [4 /*yield*/, this.prisma.pointOfInterest.findUnique({
                                    where: { id: BigInt(entityId) },
                                    include: { locationNode: true }
                                })];
                        case 3:
                            entity = _a.sent();
                            if (entity) {
                                latitude = entity.latitude;
                                longitude = entity.longitude;
                                locationNodeId = entity.locationNodeId;
                            }
                            return [3 /*break*/, 5];
                        case 4: throw new common_1.BadRequestException('Invalid entityType');
                        case 5:
                            if (!entity) {
                                throw new common_1.NotFoundException('Entity not found');
                            }
                            _a.label = 6;
                        case 6:
                            _a.trys.push([6, 8, , 9]);
                            return [4 /*yield*/, this.prisma.searchLog.create({
                                    data: {
                                        searchType: entityType === 'POI' ? client_1.SearchType.LANDMARK : client_1.SearchType.AREA,
                                        queryText: entity.name,
                                        resultCount: 1,
                                        hasResults: true,
                                        latitude: latitude,
                                        longitude: longitude,
                                        userId: userId,
                                        anonymousId: anonymousId || 'anonymous',
                                        locationNodeId: locationNodeId,
                                    }
                                })];
                        case 7:
                            _a.sent();
                            return [3 /*break*/, 9];
                        case 8:
                            e_1 = _a.sent();
                            console.error('Failed to log search:', e_1);
                            return [3 /*break*/, 9];
                        case 9: return [2 /*return*/, {
                                entityType: entityType,
                                entityId: entityId,
                                details: entity,
                                coordinates: { latitude: latitude, longitude: longitude }
                            }];
                    }
                });
            });
        };
        return SearchService_1;
    }());
    __setFunctionName(_classThis, "SearchService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        SearchService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return SearchService = _classThis;
}();
exports.SearchService = SearchService;
var templateObject_1;
