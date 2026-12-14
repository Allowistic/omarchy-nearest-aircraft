.pragma library

// Local aircraft-type lookup and vector silhouettes for the hover card.
// No network: the worker already reads ICAO type ("t"), emitter category and
// description from ADSB.fi; this file only maps them to a drawing.
// Classes: light, twin, turboprop, bizjet, narrow, wide, heli, glider, other.

// User-facing wording lives in i18n/en.json. These are lookup keys.
var CLASS_KEY = {
    light: "type.class.light", twin: "type.class.twin", turboprop: "type.class.turboprop",
    bizjet: "type.class.bizjet", narrow: "type.class.narrow", wide: "type.class.wide",
    heli: "type.class.heli", glider: "type.class.glider", other: "type.class.other"
}

// Each entry: "ICAO:Short name". Four-engine types are listed in FOUR.
var TABLE = {
    narrow: [
        "A318:Airbus A318", "A319:Airbus A319", "A320:Airbus A320", "A321:Airbus A321",
        "A19N:Airbus A319neo", "A20N:Airbus A320neo", "A21N:Airbus A321neo",
        "BCS1:Airbus A220-100", "BCS3:Airbus A220-300",
        "B731:Boeing 737-100", "B732:Boeing 737-200", "B733:Boeing 737-300", "B734:Boeing 737-400",
        "B735:Boeing 737-500", "B736:Boeing 737-600", "B737:Boeing 737-700", "B738:Boeing 737-800",
        "B739:Boeing 737-900", "B37M:Boeing 737 MAX 7", "B38M:Boeing 737 MAX 8", "B39M:Boeing 737 MAX 9",
        "B3XM:Boeing 737 MAX 10", "B752:Boeing 757-200", "B753:Boeing 757-300", "B712:Boeing 717-200",
        "MD80:McDonnell Douglas MD-80", "MD81:McDonnell Douglas MD-81", "MD82:McDonnell Douglas MD-82",
        "MD83:McDonnell Douglas MD-83", "MD87:McDonnell Douglas MD-87", "MD88:McDonnell Douglas MD-88",
        "MD90:McDonnell Douglas MD-90", "DC91:Douglas DC-9-10", "DC93:Douglas DC-9-30", "DC94:Douglas DC-9-40",
        "DC95:Douglas DC-9-50", "C919:COMAC C919", "T204:Tupolev Tu-204", "TU34:Tupolev Tu-134", "TU54:Tupolev Tu-154"
    ],
    wide: [
        "B762:Boeing 767-200", "B763:Boeing 767-300", "B764:Boeing 767-400", "B772:Boeing 777-200",
        "B77L:Boeing 777-200LR", "B773:Boeing 777-300", "B77W:Boeing 777-300ER", "B788:Boeing 787-8",
        "B789:Boeing 787-9", "B78X:Boeing 787-10", "A306:Airbus A300-600", "A30B:Airbus A300", "A310:Airbus A310",
        "A332:Airbus A330-200", "A333:Airbus A330-300", "A338:Airbus A330-800", "A339:Airbus A330-900",
        "A359:Airbus A350-900", "A35K:Airbus A350-1000", "DC10:McDonnell Douglas DC-10", "MD11:McDonnell Douglas MD-11",
        "L101:Lockheed L-1011 TriStar", "IL86:Ilyushin Il-86", "KC10:McDonnell Douglas KC-10 Extender",
        "B741:Boeing 747-100", "B742:Boeing 747-200", "B743:Boeing 747-300", "B744:Boeing 747-400",
        "B748:Boeing 747-8", "B74S:Boeing 747SP", "B74R:Boeing 747SR", "BLCF:Boeing 747 Dreamlifter",
        "A342:Airbus A340-200", "A343:Airbus A340-300", "A345:Airbus A340-500", "A346:Airbus A340-600",
        "A388:Airbus A380-800", "A124:Antonov An-124", "A225:Antonov An-225", "IL96:Ilyushin Il-96", "IL76:Ilyushin Il-76",
        "C5:Lockheed C-5 Galaxy", "C5M:Lockheed C-5M Super Galaxy", "C17:Boeing C-17 Globemaster III",
        "KC35:Boeing KC-135 Stratotanker", "K35R:Boeing KC-135R Stratotanker", "B703:Boeing 707", "B52:Boeing B-52 Stratofortress",
        "E3CF:Boeing E-3 Sentry", "E3TF:Boeing E-3 Sentry", "R135:Boeing RC-135"
    ],
    bizjet: [
        "CRJ1:Bombardier CRJ-100", "CRJ2:Bombardier CRJ-200", "CRJ7:Bombardier CRJ-700", "CRJ9:Bombardier CRJ-900",
        "CRJX:Bombardier CRJ-1000", "E135:Embraer ERJ-135", "E145:Embraer ERJ-145", "E45X:Embraer ERJ-145XR",
        "E170:Embraer E170", "E75S:Embraer E175", "E75L:Embraer E175", "E190:Embraer E190", "E195:Embraer E195",
        "E290:Embraer E190-E2", "E295:Embraer E195-E2", "F100:Fokker 100", "F70:Fokker 70", "F28:Fokker F28",
        "B461:BAe 146-100", "B462:BAe 146-200", "B463:BAe 146-300", "AJ27:COMAC ARJ21", "SU95:Sukhoi Superjet 100",
        "C25A:Cessna Citation CJ2", "C25B:Cessna Citation CJ3", "C25C:Cessna Citation CJ4", "C25M:Cessna Citation M2",
        "C500:Cessna Citation I", "C501:Cessna Citation I/SP", "C510:Cessna Citation Mustang", "C525:Cessna CitationJet",
        "C550:Cessna Citation II", "C560:Cessna Citation V", "C56X:Cessna Citation Excel", "C650:Cessna Citation III",
        "C680:Cessna Citation Sovereign", "C68A:Cessna Citation Latitude", "C700:Cessna Citation Longitude",
        "C750:Cessna Citation X", "CL30:Bombardier Challenger 300", "CL35:Bombardier Challenger 350",
        "CL60:Bombardier Challenger 600", "GLF2:Gulfstream II", "GLF3:Gulfstream III", "GLF4:Gulfstream IV",
        "GLF5:Gulfstream V", "GLF6:Gulfstream G650", "GLEX:Bombardier Global Express", "GL5T:Bombardier Global 5000",
        "GL6T:Bombardier Global 6000", "GL7T:Bombardier Global 7500", "GALX:Gulfstream G200", "G150:Gulfstream G150",
        "G280:Gulfstream G280", "FA10:Dassault Falcon 10", "FA20:Dassault Falcon 20", "FA50:Dassault Falcon 50",
        "FA7X:Dassault Falcon 7X", "FA8X:Dassault Falcon 8X", "F900:Dassault Falcon 900", "F2TH:Dassault Falcon 2000",
        "LJ31:Learjet 31", "LJ35:Learjet 35", "LJ40:Learjet 40", "LJ45:Learjet 45", "LJ55:Learjet 55",
        "LJ60:Learjet 60", "LJ75:Learjet 75", "H25A:Hawker 700", "H25B:Hawker 800", "H25C:Hawker 1000",
        "HDJT:Honda HondaJet", "E50P:Embraer Phenom 100", "E55P:Embraer Phenom 300", "E545:Embraer Legacy 450",
        "E550:Embraer Legacy 500", "PRM1:Beechcraft Premier I", "BE40:Beechcraft Beechjet 400", "EA50:Eclipse 500",
        "SF50:Cirrus Vision Jet", "ASTR:IAI Astra", "WW24:IAI Westwind", "C97:Cessna 97"
    ],
    turboprop: [
        "AT43:ATR 42-300", "AT44:ATR 42-400", "AT45:ATR 42-500", "AT46:ATR 42-600", "AT72:ATR 72", "AT73:ATR 72-200",
        "AT75:ATR 72-500", "AT76:ATR 72-600", "DH8A:De Havilland Dash 8-100", "DH8B:De Havilland Dash 8-200",
        "DH8C:De Havilland Dash 8-300", "DH8D:De Havilland Dash 8 Q400", "SF34:Saab 340", "SB20:Saab 2000",
        "JS31:BAe Jetstream 31", "JS32:BAe Jetstream 32", "JS41:BAe Jetstream 41", "B190:Beechcraft 1900",
        "BE20:Beechcraft King Air 200", "BE9L:Beechcraft King Air 90", "BE99:Beechcraft 99", "BE10:Beechcraft King Air 100",
        "B350:Beechcraft King Air 350", "SW3:Fairchild Swearingen Metro", "SW4:Fairchild Metroliner", "E120:Embraer Brasilia",
        "D328:Dornier 328", "F27:Fokker F27", "F50:Fokker 50", "AN24:Antonov An-24", "AN26:Antonov An-26",
        "AN28:Antonov An-28", "AN32:Antonov An-32", "L410:Let L-410", "C208:Cessna 208 Caravan", "PC12:Pilatus PC-12",
        "TBM7:Daher TBM 700", "TBM8:Daher TBM 850", "TBM9:Daher TBM 900", "P46T:Piper M600 / PA-46T", "PC6:Pilatus PC-6 Porter",
        "A400:Airbus A400M Atlas", "C130:Lockheed C-130 Hercules", "C30J:Lockheed C-130J Super Hercules",
        "L100:Lockheed L-100 Hercules", "P3:Lockheed P-3 Orion", "AC90:Rockwell Turbo Commander 690",
        "PAY1:Piper Cheyenne I", "PAY2:Piper Cheyenne II", "PAY3:Piper Cheyenne III", "SH36:Short 360", "SH33:Short 330"
    ],
    light: [
        "C150:Cessna 150", "C152:Cessna 152", "C162:Cessna 162 Skycatcher", "C170:Cessna 170", "C172:Cessna 172 Skyhawk",
        "C72R:Cessna 172 RG Cutlass", "C175:Cessna 175 Skylark", "C177:Cessna 177 Cardinal", "C180:Cessna 180",
        "C182:Cessna 182 Skylane", "C185:Cessna 185 Skywagon", "C206:Cessna 206 Stationair", "C210:Cessna 210 Centurion",
        "P28A:Piper PA-28 Cherokee", "P28B:Piper PA-28 Cherokee", "P28R:Piper PA-28R Arrow", "P28T:Piper PA-28RT Arrow IV",
        "PA11:Piper Cub Special", "PA12:Piper Super Cruiser", "PA14:Piper Family Cruiser", "PA16:Piper Clipper",
        "PA18:Piper Super Cub", "PA20:Piper Pacer", "PA22:Piper Tri-Pacer", "PA24:Piper Comanche", "PA25:Piper Pawnee",
        "PA32:Piper Cherokee Six", "P32R:Piper Saratoga", "PA38:Piper Tomahawk", "PA46:Piper Malibu", "J3:Piper J-3 Cub",
        "SR20:Cirrus SR20", "SR22:Cirrus SR22", "S22T:Cirrus SR22T", "DA20:Diamond DA20", "DA40:Diamond DA40",
        "BE33:Beechcraft Bonanza 33", "BE35:Beechcraft Bonanza 35", "BE36:Beechcraft Bonanza 36", "BE23:Beechcraft Musketeer",
        "BE24:Beechcraft Sierra", "M20P:Mooney M20", "M20J:Mooney M20J", "M20K:Mooney M20K", "M20R:Mooney Ovation",
        "M20T:Mooney Acclaim", "TB10:Socata TB-10 Tobago", "TB20:Socata TB-20 Trinidad", "TB21:Socata TB-21 Trinidad",
        "RV3:Van's RV-3", "RV4:Van's RV-4", "RV6:Van's RV-6", "RV7:Van's RV-7", "RV8:Van's RV-8", "RV9:Van's RV-9",
        "RV10:Van's RV-10", "RV12:Van's RV-12", "RV14:Van's RV-14", "AA1:Grumman American AA-1", "AA5:Grumman American AA-5",
        "CH7A:Champion Citabria", "CH7B:Champion Decathlon", "BL8:Bellanca Decathlon", "COL3:Lancair Columbia 300",
        "COL4:Lancair Columbia 400", "LNC4:Lancair IV", "AC11:Aero Commander 100", "STIN:Stinson", "RALL:Morane-Saulnier Rallye",
        "T6:T-6 Texan", "AT5T:Air Tractor AT-502", "G164:Grumman Ag Cat"
    ],
    twin: [
        "PA34:Piper Seneca", "PA44:Piper Seminole", "PA30:Piper Twin Comanche", "PA31:Piper Navajo", "PA23:Piper Apache",
        "PA27:Piper Aztec", "BE55:Beechcraft Baron 55", "BE56:Beechcraft Baron 56", "BE58:Beechcraft Baron 58",
        "BE60:Beechcraft Duke", "BE65:Beechcraft Queen Air", "BE76:Beechcraft Duchess", "C303:Cessna Crusader",
        "C310:Cessna 310", "C320:Cessna Skyknight", "C335:Cessna 335", "C337:Cessna Skymaster", "C340:Cessna 340",
        "C402:Cessna 402", "C404:Cessna Titan", "C414:Cessna Chancellor", "C421:Cessna Golden Eagle",
        "DA42:Diamond DA42 Twin Star", "DA62:Diamond DA62", "P68:Partenavia P.68", "AEST:Piper Aerostar",
        "GA7:Grumman Cougar", "BN2P:Britten-Norman Islander"
    ],
    heli: [
        "R22:Robinson R22", "R44:Robinson R44", "R66:Robinson R66", "B06:Bell 206 JetRanger", "B06T:Bell 206 LongRanger",
        "B407:Bell 407", "B412:Bell 412", "B429:Bell 429", "B505:Bell 505", "B212:Bell 212", "B214:Bell 214",
        "B222:Bell 222", "B230:Bell 230", "B427:Bell 427", "B47G:Bell 47", "EC20:Eurocopter EC120", "EC30:Eurocopter EC130",
        "EC35:Eurocopter EC135", "EC45:Eurocopter EC145", "EC55:Eurocopter EC155", "EC75:Airbus H175", "AS50:Eurocopter AS350",
        "AS55:Eurocopter AS355", "AS65:Eurocopter Dauphin", "AS32:Eurocopter Super Puma", "AS35:Eurocopter AS350",
        "H125:Airbus H125", "H130:Airbus H130", "H135:Airbus H135", "H145:Airbus H145", "H160:Airbus H160", "H225:Airbus H225",
        "S76:Sikorsky S-76", "S92:Sikorsky S-92", "S61:Sikorsky S-61", "S64:Sikorsky S-64 Skycrane", "S70:Sikorsky Black Hawk",
        "H60:Sikorsky UH-60 Black Hawk", "H47:Boeing CH-47 Chinook", "H64:Boeing AH-64 Apache", "H500:MD Helicopters 500",
        "H269:Schweizer 269", "H369:Hughes 369", "MD52:MD Helicopters MD 520N", "MD60:MD Helicopters MD 600N",
        "EXPL:MD Explorer", "A109:Agusta A109", "A119:Agusta Koala", "A139:AgustaWestland AW139", "A169:AgustaWestland AW169",
        "A189:AgustaWestland AW189", "BK17:MBB/Kawasaki BK 117", "MI8:Mil Mi-8", "UH1:Bell UH-1 Huey"
    ],
    glider: ["GLID:Glider"],
    other: [
        "F16:General Dynamics F-16 Fighting Falcon", "F15:McDonnell Douglas F-15 Eagle", "F18:Boeing F/A-18 Hornet",
        "FA18:Boeing F/A-18 Hornet", "F18S:Boeing F/A-18E/F Super Hornet", "F35:Lockheed Martin F-35 Lightning II",
        "F22:Lockheed Martin F-22 Raptor", "F14:Grumman F-14 Tomcat", "F5:Northrop F-5 Tiger II", "F4:McDonnell Douglas F-4 Phantom II",
        "A10:Fairchild A-10 Thunderbolt II", "T38:Northrop T-38 Talon", "T45:Boeing T-45 Goshawk", "EUFI:Eurofighter Typhoon",
        "RFAL:Dassault Rafale", "TOR:Panavia Tornado", "GRIP:Saab Gripen", "AV8B:Boeing AV-8B Harrier II", "B1:Rockwell B-1 Lancer",
        "B2:Northrop B-2 Spirit", "U2:Lockheed U-2", "V22:Bell Boeing V-22 Osprey"
    ]
}
var FOUR = {
    B741:1, B742:1, B743:1, B744:1, B748:1, B74S:1, B74R:1, BLCF:0, A342:1, A343:1, A345:1, A346:1, A388:1, A124:1, A225:1,
    IL96:1, IL76:1, C5:1, C5M:1, C17:1, KC35:1, K35R:1, B703:1, B52:1, E3CF:1, E3TF:1, R135:1, A400:1, C130:1, C30J:1, L100:1,
    P3:1, B461:1, B462:1, B463:1, IL86:1
}
var SINGLE_TURBOPROP = { C208:1, PC12:1, TBM7:1, TBM8:1, TBM9:1, P46T:1, PC6:1 }

var index = null
function build() {
    index = {}
    for (var klass in TABLE) {
        TABLE[klass].forEach(function(row) {
            var cut = row.indexOf(":")
            index[row.slice(0, cut)] = { klass: klass, name: row.slice(cut + 1) }
        })
    }
}

// ADS-B emitter categories (DO-260B): the fallback when the type is unknown or unlisted.
var CATEGORY = {
    A1: ["light", "type.cat.A1"],
    A2: ["bizjet", "type.cat.A2"],
    A3: ["narrow", "type.cat.A3"],
    A4: ["narrow", "type.cat.A4"],
    A5: ["wide", "type.cat.A5"],
    A6: ["other", "type.cat.A6"],
    A7: ["heli", "type.cat.A7"],
    B1: ["glider", "type.cat.B1"],
    B2: ["other", "type.cat.B2"],
    B4: ["light", "type.cat.B4"],
    B6: ["other", "type.cat.B6"]
}

function titleDesc(desc) {
    if (typeof desc !== "string") return ""
    return desc.trim().split(/\s+/).map(function(word) {
        return /\d/.test(word) || word.length <= 2 ? word : word.charAt(0) + word.slice(1).toLowerCase()
    }).join(" ").slice(0, 40)
}

// Returns {known, klass, engines, code, name, labelKey, estimated, category}.
// labelKey is an i18n/en.json key. TypeCard translates it.
function classify(type, category, desc) {
    if (index === null) build()
    var code = typeof type === "string" ? type.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8) : ""
    var cat = typeof category === "string" ? category.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3) : ""
    var name = titleDesc(desc)
    var hit = code && index[code] ? index[code] : null
    var klass = hit ? hit.klass : ""
    var estimated = false
    var labelKey = ""
    if (hit) { labelKey = CLASS_KEY[klass]; name = hit.name }
    else if (CATEGORY[cat]) {
        klass = CATEGORY[cat][0]; labelKey = CATEGORY[cat][1]; estimated = true
        if (/helicopter|rotor|copter/i.test(name)) klass = "heli"
    } else if (name || code) {
        // A type with a name but no category: guess from the wording.
        klass = /helicopter|rotor|copter/i.test(name) ? "heli" : ""
        if (klass) labelKey = CLASS_KEY.heli
    }
    var engines = klass === "turboprop" ? (SINGLE_TURBOPROP[code] ? 1 : FOUR[code] ? 4 : 2)
        : klass === "wide" ? (FOUR[code] ? 4 : 2) : klass === "bizjet" && FOUR[code] ? 4 : 2
    return { known: klass !== "", klass: klass, engines: engines, code: code, name: name, labelKey: labelKey, estimated: estimated, category: cat }
}

function title(info) {
    if (!info) return ""
    if (info.code && info.name) return info.code + " \u00b7 " + info.name
    return info.code || info.name || ""
}

// ---- silhouettes: nose up, drawn in a 100 x 100 box, scaled by k -------------
var NUM = function(v, k) { return (Math.round(v * k * 100) / 100).toString() }
function poly(points, k) {
    return "M " + points.map(function(p) { return NUM(p[0], k) + " " + NUM(p[1], k) }).join(" L ") + " Z "
}
// Right half given as [dx, y] from nose to tail; mirrored about x = 50.
function body(half, k) {
    var right = half.map(function(p) { return [50 + p[0], p[1]] })
    var left = half.slice().reverse().map(function(p) { return [50 - p[0], p[1]] })
    return poly(right.concat(left), k)
}
function rect(cx, y1, y2, hw, k) { return poly([[cx - hw, y1], [cx + hw, y1], [cx + hw, y2], [cx - hw, y2]], k) }
function pair(dx, y1, y2, hw, k) { return rect(50 + dx, y1, y2, hw, k) + rect(50 - dx, y1, y2, hw, k) }
function ellipse(cx, cy, rx, ry, k) {
    var pts = []
    for (var i = 0; i < 28; i++) {
        var a = i / 28 * 2 * Math.PI
        pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)])
    }
    return poly(pts, k)
}

var HALF = {
    light: [[0,14],[1.8,15],[2.8,19],[2.8,37],[46,37],[46,45],[2.8,45],[2.2,70],[1.5,78],[14,80],[14,85],[1.2,86],[0,89]],
    twin: [[0,10],[1.8,11],[2.8,15],[2.8,36],[47,36],[47,44],[2.8,44],[2.2,70],[1.5,78],[13,80],[13,85],[1.2,86],[0,89]],
    turboprop: [[0,6],[1.8,8],[3.2,13],[3.4,20],[3.4,38],[46,41],[46,47],[3.4,50],[3.4,82],[17,88],[17,92],[2.4,92],[1.2,96],[0,97]],
    bizjet: [[0,8],[1.5,10],[2.6,14],[3,20],[3,42],[30,58],[30,62],[3,63],[3,78],[14,83],[14,86],[2,86],[1.2,91],[0,92]],
    narrow: [[0,3],[1.8,5],[3,9],[3.4,16],[3.4,36],[40,54],[40,59],[3.4,60],[3.4,82],[15,91],[15,94.5],[2.6,93],[1.5,97],[0,98]],
    wide: [[0,2],[2,4],[3.8,9],[4.6,16],[4.6,34],[47,58],[47,63],[4.6,62],[4.6,84],[18,91],[18,95],[3.4,94],[1.8,98],[0,99]],
    glider: [[0,16],[1.4,17],[1.8,22],[1.8,41],[49,42],[49,47],[1.8,46],[1.2,70],[1,82],[11,84],[11,87],[0.8,88],[0,89]],
    other: [[0,2],[1.4,9],[2.4,18],[2.6,36],[32,68],[32,74],[5,76],[5,80],[15,87],[15,92],[3,92],[0,96]]
}

// Returns {fill, stroke}: SVG path strings (M/L/Z only) for the solid parts and the outline-only parts.
function silhouette(klass, engines, k) {
    k = k || 1
    var fill = "", stroke = ""
    switch (klass) {
    case "light":
        fill = body(HALF.light, k) + rect(50, 11, 12.6, 11, k); break
    case "twin":
        fill = body(HALF.twin, k) + pair(11, 28, 46, 2.2, k) + pair(11, 24.6, 26.2, 5, k); break
    case "turboprop":
        fill = body(HALF.turboprop, k)
        if (engines === 1) fill += rect(50, 3.4, 4.8, 10, k)
        else {
            fill += pair(13, 28, 46, 2.2, k) + pair(13, 24.8, 26.4, 6, k)
            if (engines >= 4) fill += pair(26, 30, 48, 2.2, k) + pair(26, 26.8, 28.4, 6, k)
        }
        break
    case "bizjet":
        fill = body(HALF.bizjet, k) + pair(5.3, 66, 79, 2.2, k)
        if (engines >= 4) fill = body(HALF.bizjet, k) + pair(14, 44, 54, 2, k) + pair(24, 50, 60, 2, k)
        break
    case "narrow":
        fill = body(HALF.narrow, k) + pair(14.5, 39, 50, 2.2, k); break
    case "wide":
        fill = body(HALF.wide, k) + pair(16, 36, 49, 2.8, k)
        if (engines >= 4) fill += pair(29, 43, 56, 2.8, k)
        break
    case "glider":
        fill = body(HALF.glider, k); break
    case "heli":
        fill = ellipse(50, 42, 8, 14, k) + rect(50, 52, 88, 1.4, k) + rect(50, 84, 88, 8, k) + ellipse(50, 42, 2, 2, k)
        stroke = ellipse(50, 42, 40, 40, k)
        break
    default:
        fill = body(HALF.other, k)
    }
    return { fill: fill, stroke: stroke }
}
