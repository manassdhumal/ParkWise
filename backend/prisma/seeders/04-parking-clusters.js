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
exports.seedParkingClusters = seedParkingClusters;
var client_1 = require("@prisma/client");
function seedParkingClusters(prisma) {
    return __awaiter(this, void 0, void 0, function () {
        var targets, defaultNode, clusterCount, _i, targets_1, target, count, i, latOffset, lngOffset, lat, lng, clusterType, capacity, slug, cluster;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Seeding ParkingClusters...');
                    targets = [
                        { name: 'Airport T2', lat: 19.0974, lng: 72.8743, type: 'AIRPORT', locNode: 'T2' },
                        { name: 'BKC', lat: 19.0660, lng: 72.8640, type: 'BUSINESS', locNode: 'BKC' },
                        { name: 'Inorbit Mall Vashi', lat: 19.0658, lng: 72.9972, type: 'RETAIL', locNode: 'VASHI' },
                        { name: 'DY Patil Stadium', lat: 19.0435, lng: 73.0245, type: 'SPORTS', locNode: 'NERUL' },
                        { name: 'Palm Beach Road', lat: 19.0305, lng: 73.0163, type: 'STREET', locNode: 'NAVI_MUMBAI' },
                        { name: 'CST', lat: 18.9400, lng: 72.8347, type: 'TRANSPORT', locNode: 'CST' },
                        { name: 'Andheri Station', lat: 19.1200, lng: 72.8467, type: 'TRANSPORT', locNode: 'ANDHERI' }
                    ];
                    return [4 /*yield*/, prisma.locationNode.findFirst()];
                case 1:
                    defaultNode = _a.sent();
                    if (!!defaultNode) return [3 /*break*/, 3];
                    return [4 /*yield*/, prisma.locationNode.create({
                            data: { name: 'Mumbai', slug: 'mumbai-node', nodeType: 'CITY' }
                        })];
                case 2:
                    defaultNode = _a.sent();
                    _a.label = 3;
                case 3:
                    clusterCount = 0;
                    _i = 0, targets_1 = targets;
                    _a.label = 4;
                case 4:
                    if (!(_i < targets_1.length)) return [3 /*break*/, 10];
                    target = targets_1[_i];
                    count = Math.floor(Math.random() * 6) + 10;
                    i = 0;
                    _a.label = 5;
                case 5:
                    if (!(i < count)) return [3 /*break*/, 9];
                    latOffset = (Math.random() - 0.5) * 0.01;
                    lngOffset = (Math.random() - 0.5) * 0.01;
                    lat = target.lat + latOffset;
                    lng = target.lng + lngOffset;
                    clusterType = client_1.ParkingClusterType.OFF_STREET;
                    if (target.type === 'STREET')
                        clusterType = client_1.ParkingClusterType.ON_STREET;
                    if (Math.random() > 0.8)
                        clusterType = client_1.ParkingClusterType.VALET;
                    if (Math.random() > 0.9)
                        clusterType = client_1.ParkingClusterType.PRIVATE;
                    capacity = Math.floor(Math.random() * 980) + 20;
                    slug = target.name.toLowerCase().replace(/\\s+/g, '-') + '-cluster-' + i + '-' + Date.now();
                    return [4 /*yield*/, prisma.parkingCluster.create({
                            data: {
                                name: target.name + ' Parking ' + (i + 1),
                                slug: slug,
                                clusterType: clusterType,
                                totalCapacity: capacity,
                                isActive: true,
                                verificationStatus: Math.random() > 0.3 ? client_1.VerificationStatus.VERIFIED : client_1.VerificationStatus.PENDING,
                                locationNodeId: defaultNode.id,
                                latitude: lat,
                                longitude: lng,
                            }
                        })];
                case 6:
                    cluster = _a.sent();
                    return [4 /*yield*/, prisma.$executeRawUnsafe('UPDATE "ParkingCluster" SET geom = ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography WHERE id = $3', lng, lat, cluster.id)];
                case 7:
                    _a.sent();
                    clusterCount++;
                    _a.label = 8;
                case 8:
                    i++;
                    return [3 /*break*/, 5];
                case 9:
                    _i++;
                    return [3 /*break*/, 4];
                case 10:
                    console.log('Successfully seeded ' + clusterCount + ' ParkingClusters.');
                    return [2 /*return*/, clusterCount];
            }
        });
    });
}
