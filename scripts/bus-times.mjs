// Works out how long the bus takes from the middle of each Madison neighborhood
// to the nearest free or low-cost HIV testing, and writes data/reach.json.
//
// Run: node scripts/bus-times.mjs
//
// Sources (read December 30, 2026):
// - Metro Transit weekday timetables, effective December 6, 2026
// - City of Madison open data: bus stops, neighborhood associations
//
// Each pattern below is one real midday trip plus how often it repeats.
// A point is [lat, lng, "time"]. Points with no time are turns, there so the
// line follows the right streets; times between timetable stops are spread by distance.
import { writeFileSync } from "node:fs";

const CLINICS = {
  "public-health": [0, 0],
  vivent: [0, 0],
};
const care = await import("node:fs").then((f) => f.readFileSync("data/care.ts", "utf8"));
const at = (id) => {
  const m = care.slice(care.indexOf(`id: "${id}"`)).match(/lat: ([\d.]+), lng: (-[\d.]+)/);
  return [+m[1], +m[2]];
};
for (const id of Object.keys(CLINICS)) CLINICS[id] = at(id);

const S = {
  junction: [43.0578, -89.5283], westfield: [43.0607, -89.5075], segoe: [43.0732, -89.4568], ubay: [43.0734, -89.4335],
  campusE: [43.0719, -89.3987], campusW: [43.0734, -89.3988], capE: [43.0735, -89.3834], capW: [43.0757, -89.3851],
  baldwin: [43.0872, -89.3664], milwNorth: [43.1004, -89.3487], anderson: [43.1201, -89.3297], eastSprings: [43.1314, -89.3033],
  highX: [43.1428, -89.2843], eastpark: [43.1478, -89.2905], hanson: [43.1537, -89.3158],
  cahill: [43.0194, -89.4212], parkHughes: [43.04, -89.394], parkErin: [43.0599, -89.4008], northWash: [43.1009, -89.3491],
  northport: [43.1307, -89.3635], kennedy: [43.1412, -89.393], highland: [43.0771, -89.429], doty: [43.0734, -89.3817],
  ingersoll: [43.0813, -89.3653], winnebago: [43.092, -89.3548], walter: [43.0894, -89.3295], cgDempsey: [43.0839, -89.3163],
  kingsMill: [43.0746, -89.278], sprecher: [43.0858, -89.2647], schroeder: [43.0461, -89.5024], whitneyOdana: [43.0501, -89.4735],
  mckee: [43.0157, -89.4989], fitchrona: [43.0135, -89.4808], williamsburg: [43.0238, -89.4671], redArrow: [43.0313, -89.4566],
  glenway: [43.0529, -89.4353], fordem: [43.1009, -89.364], milwDempsey: [43.0983, -89.3181], wyalusing: [43.0995, -89.2616],
  airport: [43.1363, -89.3465], raymond: [43.0318, -89.4969], segoeRegent: [43.0687, -89.4545], regentPark: [43.0675, -89.4005],
  oldSaukJct: [43.0749, -89.527], murphy: [43.0983, -89.5274], century: [43.1043, -89.4926], hughes: [43.0399, -89.3947],
  moorland: [43.0357, -89.3799], bridge: [43.0471, -89.3397], pflaum: [43.062, -89.3257], nakoosa: [43.1093, -89.3123],
  independence: [43.1284, -89.3088], atticus: [43.0335, -89.4561], post: [43.0265, -89.4236], speedway: [43.0611, -89.4383],
  brooks: [43.0724, -89.4023], meinders: [43.0354, -89.2961], wright: [43.1211, -89.3304], shopko: [43.1129, -89.348],
  wheeler: [43.1483, -89.372], rusk: [43.0428, -89.3778], hayes: [43.1425, -89.306], anniversary: [43.1356, -89.3002],
  southRidge: [43.1131, -89.472], centuryAllen: [43.1045, -89.484], gammonSauk: [43.0766, -89.5021], sheboygan: [43.073, -89.4571],
  whitneyUniv: [43.076, -89.468], marston: [43.0928, -89.3718], johnsonBlair: [43.0801, -89.3815], johnsonIng: [43.0862, -89.3737],
  nichols: [43.0632, -89.3407], dutchMill: [43.0474, -89.3044],
};
const p = (name, time) => [...S[name], time];

const west = [[43.0604, -89.5275]];
const segoeTurn = [[43.0609, -89.4724], [43.0669, -89.4684], [43.0731, -89.4674]];
const state = [[43.0748, -89.3899]];
const johnsonOut = [[43.0801, -89.3815], [43.0862, -89.3737], [43.0894, -89.37]];
const monroe = [[43.0665, -89.412], [43.068, -89.4095], [43.0733, -89.4093]];
const verona = [[43.0268, -89.46]];
const nakoma = [[43.039, -89.451], [43.046, -89.444]];
const rev = (a) => [...a].reverse();

const PATTERNS = [
  // A
  ["A", 30, [p("junction", "11:25"), ...west, p("westfield", "11:29"), ...segoeTurn, p("segoe", "11:40"), p("ubay", "11:45"), p("campusE", "11:52"), ...state, p("capE", "11:57"), p("baldwin", "12:03"), p("milwNorth", "12:08"), [43.114, -89.3306], p("anderson", "12:14"), [43.119, -89.3215], p("eastSprings", "12:22"), p("highX", "12:26")]],
  ["A", 30, [p("junction", "11:40"), ...west, p("westfield", "11:44"), ...segoeTurn, p("segoe", "11:55"), p("ubay", "12:00"), p("campusE", "12:07"), ...state, p("capE", "12:12"), p("baldwin", "12:18"), p("milwNorth", "12:23"), [43.114, -89.3306], p("anderson", "12:29"), [43.119, -89.3215], p("eastSprings", "12:37"), p("eastpark", "12:41"), p("hanson", "12:48")]],
  ["A", 30, [p("highX", "12:01"), p("eastSprings", "12:05"), [43.119, -89.3215], p("anderson", "12:13"), [43.114, -89.3306], p("milwNorth", "12:20"), p("baldwin", "12:24"), p("capW", "12:30"), ...state, p("campusW", "12:36"), p("ubay", "12:42"), p("segoe", "12:48"), ...rev(segoeTurn), p("westfield", "12:58"), ...west, p("junction", "13:06")]],
  ["A", 30, [p("hanson", "12:13"), p("eastpark", "12:17"), p("eastSprings", "12:20"), [43.119, -89.3215], p("anderson", "12:28"), [43.114, -89.3306], p("milwNorth", "12:35"), p("baldwin", "12:39"), p("capW", "12:45"), ...state, p("campusW", "12:51"), p("ubay", "12:57"), p("segoe", "13:03"), ...rev(segoeTurn), p("westfield", "13:13"), ...west, p("junction", "13:21")]],
  // B
  ["B", 15, [p("cahill", "11:54"), [43.0265, -89.4129], [43.0386, -89.4039], p("parkHughes", "12:03"), [43.051, -89.3943], p("parkErin", "12:09"), [43.0721, -89.4007], p("campusE", "12:15"), ...state, p("capE", "12:20"), p("baldwin", "12:26"), p("northWash", "12:31"), [43.1068, -89.3513], [43.113, -89.3536], [43.1279, -89.3559], p("northport", "12:41"), p("kennedy", "12:47")]],
  ["B", 15, [p("kennedy", "11:56"), [43.1417, -89.3978], [43.1338, -89.3955], [43.1337, -89.3705], p("northport", "12:04"), [43.1279, -89.3559], [43.113, -89.3536], [43.1068, -89.3513], p("milwNorth", "12:13"), p("baldwin", "12:17"), p("capW", "12:23"), ...state, p("campusW", "12:29"), [43.0721, -89.4007], p("parkErin", "12:35"), [43.051, -89.3943], p("parkHughes", "12:43"), [43.0386, -89.4041], [43.0265, -89.4129], p("cahill", "12:53")]],
  // C
  ...["11:51", "12:06", "12:21"].map((t) => ["C", 60, shift(t, "11:51", [p("highland", "11:51"), [43.0746, -89.4339, "11:53"], [43.072, -89.4282], [43.0734, -89.4167], p("campusE", "12:03"), [43.0722, -89.3936], [43.0681, -89.3879], p("doty", "12:10"), [43.0747, -89.3785], [43.0778, -89.3703], p("ingersoll", "12:16"), [43.0845, -89.3625], p("winnebago", "12:21"), [43.094, -89.3439], p("walter", "12:27"), [43.084, -89.325], p("cgDempsey", "12:31"), p("sprecher", "12:39")])]),
  ["C", 60, [p("highland", "11:36"), [43.0746, -89.4339, "11:38"], [43.072, -89.4282], [43.0734, -89.4167], p("campusE", "11:48"), [43.0722, -89.3936], [43.0681, -89.3879], p("doty", "11:55"), [43.0747, -89.3785], [43.0778, -89.3703], p("ingersoll", "12:01"), [43.0845, -89.3625], p("winnebago", "12:06"), [43.094, -89.3439], p("walter", "12:12"), [43.084, -89.325], p("cgDempsey", "12:16"), [43.077, -89.32], [43.074, -89.3161], [43.0735, -89.2826], p("kingsMill", "12:25")]],
  ...["12:03", "12:18", "12:33"].map((t) => ["C", 60, shift(t, "12:03", [p("sprecher", "12:03"), p("cgDempsey", "12:10"), [43.084, -89.325], p("walter", "12:13"), [43.094, -89.3439], p("winnebago", "12:19"), [43.0845, -89.3625], p("ingersoll", "12:23"), [43.0778, -89.3703], [43.0747, -89.3785], p("doty", "12:30"), [43.0681, -89.3879], [43.0722, -89.3936], p("campusW", "12:37"), [43.0734, -89.4167], p("ubay", "12:48"), p("highland", "12:53")])]),
  ["C", 60, [p("kingsMill", "11:45"), [43.0735, -89.2826], [43.074, -89.3161], [43.077, -89.32], p("cgDempsey", "11:55"), [43.084, -89.325], p("walter", "11:58"), [43.094, -89.3439], p("winnebago", "12:04"), [43.0845, -89.3625], p("ingersoll", "12:08"), [43.0778, -89.3703], [43.0747, -89.3785], p("doty", "12:15"), [43.0681, -89.3879], [43.0722, -89.3936], p("campusW", "12:22"), [43.0734, -89.4167], p("ubay", "12:32"), p("highland", "12:37")]],
  // D
  ["D", 30, [p("junction", "12:11"), [43.05, -89.5145], [43.0502, -89.503], p("schroeder", "12:16"), [43.0458, -89.4735], p("whitneyOdana", "12:22"), [43.0503, -89.4511], p("glenway", "12:29"), ...monroe, p("campusE", "12:40"), ...johnsonOut, [43.0948, -89.3567], p("milwNorth", "12:57"), p("milwDempsey", "13:04"), p("wyalusing", "13:12"), p("sprecher", "13:18")]],
  ["D", 30, [p("mckee", "11:55"), p("fitchrona", "11:58"), p("williamsburg", "12:03"), ...verona, p("redArrow", "12:07"), ...nakoma, p("glenway", "12:14"), ...monroe, p("campusE", "12:25"), ...johnsonOut, [43.0935, -89.364], p("fordem", "12:39"), p("northport", "12:45"), p("airport", "12:55")]],
  ["D", 30, [p("sprecher", "12:12"), p("wyalusing", "12:16"), p("milwDempsey", "12:24"), p("northWash", "12:31"), [43.0948, -89.3567], ...rev(johnsonOut), p("campusW", "12:49"), ...rev(monroe), p("glenway", "13:01"), [43.0503, -89.4511], p("whitneyOdana", "13:08"), [43.0458, -89.4735], p("schroeder", "13:14"), [43.0502, -89.503], [43.05, -89.5145], p("junction", "13:23")]],
  ["D", 30, [p("airport", "12:05"), p("northport", "12:12"), p("fordem", "12:19"), [43.0935, -89.364], ...rev(johnsonOut), p("campusW", "12:34"), ...rev(monroe), p("glenway", "12:46"), ...rev(nakoma), p("redArrow", "12:53"), ...verona, p("williamsburg", "12:57"), p("fitchrona", "13:02"), p("mckee", "13:05")]],
  // E
  ["E", 30, [p("mckee", "11:50"), [43.0158, -89.5035], [43.022, -89.5028], [43.027, -89.4969], p("raymond", "11:56"), [43.0317, -89.474], p("whitneyOdana", "12:03"), [43.0608, -89.4724], [43.0675, -89.469], p("segoeRegent", "12:09"), p("ubay", "12:15"), [43.0725, -89.4286], [43.0675, -89.427], p("regentPark", "12:23"), [43.072, -89.3945], p("capE", "12:32")]],
  ["E", 30, [p("capW", "11:56"), [43.072, -89.3945], p("regentPark", "12:03"), [43.0675, -89.427], [43.0725, -89.4286], p("ubay", "12:12"), p("segoeRegent", "12:17"), [43.0675, -89.469], [43.0608, -89.4724], p("whitneyOdana", "12:24"), [43.0317, -89.474], p("raymond", "12:31"), [43.027, -89.4969], [43.022, -89.5028], [43.0158, -89.5035], p("mckee", "12:40")]],
  // F, toward the Capitol
  ["F", 30, [p("junction", "11:44"), p("oldSaukJct", "11:48"), p("murphy", "11:56"), [43.0985, -89.513], [43.112, -89.51], p("century", "12:06"), [43.1045, -89.4835], [43.0885, -89.476], [43.076, -89.468], p("segoe", "12:18"), p("ubay", "12:23"), p("campusE", "12:30"), ...state, p("capE", "12:37")]],
  // G
  ["G", 30, [p("hughes", "12:05"), [43.0393, -89.39], [43.0428, -89.3778], p("moorland", "12:14"), [43.0325, -89.364], [43.033, -89.3545], [43.04, -89.3545], [43.045, -89.353], p("bridge", "12:23"), [43.047, -89.3258], p("pflaum", "12:28"), [43.0622, -89.3143], [43.0735, -89.3143], [43.077, -89.3195], [43.084, -89.3163], p("milwDempsey", "12:40"), p("nakoosa", "12:45"), [43.107, -89.3005], [43.12, -89.2989], [43.1215, -89.304], p("independence", "12:56")]],
  ["G", 30, [p("independence", "12:02"), [43.1215, -89.304], [43.12, -89.2989], [43.107, -89.3005], p("nakoosa", "12:12"), p("milwDempsey", "12:18"), [43.084, -89.3163], [43.077, -89.3195], [43.0735, -89.3143], [43.0622, -89.3143], p("pflaum", "12:29"), [43.047, -89.3258], p("bridge", "12:34"), [43.045, -89.353], [43.04, -89.3545], [43.033, -89.3545], [43.0325, -89.364], p("moorland", "12:43"), [43.0428, -89.3778], [43.0393, -89.39], p("hughes", "12:54")]],
  // H
  ["H", 30, [p("westfield", "11:48"), [43.0565, -89.503], [43.0502, -89.503], [43.0415, -89.5049], [43.039, -89.5015], [43.0353, -89.4968], p("raymond", "11:56"), [43.0317, -89.474], [43.0313, -89.462], p("atticus", "12:04"), [43.0345, -89.437], [43.0342, -89.4228], [43.027, -89.4262], p("post", "12:13"), [43.027, -89.415], [43.0386, -89.404], p("hughes", "12:24")]],
  ["H", 30, [p("hughes", "12:05"), [43.0386, -89.404], [43.027, -89.415], p("post", "12:12"), [43.027, -89.4262], [43.0342, -89.4228], [43.0345, -89.437], p("atticus", "12:20"), [43.0313, -89.462], [43.0317, -89.474], p("raymond", "12:30"), [43.0353, -89.4968], [43.039, -89.5015], [43.0415, -89.5049], [43.0502, -89.503], [43.0565, -89.503], p("westfield", "12:44")]],
  // J
  ["J", 30, [p("westfield", "11:50"), [43.0565, -89.503], [43.053, -89.488], p("whitneyOdana", "11:57"), [43.0535, -89.473], [43.0537, -89.4514], [43.0605, -89.4514], p("speedway", "12:05"), p("ubay", "12:12"), p("brooks", "12:21")]],
  ["J", 30, [p("brooks", "12:05"), p("ubay", "12:11"), p("speedway", "12:18"), [43.0605, -89.4514], [43.0537, -89.4514], p("whitneyOdana", "12:26"), [43.053, -89.488], [43.0565, -89.503], p("westfield", "12:37")]],
  // L
  ["L", 75, [p("meinders", "11:52"), [43.0375, -89.289], [43.0455, -89.2903], [43.052, -89.2915], [43.0614, -89.2938], p("pflaum", "12:06"), [43.079, -89.3262], [43.088, -89.3265], p("milwDempsey", "12:17"), p("milwDempsey", "12:35"), [43.113, -89.316], [43.12, -89.319], p("wright", "12:45"), p("shopko", "12:51"), [43.114, -89.3637], p("northport", "12:59"), p("wheeler", "13:07")]],
  ["L", 75, [p("wheeler", "11:52"), p("northport", "12:00"), [43.114, -89.3637], p("shopko", "12:08"), p("wright", "12:16"), [43.12, -89.319], [43.113, -89.316], p("milwDempsey", "12:26"), p("milwDempsey", "12:41"), [43.088, -89.3265], [43.079, -89.3262], p("pflaum", "12:52"), [43.0614, -89.2938], [43.052, -89.2915], [43.0455, -89.2903], [43.0375, -89.289], p("meinders", "13:07")]],
  // O
  ["O", 30, [p("parkErin", "12:15"), [43.06, -89.4075], p("brooks", "12:25")]],
  ["O", 60, [p("hughes", "12:24"), p("parkErin", "12:30"), [43.06, -89.4075], p("brooks", "12:40")]],
  ["O", 30, [p("brooks", "12:05"), [43.06, -89.4075], p("parkErin", "12:15")]],
  ["O", 60, [p("brooks", "11:50"), [43.06, -89.4075], p("parkErin", "12:00"), p("rusk", "12:06"), p("hughes", "12:14")]],
  // P
  ["P", 30, [p("independence", "12:05"), p("hayes", "12:09"), p("anniversary", "12:11"), p("independence", "12:16")]],
  // R
  ["R", 60, [p("junction", "11:43"), [43.061, -89.519], [43.0755, -89.519], p("gammonSauk", "11:53"), [43.0745, -89.476], p("sheboygan", "12:00"), p("ubay", "12:07"), p("campusE", "12:13"), p("capE", "12:20")]],
  ["R", 60, [p("southRidge", "12:12"), p("centuryAllen", "12:15"), [43.1, -89.502], p("gammonSauk", "12:23"), [43.0745, -89.476], p("sheboygan", "12:30"), p("ubay", "12:37"), p("campusE", "12:43"), p("capE", "12:50")]],
  // 28
  ["28", 30, [p("whitneyUniv", "12:04"), p("sheboygan", "12:07"), p("ubay", "12:14"), p("campusE", "12:28"), p("johnsonBlair", "12:33"), p("johnsonIng", "12:37"), p("marston", "12:39")]],
  ["28", 30, [p("marston", "12:14"), p("fordem", "12:16"), p("johnsonIng", "12:21"), p("johnsonBlair", "12:24"), p("campusW", "12:31"), p("ubay", "12:43"), p("sheboygan", "12:50"), p("whitneyUniv", "12:55")]],
  // 38
  ["38", 60, [p("whitneyUniv", "11:49"), p("sheboygan", "11:52"), p("ubay", "11:59"), p("campusE", "12:13"), [43.0681, -89.3879], p("doty", "12:20"), [43.0747, -89.3785], p("ingersoll", "12:26"), p("winnebago", "12:31"), p("walter", "12:37"), [43.0837, -89.3262], [43.07, -89.3262], [43.068, -89.34], p("nichols", "12:43"), [43.056, -89.332], [43.047, -89.3258], p("dutchMill", "12:56")]],
  ["38", 60, [p("whitneyUniv", "12:19"), p("sheboygan", "12:22"), p("ubay", "12:29"), p("campusE", "12:43"), [43.0681, -89.3879], p("doty", "12:50"), [43.0747, -89.3785], p("ingersoll", "12:56")]],
  ["38", 60, [p("dutchMill", "12:05"), [43.047, -89.3258], [43.056, -89.332], p("nichols", "12:16"), [43.068, -89.34], [43.07, -89.3262], [43.0837, -89.3262], p("walter", "12:22"), p("winnebago", "12:28"), p("ingersoll", "12:32"), [43.0747, -89.3785], p("doty", "12:39"), [43.0681, -89.3879], p("campusW", "12:46"), p("ubay", "12:58"), p("sheboygan", "13:05"), p("whitneyUniv", "13:10")]],
];

function mins(t) { const [h, m] = t.split(":").map(Number); return h * 60 + m; }
function shift(to, from, pts) { const d = mins(to) - mins(from); return pts.map(([a, b, t]) => (t ? [a, b, mins(t) + d] : [a, b])); }
const T = (t) => (typeof t === "string" ? mins(t) : t);
const meters = (a, b) => Math.hypot((a[0] - b[0]) * 111130, (a[1] - b[1]) * 81300);

// Neighborhood corners from the city, simplified. The middle is worked out from these.
const HOODS = {
  "Allied Dunn's Marsh": [[-89.4461, 43.0347], [-89.4483, 43.0253], [-89.4616, 43.0226], [-89.4612, 43.0307]],
  "Appalachian Ridge": [[-89.4912, 43.0752], [-89.4925, 43.0777], [-89.4884, 43.0776]],
  "Arbor Hills": [[-89.4301, 43.0317], [-89.4198, 43.0314], [-89.4353, 43.0247], [-89.4344, 43.0351]],
  "Bay Creek": [[-89.3837, 43.0584], [-89.3778, 43.0558], [-89.3925, 43.0489], [-89.4041, 43.0567]],
  "Berkley Oaks": [[-89.3532, 43.1263], [-89.3634, 43.1349], [-89.3554, 43.1347]],
  "Bram's Addition": [[-89.3893, 43.0492], [-89.3939, 43.0362], [-89.394, 43.0489]],
  "Brentwood Village": [[-89.3637, 43.1241], [-89.3694, 43.119], [-89.3746, 43.1248]],
  "Bridge-Lakepoint": [[-89.3375, 43.0512], [-89.3397, 43.0471], [-89.3512, 43.0474]],
  "Burke Heights": [[-89.3024, 43.1139], [-89.3011, 43.1065], [-89.3165, 43.1065]],
  "Burr Oaks": [[-89.3985, 43.0495], [-89.3939, 43.0362], [-89.4067, 43.0347]],
  "Capitol Neighborhoods": [[-89.3815, 43.0807], [-89.375, 43.0753], [-89.3894, 43.0639], [-89.3968, 43.0675], [-89.3918, 43.0788]],
  "Capitol View": [[-89.384, 43.042], [-89.3774, 43.0427], [-89.3894, 43.0373], [-89.3832, 43.0529]],
  "Carpenter-Ridgeway": [[-89.3489, 43.1216], [-89.3305, 43.1202], [-89.3306, 43.1066], [-89.3544, 43.1133], [-89.355, 43.1216]],
  "Dudgeon-Monroe": [[-89.4128, 43.0678], [-89.4209, 43.0624], [-89.4181, 43.0574], [-89.4432, 43.0511]],
  "East Buckeye": [[-89.2803, 43.074], [-89.2779, 43.0661], [-89.2845, 43.065], [-89.3063, 43.073]],
  "Eken Park": [[-89.349, 43.1107], [-89.3386, 43.1073], [-89.3487, 43.1003], [-89.3544, 43.1133]],
  Elvehjem: [[-89.2896, 43.0734], [-89.3098, 43.0734], [-89.3112, 43.084], [-89.2835, 43.0845], [-89.2802, 43.074]],
  "Emerson East": [[-89.3554, 43.1068], [-89.3487, 43.1003], [-89.3621, 43.0902]],
  Faircrest: [[-89.4786, 43.0681], [-89.4784, 43.0608], [-89.4928, 43.0633]],
  "Glen Oak Hills": [[-89.47, 43.074], [-89.4684, 43.068], [-89.4784, 43.0678], [-89.478, 43.0748]],
  Glendale: [[-89.3118, 43.07], [-89.309, 43.055], [-89.318, 43.0516], [-89.3261, 43.0693]],
  Greenbush: [[-89.4001, 43.0584], [-89.4091, 43.06], [-89.409, 43.0678], [-89.401, 43.0677]],
  Greentree: [[-89.4784, 43.0464], [-89.4776, 43.0392], [-89.4972, 43.039], [-89.4963, 43.0463]],
  Hawthorne: [[-89.3247, 43.1178], [-89.3165, 43.1065], [-89.3306, 43.1067]],
  "Heritage Heights": [[-89.2957, 43.0843], [-89.2965, 43.0989], [-89.2843, 43.0991], [-89.2836, 43.0845]],
  "Highland Manor": [[-89.3553, 43.0259], [-89.3601, 43.0255], [-89.3599, 43.0328]],
  "University Hill Farms": [[-89.4556, 43.0714], [-89.4536, 43.0608], [-89.4784, 43.0608], [-89.4784, 43.0678]],
  "Indian Springs": [[-89.3744, 43.0355], [-89.3657, 43.0309], [-89.3817, 43.0259]],
  "Lake Edge": [[-89.3112, 43.084], [-89.3095, 43.0696], [-89.3261, 43.0693], [-89.325, 43.0836]],
  "Lake View Hill": [[-89.3724, 43.1414], [-89.3632, 43.1402], [-89.3634, 43.1336], [-89.3831, 43.1381]],
  "Maple-Prairie": [[-89.4978, 43.023], [-89.484, 43.0157], [-89.4989, 43.0157]],
  Marquette: [[-89.351, 43.0903], [-89.3635, 43.0793], [-89.3787, 43.0785], [-89.3593, 43.0922]],
  Meadowood: [[-89.4837, 43.0358], [-89.4673, 43.0271], [-89.4889, 43.0262]],
  "Mendota Hills": [[-89.3734, 43.1336], [-89.3781, 43.1303], [-89.3828, 43.1323]],
  "Midvale Heights": [[-89.4536, 43.0608], [-89.4511, 43.0463], [-89.4591, 43.0397], [-89.4735, 43.0465], [-89.4721, 43.0609]],
  "North Lake Mendota": [[-89.3978, 43.1462], [-89.3932, 43.1339], [-89.4084, 43.1338], [-89.4102, 43.141]],
  Oakbridge: [[-89.5174, 43.0645], [-89.5231, 43.0642], [-89.5228, 43.0677]],
  "Oakwood Village": [[-89.4854, 43.0606], [-89.4855, 43.0581], [-89.4902, 43.0581]],
  "Orchard Ridge": [[-89.4586, 43.0395], [-89.4528, 43.0369], [-89.4609, 43.0309], [-89.4837, 43.0354], [-89.4735, 43.0465]],
  "Parkwood Hills": [[-89.4994, 43.0752], [-89.4875, 43.0752], [-89.4932, 43.0608], [-89.5024, 43.068]],
  "Lerdahl Park": [[-89.3807, 43.1304], [-89.3933, 43.1285], [-89.3928, 43.1411]],
  Regent: [[-89.4288, 43.073], [-89.4129, 43.0736], [-89.4349, 43.0571], [-89.4363, 43.0742]],
  Ridgewood: [[-89.2922, 43.1213], [-89.2841, 43.1068], [-89.3011, 43.1065], [-89.3008, 43.1192]],
  "Rolling Meadows": [[-89.2965, 43.0988], [-89.2993, 43.0843], [-89.3163, 43.0983]],
  "Sauk Creek": [[-89.5164, 43.0744], [-89.5125, 43.0653], [-89.5228, 43.0677]],
  "Sheridan Triangle": [[-89.3686, 43.119], [-89.3637, 43.1189], [-89.3638, 43.1151]],
  "Skyview Terrace": [[-89.4903, 43.0825], [-89.4922, 43.0861], [-89.4885, 43.0852]],
  "Spring Harbor": [[-89.4769, 43.0893], [-89.47, 43.0806], [-89.4607, 43.0811], [-89.4636, 43.0752], [-89.4809, 43.0803], [-89.4822, 43.0888]],
  "Sunset Village": [[-89.4447, 43.0749], [-89.4403, 43.0607], [-89.4536, 43.0608], [-89.4511, 43.0753]],
  "Tenney-Lapham": [[-89.371, 43.0951], [-89.3621, 43.0902], [-89.3787, 43.0785], [-89.383, 43.0818]],
  "The Highlands": [[-89.4857, 43.0834], [-89.4796, 43.077], [-89.4925, 43.0777]],
  Vilas: [[-89.4075, 43.0594], [-89.4209, 43.0624], [-89.409, 43.0678]],
  "Walnut Grove": [[-89.5025, 43.0748], [-89.5025, 43.068], [-89.5125, 43.0679], [-89.5124, 43.0735]],
  "Westhaven Trails": [[-89.5038, 43.0173], [-89.5136, 43.0158], [-89.5135, 43.0231], [-89.5037, 43.023]],
  Westmorland: [[-89.4376, 43.0615], [-89.4349, 43.0571], [-89.4511, 43.0463], [-89.4511, 43.0608]],
  "Wexford Village": [[-89.5021, 43.0862], [-89.5024, 43.0766], [-89.5219, 43.075], [-89.5215, 43.0838]],
  Crestwood: [[-89.4784, 43.0682], [-89.4827, 43.0752], [-89.4778, 43.0749]],
  "Worthington Park": [[-89.3307, 43.1055], [-89.337, 43.0998], [-89.3418, 43.1044]],
  Blackhawk: [[-89.5397, 43.0821], [-89.537, 43.0748], [-89.5613, 43.0784]],
  "Stone Meadows": [[-89.4841, 43.0121], [-89.4994, 43.0015], [-89.4989, 43.0157]],
  "Country Grove": [[-89.5076, 43.009], [-89.5138, 43.0086], [-89.5136, 43.0158], [-89.5044, 43.0157]],
  "Prairie Hills": [[-89.4873, 43.0363], [-89.4889, 43.023], [-89.5012, 43.0233], [-89.4995, 43.0387]],
  "Whitetail Ridge": [[-89.3552, 43.1413], [-89.363, 43.1402], [-89.363, 43.1438]],
  "Mayfair Park": [[-89.3103, 43.121], [-89.2986, 43.1205], [-89.3176, 43.1102], [-89.3245, 43.1169]],
  "Junction Ridge": [[-89.5224, 43.0605], [-89.5227, 43.055], [-89.5373, 43.0603], [-89.5366, 43.0851], [-89.5213, 43.087]],
  "Old Middleton Greenway": [[-89.486, 43.0897], [-89.482, 43.0821], [-89.4911, 43.0902]],
  "Newbery Heights": [[-89.5179, 43.047], [-89.5229, 43.0449], [-89.5228, 43.0474]],
  "Glacier Ridge": [[-89.5138, 43.0112], [-89.5039, 43.0049], [-89.5167, 43.0028], [-89.5161, 43.0159]],
  "North Star": [[-89.2835, 43.0845], [-89.2843, 43.0991], [-89.2667, 43.0995], [-89.2667, 43.0849]],
  "Sprecher East": [[-89.252, 43.1037], [-89.247, 43.088], [-89.2554, 43.0923], [-89.2552, 43.0857], [-89.2667, 43.0849], [-89.2667, 43.1036]],
  Greystone: [[-89.5514, 43.0784], [-89.5563, 43.0747], [-89.5563, 43.0784]],
  "Summit Woods": [[-89.4528, 43.0369], [-89.4591, 43.0397], [-89.4511, 43.0463]],
  Leopold: [[-89.4091, 43.0314], [-89.4242, 43.0266], [-89.4157, 43.035]],
  VanChaMasShe: [[-89.4363, 43.0715], [-89.4363, 43.068], [-89.4388, 43.068]],
  "Majestic Oaks": [[-89.3508, 43.131], [-89.3553, 43.1289], [-89.3553, 43.1364]],
  "Twin Oaks": [[-89.2891, 43.0314], [-89.2908, 43.026], [-89.2916, 43.03]],
  "Cardinal Glenn": [[-89.5373, 43.0603], [-89.5331, 43.0461], [-89.5523, 43.0457], [-89.5521, 43.0602]],
  "Cherokee Park": [[-89.3719, 43.1496], [-89.3824, 43.1557], [-89.3701, 43.1622], [-89.3659, 43.1578]],
  "Dunn's Marsh": [[-89.4461, 43.0347], [-89.4497, 43.022], [-89.46, 43.019], [-89.4612, 43.0307]],
  "Sunset Hills": [[-89.4415, 43.0679], [-89.4403, 43.064], [-89.444, 43.0644]],
  Waunona: [[-89.3378, 43.0519], [-89.3542, 43.0439], [-89.3689, 43.0454]],
  "Woodland Hills": [[-89.497, 43.0793], [-89.4931, 43.0752], [-89.5024, 43.0766], [-89.5023, 43.0825]],
  "Monona Bay": [[-89.3973, 43.0676], [-89.3894, 43.0639], [-89.4001, 43.0585]],
  "Secret Places": [[-89.2767, 43.0265], [-89.2731, 43.0374], [-89.2692, 43.0268]],
  "Liberty Place": [[-89.2964, 43.0273], [-89.2918, 43.0333], [-89.2914, 43.0266]],
  Sherman: [[-89.3544, 43.1132], [-89.3636, 43.0933], [-89.3635, 43.1307], [-89.3558, 43.1272]],
  "Crawford-Marlborough-Nakoma": [[-89.4511, 43.0431], [-89.4374, 43.0515], [-89.4424, 43.035], [-89.4528, 43.0369]],
  "Greater Sandburg": [[-89.3245, 43.1169], [-89.3236, 43.1465], [-89.3106, 43.1397], [-89.2999, 43.1429], [-89.2961, 43.1372]],
  Eastmorland: [[-89.3152, 43.0948], [-89.3112, 43.084], [-89.3343, 43.0899], [-89.3245, 43.1065], [-89.3165, 43.1064]],
  "Schenk-Atwood": [[-89.3309, 43.0992], [-89.3348, 43.0901], [-89.3593, 43.0922], [-89.3418, 43.1044], [-89.337, 43.0998], [-89.3282, 43.1045]],
  Elderberry: [[-89.5717, 43.0602], [-89.5712, 43.0747], [-89.537, 43.0748], [-89.5373, 43.0603]],
  "Campus Area": [[-89.4128, 43.0678], [-89.4058, 43.0761], [-89.4189, 43.0795], [-89.3904, 43.0777], [-89.3968, 43.0675]],
  "Birchwood-Oaks": [[-89.5717, 43.0602], [-89.5521, 43.0602], [-89.5523, 43.0457], [-89.5718, 43.0456]],
  Arboretum: [[-89.4038, 43.0446], [-89.4147, 43.0432], [-89.4216, 43.048]],
};
function middle(r) {
  let a = 0, x = 0, y = 0;
  const [ox, oy] = r[0];
  for (let i = 0; i < r.length; i++) {
    const [x1, y1] = [r[i][0] - ox, r[i][1] - oy], q = r[(i + 1) % r.length], [x2, y2] = [q[0] - ox, q[1] - oy];
    const c = x1 * y2 - x2 * y1; a += c; x += (x1 + x2) * c; y += (y1 + y2) * c;
  }
  return [oy + y / (3 * a), ox + x / (3 * a)];
}

// ---- Rules for a trip ----
const WALK = 80;          // meters a minute, 3 mph
const DETOUR = 1.4;        // streets are longer than a straight line; set after checking against Google Maps
const MAX_WALK = 20;      // minutes, to or from a bus
const FIND = 1;           // minutes to be at the stop before the bus
const CHANGE = 5;         // least minutes to change buses, so a slightly late bus still works
const walk = (a, b) => (meters(a, b) * DETOUR) / WALK;

// Lay stops along each line: every 300 m, or 800 m for the rapid route A.
const stops = [], trips = [];
for (const [route, every, raw] of PATTERNS) {
  const pts = raw.map(([a, b, t]) => ({ at: [a, b], t: t === undefined ? null : T(t) }));
  const line = [];
  for (let i = 0; i < pts.length - 1; ) {
    let j = i + 1; while (pts[j].t === null) j++;
    const seg = pts.slice(i, j + 1), len = seg.slice(1).map((q, k) => meters(seg[k].at, q.at)), total = len.reduce((s, v) => s + v, 0);
    const dt = pts[j].t - pts[i].t, mph = total / 1609 / (dt / 60);
    if (total && (mph > 42 || mph < 4)) console.warn(`check ${route} ${seg[0].at} -> ${pts[j].at}: ${mph.toFixed(0)} mph`);
    const n = Math.max(1, Math.round(total / (route === "A" ? 800 : 300)));
    for (let k = 0; k < n; k++) {
      let d = (total * k) / n, s = 0; while (s < len.length - 1 && d > len[s]) d -= len[s++];
      const f = len[s] ? d / len[s] : 0, A = seg[s].at, B = seg[s + 1].at;
      line.push({ at: [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f], t: pts[i].t + (dt * k) / n });
    }
    i = j;
  }
  line.push(pts.at(-1));
  const ids = line.map((s) => stops.push({ route, at: s.at }) - 1);
  for (let k = -10; k <= 10; k++) {
    const t0 = line[0].t + k * every;
    if (t0 < 540 || t0 > 960) continue;
    trips.push({ route, ids, t: line.map((s) => s.t + k * every) });
  }
}
const near = stops.map((s, i) => stops.flatMap((o, j) => (j !== i && meters(s.at, o.at) < 320 ? [[j, walk(s.at, o.at)]] : [])));
const conns = trips.flatMap((tr, id) => tr.ids.slice(1).map((to, k) => ({ id, from: tr.ids[k], to, dep: tr.t[k], arr: tr.t[k + 1], route: tr.route }))).sort((a, b) => b.dep - a.dep || b.arr - a.arr);

const hoods = Object.entries(HOODS).map(([name, ring]) => ({ name, at: middle(ring) }));

// For every minute you could arrive between noon and 2 pm, find the latest you could leave home.
function search(target) {
  const out = hoods.map(() => []);
  const end = stops.map((s) => walk(s.at, target));
  for (let by = 720; by <= 840; by++) {
    const leave = new Float64Array(stops.length).fill(-1), via = stops.map(() => null), reach = new Array(trips.length).fill(null);
    for (const c of conns) {
      if (c.arr > by) continue;
      let ride = reach[c.id];
      if (end[c.to] <= MAX_WALK && c.arr + end[c.to] <= by && !ride) ride = [c.route];
      if (!ride && leave[c.to] >= c.arr + CHANGE) ride = [c.route, ...via[c.to]];
      if (!ride) continue;
      if (!reach[c.id]) reach[c.id] = ride;
      if (c.dep > leave[c.from]) {
        leave[c.from] = c.dep; via[c.from] = ride;
        for (const [j, w] of near[c.from]) if (c.dep - w > leave[j]) { leave[j] = c.dep - w; via[j] = ride; }
      }
    }
    hoods.forEach((h, i) => {
      let best = null;
      stops.forEach((s, j) => {
        if (leave[j] < 0) return;
        const w = walk(h.at, s.at);
        if (w > MAX_WALK) return;
        const go = leave[j] - w - FIND;
        if (!best || go > best.go) best = { go, routes: via[j] };
      });
      if (best) out[i].push({ by, go: best.go, routes: best.routes });
    });
  }
  // keep only the earliest arrival for each time you'd leave
  return out.map((list) => {
    const seen = new Map();
    for (const r of list) { const k = Math.round(r.go * 10); if (!seen.has(k)) seen.set(k, r); }
    return [...seen.values()].slice(1).map((r) => ({ min: r.by - r.go, routes: r.routes })).sort((a, b) => a.min - b.min);
  });
}

const found = Object.fromEntries(Object.entries(CLINICS).map(([id, xy]) => [id, search(xy)]));
const rows = hoods.map((h, i) => {
  const options = Object.entries(CLINICS).map(([id, xy]) => {
    const list = found[id][i], onFoot = walk(h.at, xy);
    const mid = list.length ? list[Math.floor((list.length - 1) / 2)] : null;
    if (onFoot <= 30 && (!mid || onFoot <= mid.min)) return { clinic: id, minutes: Math.round(onFoot), routes: [] };
    return mid && { clinic: id, minutes: Math.round(mid.min), routes: [...new Set(mid.routes)] };
  }).filter(Boolean).sort((a, b) => a.minutes - b.minutes);
  const best = options[0];
  const stop = Math.min(...stops.map((s) => walk(h.at, s.at)));
  return { name: h.name, lat: +h.at[0].toFixed(4), lng: +h.at[1].toFixed(4), stop: Math.round(stop), minutes: best?.minutes ?? null, clinic: best?.clinic ?? null, routes: best?.routes ?? [] };
}).sort((a, b) => a.name.localeCompare(b.name));
writeFileSync("data/reach.json", JSON.stringify(rows, null, 0).replaceAll("},{", "},\n{") + "\n");

if (process.argv.includes("--show")) {
  for (const r of [...rows].sort((a, b) => (a.minutes ?? 999) - (b.minutes ?? 999))) console.log(String(r.minutes).padStart(5), String(r.stop).padStart(3), r.name, "|", r.clinic, r.routes.join(">"));
  const n = (f) => rows.filter(f).length;
  console.log("total", rows.length, "<=30:", n((r) => r.minutes !== null && r.minutes <= 30), "31-45:", n((r) => r.minutes > 30 && r.minutes <= 45), "46-60:", n((r) => r.minutes > 45 && r.minutes <= 60), ">60:", n((r) => r.minutes > 60), "none:", n((r) => r.minutes === null));
  for (const m of care.matchAll(/id: "([\w-]+)", name[\s\S]*?lat: ([\d.]+), lng: (-[\d.]+)/g)) {
    const by = {}; for (const s of stops) { const w = walk([+m[2], +m[3]], s.at); if (w <= 7) by[s.route] = Math.min(by[s.route] ?? 99, Math.round(w)); }
    console.log(m[1], JSON.stringify(by));
  }
}
