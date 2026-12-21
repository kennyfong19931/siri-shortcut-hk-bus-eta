import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
dayjs.extend(utc);
import * as turf from '@turf/turf';
import holiday from './holiday.json';

export function utf8_to_b64(str) {
    return window.btoa(encodeURIComponent(str));
}

export function b64_to_utf8(str) {
    return decodeURIComponent(window.atob(str));
}

export function getCompanyImage(company) {
    if ('mtr_hr' === company) {
        company = 'mtr';
    }
    return `/img/${company}.svg`;
}

export function getHtmlTemplate(templateId, param = {}) {
    let template = document.createElement('template');
    let html = document.querySelector(`template#${templateId}`).innerHTML;
    for (let key in param) {
        html = html.replaceAll(key, param[key]);
    }
    template.innerHTML = html.trim();
    return template.content.firstChild;
}

export function getCompanyName(company) {
    switch (company) {
        case 'kmb':
            return '九巴';
        case 'ctb':
            return '城巴';
        case 'nwfb':
            return '新巴';
        case 'nlb':
            return '新大嶼山巴士';
        case 'gmb':
            return '小巴';
        case 'mtr':
            return '地鐵巴士';
        case 'mtr-hr':
            return '地鐵';
        case 'mtr-lr':
            return '輕鐵';
        default:
            return '';
    }
}

export function getCompanyColor(company, isPluse = false) {
    switch (company) {
        case 'kmb':
            return isPluse ? '#FFFFFF' : '#FF0000';
        case 'ctb':
            return isPluse ? '#F9BF00' : '#0059BD';
        case 'nwfb':
            return isPluse ? '#7000CC' : '#EF7925';
        case 'nlb':
            return isPluse ? '#3DC9B4' : '#2A897B';
        case 'gmb':
            return isPluse ? '#53B776' : '#337149';
        case 'mtr':
            return isPluse ? '#53B776' : '#1A81FF';
    }
    return '#000';
}

export function getMtrColor(type, value) {
    if (type === 'route-hr') {
        switch (value) {
            case 'TWL':
                return '#ff0000';
            case 'KTL':
                return '#1a9431';
            case 'ISL':
                return '#0860a8';
            case 'SIL':
                return '#b5bd00';
            case 'TKL':
                return '#6b208b';
            case 'AEL':
                return '#1c7670';
            case 'TCL':
                return '#fe7f1d';
            case 'DRL':
                return '#f550a6';
            case 'EAL':
                return '#5eb6e4';
            case 'TML':
                return '#9a3b26';
        }
    } else if (type === 'station-hr') {
        // https://zh.wikipedia.org/wiki/Template:%E6%B8%AF%E9%90%B5%E8%BB%8A%E7%AB%99%E9%A1%8F%E8%89%B2
        switch (value) {
            case 'CEN':
                return '#AA0000';
            case 'ADM':
                return '#3A86D4';
            case 'TST':
                return '#FFEF00';
            case 'JOR':
                return '#69B72B';
            case 'YMT':
                return '#CCCCCC';
            case 'MOK':
                return '#BE2700';
            case 'PRE':
                return '#8674A1';
            case 'SSP':
                return '#016258';
            case 'CSW':
                return '#B5A265';
            case 'LCK':
                return '#E04300';
            case 'MEF':
                return '#1E90FF';
            case 'LAK':
                return '#BB2200';
            case 'KWF':
                return '#233D3A';
            case 'KWH':
                return '#F1CC00';
            case 'TWH':
                return '#A2B741';
            case 'TSW':
                return '#BB2200';
            case 'WHA':
                return '#AECFF0';
            case 'HOM':
                return '#A2CF5A';
            case 'SKM':
                return '#669933';
            case 'KOT':
                return '#007FFF';
            case 'LOF':
                return '#579E2F';
            case 'WTS':
                return '#FFFF00';
            case 'DIH':
                return '#000000';
            case 'CHH':
                return '#27408B';
            case 'KOB':
                return '#C80815';
            case 'NTK':
                return '#92B6A3';
            case 'KWT':
                return '#FFFFFF';
            case 'LAT':
                return '#0083BE';
            case 'YAT':
                return '#FFEF00';
            case 'TIK':
                return '#DCD144';
            case 'KET':
                return '#95D0D0';
            case 'HKU':
                return '#B8DA89';
            case 'SYP':
                return '#8B7BA0';
            case 'SHW':
                return '#FFD280';
            case 'WAC':
                return '#E1EB2B';
            case 'CAB':
                return '#C8A2C8';
            case 'TIH':
                return '#FF7D00';
            case 'FOH':
                return '#4B8842';
            case 'NOP':
                return '#E86220';
            case 'QUB':
                return '#00918C';
            case 'TAK':
                return '#BB2200';
            case 'SWH':
                return '#FFCC00';
            case 'SKW':
                return '#191970';
            case 'HFC':
                return '#C01204';
            case 'CHW':
                return '#38510E';
            case 'TKO':
                return '#E60012';
            case 'HAH':
                return '#2EA9DF';
            case 'POA':
                return '#F28500';
            case 'LHP':
                return '#826F79';
            case 'HOK':
                return '#FFFAFA';
            case 'KOW':
                return '#ACA28A';
            case 'OLY':
                return '#4584C4';
            case 'NAC':
                return '#F0EE86';
            case 'TSY':
                return '#A1C6CA';
            case 'SUN':
                return '#808080';
            case 'TUC':
                return '#6A5ACD';
            case 'DIS':
                return '#005533';
            case 'AIR':
                return '#808080';
            case 'AWE':
                return '#FFFFFF';
            case 'EXC':
                return '#94A8B0';
            case 'HUH':
                return '#F08080';
            case 'MKK':
                return '#006400';
            case 'TAW':
                return '#05117E';
            case 'SHT':
                return '#BB7796';
            case 'FOT':
                return '#FFA500';
            case 'RAC':
                return '#15AE69';
            case 'UNI':
                return '#A2D7DD';
            case 'TAP':
                return '#976E9A';
            case 'TWO':
                return '#C89F05';
            case 'FAN':
                return '#9ACD32';
            case 'SHS':
                return '#F6A600';
            case 'LOW':
                return '#8DC476';
            case 'LMC':
                return '#009E9B';
            case 'WKS':
                return '#954535';
            case 'MOS':
                return '#E0B0FF';
            case 'HEO':
                return '#87CEFA';
            case 'TSH':
                return '#48D1CC';
            case 'SHM':
                return '#FBEC5D';
            case 'CIO':
                return '#FFBF00';
            case 'STW':
                return '#FFC0CB';
            case 'CKT':
                return '#FFD280';
            case 'HIK':
                return '#8FBE6C';
            case 'KAT':
                return '#FF8C00';
            case 'SUW':
                return '#D08A00';
            case 'TKW':
                return '#A9E2F3';
            case 'ETS':
                return '#FFFF00';
            case 'AUS':
                return '#B45529';
            case 'TWW':
                return '#A81C07';
            case 'KSR':
                return '#CC5500';
            case 'YUL':
                return '#40F5F5';
            case 'LOP':
                return '#FFB3BF';
            case 'TIS':
                return '#FC8A17';
            case 'SIH':
                return '#7FFFD4';
            case 'TUM':
                return '#035F94';
            case 'OCP':
                return '#00BFFF';
            case 'WCH':
                return '#FFFF00';
            case 'LET':
                return '#FF7F00';
            case 'SOH':
                return '#74B11B';
            case 'TCT':
                return '#274060';
            case 'NPT':
                return '#274060';
            case 'WEK':
                return '#808080';
        }
    } else if (type === 'lr') {
        return '#d3a809';
    } else if (type === 'route-lr') {
        // https://zh.wikipedia.org/wiki/Template:%E8%BC%95%E9%90%B5%E9%A1%8F%E8%89%B2
        switch (value) {
            case '505':
                return '#b53533';
            case '506P':
                return '#000';
            case '507':
            case '507P':
                return '#009651';
            case '610':
                return '#3d1f1b';
            case '610P':
                return '#4dc6f4';
            case '614':
                return '#51b5dc';
            case '614P':
                return '#d98386';
            case '615':
                return '#f9db4f';
            case '615P':
                return '#235970';
            case '705':
                return '#7eb554';
            case '706':
                return '#9f73a0';
            case '751':
                return '#d87f3f';
            case '751P':
                return '#000';
            case '761P':
                return '#592d76';
        }
    }
    return '#000';
}

export function getMtrTextColor(type, value) {
    if (type === 'station-hr') {
        const blackStationList = [
            'TST',
            'YMT',
            'CSW',
            'KWH',
            'WHA',
            'HOM',
            'LOF',
            'WTS',
            'KWT',
            'LAT',
            'YAT',
            'TIK',
            'KET',
            'HKU',
            'SYP',
            'WAC',
            'CAB',
            'TIH',
            'NOP',
            'SWH',
            'HAH',
            'POA',
            'HOK',
            'KOW',
            'OLY',
            'NAC',
            'TSY',
            'TUC',
            'DIS',
            'AIR',
            'AWE',
            'HUH',
            'MOS',
            'HEO',
            'TSH',
            'SHM',
            'CIO',
            'STW',
            'CKT',
            'KAT',
            'SUW',
            'TKW',
            'ETS',
            'YUL',
            'LOP',
            'TIS',
            'SIH',
            'WCH',
            'WEK',
        ];
        if (blackStationList.includes(value)) {
            return '#000';
        } else if (value === 'SHW') {
            return '#6B4513';
        } else if (value === 'SUN') {
            return '#C0C0C0';
        } else if (value === 'DIS') {
            return '#D4AF37';
        } else if (value === 'HIK') {
            return '#182F4F';
        }
    }
    return '#FFF';
}

export function getPageWidth() {
    return Math.max(
        document.body.scrollWidth,
        document.documentElement.scrollWidth,
        document.body.offsetWidth,
        document.documentElement.offsetWidth,
        document.documentElement.clientWidth,
    );
}

function toXYProj(coords) {
    const n = coords.length;
    let sumLat = 0;
    let lon0 = coords[0][0];
    let lat0 = 0;
    for (const p of coords) sumLat += p[1];
    lat0 = sumLat / n;
    const kx = 111320 * Math.cos((lat0 * Math.PI) / 180);
    const ky = 110540;
    const xy = coords.map((p) => [(p[0] - lon0) * kx, (p[1] - lat0) * ky]);
    return { xy, proj: { lon0, lat0, kx, ky } };
}

function fromXY(pt, proj) {
    return [proj.lon0 + pt[0] / proj.kx, proj.lat0 + pt[1] / proj.ky];
}

function dist(a, b) {
    return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

function bearing(a, b) {
    return ((Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI + 360) % 360;
}

function angleDiff(b1, b2) {
    let d = (b2 - b1 + 180) % 360;
    if (d < 0) d += 360;
    return d - 180;
}

function pointToLineSigned(p, a, b) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length = Math.hypot(dx, dy);
    if (length < 1e-9) return { perp: 0, along: 0 };
    const cross = dx * (p[1] - a[1]) - dy * (p[0] - a[0]);
    const dot = dx * (p[0] - a[0]) + dy * (p[1] - a[1]);
    return { perp: cross / length, along: dot / length };
}

function pointToSegDist(p, a, b) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const lengthSq = dx * dx + dy * dy;
    if (lengthSq < 1e-12) return dist(p, a);
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lengthSq));
    return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function lineIntersection(a1, a2, b1, b2) {
    const dax = a2[0] - a1[0];
    const day = a2[1] - a1[1];
    const dbx = b2[0] - b1[0];
    const dby = b2[1] - b1[1];
    const denom = dax * dby - day * dbx;
    if (Math.abs(denom) < 1e-9) return null;
    const t = ((b1[0] - a1[0]) * dby - (b1[1] - a1[1]) * dbx) / denom;
    const u = ((b1[0] - a1[0]) * day - (b1[1] - a1[1]) * dax) / denom;
    return { pt: [a1[0] + t * dax, a1[1] + t * day], t, u };
}

function collapseMicroSteps(xy, minLen = 0.5) {
    if (xy.length < 3 || minLen <= 0) return xy.slice();
    const out = [xy[0]];
    for (let i = 1; i < xy.length - 1; i++) {
        if (dist(out[out.length - 1], xy[i]) >= minLen) out.push(xy[i]);
    }
    out.push(xy[xy.length - 1]);
    return out;
}

function mainRoadRunBefore(xy, idx, colTol = 10) {
    if (idx < 1) return { len: 0, brg: null };
    const bRef = bearing(xy[idx - 1], xy[idx]);
    let total = dist(xy[idx - 1], xy[idx]);
    let k = idx - 1;
    while (k > 0) {
        if (Math.abs(angleDiff(bearing(xy[k - 1], xy[k]), bRef)) <= colTol) {
            total += dist(xy[k - 1], xy[k]);
            k--;
        } else break;
    }
    return { len: total, brg: bRef };
}

function mainRoadRunAfter(xy, idx, colTol = 10) {
    const n = xy.length;
    if (idx >= n - 1) return { len: 0, brg: null };
    const bRef = bearing(xy[idx], xy[idx + 1]);
    let total = dist(xy[idx], xy[idx + 1]);
    let k = idx + 1;
    while (k < n - 1) {
        if (Math.abs(angleDiff(bRef, bearing(xy[k], xy[k + 1]))) <= colTol) {
            total += dist(xy[k], xy[k + 1]);
            k++;
        } else break;
    }
    return { len: total, brg: bRef };
}

function simplifySharpTurns(xy, cfg) {
    let pts = xy.slice();
    const events = [];
    let i = 1;
    while (i < pts.length - 2) {
        const before = mainRoadRunBefore(pts, i, cfg.colTol);
        if (before.len < cfg.turnMinRoadLen) {
            i++;
            continue;
        }

        const entryDefl = Math.abs(angleDiff(before.brg, bearing(pts[i], pts[i + 1])));
        if (entryDefl < 10) {
            i++;
            continue;
        }

        let best = null;
        const maxJ = Math.min(pts.length - 2, i + cfg.maxCornerSpan);
        for (let j = i + 2; j <= maxJ; j++) {
            const after = mainRoadRunAfter(pts, j, cfg.colTol);
            if (after.len < cfg.turnMinRoadLen) continue;

            const turnAngle = Math.abs(angleDiff(before.brg, after.brg));
            if (turnAngle < cfg.minTurnDeg || turnAngle > cfg.maxTurnDeg) continue;

            let clusterPath = 0;
            for (let k = i; k < j; k++) clusterPath += dist(pts[k], pts[k + 1]);
            if (clusterPath > cfg.maxClusterPath) continue;

            const defls = [];
            for (let k = i; k <= j; k++) {
                defls.push(angleDiff(bearing(pts[k - 1], pts[k]), bearing(pts[k], pts[k + 1])));
            }
            const allPos = defls.every((d) => d > 0);
            const allNeg = defls.every((d) => d < 0);
            if ((allPos || allNeg) && Math.max(...defls.map(Math.abs)) < 35) continue;

            const inter = lineIntersection(pts[i - 1], pts[i], pts[j], pts[j + 1]);
            if (!inter) continue;
            if (inter.t <= 0.05 || inter.u >= 0.95) continue;

            const dI = dist(pts[i], inter.pt);
            const dJ = dist(inter.pt, pts[j]);
            if (dI > cfg.maxCornerDist || dJ > cfg.maxCornerDist) continue;

            let maxDev = 0;
            for (let k = i; k <= j; k++) {
                const da = pointToSegDist(pts[k], pts[i - 1], inter.pt);
                const db = pointToSegDist(pts[k], inter.pt, pts[j + 1]);
                maxDev = Math.max(maxDev, Math.min(da, db));
            }
            if (maxDev > cfg.maxArmDev) continue;

            const score = maxDev + 0.1 * (dI + dJ);
            if (!best || score < best.score) {
                best = { score, j, corner: inter.pt, turnAngle, maxDev };
            }
        }

        if (best) {
            const newMid = [];
            if (dist(pts[i], best.corner) > 2) newMid.push(pts[i]);
            newMid.push(best.corner);
            if (dist(best.corner, pts[best.j]) > 2) newMid.push(pts[best.j]);

            if (newMid.length <= best.j - i + 1) {
                const removed = pts.slice(i, best.j + 1);
                events.push({
                    i,
                    j: best.j,
                    turnAngle: best.turnAngle,
                    maxDev: best.maxDev,
                    corner: best.corner,
                    removed,
                });
                pts = pts.slice(0, i).concat(newMid, pts.slice(best.j + 1));
                i += newMid.length;
                continue;
            }
        }
        i++;
    }
    return { pts, events };
}

function removeBumps(xy, cfg) {
    let pts = xy.slice();
    const events = [];
    let i = 1;
    while (i < pts.length - 2) {
        const before = mainRoadRunBefore(pts, i, cfg.colTol);
        if (before.len < cfg.minRoadLen) {
            i++;
            continue;
        }

        const entryDefl = angleDiff(before.brg, bearing(pts[i], pts[i + 1]));
        if (Math.abs(entryDefl) < cfg.minEntryDefl) {
            i++;
            continue;
        }
        const bumpSign = entryDefl > 0 ? 1 : -1;

        let best = null;
        const maxJ = Math.min(pts.length - 2, i + cfg.maxDrop + 1);
        for (let j = i + 2; j <= maxJ; j++) {
            const after = mainRoadRunAfter(pts, j, cfg.colTol);
            if (after.len < cfg.minRoadLen) continue;

            const exitDefl = angleDiff(bearing(pts[j - 1], pts[j]), after.brg);
            if (Math.abs(exitDefl) < cfg.minEntryDefl) continue;
            if ((exitDefl > 0 ? 1 : -1) !== bumpSign) continue;

            const roadDiff = Math.abs(angleDiff(before.brg, after.brg));
            if (roadDiff > cfg.roadAlignDeg) continue;

            const bridgeLength = dist(pts[i], pts[j]);
            if (bridgeLength < 2 || bridgeLength > cfg.maxBridgeLen) continue;
            const bridgeBearing = bearing(pts[i], pts[j]);
            const kinkIn = Math.abs(angleDiff(before.brg, bridgeBearing));
            const kinkOut = Math.abs(angleDiff(bridgeBearing, after.brg));
            if (kinkIn > cfg.bridgeAlignDeg || kinkOut > cfg.bridgeAlignDeg) continue;

            let hasOpposite = false;
            for (let k = i + 1; k < j; k++) {
                const d = angleDiff(bearing(pts[k - 1], pts[k]), bearing(pts[k], pts[k + 1]));
                if (d * bumpSign < -cfg.minEntryDefl * 0.8) {
                    hasOpposite = true;
                    break;
                }
            }
            if (!hasOpposite) continue;

            const devs = [];
            let projOk = true;
            let prevT = -2;
            for (let k = i + 1; k < j; k++) {
                const { perp, along } = pointToLineSigned(pts[k], pts[i], pts[j]);
                if (along < -2 || along > bridgeLength + 2 || along < prevT - 1.5) {
                    projOk = false;
                    break;
                }
                prevT = along;
                devs.push(perp);
            }
            if (!projOk) continue;

            const absDevs = devs.map(Math.abs);
            const minDev = Math.min(...absDevs);
            const peakDev = Math.max(...absDevs);
            if (minDev < cfg.minPtOffset || peakDev < cfg.minPeakOffset || peakDev > cfg.maxPeakOffset) continue;

            const allPos = devs.every((d) => d > 0);
            const allNeg = devs.every((d) => d < 0);
            if (!allPos && !allNeg) continue;

            const maxKink = Math.max(kinkIn, kinkOut);
            const score = maxKink + 0.5 * roadDiff;
            if (!best || score < best.score) {
                best = { score, j, peakDev, roadDiff, maxKink };
            }
        }

        if (best) {
            const droppedPts = pts.slice(i + 1, best.j);
            events.push({
                i,
                j: best.j,
                droppedCount: droppedPts.length,
                peakDev: best.peakDev,
                roadDiff: best.roadDiff,
                maxKink: best.maxKink,
                droppedPts,
            });
            pts = pts.slice(0, i + 1).concat(pts.slice(best.j));
            i++;
        } else {
            i++;
        }
    }
    return { pts, events };
}

export function processFullGeometry(coordinates) {
    const cfg = {
        enableTurns: true,
        enableBumps: true,
        microEps: 0.5,
        colTol: 10,
        minTurnDeg: 45,
        maxTurnDeg: 135,
        turnMinRoadLen: 12,
        maxCornerSpan: 6,
        maxCornerDist: 35,
        maxArmDev: 12,
        maxClusterPath: 55,
        maxDrop: 10,
        roadAlignDeg: 18,
        bridgeAlignDeg: 12,
        minRoadLen: 8,
        minEntryDefl: 12,
        minPtOffset: 0.5,
        minPeakOffset: 1,
        maxPeakOffset: 15,
        maxBridgeLen: 80,
    };

    let totalOrig = 0;
    let totalClean = 0;
    let totalProjected = 0;
    let totalRemoved = 0;
    const allModifications = [];
    const newLines = [];

    for (let sIdx = 0; sIdx < coordinates.length; sIdx++) {
        const orig = coordinates[sIdx] || [];
        totalOrig += orig.length;

        if (orig.length < 4) {
            newLines.push(orig);
            totalClean += orig.length;
            allModifications.push({ segIdx: sIdx + 1, replaced: [], dropped: [], orig });
            continue;
        }

        const { xy, proj } = toXYProj(orig);
        let pts = collapseMicroSteps(xy, cfg.microEps);
        let turnEvents = [];
        let bumpEvents = [];

        if (cfg.enableTurns) {
            const result = simplifySharpTurns(pts, cfg);
            pts = result.pts;
            turnEvents = result.events;
        }
        if (cfg.enableBumps) {
            const result = removeBumps(pts, cfg);
            pts = result.pts;
            bumpEvents = result.events;
        }

        const cleaned = pts.map((pt) => fromXY(pt, proj));
        newLines.push(cleaned);
        totalClean += cleaned.length;
        totalProjected += turnEvents.length;
        for (const event of bumpEvents) totalRemoved += event.droppedCount;

        allModifications.push({
            segIdx: sIdx + 1,
            replaced: turnEvents.map((event) => ({
                idx: event.i,
                oldPt: fromXY(event.removed[0], proj),
                newPt: fromXY(event.corner, proj),
                reason: `Sharp ${event.turnAngle.toFixed(1)}° turn`,
            })),
            dropped: bumpEvents.flatMap((event) => event.droppedPts.map((pt) => fromXY(pt, proj))),
            orig,
        });
    }

    return {
        newLines,
        stats: { totalOrig, totalClean, totalProjected, totalRemoved },
        modifications: allModifications,
    };
}

/**
 * Get currnet day of week
 * return: 0 (Sunday) to 6 (Saturday), Public Holiday will return 0
 */
async function getDayInWeek() {
    const currentTime = dayjs().utc().add(8, 'hour');
    return holiday.some((day) => currentTime.isSame(day, 'day')) ? 0 : currentTime.day();
}

const HK_BUS_TIME_BETWEEN_STOPS_BASE_URL =
    'https://raw.githubusercontent.com/HK-Bus-ETA/hk-bus-time-between-stops/refs/heads/pages';
let journeyTimeCache = {};
let journeyTimeCacheTime;
export async function getJourneyTime(stopId, endStopId) {
    if (journeyTimeCacheTime == null || journeyTimeCacheTime.isBefore(dayjs(), 'hour')) {
        // clear cache every hour
        journeyTimeCacheTime = dayjs();
        journeyTimeCache = {};
    }

    if (journeyTimeCache.hasOwnProperty(stopId)) {
        return journeyTimeCache[stopId][endStopId];
    }

    const weekday = await getDayInWeek();
    const hour = dayjs().utc().add(8, 'hour').hour();
    const timesHourlyUrl = `${HK_BUS_TIME_BETWEEN_STOPS_BASE_URL}/times_hourly/${weekday}/${String(hour).padStart(2, '0')}/${stopId.substr(0, 2)}.json`;
    const timesUrl = `${HK_BUS_TIME_BETWEEN_STOPS_BASE_URL}/times/${stopId.substr(0, 2)}.json`;

    try {
        const [timesHourly, times] = await Promise.all([
            fetch(timesHourlyUrl)
                .then((response) => (response.ok ? response.json() : {}))
                .catch(() => ({})),
            fetch(timesUrl)
                .then((response) => (response.ok ? response.json() : {}))
                .catch(() => ({})),
        ]);

        const merged = {
            ...(times[stopId] || {}),
            ...(timesHourly[stopId] || {}),
        };

        journeyTimeCache[stopId] = merged;
        return merged[endStopId];
    } catch (error) {
        console.error(error);
        return journeyTimeCache[stopId] || {};
    }
}
