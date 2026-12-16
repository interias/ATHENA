/* global field, drawArm, oracle, gameStore, calendarWeek, restoreMap, rememberPractice, rememberPlace, journeyLabel, rememberRecall, mountLessonActions */
/* exported restoreSkills, overview, travel, follow, party, toggleSkill, resetSkills, setSpeed, shadePortrait, profile, orb, switchAid, resetStep, record, saveWeek */
const world = document.querySelector("#world"),
  sheet = world.firstElementChild;
const paths = [
  "M3 5L10 3L15 5L21 3V19L15 21L10 19L3 21ZM10 3V19M15 5V21",
  "M12 9V14M5 16V13H19V16M12 2L16 6L12 10L8 6ZM5 16L8 19L5 22L2 19ZM19 16L22 19L19 22L16 19Z",
  "M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",
  "M2 8L12 2L22 8H2ZM5 11V18M10 11V18M14 11V18M19 11V18M2 21H22",
];
function landscape() {
  let seed = 9314;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const n = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
  const g = (x, y, s, body) =>
    '<g transform="translate(' + Math.round(x) + " " + Math.round(y) + ") scale(" + s + ')">' + body + "</g>";
  const use = (id, x, y, s = 1) => g(x, y, s, '<use href="#geo-' + id + '"/>');
  const p = (d, fill = "none", stroke = "none", w = 1) =>
    '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>';
  const e = (x, y, a, b, f, s = "none", w = 1) =>
    '<ellipse cx="' +
    x +
    '" cy="' +
    y +
    '" rx="' +
    a +
    '" ry="' +
    b +
    '" fill="' +
    f +
    '" stroke="' +
    s +
    '" stroke-width="' +
    w +
    '"/>';
  const def = (id, body) => '<g id="geo-' + id + '">' + body + "</g>";
  const scatter = (id, x, y, a, b, k) =>
    Array.from({ length: k }, () => {
      let t = r() * 6.28,
        d = Math.sqrt(r());
      return [x + Math.cos(t) * d * a, y + Math.sin(t) * d * b];
    })
      .sort((a, b) => a[1] - b[1])
      .map(([u, v]) =>
        use(id === "grove" ? (r() < 0.32 ? "pin" : "oak") : id, u, v, (0.55 + r() * 0.9).toFixed(2)),
      )
      .join("");
  const chain = (x, y, a, b, k) =>
    n(k, (i) => use("peak", x + i * a, y + i * b + r() * 46, (0.57 + r() * 1.04).toFixed(2)));
  const col = (x, y, a, b, k) => n(k, (i) => use("col", x + i * a, y + i * b));
  const tile = (x, y, k) =>
    n(k, (i) => p("M" + (x + i * 7) + " " + (y - i * 3) + "l31 32", "none", "#f8a052", 1.8));
  const cream = "#fff1bc",
    fern = "#275849",
    ink = "#7d4a2d",
    red = "#bc4826",
    rock = "#b58450",
    foam = "#fffee4",
    gold = "#eab866";
  function coast(points) {
    function edge([x, y], [u, v]) {
      const a = u - x,
        b = v - y;
      if (a * a + b * b < 125) return "L" + Math.round(u) + " " + Math.round(v);
      const d = (r() - 0.5) * 0.32,
        m = [(x + u) / 2 + b * d, (y + v) / 2 - a * d];
      return edge([x, y], m) + edge(m, [u, v]);
    }
    return "M" + points[0] + points.map((a, i) => edge(a, points[(i + 1) % points.length])).join("") + "Z";
  }
  const land = coast([
    [45, 205],
    [75, 100],
    [245, 43],
    [502, 78],
    [700, 25],
    [940, 45],
    [1000, 87],
    [1163, 94],
    [1280, 222],
    [1250, 335],
    [1350, 433],
    [1455, 454],
    [1530, 345],
    [1488, 250],
    [1545, 111],
    [1714, 55],
    [1860, 101],
    [2039, 36],
    [2183, 124],
    [2172, 235],
    [2310, 280],
    [2362, 392],
    [2296, 557],
    [2240, 610],
    [2325, 760],
    [2250, 899],
    [2320, 1000],
    [2204, 1135],
    [2025, 1074],
    [1909, 1123],
    [1810, 1210],
    [1650, 1244],
    [1559, 1215],
    [1461, 1277],
    [1420, 1390],
    [1304, 1441],
    [1080, 1325],
    [913, 1406],
    [742, 1361],
    [608, 1416],
    [510, 1323],
    [295, 1248],
    [138, 1142],
    [198, 945],
    [278, 982],
    [386, 899],
    [539, 1006],
    [651, 942],
    [844, 978],
    [915, 922],
    [1098, 857],
    [1202, 948],
    [1395, 886],
    [1571, 970],
    [1658, 913],
    [1687, 832],
    [1798, 757],
    [1749, 634],
    [1570, 619],
    [1440, 564],
    [1309, 552],
    [1190, 598],
    [1110, 574],
    [984, 674],
    [885, 681],
    [755, 635],
    [646, 676],
    [492, 644],
    [399, 706],
    [314, 621],
    [184, 577],
    [161, 509],
    [78, 473],
    [153, 344],
    [112, 246],
  ]);
  const isles = [
    [45, 760, 65, 108],
    [143, 862, 29, 30],
    [691, 808, 102, 36],
    [817, 755, 36, 19],
    [1188, 726, 66, 34],
    [1545, 756, 89, 55],
    [1452, 702, 25, 15],
    [1350, 202, 59, 107],
    [1912, 1358, 134, 48],
    [2106, 1258, 51, 30],
    [2341, 155, 54, 34],
    [219, 1418, 84, 38],
  ]
    .map(([x, y, a, b]) =>
      coast(Array.from({ length: 11 }, (_, i) => [x + a * Math.cos(i * 0.571), y + b * Math.sin(i * 0.571)])),
    )
    .join("");
  const route =
    "M320 550C412 424 254 378 440 250S677 312 820 260C776 421 984 404 890 590C1060 433 1171 553 1302 502Q1360 480 1430 510C1572 553 1551 219 1680 210S1800 326 1910 341S1952 439 2070 440C1937 628 2140 699 1890 930S1776 1112 1570 1220C1332 1275 1417 951 1110 1030S974 1247 700 1210S540 1020 320 1040";
  const lanes =
    "M320 550Q553 437 716 563T890 590M440 250C467 357 729 341 716 563M820 260Q945 217 1031 316T1180 513M1430 510Q1720 450 1754 364T1910 341M2070 440Q2258 748 1971 850M1890 930Q1634 1076 1431 1119M1110 1030Q936 1001 801 1118T700 1210M320 1040Q366 1216 631 1201";
  const rivers = [
    "M556 114Q514 218 457 239T457 353Q495 410 436 424T393 529Q454 574 424 716",
    "M1061 158C1050 316 1157 318 1084 389S1181 490 1097 583",
    "M1955 135Q1910 229 1961 286T2117 384Q2161 436 2110 505T2165 615Q2183 721 2325 737",
    "M1264 1281Q1222 1180 1286 1128T1251 1019Q1207 1004 1237 918",
    "M743 1309Q807 1285 850 1218T805 1105Q747 1093 749 952",
  ];
  const defs =
    "<defs>" +
    '<linearGradient id="geo-sea" gradientUnits="userSpaceOnUse" x1="0" y1="-700" x2="150" y2="2200"><stop stop-color="#155973"/><stop offset=".48" stop-color="#188f99"/><stop offset="1" stop-color="#124e72"/></linearGradient>' +
    '<linearGradient id="geo-soil" x2=".28" y2="1"><stop stop-color="#98aa68"/><stop offset=".35" stop-color="#dbbd70"/><stop offset=".64" stop-color="#bbbc63"/><stop offset="1" stop-color="#d8ae68"/></linearGradient>' +
    '<radialGradient id="geo-woods"><stop stop-color="#42744b"/><stop offset=".7" stop-color="#689344" stop-opacity=".8"/><stop offset="1" stop-color="#86a94e" stop-opacity="0"/></radialGradient>' +
    '<pattern id="geo-waves" width="184" height="103" patternUnits="userSpaceOnUse">' +
    n(11, () =>
      p(
        "M" + Math.round(184 * r()) + " " + Math.round(103 * r()) + "q6 3 12 0t12 0",
        "none",
        "#ecffe244",
        1.7,
      ),
    ) +
    "</pattern>" +
    '<pattern id="geo-marl" width="140" height="122" patternUnits="userSpaceOnUse">' +
    n(64, (i) =>
      e(
        Math.round(140 * r()),
        Math.round(122 * r()),
        Math.ceil(r() * 4),
        1.2,
        i % 3 ? "#69491b24" : "#ffffda57",
      ),
    ) +
    "</pattern>" +
    '<pattern id="geo-vine" width="13" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">' +
    p("M2 0v12", "none", "#a0853a", 8) +
    p("M2 0v12", "none", "#dbae46", 4) +
    "</pattern>" +
    '<path id="geo-continent" d="' +
    land +
    isles +
    '"/><clipPath id="geo-limit"><use href="#geo-continent"/></clipPath>' +
    def(
      "peak",
      p("M-80 14L-41 -25 -29 -32 -9 -78 9 -67 21 -49 27 -47 58 -12 97 14 29 32Z", "#77663566") +
        p(
          "M-76 9L-43 -27 -32 -31 -10 -78 3 -68 20 -43 34 -35 67 7 28 -4 13 9 -16 -3 -46 7Z",
          "#986b48",
          "#845e3e",
          1.5,
        ) +
        p("M-76 9L-43 -27 -32 -31 -10 -78 -20 -41 -8 -55 -13 -28 -29 -10 -13 -18 -27 0 -43 -3Z", "#f1c885") +
        p("M-10 -78L5 -60 22 -41 2 -51 -3 -46 -10 -61 -22 -54Z", "#fff2c7") +
        p(
          "M-37 -21L-56 -2M-22 -35L-45 -8M-5 -39L3 -6M3 -34L13 -12M15 -32L25 -16M27 -29L47 -8",
          "none",
          "#6d5037",
          2.4,
        ) +
        p("M2 -50L12 -28 6 -33 17 -13 26 -6 22 -23Z", "#be8c5c"),
    ) +
    def(
      "pin",
      e(6, 0, 9, 3, "#493b1f66") +
        p("M0 0v-12", "none", "#52331d", 3) +
        p("M0 -34Q-12 0 0 -4Q12 -2 0 -34", fern, "#254331") +
        p("M0 -31Q-9 -4 -2 -8Z", "#9bad45"),
    ) +
    def(
      "oak",
      e(7, 0, 12, 4, "#4e341958") +
        p("M0 0v-12", "none", "#51331a", 3) +
        p("M-11 -7Q-17 -12 -10 -17Q-10 -24 -2 -22Q8 -27 11 -16Q17 -7 5 -4Z", "#315d3b", "#36491f") +
        p("M-11 -10Q-15 -13 -8 -16Q-8 -25 0 -20Q8 -23 10 -16L4 -17 1 -11 -4 -14Z", "#749139") +
        p("M-8 -15Q-8 -22 -1 -20L-2 -17Z", "#ced15d"),
    ) +
    def(
      "house",
      p("M-14 1L4 -6 27 1 4 9Z", "#76482666") +
        p("M-14 0v-14L2 -7V7Z", cream, ink) +
        p("M2 7V-7L15 -13V1Z", "#ce955d", ink) +
        p("M-17 -14L-8 -24 9 -18 2 -6Z", "#e67436", ink) +
        p("M9 -18L17 -13 2 -6Z", red, ink) +
        p("M-9 2v-8l4 2v8M6 -5v3", "#683b24", ink),
    ) +
    def(
      "col",
      p("M-4 0L-3 -31H3L4 0Z", foam, ink) +
        p("M2 -30V0", "none", "#d4a771", 2) +
        p("M-5 -31H5M-5 0H5", "none", ink, 3),
    ) +
    def(
      "temple",
      p("M-70 5L10 -22 91 2 20 34Z", "#4a321d66") +
        p("M-68 -1L-8 -28 64 1V9L4 35 -68 7Z", rock, ink, 2) +
        p("M-68 -1L-8 -28 64 1 4 28Z", cream, ink) +
        p("M-58 -7L-4 -28 56 -2V2L4 22 -58 0Z", "#e0b87f", ink) +
        p("M-52 -9V-38L50 -33V-4L4 15Z", "#784930") +
        col(-51, -7, 11, 4.4, 6) +
        col(14, 11, 10, -4, 5) +
        p("M-59 -40L-7 -61 60 -38V-32L4 -11 -59 -35Z", foam, ink, 2) +
        p("M-60 -40L-28 -53 5 -16 61 -39 24 -74 -28 -53Z", red, ink, 2) +
        tile(-23, -53, 7) +
        p("M-60 -40L-28 -53 5 -16Z", cream, ink, 2) +
        p("M-49 -40L-28 -48 -7 -25Z", rock, ink),
    ) +
    def(
      "arch",
      p("M0 0V-56H34V0H29V-24A12 17 0 0 0 5 -24V0Z", "#e6bb80", ink, 1.4) +
        p("M2 -1V-25A15 20 0 0 1 32 -25V-1M0 -51H34", "none", cream, 3) +
        p("M0 -11H5M29 -11H34M0 -27H5M29 -27H34M14 -47H20", "none", rock, 3),
    ) +
    def(
      "boat",
      p("M-36 4Q-4 19 39 5M-34 11L-9 16", "none", "#fff9cd", 2) +
        p("M-28 0Q-16 20 17 10L28 0 9 4Z", "#ac5023", "#582f1d", 2) +
        p("M1 5V-39", "none", ink, 2) +
        p("M-1 -35Q-20 -19 -19 -3L-2 0ZM4 -30L21 -4 5 -2Z", foam, ink) +
        p("M1 -40L-13 -36 1 -33Z", red),
    ) +
    def(
      "dock",
      p("M-58 2L58 -3V10L-58 16Z", ink) + n(17, (i) => p("M" + (-56 + i * 7) + " 0v13", "none", gold, 5)),
    ) +
    def(
      "pool",
      e(0, 0, 61, 24, rock, ink, 2) +
        e(0, -6, 61, 24, cream, ink, 1.5) +
        e(0, -5, 52, 18, "#42bfb6", "#1b7a82", 3) +
        p("M-41 -5q16 4 34 0m15 6q12 4 31 0", "none", foam, 2),
    ) +
    def(
      "dome",
      e(0, -3, 44, 20, ink) +
        col(-39, 0, 13, 0, 7) +
        p("M-48 -29Q-47 -78 0 -84Q47 -78 48 -29Q0 -13 -48 -29Z", "#228789", ink, 2) +
        p("M-44 -31Q-41 -72 0 -82Q-30 -60 -26 -27Z", "#70c1a8") +
        p("M-48 -29Q0 -15 48 -29M0 -84V-22M0 -84Q30 -60 26 -27M0 -84Q-30 -60 -26 -27", "none", gold, 3) +
        e(0, -85, 6, 5, gold),
    ) +
    "</defs>";
  const sea =
    p("M-5000 -5000h12400v11500h-12400Z", "url(#geo-sea)") +
    p("M-5000 -5000h12400v11500h-12400Z", "url(#geo-waves)") +
    ["#86f9ce20", "#9cffe636", "#92eed768", "#94ebdf99", "#e7fff0", "#8c633d", "#dba969", "#ffeaad"]
      .map(
        (c, i) =>
          '<use href="#geo-continent" stroke="' +
          c +
          '" stroke-width="' +
          [122, 85, 54, 31, 16, 10, 6, 3][i] +
          '" fill="' +
          (i === 7 ? "url(#geo-soil)" : "none") +
          '" transform="translate(0 ' +
          (i === 5 ? 9 : i === 6 ? 5 : 0) +
          ')"/>',
      )
      .join("");
  const bushes = [
    [193, 189, 78, 38],
    [270, 328, 67, 48],
    [554, 365, 73, 43],
    [579, 549, 56, 41],
    [722, 467, 64, 62],
    [931, 393, 67, 55],
    [1099, 281, 93, 76],
    [1176, 461, 64, 61],
    [1606, 386, 87, 56],
    [1799, 232, 44, 55],
    [1841, 522, 94, 58],
    [2151, 267, 69, 60],
    [2232, 459, 57, 51],
    [1913, 649, 72, 48],
    [2119, 849, 82, 62],
    [2191, 984, 56, 44],
    [1760, 1023, 68, 31],
    [1553, 1084, 84, 38],
    [1334, 1247, 57, 59],
    [1112, 1219, 89, 51],
    [906, 1297, 83, 34],
    [685, 1046, 81, 29],
    [498, 1249, 87, 47],
    [298, 1126, 65, 41],
    [695, 812, 38, 12],
    [1559, 768, 39, 23],
    [1906, 1352, 49, 19],
  ];
  const soil =
    '<g clip-path="url(#geo-limit)">' +
    p("M0 0h2400v1500H0Z", "url(#geo-marl)") +
    bushes.map(([x, y, a, b]) => e(x, y, a * 1.95, b * 1.85, "url(#geo-woods)")).join("") +
    p(
      "M580 168l94 -10 17 61 -97 7ZM620 391l83 -9 -21 71 -57 2ZM990 446l67 -51 34 71 -85 28ZM1663 296l75 -12 -15 59 -63 15ZM1840 410l120 -30 -17 63 -72 23ZM2040 761l139 -51 12 50 -116 39ZM1465 974l103 8 -45 39 -71 -9ZM900 1022l82 -25 -17 50 -83 33ZM492 1061l92 -24 -2 48 -71 13Z",
      "url(#geo-vine)",
      "#c09450",
      3,
    ) +
    rivers
      .map(
        (d) =>
          p(d, "none", "#a08f4f", 20) +
          p(d, "none", "#f8df98", 15) +
          p(d, "none", "#238c93", 12) +
          p(d, "none", "#76d1bf", 7),
      )
      .join("") +
    p(lanes, "none", "#967141", 8) +
    p(lanes, "none", "#ffe8a6", 5) +
    p(route, "none", "#90552d", 16) +
    p(route, "none", "#fff1bb", 12) +
    p(route, "none", "#dc9a52", 5) +
    p("M1230 512Q1419 557 1548 444", "none", "#f8eab6", 11) +
    p("M1321 517Q1476 549 1548 444", "none", "#138e91", 6) +
    "</g>";
  const ranges =
    chain(160, 132, 46, 3, 7) +
    chain(525, 134, 48, -3, 10) +
    chain(954, 129, 42, 13, 6) +
    chain(1127, 246, 29, 30, 3) +
    chain(1622, 131, 55, 1, 7) +
    chain(1967, 139, 32, 4, 5) +
    chain(2206, 354, 24, 28, 4) +
    chain(2111, 584, 19, 13, 5) +
    chain(2025, 977, 34, 8, 6) +
    chain(1196, 1255, 38, 10, 5) +
    chain(934, 1258, 32, 9, 5) +
    chain(527, 1280, 48, 8, 5) +
    chain(1443, 973, 40, 3, 4);
  const details =
    '<g clip-path="url(#geo-limit)">' +
    n(110, () =>
      g(
        r() * 2400,
        r() * 1500,
        1,
        p("M-31 6Q-17 -2 -5 -1L4 -7Q13 1 32 4M-24 10Q-6 4 14 8", "none", "#98703a73", 1.8),
      ),
    ) +
    n(90, () => scatter("grove", r() * 2400, r() * 1500, 65, 21, 6)) +
    [
      [149, 418],
      [257, 207],
      [527, 167],
      [672, 84],
      [1005, 230],
      [1174, 371],
      [1539, 323],
      [2027, 192],
      [2194, 535],
      [2058, 947],
      [1137, 1258],
      [1385, 1201],
      [591, 1339],
      [1346, 241],
      [1176, 745],
      [214, 1425],
      [2252, 843],
      [2143, 716],
      [831, 1023],
      [1586, 1119],
      [651, 376],
      [991, 595],
    ]
      .map(([x, y]) => scatter("grove", x, y, 58, 25, 11))
      .join("") +
    "</g>";
  const trees = bushes.map(([x, y, a, b]) => scatter("grove", x, y, a, b, Math.round(a * 0.4))).join("");
  const hamlets = [
    [530, 279],
    [367, 205],
    [698, 254],
    [862, 329],
    [1036, 541],
    [745, 590],
    [1139, 547],
    [1499, 460],
    [1571, 252],
    [1763, 179],
    [1821, 377],
    [2070, 535],
    [1964, 430],
    [1943, 782],
    [2068, 937],
    [1796, 1007],
    [1493, 1165],
    [1222, 1057],
    [1021, 1111],
    [749, 1128],
    [587, 1180],
    [422, 989],
    [256, 1089],
  ]
    .map(([x, y]) => scatter("house", x, y, 49, 25, 7))
    .join("");
  const boats = [
    [84, 599],
    [493, 752],
    [822, 865],
    [1143, 655],
    [1330, 368],
    [1454, 600],
    [1650, 681],
    [1942, 1188],
    [1690, 1342],
    [119, 960],
    [408, 856],
    [2240, 189],
    [500, 1418],
    [1260, 810],
    [1421, 854],
    [1520, 1355],
  ]
    .map(([x, y], i) => use("boat", x, y, i % 3 ? 0.95 : 1.55))
    .join("");
  const aqueduct = g(
    440,
    251,
    1.1,
    use("pool", -20, 25) +
      '<g transform="skewY(-9)">' +
      n(7, (i) => use("arch", i * 34 - 119, 3)) +
      n(9, (i) => use("arch", i * 26 - 118, -53, 0.78)) +
      p("M-120 -98H117", "none", ink, 9) +
      p("M-120 -100H117", "none", "#78eee1", 4) +
      "</g>" +
      p("M-104 -37Q-103 18 -59 17", "none", "#43abb0", 12) +
      p("M-104 -37Q-103 18 -59 17", "none", foam, 3),
  );
  const arena = g(
    820,
    257,
    1.32,
    p("M-81 -9L-4 -41 79 -9 5 25Z", "#d58d56", ink, 2) +
      col(-68, -9, 11, -4.5, 7) +
      col(8, -36, 11, 4.5, 7) +
      p("M-83 -39L-4 -76 84 -42 68 -32 -4 -60 -71 -29Z", red, ink, 2) +
      col(-71, -6, 12, 4.6, 7) +
      col(13, 17, 11, -4.4, 6) +
      p("M-82 -37L-72 -45 4 -16 71 -44 84 -38 5 -4Z", "#e97839", ink, 2) +
      n(6, (i) => e(-66 + i * 11, -25 + i * 4, 4, 5, gold, ink)),
  );
  const track =
    '<g transform="translate(890 581) rotate(-17)">' +
    n(
      8,
      (i) =>
        '<rect x="' +
        (-129 + i * 7) +
        '" y="' +
        (-64 + i * 6) +
        '" rx="' +
        (58 - i * 6) +
        '" width="' +
        (258 - i * 14) +
        '" height="' +
        (117 - i * 12) +
        '" fill="' +
        [rock, cream, "#dfba8e", "#fff3c8", "#ae532a", "#ce6a30", "#dc8137", "#9eae51"][i] +
        '" stroke="' +
        (i < 4 ? ink : cream) +
        '" stroke-width="2"/>',
    ) +
    p("M-63 -16v-24M-63 7v17", "none", foam, 4) +
    "</g>" +
    use("temple", 873, 512, 0.83);
  const gates =
    use("dock", 1414, 441, 0.8) +
    use("dock", 1439, 567, 0.75) +
    use("boat", 1436, 421, 0.76) +
    use("house", 1376, 469, 1.05) +
    use("house", 1397, 459, 1.15) +
    use("house", 1474, 552, 0.99) +
    g(
      1430,
      510,
      1.14,
      use("arch", -26, 3, 1.55) +
        n(2, (i) =>
          g(
            i ? 37 : -37,
            8,
            1,
            p("M-13 0V-66H14V0Z", cream, ink, 2) +
              p("M-17 -64L0 -86 18 -64Z", red, ink, 2) +
              p("M1 -50V-33", "none", ink, 5),
          ),
        ) +
        p("M-57 23L57 23", "none", gold, 6),
    );
  const market =
    use("temple", 1681, 171, 1.22) +
    n(6, (i) =>
      g(
        1595 + i * 33,
        216 + (i % 2) * 20,
        1,
        p("M-14 3V-24H14V3Z", ink, ink) +
          n(6, (j) => p("M" + (-17 + j * 6) + " -10l6 -17h6l-6 17Z", j % 2 ? foam : i % 3 ? red : fern)) +
          n(4, (j) => e(-11 + j * 7, 1, 3, 5, j % 2 ? gold : "#ed8741")),
      ),
    );
  const baths =
    use("dome", 2010, 421, 0.86) +
    use("dome", 2134, 417, 0.89) +
    use("dome", 2070, 416, 1.35) +
    use("pool", 2070, 440, 1.28) +
    use("pool", 1996, 455, 0.61);
  const marble =
    use("temple", 1891, 912, 1.63) +
    col(1792, 929, 16, 7, 5) +
    col(1920, 957, 16, -7, 5) +
    n(2, (i) => use("pin", i ? 1994 : 1789, 910, 1.75));
  const yard =
    n(3, (i) => use("dock", 1504 + i * 72, 1205 + i * 14)) +
    use("boat", 1600, 1267, 1.65) +
    n(2, (i) =>
      g(
        1536 + i * 105,
        1205,
        1,
        p("M-38 0L-3 -95 28 0M-16 -84L67 -41", "none", ink, 9) +
          p("M-16 -84L67 -41M-38 0L-3 -95 28 0", "none", gold, 4) +
          p("M-3 -95L67 -41V-7M-19 -83L-25 -53", "none", "#392a19", 2) +
          e(-4, -81, 10, 10, gold, ink, 2) +
          p("M58 -10h18V2H58Z", rock, ink),
      ),
    );
  const library =
    use("temple", 1110, 977, 1.26) +
    use("temple", 1051, 1015, 1.06) +
    use("temple", 1174, 1015, 1.06) +
    use("dome", 1110, 1032, 1.06) +
    n(5, (i) => p("M" + (1070 - i * 4) + " " + (1032 + i * 6) + "h" + (80 + i * 8), "none", cream, 5));
  const stage = g(
    701,
    1202,
    1,
    n(10, (i) =>
      p(
        "M" +
          (-125 + i * 10) +
          " -43A" +
          (125 - i * 10) +
          " " +
          (88 - i * 7) +
          " 0 0 0 " +
          (125 - i * 10) +
          " -43Z",
        i % 2 ? cream : "#e3ae72",
        ink,
        2,
      ),
    ) +
      n(9, (i) =>
        p(
          "M0 -43L" + Math.round(125 * Math.cos(i * 0.393)) + " " + Math.round(88 * Math.sin(i * 0.393) - 43),
          "none",
          "#a27150",
          3,
        ),
      ) +
      col(-85, -43, 17, 0, 11) +
      p("M-99 -74L-79 -89H74L99 -74Z", red, ink, 2),
  );
  const outskirts = [
    [529, 155],
    [1773, 374],
    [2128, 790],
    [1402, 1127],
    [958, 1130],
    [607, 477],
    [1801, 870],
    [790, 372],
    [1056, 280],
  ]
    .map(([x, y]) =>
      g(
        x,
        y,
        1,
        p("M-44 0L-19 -30 51 -17 29 20Z", "url(#geo-vine)", "#b7954e", 2) +
          use("house", -21, 8, 0.95) +
          use("pin", -39, 8),
      ),
    )
    .join("");
  const cape =
    use("temple", 320, 1003, 1.27) +
    use("temple", 246, 1046, 0.94) +
    use("temple", 395, 1043, 0.94) +
    use("pool", 320, 1051, 0.55);
  return (
    '<g stroke-linejoin="round" stroke-linecap="round">' +
    defs +
    sea +
    soil +
    details +
    ranges +
    trees +
    outskirts +
    hamlets +
    boats +
    aqueduct +
    arena +
    track +
    gates +
    market +
    baths +
    marble +
    yard +
    library +
    stage +
    cape +
    "</g>"
  );
}

const { acts, regions, units } = gameStore.atlas;
const unitById = new Map(units.map((u) => [u.id, u]));
const chapterOf = (u) => regions.find((r) => u.id.startsWith(r.id));
const available = (u) => u.status === "verfügbar";
const route = units.filter((u) => !u.path.startsWith("Extra"));
const actPoints = [
  [590, 390],
  [1740, 370],
  [1720, 1070],
  [685, 1090],
];
const storageKey = "athena.asteria.explored.v1";
const discovered = new Set(JSON.parse(gameStore.getItem(storageKey) || "[]"));
const cam = { x: 1200, y: 750, z: 1 };
let picked = null,
  selectedChapter = "ch01",
  destination = null,
  animation = 0,
  paintFrame = 0;
let chart,
  markers,
  fog,
  detail,
  layer = "",
  timer;
const clamp = (x, min, max) => Math.max(min, Math.min(x, max));
const small = () => innerWidth <= 850;
const homeScale = () => Math.min(innerWidth / 2400, innerHeight / 1500);
const actScale = () => Math.min(innerWidth / 920, innerHeight / 690);
const regionScale = () => Math.min(innerWidth / 400, innerHeight / 285);
const detailScale = () => Math.max(1.95, regionScale() * 0.74);
const maximum = () => Math.max(6, homeScale() * 12);
function revealRegion(r) {
  if (discovered.has(r.id)) return;
  discovered.add(r.id);
  gameStore.setItem(storageKey, JSON.stringify([...discovered]));
  drawFog();
}
function drawFog() {
  fog.innerHTML = regions
    .filter((r) => discovered.has(r.id))
    .map((r) => `<ellipse cx="${r.x}" cy="${r.y}" rx="305" ry="225" fill="url(#clearSky)"/>`)
    .join("");
}
// Follow the stadium ramp, market fork, forum steps and eastern colonnade.
const harborStreets = [
  "M212 475 Q209 488 227 493 Q249 500 237 517 Q228 530 240 536 L287 562 Q292 568 301 566 L317 563 Q329 557 328 535",
  "M328 535 Q336 554 349 554 L386 550 Q401 549 416 536 Q421 531 421 525 Q412 520 422 511 Q435 500 440 473",
  "M290 565 Q281 578 271 598 Q279 604 310 617 Q321 620 330 628",
  "M271 598 Q250 596 227 588 L209 582 Q200 583 194 595",
  "M349 554 L390 565",
];
function mountChart() {
  world.tabIndex = 0;
  world.setAttribute("aria-label", "Asteria · Pfeiltasten zum Verschieben, Plus und Minus zum Zoomen");
  sheet.innerHTML = `<svg id="chart" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
 <radialGradient id="clearSky"><stop offset=".54" stop-color="black"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
 <mask id="mist" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="12400" height="11500"><rect x="-5000" y="-5000" width="12400" height="11500" fill="white"/><g id="openSky"></g></mask>
 <linearGradient id="seaMist" gradientUnits="userSpaceOnUse" x2="0" y2="1500"><stop stop-color="#d8e6d9" stop-opacity=".34"/><stop offset=".48" stop-color="#97bcb4" stop-opacity=".44"/><stop offset="1" stop-color="#dee6dc" stop-opacity=".32"/></linearGradient>
 <linearGradient id="coastX"><stop stop-color="white" stop-opacity="0"/><stop offset=".15" stop-color="white"/><stop offset=".84" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <linearGradient id="coastY" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".17" stop-color="white"/><stop offset=".84" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <mask id="softX"><rect x="120" y="416.67" width="400" height="266.66" fill="url(#coastX)"/></mask>
 <mask id="softY"><rect x="120" y="416.67" width="400" height="266.66" fill="url(#coastY)"/></mask>
 </defs>
 ${landscape()}
 ${regions
   .filter((r) => r.act === 1 && r.id !== "ch01")
   .map(
     (r) =>
       `<g transform="translate(${r.x - 320} ${r.y - 550})" mask="url(#softX)"><image href="/asteria/act1/${r.id}.webp" x="120" y="416.67" width="400" height="266.66" mask="url(#softY)"/></g>`,
   )
   .join("")}
 <g mask="url(#softX)"><image href="${art("map")}" x="120" y="416.67" width="400" height="266.66" mask="url(#softY)"/></g>
 <g transform="translate(178 613)" stroke="#603b21" stroke-width=".8" stroke-linejoin="round"><ellipse rx="15" ry="5" fill="#806649"/><path d="M-8 0L-4 -28H4L8 0Z" fill="#ffebba"/><path d="M-6 -9H6L5 -14H-5Z" fill="#b74120"/><path d="M0 -28H4L8 0H2Z" fill="#754334" opacity=".46"/><path d="M-6 -28H6V-31H-6Z" fill="#c59a4c"/><path d="M-4 -31V-38H4V-31Z" fill="#ffdf6e"/><path d="M-6 -38L0 -43L6 -38Z" fill="#903420"/><circle cy="-34" r="3" fill="#fff5a8" stroke="none"/></g>
 <g mask="url(#mist)"><rect x="-5000" y="-5000" width="12400" height="11500" fill="url(#seaMist)"/>
 ${regions.map((r) => `<ellipse cx="${r.x}" cy="${r.y}" rx="235" ry="180" fill="url(#haze)"/>`).join("")}</g>
 <defs><radialGradient id="haze"><stop stop-color="#e6efe2" stop-opacity=".42"/><stop offset="1" stop-color="#adc9c0" stop-opacity="0"/></radialGradient></defs>
 <g id="paths" fill="none" stroke-linecap="round" stroke-linejoin="round">
 ${harborStreets.map((d) => `<path d="${d}" stroke="#783e1d" stroke-width="2.1" opacity=".6"/><path d="${d}" stroke="#ffe59e" stroke-width="1.25" stroke-dasharray="1 2.4"/>`).join("")}
 </g>
 </svg><div id="markers"></div>`;
  chart = document.querySelector("#chart");
  markers = document.querySelector("#markers");
  fog = document.querySelector("#openSky");
  detail = document.querySelector("#paths");
  drawFog();
  cam.z = homeScale();
  restoreMap();
}
function nearest() {
  return regions.reduce((a, b) =>
    Math.hypot(a.x - cam.x, a.y - cam.y) < Math.hypot(b.x - cam.x, b.y - cam.y) ? a : b,
  );
}
const questXP = (() => {
  const key = "athena.asteria.quest-xp.v1";
  const tasks = {
    ...Object.fromEntries(Object.keys(gameStore.cases).map((id) => [id, [id]])),
    probe: ["scapula-direction"],
    "ch01-l01": ["int-ch01-load", "q-ch01-01"],
    "ch01-l02": ["q-ch01-04"],
  };
  const valid = new Set(Object.values(tasks).flat());
  const earned = new Set();
  let local = true;
  function read() {
    try {
      for (const id of JSON.parse(gameStore.getItem(key) || "[]")) if (valid.has(id)) earned.add(id);
    } catch {
      local = false;
    }
  }
  read();
  function win(id) {
    if (!valid.has(id)) return;
    read();
    if (earned.has(id)) {
      rememberRecall(id);
      return;
    }
    earned.add(id);
    rememberPractice(id);
    energy.spend();
    try {
      gameStore.setItem(key, JSON.stringify([...earned]));
    } catch {
      local = false;
    }
    const note = document.createElement("div");
    note.className = "xp-gain";
    note.setAttribute("role", "status");
    document.querySelector(".xp-gain")?.remove();
    document.body.append(note);
    note.textContent =
      "+10 XP · +10 Gold" +
      (gameStore.cases[id] ? "" : " · Fund im Beutel") +
      (local ? "" : " · nur diese Sitzung");
    setTimeout(() => note.remove(), 3200);
  }
  function answer(step, index) {
    if (step === 2 && index === 0) win("int-ch01-load");
    if (step === 4 && q[0].options[index]?.id === q[0].correct_option) win("q-ch01-01");
  }
  function quest(u) {
    const side = u.path.startsWith("Extra"),
      ids = tasks[u.id] || [];
    const solved = ids.filter((id) => earned.has(id)).length;
    const completed =
      (solved > 0 && solved === ids.length) || (u.id === "ch01-l05" && !!moreLesson.states[u.id]?.seen);
    const label =
      (side ? "Nebenquest" : "Hauptquest") +
      (completed
        ? " · Erledigt"
        : ids.length
          ? " · " + solved + "/" + ids.length + " XP-Aufgaben gelöst"
          : "");
    const icon = completed
      ? "M4 12l5 5L20 6"
      : side
        ? "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"
        : "M6 22V3M6 4Q10 1 14 4T21 4V14Q17 17 13 14T6 14";
    return {
      label,
      icon: `<svg aria-hidden="true" width="21" viewBox="0 0 24 24"><path d="${icon}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      completed,
    };
  }
  const total = () => earned.size * 10 + exams.total() + oracle.xp();
  return {
    win,
    answer,
    quest,
    total,
    has: (id) => earned.has(id),
    badge: () =>
      `<div class="xp-badge" title="Je 10 XP für die erste richtige Lösung einer XP-Aufgabe">${total()} XP${local ? "" : "<br>temporär"}</div>`,
  };
})();
function marker(x, y, id, title, number, cls, active = false, side = false) {
  const el = document.createElement("button");
  el.className = "port " + cls;
  el.dataset.key = id;
  el.dataset.x = x;
  el.dataset.y = y;
  el.setAttribute("aria-label", title);
  if (active) el.setAttribute("aria-current", "location");
  if (side) el.setAttribute("data-side", "");
  el.innerHTML = `<b>${number}</b><span>${title}</span>`;
  markers.append(el);
}
function updateMarkers(level) {
  markers.replaceChildren();
  if (level === "world") {
    acts.forEach((name, i) => marker(...actPoints[i], "act" + i, name, ["I", "II", "III", "IV"][i], "act"));
  } else if (level === "acts") {
    regions.forEach((r) =>
      marker(
        r.x,
        r.y,
        r.id,
        r.name,
        Number(r.id.slice(2)),
        "region",
        r.id === selectedChapter,
        !discovered.has(r.id),
      ),
    );
  } else {
    units.forEach((u) => {
      const quest = questXP.quest(u);
      marker(u.x, u.y, u.id, u.place, quest.icon, "site", picked === u.id, !available(u));
      if (quest.completed) markers.lastChild.dataset.done = "";
      markers.lastChild.setAttribute(
        "aria-label",
        u.place + " · " + quest.label + " · " + u.status + " · " + u.id,
      );
    });
    marker(1030, 695, "oracle", "Orakel · Aktfinale", "♛", "site", picked === "oracle");
    marker(284, 490, "arena", "Kolosseum", "Ω", "site", picked === "arena");
    const demo = questXP.quest({ id: "probe", path: "Extra" });
    marker(358, 598, "probe", "Schulterprobe", demo.icon, "site", picked === "probe");
    markers.lastChild.setAttribute("aria-label", "Schulterprobe · " + demo.label + " · Modell");
    if (demo.completed) markers.lastChild.dataset.done = "";
    marker(212, 603, "myra", "Myra", "☵", "site", picked === "myra");
  }
}
function draw() {
  const w = innerWidth,
    h = innerHeight,
    z = cam.z;
  const cx = w / 2,
    cy = h / 2;
  cam.x = clamp(cam.x, 0, 2400);
  cam.y = clamp(cam.y, 0, 1500);
  chart.setAttribute("viewBox", `${cam.x - cx / z} ${cam.y - cy / z} ${w / z} ${h / z}`);
  const level = z < homeScale() * 1.47 ? "world" : z < detailScale() ? "acts" : "sites";
  world.dataset.level = level;
  if (layer !== level) {
    layer = level;
    updateMarkers(level);
    document
      .querySelectorAll(".atlasbar button")
      .forEach((el, i) =>
        el.setAttribute("aria-pressed", String(i === ["world", "acts", "sites"].indexOf(level))),
      );
  }
  detail.style.opacity = clamp((z / detailScale() - 0.85) * 3, 0, 0.92);
  for (const el of markers.children) {
    const x = cx + (Number(el.dataset.x) - cam.x) * z,
      y = cy + (Number(el.dataset.y) - cam.y) * z;
    const off =
      x < -85 ||
      y < -45 ||
      x > w + 85 ||
      y > h + 45 ||
      (level !== "world" && h > 650 && (small() ? y < 193 || y > h - 238 : y < 78 || y > h - 138));
    el.style.display = off ? "none" : "grid";
    if (off) continue;
    el.tabIndex = x < 0 || x > w || y < 0 || y > h ? -1 : 0;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.classList.toggle(
      "compact",
      level === "sites" && z < 2.75 && !(el.dataset.key === picked || el.dataset.key.startsWith("ch01")),
    );
  }
  const r = nearest();
  document.querySelector(".readout").textContent =
    (level === "world"
      ? "Vier Akte · zwölf Regionen"
      : "Akt " + ["I", "II", "III", "IV"][r.act - 1] + " · " + r.name) +
    " · " +
    discovered.size +
    "/12 erkundet";
}
function schedule() {
  if (!paintFrame)
    paintFrame = requestAnimationFrame(() => {
      paintFrame = 0;
      draw();
    });
  clearTimeout(timer);
  timer = setTimeout(() => {
    gameStore.capture();
    const r = nearest();
    if (view === "map" && cam.z >= detailScale() && Math.hypot(cam.x - r.x, cam.y - r.y) < 180) {
      revealRegion(r);
      draw();
    }
  }, 400);
}
function stopFlight() {
  cancelAnimationFrame(animation);
  clearTimeout(timer);
}
function fly(x, y, z, arrive) {
  stopFlight();
  const start = { ...cam },
    t0 = performance.now(),
    duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 640;
  function move(t) {
    const f = duration ? clamp((t - t0) / duration, 0, 1) : 1,
      k = f * f * (3 - 2 * f);
    cam.x = start.x + (x - start.x) * k;
    cam.y = start.y + (y - start.y) * k;
    cam.z = start.z * Math.pow(z / start.z, k);
    draw();
    if (f < 1) animation = requestAnimationFrame(move);
    else {
      arrive?.();
      gameStore.capture();
    }
  }
  animation = requestAnimationFrame(move);
}
function zoomAt(x, y, z, dx = 0, dy = 0) {
  stopFlight();
  z = clamp(z, homeScale(), maximum());
  cam.x += (x - innerWidth / 2) / cam.z - (x + dx - innerWidth / 2) / z;
  cam.y += (y - innerHeight / 2) / cam.z - (y + dy - innerHeight / 2) / z;
  cam.z = z;
  schedule();
}
function clearCard() {
  const box = document.querySelector(".sail");
  if (box) {
    box.remove();
    markers.querySelector("[aria-current]")?.focus({ preventScroll: true });
  }
}
function overview() {
  clearCard();
  fly(1200, 750, homeScale());
}
function toAct(i) {
  clearCard();
  const group = regions.filter((r) => r.act === i + 1);
  selectedChapter = group[0].id;
  layer = "";
  fly(...actPoints[i], actScale());
}
function toRegion(id, instant = false) {
  const r = regions.find((r) => r.id === id),
    first = units.find((u) => u.id.startsWith(id));
  clearCard();
  selectedChapter = id;
  picked = first.id;
  layer = "";
  const z = Math.max(detailScale() + 0.2, regionScale(), small() ? 3.3 : 3.1);
  const x = small() ? first.x : r.x,
    y = small() ? first.y + 28 : r.y;
  const arrive = () => {
    revealRegion(r);
    draw();
  };
  if (instant) {
    stopFlight();
    Object.assign(cam, { x, y, z });
    arrive();
  } else fly(x, y, z, arrive);
}
function focusUnit(id) {
  const u = unitById.get(id);
  picked = id;
  selectedChapter = chapterOf(u).id;
  layer = "";
  const z = Math.max(regionScale(), 3.4, detailScale() + 0.1);
  Object.assign(cam, { x: u.x, y: u.y, z });
  revealRegion(chapterOf(u));
}
function travel(id) {
  stopFlight();
  focusUnit(id);
  destination = id;
  if (id === "ch01-l01") visit(1);
  else if (available(unitById.get(id))) {
    rememberPlace(id);
    openView("lesson");
  } else {
    openView("map");
    showUnit(id);
  }
}
function showUnit(id) {
  const u = unitById.get(id),
    r = chapterOf(u),
    cross = unitById.get(u.cross);
  const extra = units.find((e) => e.path === "Extra " + id);
  const next = u.path.startsWith("Extra") ? unitById.get(u.path.slice(6)) : route[route.indexOf(u) + 1];
  clearCard();
  picked = id;
  selectedChapter = r.id;
  layer = "";
  revealRegion(r);
  draw();
  const box = document.createElement("section");
  box.className = "sail";
  box.innerHTML = `<button class="dismiss" aria-label="Schließen" onclick="clearCard()">×</button><div class="kicker">${id} · ${u.status} · ${questXP.quest(u).label}</div><strong>${u.place}</strong><p>${u.title}</p>
 ${id === "ch01-l03" ? `<button class="journey" onclick="openView('practice')">Palästra · Lernkarten üben →</button>` : ""}
 ${available(u) ? `<button class="journey" onclick="travel('${id}')">Lektion öffnen →</button>` : ""}
 ${next ? `<button onclick="follow('${next.id}')">${u.path.startsWith("Extra") ? "Zurück" : "Weiter"} · ${next.place}</button>` : ""}
 ${extra ? `<button onclick="follow('${extra.id}')">Extra · ${extra.place}</button>` : ""}
 <button onclick="follow('${cross.id}')">Quer · ${cross.place} ↗</button>`;
  document.querySelector("#hud").append(box);
  box.querySelector("button").focus({ preventScroll: true });
}
function follow(id) {
  const u = unitById.get(id);
  clearCard();
  fly(u.x, u.y, Math.max(cam.z, 3.35), () => showUnit(id));
}
world.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    zoomAt(
      e.clientX,
      e.clientY,
      cam.z * Math.exp(-clamp(e.deltaY * (e.deltaMode ? 20 : 1), -320, 320) * 0.002),
    );
  },
  { passive: false },
);
const fingers = new Map();
let drag = false,
  dragStart;
world.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  stopFlight();
  if (!fingers.size) {
    drag = false;
    dragStart = [e.clientX, e.clientY];
  }
  fingers.set(e.pointerId, [e.clientX, e.clientY]);
  if (fingers.size > 1) drag = true;
  world.setPointerCapture(e.pointerId);
});
function gesture() {
  const [a, b] = [...fingers.values()];
  return b
    ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]))]
    : [...a, 1];
}
world.addEventListener("pointermove", (e) => {
  if (!fingers.has(e.pointerId)) return;
  if (!drag && Math.hypot(e.clientX - dragStart[0], e.clientY - dragStart[1]) < 5) return;
  drag = true;
  const [x, y, d] = gesture();
  fingers.set(e.pointerId, [e.clientX, e.clientY]);
  const [a, b, c] = gesture();
  zoomAt(x, y, (cam.z * c) / d, a - x, b - y);
});
function activate(key) {
  if (!key) {
    clearCard();
    return;
  }
  if (key.startsWith("act")) toAct(Number(key.slice(-1)));
  else if (key === "oracle") {
    picked = key;
    layer = "";
    openView("oracle");
  } else if (key === "arena") {
    picked = key;
    layer = "";
    openView("arena");
  } else if (key === "probe") {
    picked = "probe";
    layer = "";
    openView("anatomy");
  } else if (key === "myra") {
    picked = "myra";
    visit(0);
  } else if (key.length === 4) toRegion(key);
  else showUnit(key);
}
world.addEventListener("pointerup", (e) => {
  if (!fingers.delete(e.pointerId)) return;
  if (!drag) activate(document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-key]")?.dataset.key);
});
world.addEventListener("pointercancel", (e) => fingers.delete(e.pointerId));
world.addEventListener("click", (e) => {
  if (e.detail === 0) activate(e.target.closest("[data-key]")?.dataset.key);
});
addEventListener("resize", () => {
  if (chart) {
    cam.z = Math.max(cam.z, homeScale());
    schedule();
  }
});
addEventListener("keydown", (e) => {
  if (document.querySelector("dialog[open]")) return;
  if (e.key === "Escape") {
    if (view !== "map") back();
    else clearCard();
    return;
  }
  if (view !== "map") return;
  const shift = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
  if (shift || ["+", "-", "="].includes(e.key)) {
    e.preventDefault();
    zoomAt(
      innerWidth / 2,
      innerHeight / 2,
      cam.z * (shift ? 1 : e.key === "-" ? 0.76 : 1.32),
      ...(shift || []),
    );
  }
});

function city() {
  if (!chart) mountChart();
  const hud = document.querySelector("#hud");
  hud.innerHTML = `${player()}
 <button class="event" onclick="openView('week')"><i>✦</i><div><small>Wochenquest · ${week} ${records[week] ? "✓" : ""}</small>${parseInt(week.slice(-2)) % 2 ? "Post von der Laufbahn" : "Botschaft vom Forum"}</div></button>
 <nav class="atlasbar" aria-label="Kartenebenen"><button onclick="overview()">Welt</button><button onclick="toAct(nearest().act-1)">Akte</button><button onclick="toRegion(nearest().id)">Region</button><button onclick="toRegion('ch01')">Hafen</button></nav>
 <div class="zoom">${questXP.badge()}<button aria-label="Vergrößern" onclick="zoomAt(innerWidth/2,innerHeight/2,cam.z*1.35)">+</button><button aria-label="Verkleinern" onclick="zoomAt(innerWidth/2,innerHeight/2,cam.z/1.35)">−</button></div>
 <div class="readout"></div>
 <button class="voice" onclick="resumeJourney()"><img alt="" src="${art("myra")}"><div><small>Myra · Akt I</small>${journeyLabel()} →</div></button>
 <nav class="dock">${["Atlas", "Talente", 'Logbuch<span class="long"> · ' + (done.size + Object.keys(records).length) + "</span>", "Quellen"].map((t, i) => `<button onclick="openView('${["places", "talents", "book", "sources"][i]}')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[i]}"/></svg>${t}</button>`).join("")}
 <span class="gearDock">
 <button class="pouch" onclick="openView('inventory')" aria-label="Beutel und Ausrüstung · ${loot().gold} Gold">${relicIcon("pouch")}<span>Beutel<span class="long"> · ${loot().gold} G</span></span></button>
 <button class="heroEdit" onclick="profile()" aria-label="Charakter gestalten">${avatarPortrait(hero)}<span>Figur</span></button>
 <button class="sunrise" aria-label="Freiwillige Tagesquest" onclick="openView('daily')">${sunMark}<span>Tag<span class="long">esquest</span>${daily.complete() ? " ✓" : ""}</span></button>
 </span></nav>`;
  layer = "";
  draw();
}
function wayfinder() {
  const list = units.filter((u) => u.id.startsWith(selectedChapter)),
    r = chapterOf(list[0]);
  return `<nav class="wayfinder"><div class="kicker">Direktreise · frei durch den Nebel</div><h1>Lernatlas</h1>
 <button onclick="resumeJourney()"><b>✦</b><span><small>Myra · Akt I</small>${journeyLabel()} →</span></button>
 ${oracle.link()}
 ${field.directory()}
 <button onclick="openView('daily')"><b>${sunMark}</b><span><small>Freiwillig · Einmal am Tag</small>Tagesquest</span></button>
 <button onclick="openView('inventory')"><b>◈</b><span><small>Beutel und Gold</small>Ausrüstung</span></button>
 <button onclick="openView('practice')"><b>▤</b><span><small>Palästra · Freies Üben</small>Deine Lernkarten</span></button>
 <button onclick="openView('arena')"><b>Ω</b><span><small>Kolosseum · Spielprüfungen</small>Mini-Prüfung und epische Quest</span></button>
 <button onclick="openView('anatomy')"><b>✧</b><span><small>Modellprobe · außerhalb des Lehrplans</small>Schulterblatt in Bewegung</span></button>
 <label class="kicker" for="chapter">12 Kapitel · 81 Einheiten · 12 Extras</label>
 <select id="chapter" onchange="selectedChapter=this.value;render();document.querySelector('#chapter').focus()">${acts
   .map(
     (name, i) =>
       `<optgroup label="Akt ${i + 1} · ${name}">${regions
         .filter((r) => r.act === i + 1)
         .map(
           (r) =>
             `<option value="${r.id}" ${r.id === selectedChapter ? "selected" : ""}>${r.id} · ${r.name}</option>`,
         )
         .join("")}</optgroup>`,
   )
   .join("")}</select>
 <button onclick="openView('map');toRegion('${r.id}')"><b>↗</b><span><small>Akt ${r.act} · Zur Region</small>${r.title}</span></button>
 <p>Erkundung und Lernfortschritt werden getrennt gespeichert. <a href="/lesen">Bibliothek und Quellen ↗</a></p>
 ${list.map((u) => `<button onclick="travel('${u.id}')"><b>${available(u) ? "◆" : u.path.startsWith("Extra") ? "✦" : "·"}</b><span><small>${u.id} · ${u.path} · ${u.status}</small>${u.place} · ${u.title}</span></button>`).join("")}</nav>`;
}
function sectionLinks() {
  return `<nav class="parts" aria-label="Szenen der ersten Lektion">${["Hafen", "Laufvergleich", "Einordnung", "Kraftfall", "Merksatz"].map((t, i) => `<button ${i === current ? 'aria-current="page"' : ""} onclick="visit(${i})">${t}</button>`).join("")}</nav>`;
}
function extended() {
  const u = unitById.get(destination);
  return `<div class="stage"><aside class="courier"><div class="speech"><div class="kicker">${u.place}</div><p class="scene">${u.title}</p></div><div class="localtools"><button onclick="openView('places')">Lernatlas</button><button onclick="openView('map')">Zur Karte</button></div></aside><article class="scrollcase"><div class="kicker">${u.id} · Hafenviertel</div><h1>${u.title}</h1><div class="copy">${moreLesson(destination)}${noteForm("Meine Notiz zu „" + u.title + "“")}</div></article></div>`;
}
let metric = "both";
function setMetric(key) {
  metric = key;
  const plate = main.querySelector(".run-plate");
  const aid = plate.querySelector(".aid");
  if (aid)
    aid.textContent =
      talent === 1
        ? "Vergleichen · Beide Protokolle nebeneinander."
        : talent !== 0
          ? "Wähle eine Talenthilfe für die Laufkarten."
          : "Beobachten · " +
            (key === "time"
              ? "Die Dauer ist markiert."
              : key === "distance"
                ? "Die Distanz ist markiert."
                : "Distanz und Dauer sind markiert.");
  plate.querySelectorAll(".distance").forEach((el) => {
    const values = key === "both" ? ["10 km", "60 min"] : [key === "time" ? "60 min" : "10 km"];
    el.innerHTML = values
      .map((v) => (talent === 0 && current === 1 ? "<mark>" + v + "</mark>" : v))
      .join(" · ");
  });
  plate
    .querySelectorAll(".compareTable tr")
    .forEach(
      (row, i) =>
        (row.style.visibility =
          (i === 2 && key === "time") || (i === 3 && key === "distance") ? "hidden" : ""),
    );
  plate.querySelectorAll(".course").forEach((svg) => {
    svg.querySelectorAll(".meter").forEach((el) => el.remove());
    if (key !== "both") {
      const n = key === "time" ? 6 : 10;
      svg.insertAdjacentHTML(
        "beforeend",
        `<g class="meter"><path d="M13 58H247" stroke="${key === "time" ? "#942c19" : "#15554f"}" stroke-width="8"/>${Array.from({ length: n + 1 }, (_, i) => `<circle cx="${13 + (234 * i) / n}" cy="58" r="3" fill="#ffefbf"/>`).join("")}</g>`,
      );
    }
  });
  plate
    .querySelectorAll(".bounds")
    .forEach(
      (el) =>
        (el.innerHTML =
          key === "both"
            ? "<span>Start</span><span>Ziel</span>"
            : key === "time"
              ? "<span>0 min</span><span>60 min</span>"
              : "<span>0 km</span><span>10 km</span>"),
    );
  plate
    .querySelectorAll("[data-metric]")
    .forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.metric === key)));
  plate.querySelector(".axis").textContent =
    key === "time"
      ? "Zeitachse · Teilstriche alle 10 Minuten. Kein Tempoverlauf."
      : key === "distance"
        ? "Streckenachse · Teilstriche je Kilometer."
        : "Welche Merkmale sind dokumentiert?";
}
function diagram() {
  return visualRuns().replace(
    '<div class="runs">',
    `<div class="tools">${[
      ["both", "Beides"],
      ["distance", "Distanz"],
      ["time", "Dauer"],
    ]
      .map(
        ([key, t]) =>
          `<button data-metric="${key}" aria-pressed="${metric === key}" onclick="setMetric('${key}')">${t}</button>`,
      )
      .join(
        "",
      )}</div><small class="axis" aria-live="polite">Welche Merkmale sind dokumentiert?</small><div class="runs">`,
  );
}

const icons = [
  "M21 50Q50 15 79 50Q50 85 21 50ZM39 50a11 11 0 1 0 22 0a11 11 0 1 0-22 0M47 50h6M50 47v6",
  "M27 44a17 17 0 1 0 34 0a17 17 0 1 0-34 0M56 56l17 17M33 40h22M33 46h14M37 52h15",
  "M54 31a5 5 0 1 0 10 0a5 5 0 1 0-10 0M29 48l10-10 15 3 8 10 13-7M54 41L44 55l15 5 9 14M44 55l-8 13-14 3",
  "M30 43V30h13M57 30h13v13M30 57v13h13M57 70h13V57M39 50a11 11 0 1 0 22 0a11 11 0 1 0-22 0M46 50h8M50 46v8",
  "M34 26h32M34 74h32M37 27C37 52 63 48 63 73M63 27C63 51 37 49 37 73M40 35h20M42 67l8-5 8 5",
  "M50 25v47M32 74h36M23 35h54M31 35L20 57Q31 72 42 57ZM69 35L58 57Q69 72 80 57Z",
  "M23 61l16-30 20 30ZM40 68l18-34 20 34Z",
  "M27 58l31-31 15 15-31 31ZM35 51l7 7M43 43l4 4M51 35l7 7",
  "M25 50a25 25 0 1 0 50 0a25 25 0 1 0-50 0M50 25v50M25 50h50M50 50l18-17",
  "M19 48a17 17 0 1 0 34 0a17 17 0 1 0-34 0M47 48a17 17 0 1 0 34 0a17 17 0 1 0-34 0M48 69h6",
  "M27 74L64 36M34 67Q35 27 75 23L70 41L58 47L67 46Q56 66 34 67ZM44 73H73",
  "M24 28h52v35H49L34 74V63H24ZM42 41a8 7 0 1 1 12 6l-4 3v2M50 56v1",
  "M29 26h42v48H29ZM41 26v48M48 39h15M48 48h11M48 57h15",
  "M50 23l24 12-4 24-20 18-20-18-4-24ZM38 48l9 9 16-18",
  "M23 61l10-30h34l10 30ZM28 62v9M72 62v9M38 40h22M37 47h19M35 54h27",
];
function stars() {
  const id = selectedSkill,
    t = skills[id],
    branch = Math.floor(id / 5);
  const colors = ["#14665d", "#284e8a", "#903e28"];
  const known = (i) => learned.has(i),
    locked = (i) => skills[i].parent != null && !known(skills[i].parent);
  const count = (j) => skills.slice(j * 5, j * 5 + 5).filter((_, k) => known(j * 5 + k)).length + " / 5";
  const status = (i) =>
    known(i) ? "Aktiv" : locked(i) ? "Voraussetzung fehlt" : points ? "Verfügbar" : "Keine Punkte frei";
  const linked = skills.filter(
    (s, i) => known(i) && (s.parent === id || (s.parent != null && skills[s.parent].parent === id)),
  ).length;
  const node = (
    i,
  ) => `<button data-star="${i}" class="${i % 5 === 0 ? "root-star" : ""}" onclick="inspectSkill(${i})" aria-pressed="${i === id}" aria-label="${skills[i].name} · ${status(i)}">
 <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#efc981" stroke-linecap="round" stroke-linejoin="round">
 <circle cx="50" cy="50" r="48" stroke-width="2" fill="#061528"/><circle cx="50" cy="50" r="43" stroke="url(#treeBrass)" stroke-width="5" fill="${known(i) ? colors[Math.floor(i / 5)] : "#142436"}"/>
 <circle cx="50" cy="50" r="38" stroke-dasharray="1 5" opacity=".7"/>
 <path d="${icons[i]}" stroke="${locked(i) ? "#aab0b4" : "#fff0c1"}" stroke-width="3.3"/>
 ${i === id ? '<circle cx="50" cy="50" r="54" stroke="#ffe8a6" stroke-width="2"/><path d="M50 -13l6 9-6 7-6-7Z" fill="#ffda87"/>' : ""}
 <circle cx="83" cy="81" r="15" fill="${known(i) ? "#ffdc8d" : "#08172a"}" stroke-width="2"/>
 <path d="${known(i) ? "M75 81l5 5 10-11" : locked(i) ? "M77 80h12v8H77ZM79 79v-3a4 4 0 0 1 8 0v3" : points ? "M76 81h14M83 74v14" : "M77 81h12"}" stroke="${known(i) ? "#30200a" : "#ffe19f"}" stroke-width="3"/>
 </svg><span>${skills[i].name}</span></button>`;
  const tree = (j) => `<section class="skyTree ${branch === j ? "chosen" : ""}" style="--mist:${colors[j]}aa">
 <h2>${talents[j]} <small>${count(j)}</small></h2>
 <div class="network"><svg class="orbit" aria-hidden="true" viewBox="0 0 360 360" preserveAspectRatio="none" fill="none" stroke="#f6c372">
 <g opacity=".44"><circle cx="180" cy="174" r="143" stroke-dasharray="1 6" stroke-width="3"/><circle cx="180" cy="174" r="152"/><path d="M180 20V327M25 174H335M45 266L316 82M45 82L316 266" stroke-dasharray="2 8"/>
 <path d="M180 142l6 26 20 6-20 6-6 26-6-26-20-6 20-6Z" fill="#ffd18a"/></g>
 ${["M180 44Q90 50 90 164", "M180 44Q270 50 270 164", "M90 164V284", "M270 164V284"].map((path, k) => `<path d="${path}" stroke="#07192c" stroke-width="6"/><path d="${path}" stroke="${known(j * 5 + k + 1) ? "#ffdb87" : "#cbad79"}" stroke-width="${known(j * 5 + k + 1) ? 3 : 2}" stroke-dasharray="${known(j * 5 + k + 1) ? "none" : "4 5"}"/>`).join("")}
 </svg>${Array.from({ length: 5 }, (_, k) => node(j * 5 + k)).join("")}</div></section>`;
  return `<section class="constellations"><div class="sky">
 <svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs><linearGradient id="treeBrass" x2="0" y2="1"><stop stop-color="#fff5c3"/><stop offset=".38" stop-color="#d89c4c"/><stop offset=".62" stop-color="#f8d68b"/><stop offset="1" stop-color="#89522a"/></linearGradient></defs></svg>
 <h1>Deine Talente</h1><div class="balance">✦ ${points} von 8 ${points === 1 ? "Punkt" : "Punkte"} frei</div>
 <nav class="skyTabs" aria-label="Talentbäume">${talents.map((name, j) => `<button onclick="inspectSkill(${j * 5})" aria-pressed="${j === branch}">${name}<small>${count(j)}</small></button>`).join("")}</nav>
 <div class="skyTrees">${talents.map((_, j) => tree(j)).join("")}</div>
 <div class="legend"><span><b>✓</b> Aktiv</span><span><b>${points ? "+" : "−"}</b> ${points ? "Verfügbar" : "Keine Punkte frei"}</span><span>Schloss · Voraussetzung fehlt</span><button onclick="resetSkills()">Zurücksetzen</button></div>
 <section class="talentCard" aria-live="polite"><div>
 <small>${talents[branch]} · Stufe ${id % 5 === 0 ? 1 : id % 5 < 3 ? 2 : 3} · ${status(id)}</small>
 <h2>${t.name}</h2><p>${t.hint}</p>
 <small>${t.parent == null ? "Keine Voraussetzung" : "Voraussetzung · " + skills[t.parent].name}${linked ? " · Beim Abwählen werden auch " + (linked === 1 ? "ein abhängiges Talent" : linked + " abhängige Talente") + " zurückgegeben." : ""}</small></div>
 <div class="skillActions">${known(id) ? `<button class="invoke" onclick="useSkill(${id})">Ausrüsten &amp; nutzen →</button><button onclick="toggleSkill(${id})">Abwählen · +${linked + 1}</button>` : locked(id) ? `<button class="invoke" onclick="inspectSkill(${t.parent})">Zu „${skills[t.parent].name}“</button>` : `<button class="invoke" onclick="toggleSkill(${id})" ${points ? "" : "disabled"}>Aktivieren · 1 Punkt</button>`}</div></section></div></section>`;
}

function party() {
  if (document.querySelector("dialog.aster-party")) return;
  const people = ["Myra", "Damon", "Kleio"];
  const muted = (party.muted ??= new Set());
  const box = document.createElement("dialog");
  box.className = "aster-party";
  box.setAttribute("aria-labelledby", "ap-title");
  box.setAttribute("aria-describedby", "ap-info");
  box.innerHTML = `<div class="ap-head"><div><small>✦ Demo · Fiktive Gruppe</small><h2 id="ap-title">Sprachchat</h2></div><button type="button" aria-label="Sprachchat schließen" autofocus>×</button></div>
 ${people
   .map(
     (
       name,
     ) => `<div class="ap-row"><span class="ap-coin" aria-hidden="true">${name[0]}</span><div><b>${name}</b><span class="ap-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="ap-state"></span></div>
 <button type="button" aria-label="${name} stummschalten"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="ap-sound" d="M16 8q4 4 0 8M19 5q7 7 0 14"/><path class="ap-cut" d="m16 9 6 6m-6 0 6-6"/></svg></button></div>`,
   )
   .join("")}
 <p id="ap-info">Die Anzeige simuliert ein Gespräch. Kein Ton, kein Mikrofon, keine Verbindung. Mit dem Lautsprecher schaltest du einzelne Stimmen stumm.</p>`;
  const rows = [...box.querySelectorAll(".ap-row")];
  let speaker = 0;
  function paint() {
    rows.forEach((row, i) => {
      const quiet = muted.has(i),
        active = i === speaker && !quiet;
      row.classList.toggle("ap-speaking", active);
      row.querySelector(".ap-state").textContent = quiet ? "Stumm" : active ? "Spricht" : "Hört zu";
      const button = row.querySelector("button");
      button.setAttribute("aria-pressed", String(quiet));
      button.title = quiet ? people[i] + " wieder hören" : people[i] + " stummschalten";
    });
  }
  function advance() {
    for (let n = 0; n < people.length; n++) {
      speaker = (speaker + 1) % people.length;
      if (!muted.has(speaker)) break;
    }
    paint();
  }
  rows.forEach(
    (row, i) =>
      (row.querySelector("button").onclick = () => {
        if (muted.has(i)) muted.delete(i);
        else muted.add(i);
        if (muted.has(speaker)) advance();
        else paint();
      }),
  );
  box.querySelector(".ap-head button").onclick = () => box.close();
  box.addEventListener("keydown", (e) => {
    if (e.key === "Escape") e.stopPropagation();
  });
  if (muted.has(speaker)) advance();
  else paint();
  document.body.append(box);
  box.showModal();
  const timer = setInterval(advance, 3300);
  box.addEventListener(
    "close",
    () => {
      clearInterval(timer);
      box.remove();
    },
    { once: true },
  );
}

const skills = [
  ["Messblick", "Markiert die Messwerte auf den beiden Laufkarten."],
  ["Leselupe", "Vergrößert Schrift und Messwerte in den Lektionen."],
  ["Bewegung", "Öffnet die Modellprobe mit markierten Bezugspunkten."],
  ["Fokus", "Blendet die Kulisse beim Lesen aus und zentriert die Schriftrolle."],
  ["Zeitlupe", "Halbiert die Abspielgeschwindigkeit der Schulterprobe."],
  ["Gegenprobe", "Stellt die beiden Läufe in einer Tabelle gegenüber."],
  ["Konturen", "Zeigt die Ausgangslage am bewegten Schulterblatt."],
  ["Maßstab", "Stellt die Dauer beider Läufe auf einer gemeinsamen Zeitachse dar."],
  ["Phasen", "Springt in der Modellprobe direkt zur Mitte des Modellwegs."],
  ["Doppelblick", "Zeigt Laufgrafik und Vergleichstabelle gleichzeitig."],
  ["Satzanfänge", "Gibt dir eine Schreibhilfe für den Kraftfall."],
  ["Rückfrage", "Blendet die Leitfrage im Forum neben der Auswahl ein."],
  ["Randnotiz", "Öffnet eine kleine Notiz direkt bei der Aufgabe."],
  ["Prüfstein", "Zeigt vor dem Schreiben drei Fragen zur eigenen Erklärung."],
  ["Schreibpult", "Übernimmt eine Randnotiz als bearbeitbaren Entwurf für das Logbuch."],
].map(([name, hint], i) => ({
  name,
  hint,
  parent: i % 5 === 0 ? null : i - (i % 5) + [0, 0, 0, 1, 2][i % 5],
}));
const learned = new Set([0, 5, 10]);
let points = 5,
  selectedSkill = 0;

const equipped = [0, 5, 10];
let glow = false,
  activeHelp = -1,
  memo = "",
  slow = false;
function inspectSkill(i) {
  selectedSkill = i;
  render();
  main.querySelector('[data-star="' + i + '"]').focus({ preventScroll: true });
}
function toggleSkill(i) {
  const parent = skills[i].parent;
  if (learned.has(i)) {
    learned.delete(i);
    for (const k of skills.keys())
      if (skills[k].parent != null && !learned.has(skills[k].parent)) learned.delete(k);
  } else if (points && (parent == null || learned.has(parent))) {
    learned.add(i);
    equipped[Math.floor(i / 5)] = i;
  }
  points = 8 - learned.size;
  for (let j = 0; j < 3; j++) if (!learned.has(equipped[j])) equipped[j] = learned.has(j * 5) ? j * 5 : null;
  if (!learned.has(activeHelp)) activeHelp = -1;
  if (!learned.has(4)) slow = false;
  if (!learned.has(talent * 5)) talent = -1;
  inspectSkill(i);
}
function restoreSkills(saved) {
  learned.clear();
  for (const skill of saved.learned) learned.add(skill);
  equipped.splice(0, equipped.length, ...saved.equipped);
  points = 8 - learned.size;
}
function resetSkills() {
  learned.clear();
  equipped.fill(null);
  points = 8;
  talent = -1;
  activeHelp = -1;
  slow = false;
  inspectSkill(0);
}
function quick(j) {
  const i = equipped[j];
  if (i == null) {
    selectedSkill = j * 5;
    openView("talents");
  } else useSkill(i);
}
function useSkill(i) {
  if (!learned.has(i)) return;
  selectedSkill = i;
  activeHelp = i;
  equipped[Math.floor(i / 5)] = i;
  if ([2, 4, 6, 8].includes(i)) {
    slow = i === 4;
    openView("anatomy");
    if (i === 8) phase();
    if (i === 6) {
      const slider = main.querySelector("#bone-slider");
      slider.value = 100;
      anatomy.control(slider, "set");
    }
    return;
  }
  talent = i === 5 ? 1 : i === 10 ? 2 : i === 0 ? 0 : -1;
  metric = i === 7 ? "time" : "both";
  if (i === 14 && memo.trim() && !drafts[3]?.endsWith(memo))
    drafts[3] = [drafts[3], memo].filter(Boolean).join("\n");
  focusUnit("ch01-l01");
  visit(i === 11 ? 2 : i >= 10 ? 3 : 1);
  if (i === 14) main.querySelector("#note").focus();
}
function phase() {
  const slider = main.querySelector("#bone-slider");
  slider.value = 50;
  anatomy.control(slider, "set");
}
function boneTools() {
  const panel = main.querySelector(".bone-phases");
  panel.insertAdjacentHTML(
    "afterend",
    `<div class="kit">${learned.has(4) ? `<button aria-pressed="${slow}" onclick="setSpeed(this)">½ Zeitlupe</button>` : ""}${learned.has(8) ? '<button onclick="phase()">Zwischenbild</button>' : ""}<button onclick="openView('talents')">Talente</button></div>`,
  );
}
function setSpeed(button) {
  slow = !slow;
  button.setAttribute("aria-pressed", String(slow));
  const root = button.closest(".osteon");
  if (root.frame) {
    const play = root.querySelector(".bone-play");
    anatomy.control(play, "play");
    anatomy.control(play, "play");
  }
}
function equipLesson() {
  const article = main.querySelector("article");
  const mode = activeHelp;
  const kit = document.createElement("div");
  kit.className = "kit";
  kit.innerHTML = "<button onclick=\"openView('talents')\">✦ Talente</button>";
  if (mode >= 0)
    kit.innerHTML += `<button class="clear" onclick="activeHelp=-1;talent=-1;metric='both';render()">${skills[mode].name} ×</button>`;
  if (mode === 1) article.classList.add("zoomed");
  if (mode === 3) {
    article.parentElement.classList.add("concentrate");
    kit.insertAdjacentHTML("beforeend", `<button onclick="openView('sources')">Quellen</button>`);
  }
  if (mode === 11 && current === 2)
    kit.innerHTML +=
      '<div class="aid">Welche Aussage beschreibt nur die heutige Beobachtung? Welche geht schon darüber hinaus?</div>';
  if (mode === 13 && current === 3)
    kit.innerHTML +=
      '<div class="aid">Was ist dokumentiert? Wie wurde die Aufgabe erlebt? Was lässt sich daraus noch nicht schließen?</div>';
  if (mode === 12) {
    kit.innerHTML += `<textarea aria-label="Randnotiz" placeholder="Randnotiz für den Kraftfall …" oninput="memo=this.value">${escapeText(memo)}</textarea>${learned.has(14) ? '<button onclick="useSkill(14)">Ins Schreibpult übernehmen</button>' : ""}`;
  }
  if (mode === 9 && current === 1)
    main
      .querySelector(".runFrame")
      .insertAdjacentHTML(
        "afterend",
        `<div class="aid"><b>Doppelblick</b><table style="width:100%;text-align:left"><tr><th>Lauf</th><th>Distanz</th><th>Dauer</th></tr><tr><td>A</td><td>10 km</td><td>60 min</td></tr><tr><td>B</td><td>10 km</td><td>60 min</td></tr></table></div>`,
      );
  if (mode >= 0) article.querySelector("h1").after(kit);
  else article.querySelector(".parts").before(kit);
}

const avatarKey = "athena.asteria.character.v1";
const garments = {
  cut: ["Frisur", "Kurz", "Locken", "Knoten"],
  hair: [
    "Haarfarbe",
    ["Braun", "#4a2d24"],
    ["Schwarz", "#201923"],
    ["Kupfer", "#a74924"],
    ["Gold", "#dca152"],
    ["Silber", "#dbd5c6"],
  ],
  skin: [
    "Hautton",
    ["Sand", "#e1ae6d"],
    ["Elfenbein", "#fed1ac"],
    ["Ocker", "#be7b4a"],
    ["Bronze", "#905435"],
    ["Umbra", "#693827"],
  ],
  cloth: [
    "Gewand",
    ["Zinnober", "#af4225"],
    ["Jade", "#218274"],
    ["Indigo", "#4760ac"],
    ["Purpur", "#943f70"],
    ["Leinen", "#ffe2a7"],
  ],
};
const hero = { name: "Alexis", cut: 0, hair: 0, skin: 0, cloth: 0 };
let portraitSaved = true;
try {
  const data = JSON.parse(gameStore.getItem(avatarKey) || "{}");
  if (typeof data.name === "string" && data.name.trim()) hero.name = data.name.trim().slice(0, 22);
  for (const key of Object.keys(garments))
    if (Number.isInteger(data[key]) && data[key] >= 0 && data[key] < garments[key].length - 1)
      hero[key] = data[key];
} catch {
  portraitSaved = false;
}
function avatarPortrait(look) {
  const id = ["short", "curls", "bun"][look.cut];
  return `<img class="portrait" width="200" height="200" alt="" src="${illustrations[id]}" onload="shadePortrait(this)">`;
}
// Purple hair and turquoise cloth are distinct dye channels in the painted originals.
function shadePortrait(img) {
  img.onload = null;
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = 200;
  const ctx = sheet.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const pixels = ctx.getImageData(0, 0, 200, 200),
    p = pixels.data;
  const dye = (k) =>
    garments[k][1 + hero[k]][1]
      .slice(1)
      .match(/../g)
      .map((v) => parseInt(v, 16));
  const cloth = dye("cloth"),
    hair = dye("hair");
  const skin = [
    [1.07, 1.19, 1.25],
    [1.2, 1.42, 1.53],
    [0.94, 0.97, 0.94],
    [0.76, 0.74, 0.72],
    [0.58, 0.53, 0.54],
  ][hero.skin];
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i],
      g = p[i + 1],
      b = p[i + 2];
    if (!p[i + 3]) continue;
    const purple = b > g + 2 && r > g && b > r * 0.75;
    if (purple || (g > r && b > r)) {
      const target = purple ? hair : cloth;
      const lum = (r * 0.28 + g * 0.47 + b * 0.25) / (purple ? 65 : 118);
      for (let j = 0; j < 3; j++) {
        const c = target[j];
        p[i + j] = lum < 1 ? c * lum : c + (255 - c) * (lum - 1) * (purple ? 0.43 : 0.82);
      }
    } else if (r > g && g >= b && g - b < (r - g) * 1.32) {
      for (let j = 0; j < 3; j++) p[i + j] *= skin[j];
    }
  }
  ctx.putImageData(pixels, 0, 0);
  img.src = sheet.toDataURL();
}
const energy = (() => {
  const key = "athena.asteria.energy.v1",
    interval = 300000;
  let state = { value: 100, at: Date.now() };
  function read() {
    try {
      const stored = JSON.parse(gameStore.getItem(key));
      if (stored && Number.isFinite(stored.at) && Number.isFinite(stored.value)) state = stored;
    } catch {
      /* Keep the initial energy value. */
    }
    const now = Date.now(),
      ticks = Math.max(0, Math.floor((now - state.at) / interval));
    state.value = clamp(state.value + ticks * 10, 0, 100);
    state.at = state.value === 100 ? now : state.at + ticks * interval;
    return state.value;
  }
  function meter() {
    const n = read();
    return `<span class="energy" style="--power:${n}%">Lernenergie ${n}</span>`;
  }
  function refresh() {
    for (const el of document.querySelectorAll(".energy")) el.outerHTML = meter();
  }
  function spend() {
    const before = read();
    state.value = Math.max(0, before - 10);
    gameStore.setItem(key, JSON.stringify(state));
    refresh();
  }
  setInterval(refresh, 15000);
  return { meter, spend };
})();

function player() {
  return `<button class="player" title="Spielfigur und Lernenergie" onclick="profile()">
 ${avatarPortrait(hero)}
 <span class="identity"><small>Asteria · Spielfigur</small><span class="persona">${escapeText(hero.name)}</span>${energy.meter()}</span></button>
 <button class="talk" title="Sprachchat · Demo" aria-label="Sprachchat · Demo" onclick="party()"><i>▂▅▇</i> Sprachchat · Demo</button>
 <nav class="bar" aria-label="Schnellleiste">${equipped.map((id, j) => `<button onclick="quick(${j})" title="${talents[j]} · ${id == null ? "Talent wählen" : skills[id].hint}"><kbd>${j + 1}</kbd><b><svg aria-hidden="true" width="100%" viewBox="11 11 78 78"><path d="${icons[id ?? j * 5]}" stroke="currentColor" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></b><span>${id == null ? "Wählen" : skills[id].name}</span></button>`).join("")}
 <button class="orb" aria-pressed="${glow}" title="Nebel vorübergehend lichten" onclick="orb(this)"><b>✧</b><span>${glow ? "Nebel" : "Licht"}</span></button></nav>`;
}

function profile() {
  clearCard();
  const box = document.createElement("dialog");
  box.className = "effigy";
  box.setAttribute("aria-labelledby", "effigy-title");
  box.innerHTML = `<header><h2 id="effigy-title">Deine Spielfigur</h2><button aria-label="Schließen" onclick="this.closest('dialog').close()">×</button></header>
 <div class="likeness"><div class="cameo"></div><div><label>Name in Asteria<input maxlength="22" placeholder="Alexis" autocomplete="off"></label></div></div>
 ${Object.entries(garments)
   .map(
     ([key, [label, ...list]]) =>
       `<div class="palette" role="group" aria-label="${label}"><span>${label}</span>${list.map((choice, i) => `<button data-look="${key}" data-option="${i}" ${key === "cut" ? "" : `class="dye" style="--dye:${choice[1]}" aria-label="${choice[0]}" title="${choice[0]}"`}>${key === "cut" ? choice : ""}</button>`).join("")}</div>`,
   )
   .join("")}
 <p>${discovered.size} von 12 Regionen erkundet · ${points} Talentpunkte frei</p>
 ${energy.meter()}<p>Je neu gelöster Ortsaufgabe, erfolgreicher Prüfung oder gelöster Tagesquest verbrauchst du 10 Lernenergie. Alle 5 Minuten kommen 10 zurück, auch offline. Fehler und freies Üben kosten nichts. Bei 0 kannst du weiterspielen.</p>
 <p>Reiner Spielwert · keine Gesundheitsmessung. Die Lichtkugel lichtet den Nebel vorübergehend.</p>
 <p role="status" class="saveState"></p><footer><button onclick="this.closest('dialog').close();openView('inventory')">Beutel</button><button class="skillsLink">Talente verteilen</button><button class="apply" onclick="this.closest('dialog').close()">Fertig</button></footer>`;
  const name = box.querySelector("input"),
    hud = document.querySelector("#hud .player");
  name.value = hero.name;
  function paint() {
    box.querySelector(".cameo").innerHTML = avatarPortrait(hero);
    for (const btn of box.querySelectorAll("[data-look]")) {
      const active = hero[btn.dataset.look] === Number(btn.dataset.option);
      btn.setAttribute("aria-pressed", String(active));
      if (btn.classList.contains("dye")) btn.textContent = active ? "✓" : "";
    }
    box.querySelector(".saveState").textContent = portraitSaved
      ? "Deine Figur gehört zum lokalen Spielstand."
      : "Speichern nicht möglich. Die Figur bleibt bis zum Neuladen erhalten.";
  }
  function update() {
    try {
      gameStore.setItem(avatarKey, JSON.stringify(hero));
      portraitSaved = true;
    } catch {
      portraitSaved = false;
    }
    hud.querySelector(".persona").textContent = hero.name;
    document.querySelectorAll("#hud .portrait").forEach((el) => (el.outerHTML = avatarPortrait(hero)));
    paint();
  }
  box.addEventListener("click", (event) => {
    const button = event.target.closest("[data-look]");
    if (!button) return;
    hero[button.dataset.look] = Number(button.dataset.option);
    update();
  });
  name.oninput = () => {
    hero.name = name.value.trim() || "Alexis";
    update();
  };
  name.onblur = () => {
    name.value = hero.name;
  };
  box.querySelector(".skillsLink").onclick = () => {
    box.close();
    openView("talents");
  };
  box.onclose = () => box.remove();
  document.body.append(box);
  paint();
  box.showModal();
}
function orb(el) {
  glow = !glow;
  world.classList.toggle("orblight", glow);
  el.setAttribute("aria-pressed", String(glow));
  el.querySelector("span").textContent = glow ? "Nebel" : "Licht";
  el.title = glow ? "Nebel wieder einblenden" : "Nebel vorübergehend lichten";
}
addEventListener("keydown", (e) => {
  if (
    view === "map" &&
    !e.repeat &&
    !e.altKey &&
    !e.ctrlKey &&
    !e.metaKey &&
    !document.querySelector("dialog[open]") &&
    ["1", "2", "3"].includes(e.key)
  )
    quick(Number(e.key) - 1);
});

let journalPage = 0,
  sourcePage = 0;
function journal() {
  const src = view === "sources";
  const pages = src
    ? refs.map((ref, i) => ({
        name: ref.split("]")[0] + "]",
        title: "Quelle " + (i + 1),
        copy: `<p>${escapeText(ref)}</p><p>Pilotentwurf 0.2.0 · Keine unabhängige Fachfreigabe. Die Rahmengeschichte ist fiktiv.</p>`,
        place: current,
      }))
    : [
        ...Array.from(done, (i) => ({
          name: places[i] || unitById.get(i).place,
          title: story[i]?.title || unitById.get(i).title,
          place: i,
          copy:
            (notes[i]
              ? `<div class="jr-small">Meine Notiz</div><p class="jr-note">${escapeText(notes[i])}</p>`
              : "") +
            (insights[i]
              ? `<div class="jr-small">${i === 3 ? "Meine Antwort" : "Rückmeldung"}</div><p>${escapeText(insights[i])}</p>`
              : ""),
        })),
        ...Object.keys(records).map((w) => ({
          name: "Woche " + escapeText(w),
          title: "Wochenquest",
          copy: `<p>${escapeText(records[w])}</p>`,
        })),
      ];
  const n = pages.length,
    index = Math.max(0, Math.min(src ? sourcePage : journalPage, n - 1)),
    entry = pages[index];
  const target = entry?.place ?? current;
  const go =
    entry && entry.place == null
      ? "openView('week')"
      : typeof target === "string"
        ? "travel('" + target + "')"
        : "visit(" + target + ")";
  const turn = (i) => `${src ? "sourcePage" : "journalPage"}=${i};render()`;
  return `<div class="folio">
 <nav class="jr-tabs" aria-label="Register"><button aria-pressed="${!src}" onclick="openView('book')">Logbuch</button><button aria-pressed="${src}" onclick="openView('sources')">Quellen</button></nav>
 <section class="leaf left"><div class="jr-heading">✦ &nbsp; Asteria &nbsp; ✦</div><div class="jr-scroll">
 <h1>${src ? "Quellen" : "Mein Logbuch"}</h1><img class="jr-art" alt="" src="${art("map")}">
 <nav class="jr-list" aria-label="Verzeichnis">${pages.map((item, i) => `<button onclick="${turn(i)}" ${index === i ? 'aria-current="page"' : ""}><b>${String(i + 1).padStart(2, "0")}</b>${item.name}<span>›</span></button>`).join("") || '<p style="text-align:center"><i>Noch keine Einträge</i></p>'}</nav></div>
 <div class="jr-bottom">${src ? "Lektion 01 · Quellenverzeichnis" : "Hafenviertel · Persönliche Einträge"}</div></section>
 <section class="leaf right"><div class="jr-heading">${entry?.name || "Mein Logbuch"}<span>✦</span>${src ? "Lektion 01" : "Asteria"}</div>
 ${n > 1 ? `<select class="jr-select" aria-label="Eintrag auswählen" onchange="${turn("Number(this.value)")}">${pages.map((e, i) => `<option value="${i}" ${index === i ? "selected" : ""}>${i + 1} · ${e.name}</option>`).join("")}</select>` : ""}
 <div class="jr-scroll" aria-live="polite">
 ${entry ? `<h2>${entry.title}</h2>${entry.copy}` : `<img class="jr-empty" src="${art("myra")}" alt="Myra"><h2>Deine erste Seite</h2><p>Besuche einen Ort und trage dort eine Notiz ein. Auch der Laufvergleich, die richtige Einordnung und die Selbstprüfung füllen dein Logbuch.</p>`}
 ${!src ? '<p style="font:italic 15px Georgia">Im persönlichen Spielstand.</p>' : '<p><a href="/lesen">Alle Lektionen und Quellen ↗</a></p>'}
 <button class="jr-visit" onclick="${go}">${entry && entry.place == null ? "Zur Wochenquest" : "Zum Ort · " + (places[target] || unitById.get(target).place)} ↗</button></div>
 <div class="jr-bottom"><button aria-label="Vorige Seite" ${index === 0 ? "disabled" : ""} onclick="${turn(index - 1)}">←</button><span>${n ? "Blatt " + (index + 1) + " von " + n : "Leeres Logbuch"}</span><button aria-label="Nächste Seite" ${index >= n - 1 ? "disabled" : ""} onclick="${turn(index + 1)}">→</button></div>
 </section></div>`;
}

let week = calendarWeek(),
  talent = 0;
const insights = {},
  records = {},
  attempts = {},
  talents = ["Beobachten", "Vergleichen", "Begründen"];
function support() {
  const modes = (current === 1 ? [0, 1] : current === 3 ? [2] : []).filter((i) => learned.has(5 * i));
  if (!modes.length) return "";
  return `<div class="aidDock"><strong>Talenthilfe</strong>${modes.map((i) => `<button aria-pressed="${talent === i}" data-aid="${i}" onclick="switchAid(${i})">${talents[i]}</button>`).join("")}</div>`;
}
function switchAid(id) {
  talent = talent === id ? -1 : id;
  main
    .querySelectorAll("[data-aid]")
    .forEach((el) => el.setAttribute("aria-pressed", String(+el.dataset.aid === talent)));
  if (current === 3) {
    main.querySelector(".stems").hidden = talent !== 2;
    return;
  }
  const plate = main.querySelector(".run-plate");
  plate.classList.toggle("compare", talent === 1);
  setMetric(metric);
}
function applyTalent() {
  if ((current === 0 || current === 1) && main.querySelector("[data-metric]")) setMetric(metric);
  if (current === 1) {
    const box = main.querySelector(".runs");
    const frame = document.createElement("div");
    frame.className = "runFrame";
    box.before(frame);
    frame.append(box);
    frame.insertAdjacentHTML("beforebegin", '<div class="aid" aria-live="polite"></div>');
    frame.insertAdjacentHTML(
      "beforeend",
      `<div class="compareTable"><table style="width:100%;text-align:left"><tr><th>Merkmal</th><th>Lauf A</th><th>Lauf B</th></tr><tr><td>Strecke</td><td>flach</td><td>flach</td></tr><tr><td>Distanz</td><td>10 km</td><td>10 km</td></tr><tr><td>Dauer</td><td>60 min</td><td>60 min</td></tr>${shown[2] ? "<tr><td>Erleben</td><td>" + runs[6] + "</td><td>" + runs[7] + "</td></tr>" : ""}</table></div>`,
    );
    frame.closest(".run-plate").classList.toggle("compare", talent === 1);
    setMetric(metric);
  }
  if (current === 3)
    main
      .querySelector("textarea")
      .insertAdjacentHTML(
        "beforebegin",
        '<div class="aid stems" ' +
          (talent === 2 ? "" : "hidden") +
          "><b>Begründen</b><br>Im Protokoll steht …<br>Beobachtet wurde …<br>Offen bleibt …</div>",
      );
}

function visualRuns() {
  const course = `<svg class="course" viewBox="0 0 260 72" aria-hidden="true">
 <path fill="#f3d9a1" d="M0 49Q30 16 73 38Q119 0 180 33Q218 13 260 42V59H0Z"/>
 <path fill="#b9bb74" d="M0 47Q35 28 72 46T150 44Q220 29 260 44V59H0Z"/>
 <g fill="#356459"><path d="M38 57Q27 35 38 9Q48 31 38 57M48 57Q40 42 48 22Q56 42 48 57M204 57Q191 39 204 8Q217 39 204 57M217 57Q209 41 217 25Q225 41 217 57"/></g>
 <path fill="#efd5a1" stroke="#815432" stroke-width="1.5" d="M91 55V31H169V55H163V43a9 9 0 0 0-18 0v12h-6V43a9 9 0 0 0-18 0v12h-6V43a9 9 0 0 0-18 0v12Z"/>
 <path d="M88 30H172" stroke="#ae4627" stroke-width="4"/>
 <path d="M13 57V21M247 57V21" fill="none" stroke="#402e1e" stroke-width="2.8"/>
 <path d="M14 21l17 6-17 6M246 21l-17 6 17 6" fill="#993616"/>
 <path d="M13 58H247" stroke="#18584e" stroke-width="6"/>
 <path d="M36.4 54v8m23.4-8v8m23.4-8v8m23.4-8v8m23.4-8v8m23.4-8v8m23.4-8v8m23.4-8v8m23.4-8v8" stroke="#fff1c8" stroke-width="1.7"/>
 <g fill="#ffefbf" stroke="#15554f" stroke-width="3"><circle cx="13" cy="58" r="6"/><circle cx="247" cy="58" r="6"/></g></svg>`;
  return `<div class="run-plate"><span class="run-note">Fiktives Beispiel · Ausschnitt aus dem Laufprotokoll</span>
 <div class="runs">${["A", "B"].map((l, i) => `<div><b>Lauf ${l}</b>${course}<div class="bounds"><span>Start</span><span>Ziel</span></div><div class="distance">10 km · 60 min</div>Flache Strecke${shown[2] ? '<div class="experience"><span>Erleben</span>' + runs[i + 6] + "</div>" : ""}</div>`).join("")}</div>
 ${shown[2] ? `<div class="contrast"><div><i aria-hidden="true">=</i><div><strong>Äußere Belastung · Distanz und Dauer</strong>Distanz und Dauer stimmen im Protokoll überein. Sie zeigen einen Ausschnitt der Aufgabe.</div></div><div><i aria-hidden="true">≠</i><div><strong>Innere Beanspruchung · Erleben</strong>Das berichtete Erleben unterscheidet sich. Es zeigt einen Aspekt der individuellen Reaktion.</div></div><small>Die Ursache bleibt offen. Zur Unterscheidung von Aufgabe und Reaktion siehe [S05].</small></div>` : ""}</div>`;
}

const moreLesson = (() => {
  const escapeText = (value) =>
    value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const lessons = {
      "ch01-l02": {
        blocks:
          '<h2>Besser — worin?</h2><p><strong>Fiktives Beispiel.</strong> Eine Person verbessert ihr Ergebnis in einem festgelegten Krafttest. Ihr Urteil steht sofort fest: „Dann sind meine Muskeln genau entsprechend gewachsen.“ Das klingt ordentlich messbar. Leider hat die Zahl nur den Beruf gewechselt, ohne sich zu bewerben.</p><p>Eine <strong>Zielgröße</strong> ist die Veränderung, über die du etwas wissen möchtest. Ein Test liefert dazu eine Beobachtung, wenn seine Aufgabe zur Frage passt. Fragst du nach der Leistung in einem bestimmten Krafttest, ist dessen Ergebnis naheliegend. Fragst du nach Muskelwachstum, brauchst du eine passende Beobachtung der Muskelgröße. Kraftleistung und Muskelgröße können zusammenhängen; sie sind trotzdem nicht dieselbe Zielgröße. <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S34, S35\')">[S34, S35]</button></p><h2>Testwert und Wachstum</h2><p>Ein besserer Kraftwert zeigt zunächst: Die Person löste die festgelegte Testaufgabe besser. Kraftzuwächse können sowohl mit morphologischen Veränderungen — Veränderungen der Muskelstruktur und -größe — als auch mit Veränderungen der nervalen Ansteuerung zusammenhängen. Der Krafttest teilt diese Beiträge nicht automatisch auf und misst Muskelwachstum nicht direkt. <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S32, S35\')">[S32, S35]</button></p><p>Auch „Kraft“ ist ohne Testbeschreibung noch unscharf. Dynamische und isometrische Krafttests können unterschiedliche Aspekte erfassen. Deshalb gehört zur Zielgröße immer die Frage: <strong>Woran würde ich genau diese Veränderung erkennen?</strong> <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S34\')">[S34]</button></p><h2>Drei passende Teile</h2><p>Verbinde beim Beurteilen drei Teile:</p><ol><li><strong>Ziel:</strong> Welche Veränderung interessiert mich?</li><li><strong>Aufgabe:</strong> Was wird im Training oder Test tatsächlich verlangt?</li><li><strong>Beobachtung:</strong> Welcher Wert oder welche Beschreibung passt zur Zielgröße?</li></ol><p>Das ist eine Denkstruktur, keine Wirkungsgarantie. Der ACSM-Position-Stand behandelt Kraft und Hypertrophie deshalb als unterscheidbare Zielgrößen; er liefert keinen einzelnen optimalen Plan für jede Person. <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S04\')">[S04]</button></p>@@<h2>Merksatz</h2><p><strong>Ein Messwert beantwortet nur die Frage, zu der er passt: Ein Krafttest misst Kraftleistung, nicht direkt Muskelwachstum.</strong></p><details><summary>Vertiefung: Passend heißt nicht perfekt</summary><p>Eine passendere Zielgröße macht eine Beobachtung nicht automatisch fehlerfrei. Auch bei einer klar beschriebenen Testaufgabe bleibt entscheidend, wie zuverlässig sie wiederholt werden kann und ob die Bedingungen ausreichend vergleichbar sind. <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S33, S34\')">[S33, S34]</button> Das ist kein Grund, Messungen aufzugeben. Es ist ein Grund, Methode und Aussagegrenze mitzusprechen. Die Lektion verlangt dafür keinen zusätzlichen Test und keine Bewertung deiner persönlichen Entwicklung.</p></details>',
        refs: ["S04", "S32", "S33", "S34", "S35"],
        version: "0.3.0",
        prompt:
          "Fiktiver Fall: Eine Person erzielt in einem festgelegten Krafttest einen höheren Wert und sagt: „Damit ist mein Muskelwachstum genau gemessen.“ Welche Beurteilung passt am besten?",
        source: "S32, S35",
        options: [
          "Der Kraftwert zeigt direkt und genau, wie stark die Muskeln gewachsen sind.",
          "Das Krafttestergebnis ist besser; ob und wie stark Muskeln gewachsen sind, misst dieser Test nicht direkt.",
          "Der Kraftzuwachs beweist, dass ausschließlich die nervale Ansteuerung verändert wurde.",
        ],
        feedback: [
          "Kraftleistung und Muskelgröße können zusammenhängen, sind aber verschiedene Zielgrößen.",
          "Richtig: Der Test beantwortet eine Kraftfrage; Muskelwachstum braucht eine dazu passende Beobachtung.",
          "Auch diese eindeutige Aufteilung der Anpassungsbeiträge liefert der Krafttest nicht.",
        ],
      },
      "ch01-l05": {
        blocks:
          '<h2>Die tägliche Siegerehrung</h2><p><strong>Fiktives Beispiel.</strong> Ein Trainingsprotokoll zeigt über mehrere Wochen eine weiterentwickelte Aufgabe. An einem einzelnen Testtag liegt der Wert unter dem vorherigen. Das Urteil folgt prompt: „Keine Bestleistung, keine Progression.“ Der Lorbeerkranz bleibt vorsichtshalber im Schrank.</p><p>In diesem Kurs bezeichnet <strong>Progression</strong> die geplante Weiterentwicklung einer Trainingsanforderung über Zeit, bezogen auf ein Ziel. Das muss nicht bedeuten, dass in jeder Einheit dieselbe Zahl steigt. In einer Trainingsstudie führten sowohl eine schrittweise Veränderung der Last als auch der Wiederholungszahl zu Veränderungen mehrerer untersuchter Zielgrößen; daraus folgt aber keine universelle Methode für jede Person. <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S04, S36\')">[S04, S36]</button></p><h2>Plan, Leistung, Verlauf</h2><p>Drei Aussagen sollten getrennt bleiben. Erstens kann eine Aufgabe planmäßig weiterentwickelt worden sein. Zweitens kann ein Testwert an einem Tag höher oder niedriger ausfallen. Drittens fragst du, ob die zum Ziel passende Beobachtung über Zeit einen belastbaren Verlauf zeigt.</p><p>Ein einzelner Wert entscheidet diese dritte Frage selten allein. Selbst standardisierte Krafttests besitzen Messstreuung; konkrete Fehlergrenzen gelten nur für das jeweilige Testprotokoll und lassen sich nicht auf jede Übung übertragen. <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S33, S37\')">[S33, S37]</button></p><p>Beurteile eine Progressionsaussage deshalb mit drei Fragen:</p><ol><li>Welche Zielgröße soll sich verändern?</li><li>Welche Anforderung wurde über welchen Zeitraum weiterentwickelt?</li><li>Sind die Beobachtungen ausreichend vergleichbar, und welche Unsicherheit bleibt?</li></ol><p>So bleibt erkennbar, ob du eine geplante Änderung, eine beobachtete Leistung oder bereits eine langfristige Anpassung beurteilst.</p><p>Damit kannst du einen Verlauf sachlich beurteilen, ohne aus einem guten Tag eine Garantie oder aus einem schlechten Tag einen Rückschritt zu machen. Die Fragen erzeugen keine persönliche Belastungsempfehlung. Sie begrenzen nur, was das Protokoll hergibt.</p><details><summary>Kurzabruf: Ein Krafttestergebnis steigt. Was weißt du damit über Muskelwachstum?</summary><p>Du weißt, dass die Leistung in dieser Testaufgabe gestiegen ist. Muskelwachstum kann damit zusammenhängen, wird durch den Krafttest aber nicht direkt gemessen oder mengenmäßig bestimmt. <button type="button" style="padding:3px 6px;font:inherit;color:var(--accent)" onclick="moreLesson.refs(this,\'S32, S35\')">[S32, S35]</button></p></details>@@<h2>Merksatz</h2><p><strong>Progression beurteilst du am zielbezogenen Verlauf, nicht an der Pflicht zur täglichen Bestleistung.</strong></p><details><summary>Vertiefung: Zwei Fortschrittsaussagen</summary><p>„Die Anforderung wurde weiterentwickelt“ beschreibt eine Entscheidung im Trainingsprozess. „Die Zielgröße hat sich verbessert“ beschreibt eine beobachtete Veränderung. Beides kann gemeinsam auftreten, ist aber nicht derselbe Satz. Die erste Aussage beweist nicht automatisch den gewünschten Effekt; die zweite nennt ohne passenden Vergleich noch keine Ursache. Diese Trennung schützt vor zwei bequemen Abkürzungen: Jede Änderung zum Erfolg zu erklären oder jeden schwankenden Tageswert zum Urteil über den gesamten Verlauf zu machen.</p></details>',
        refs: ["S04", "S32", "S33", "S35", "S36", "S37"],
        version: "0.3.0",
        prompt:
          "Fiktiver Fall: Eine Trainingsanforderung wird über mehrere Wochen weiterentwickelt. Ein einzelner Testtag liegt unter dem vorherigen Wert. Beurteile in zwei bis drei Sätzen die Aussage: „Ohne Bestleistung an jedem Testtag gab es keine Progression.“",
        source: "S33, S36, S37",
        model:
          "Die Aussage ist zu stark, weil Progression die zielbezogene Weiterentwicklung über Zeit meint und keinen Rekord an jedem Testtag verlangt. Der einzelne niedrigere Wert beschreibt diesen Tag; für den Verlauf müsste ich die passende Zielgröße unter ausreichend vergleichbaren Bedingungen betrachten und Messunsicherheit mitdenken.",
        feedback:
          "Prüfe, ob du den einzelnen Testtag, die geplante Weiterentwicklung und die Aussage über den Verlauf getrennt hast. Eine persönliche Trainingsänderung ist nicht gefragt.",
        rubric: [
          "Progression als zielbezogene Weiterentwicklung über Zeit statt als Pflichtrekord jeder Einheit einordnen.",
          "Den einzelnen Testwert von einem Verlauf trennen.",
          "Zielgröße, Vergleichbarkeit oder Messunsicherheit als offene Prüfbedingung nennen.",
        ],
      },
    },
    sources = {
      S04: "[S04] Currier et al. / American College of Sports Medicine (2026). Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: An Overview of Reviews. DOI 10.1249/MSS.0000000000003897",
      S32: "[S32] Folland und Williams (2007). The adaptations to strength training: morphological and neurological contributions to increased strength. DOI 10.2165/00007256-200737020-00004",
      S33: "[S33] Hopkins (2000). Measures of reliability in sports medicine and science. https://pubmed.ncbi.nlm.nih.gov/10907753/",
      S34: "[S34] Baker, Wilson und Carlyon (1994). Generality versus specificity: a comparison of dynamic and isometric measures of strength and speed-strength. DOI 10.1007/BF00571456",
      S35: "[S35] Balshaw et al. (2017). Changes in agonist neural drive, hypertrophy and pre-training strength all contribute to the individual strength gains after resistance training. DOI 10.1007/s00421-017-3560-x",
      S36: "[S36] Plotkin et al. (2022). Progressive overload without progressing load? The effects of load or repetition progression on muscular adaptations. DOI 10.7717/peerj.14142",
      S37: "[S37] Faigenbaum et al. (2012). Reliability of the one-repetition-maximum power clean test in adolescent athletes. DOI 10.1519/JSC.0b013e318220db2c",
    };
  moreLesson.forum = { ...lessons["ch01-l02"], correct: 1 };
  const states = (moreLesson.states = {});
  function moreLesson(id) {
    const lesson = lessons[id];
    const state = (states[id] ??= { value: "", seen: false, checked: [] });
    const controls = lesson.options
      ? lesson.options
          .map(
            (o, i) =>
              `<label><input type="radio" name="voyage" value="${i}" onchange="moreLesson.edit(this)" ${state.value === String(i) ? "checked" : ""}>${o}</label>`,
          )
          .join("")
      : `<textarea maxlength="4000" aria-label="Deine Antwort" rows="5" oninput="moreLesson.edit(this)">${escapeText(state.value)}</textarea>`;
    const exercise = `<section tabindex="-1" data-voyage="${id}" style="margin:2em 0"><h2>Aufgabe</h2><p>${lesson.prompt} <button type="button" onclick="moreLesson.refs(this,'${lesson.source}')">[${lesson.source}]</button></p>${controls}<button type="button" class="primary" onclick="moreLesson.check(this)" ${!state.value.trim() || state.seen ? "disabled" : ""}>${lesson.options ? "Antwort prüfen" : "Mit Musterlösung vergleichen"}</button><div role="status">${state.seen ? feedback(id) : ""}</div></section>`;
    return (
      `<button type="button" style="margin:0 6px 12px 0" onclick="const a=this.closest('.copy').querySelector('[data-voyage]');a.focus({preventScroll:true});a.scrollIntoView({block:'center'})">Zur Aufgabe ↓</button><button type="button" style="margin-bottom:12px" onclick="moreLesson.refs(this,'${lesson.refs.join(", ")}')">Quellen und Stand</button><dialog style="box-sizing:border-box;width:min(92vw,620px);max-height:80dvh;padding:0 20px 20px;background:#fff7e2;color:#33251a;border:2px solid #987549;overflow-wrap:anywhere"><div style="position:sticky;top:0;padding:12px 0;background:#fff7e2"><button type="button" autofocus onclick="this.closest('dialog').close()">Schließen ×</button></div><h2>Quellen</h2><p>Pilotentwurf ${lesson.version} · Keine unabhängige Fachfreigabe</p><div></div></dialog>` +
      explain(!!lesson.options) +
      `<details><summary>Vollständiger Lerntext</summary>${lesson.blocks.replace("@@", "")}</details>` +
      exercise
    );
  }
  function explain(two) {
    const cards = two
      ? [
          ["Kraftleistung", "Was leistet die Person in einer festgelegten Testaufgabe?"],
          ["Muskelgröße", "Was zeigt eine passende bildgebende Untersuchung über die Muskelgröße?"],
        ]
      : [
          ["Plan", "Eine Anforderung über Zeit weiterentwickeln."],
          ["Testtag", "Eine einzelne Leistung beobachten."],
          ["Verlauf", "Vergleichbare Beobachtungen über Zeit beurteilen; Unsicherheit bleibt."],
        ];
    const alt = two
      ? "Zwei getrennte Szenen: Links absolviert eine Person unter Beobachtung einen Krafttest an einer Knieextensionsstation. Rechts liegt dieselbe Person in einem MRT-Gerät. Ihr Körperbau bleibt gleich."
      : "Blick auf drei Arbeitsbereiche: Links verschiebt eine Hand eine Aufgabenkarte im Plan. In der Mitte liegt ein einzelnes Protokoll. Rechts zeigt eine zweite Hand auf mehrere gleichartige Protokolle zum Vergleich.";
    const ids = two ? "S32, S35" : "S04, S33, S36, S37";
    return `<figure class="vDiagram"><div class="kicker">Fiktives Beispiel · ${two ? "Testwert und Wachstum" : "Plan, Leistung, Verlauf"}</div>
<div class="vPic"><img src="${art(two ? "target" : "progression")}" alt="${alt}">${two ? "" : '<span aria-hidden="true"></span>'}</div>
${two ? `<div class="vSplit">${cards.map(([name, question]) => `<div><b>${name}</b>${question}</div>`).join("")}</div>` : `<div class="vSteps">${cards.map(([name, desc], i) => `<button type="button" aria-pressed="${!i}" data-info="${desc}" onclick="moreLesson.select(this,${i})">${name}</button>`).join("")}</div><output>${cards[0][1]}</output>`}
<figcaption>${two ? "Fiktive Lehrszene, keine Studienrekonstruktion. Kraftleistung und Muskelgröße können zusammenhängen; der Krafttest misst Muskelwachstum nicht direkt." : "Fiktive Lehrszene ohne Messdaten. Eine geplante Änderung, ein Tageswert und ein beobachteter Verlauf sind unterschiedliche Aussagen. Ein einzelner Tag entscheidet nicht über den gesamten Verlauf."} <button type="button" onclick="moreLesson.refs(this,'${ids}')">[${ids}]</button></figcaption></figure>`;
  }
  moreLesson.select = (button, i) => {
    const chart = button.closest(".vDiagram");
    chart
      .querySelectorAll(".vSteps button")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    chart.querySelector(".vPic span").style.transform = "translateX(" + 100 * i + "%)";
    chart.querySelector("output").textContent = button.dataset.info;
  };
  function feedback(id) {
    const l = lessons[id],
      s = states[id];
    return `<div class="response">${l.options ? l.feedback[s.value] : `<strong>Musterlösung</strong><p>${l.model}</p>${l.feedback}${l.rubric.map((c, i) => `<label><input type="checkbox" ${s.checked[i] ? "checked" : ""} onchange="moreLesson.mark(this,${i})">${c}</label>`).join("")}`}</div>`;
  }
  moreLesson.refs = (el, ids) => {
    const box = el.closest(".copy").querySelector("dialog");
    box.lastElementChild.innerHTML = ids
      .split(", ")
      .map((k) => "<p>" + sources[k] + "</p>")
      .join("");
    box.showModal();
    box.scrollTop = 0;
  };
  moreLesson.edit = (el) => {
    const area = el.closest("[data-voyage]"),
      s = states[area.dataset.voyage];
    s.value = el.value;
    s.seen = false;
    s.checked = [];
    area.querySelector(".primary").disabled = !s.value.trim();
    area.lastElementChild.replaceChildren();
  };
  moreLesson.check = (el) => {
    const area = el.closest("[data-voyage]"),
      id = area.dataset.voyage;
    states[id].seen = true;
    if (id === "ch01-l02" && states[id].value === "1") questXP.win("q-ch01-04");
    area.lastElementChild.innerHTML = feedback(id);
    el.disabled = true;
  };
  moreLesson.mark = (el, i) => (states[el.closest("[data-voyage]").dataset.voyage].checked[i] = el.checked);
  return moreLesson;
})();

function anatomy() {
  const shape =
      "M 305 130 Q 363 112 417 139 Q 451 151 470 144 Q 492 132 505 157 L 529 198 Q 552 207 550 230 Q 538 250 520 257 Q 493 290 469 346 L 385 480 Q 377 489 372 477 Q 355 410 334 355 Q 312 290 307 229 Z",
    ridge =
      "M 309 215 Q 382 196 458 178 Q 490 170 513 153 Q 536 135 565 146 L 585 155 Q 593 164 585 173 Q 569 181 552 175 L 534 172 Q 507 189 478 197 Q 385 216 309 221 Z",
    rim = "M 539 201 Q 559 213 552 240 L 543 254 Q 535 240 536 221 Z";
  return `<div class="osteon" lang="de">
 <figure><figcaption>Rechtes Schulterblatt · leicht schräge Rückansicht</figcaption>
 <svg role="img" aria-labelledby="bone-title bone-desc" viewBox="172 16 510 510">
 <title id="bone-title">Aufwärtsrotation des rechten Schulterblatts</title>
 <desc id="bone-desc">Rechts ist außen. In diesem Modell dreht sich das Blatt gegen den Uhrzeigersinn. A markiert den Gelenkpfannenrand oben rechts, B den unteren Winkel.</desc>
 <defs>
 <pattern id="bone-net" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#c6d6c6" stroke-opacity=".15"/></pattern>
 <linearGradient id="bone-ivory" x1="0" x2="1" y1=".15" y2=".7"><stop stop-color="#f8dda6"/><stop offset=".13" stop-color="#fff5d5"/><stop offset=".6" stop-color="#dabb83"/><stop offset=".86" stop-color="#fff3d4"/><stop offset="1" stop-color="#b58a54"/></linearGradient>
 <linearGradient id="bone-gold" x2=".12" y2="1"><stop stop-color="#ffedb9"/><stop offset=".55" stop-color="#fff7db"/><stop offset="1" stop-color="#b08754"/></linearGradient>
 </defs>
 <rect x="176" y="21" width="500" height="500" fill="url(#bone-net)" stroke="#d4b87b" stroke-opacity=".46"/>
 <g class="bone-base" fill="none" stroke="#fff1bc" stroke-width="3" stroke-dasharray="7 6"><path d="${shape}"/><path d="${ridge}"/><path d="${rim}"/></g>
 <g class="bone-move" stroke-linejoin="round">
 <path d="${shape}" stroke="#815530" stroke-width="2.4" fill="url(#bone-ivory)"/>
 <path d="${ridge}" fill="url(#bone-gold)" stroke="#8f623e" stroke-width="2"/>
 <path d="${rim}" stroke="#74321f" stroke-width="2" fill="#df572f"/>
 <g transform="translate(544 229)"><path d="M0 0H40" stroke="#fdd295" stroke-width="3"/><circle cx="44" r="20" fill="#a53a1a" stroke="#ffe0a2" stroke-width="2"/><text x="44" y="8" fill="white" text-anchor="middle" font-size="24" font-weight="bold" class="bone-letter">A</text></g>
 <g transform="translate(378 480)"><path d="M0 0H-42" stroke="#a2ece3" stroke-width="3"/><circle r="7" stroke="#08575a" stroke-width="3" fill="#83e9db"/><rect x="-65" y="-19" width="38" height="38" fill="#126765" stroke="#a2ece3" stroke-width="2"/><text x="-46" y="8" fill="white" text-anchor="middle" font-size="24" font-weight="bold" class="bone-letter">B</text></g>
 </g></svg>
 <div>← medial · lateral →</div>
 </figure>
 <section class="bone-panel">
 <small>Anatomieprobe · Fachprüfung offen</small>
 <h1>Aufwärtsrotation</h1><p>Beim seitlichen Armheben dreht sich das Schulterblatt mit. Hier siehst du nur seine Aufwärtsrotation.</p>
 <div class="bone-row"><label for="bone-slider">Modellstellung</label><span class="bone-position">Ausgangslage</span></div>
 <input id="bone-slider" type="range" min="0" max="100" value="0" aria-valuetext="Ausgangslage" oninput="anatomy.control(this,'set')">
 <div class="bone-phases" style="display:flex;justify-content:space-between;font-size:15px;margin-bottom:12px"><span>Start</span><span>Zwischenbild</span><span>Endbild</span></div><div class="bone-row"><button type="button" class="bone-play" onclick="anatomy.control(this,'play')">${matchMedia("(prefers-reduced-motion: reduce)").matches ? "Endbild zeigen" : "▶ Abspielen"}</button><button type="button" onclick="anatomy.control(this,'reset')">Ausgangslage</button></div>
 <label><input type="checkbox" checked onchange="this.closest('.osteon').querySelector('.bone-base').style.display=this.checked?'':'none'"> Ausgangslage gestrichelt anzeigen</label>
 <p>Wohin wandert Punkt B im Bild?</p><div class="bone-row"><button onclick="anatomy.guess(this,false)">← Nach links</button><button onclick="anatomy.guess(this,true)">Nach rechts →</button></div><p role="status"></p><details><summary>Bewegung in Worten</summary><p><span class="bone-key">A</span> Die Gelenkpfanne richtet sich bei der Aufwärtsrotation weiter nach oben.</p>
 <p><span class="bone-key b">B</span> Der untere Winkel wandert nach außen, in dieser Rückansicht nach rechts.</p></details>
 <p class="bone-note">Isolierte 2D-Skizze ohne Oberarm, Brustkorb und Weichteile. Drehpunkt und Weg sind frei gewählt. Die Skizze zeigt weder die vollständige räumliche Bewegung noch einen Normbereich.</p>
 <details><summary>Quellen und Darstellung</summary>
 <p>Richtung der Gelenkpfanne · <a target="_blank" rel="noopener noreferrer" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/9-5-types-of-body-movements">OpenStax, Anatomy and Physiology 2e, 9.5</a></p>
 <p>Armhebung und unterer Winkel · <a target="_blank" rel="noopener noreferrer" href="https://musculoskeletalkey.com/movement-impairment-syndromes-of-the-shoulder-girdle/">Movement Impairment Syndromes of the Shoulder Girdle</a></p>
 <p>Schulterblattkonturen aus ATHENA, shoulder-geometry.json 0.1.0. Die Drehung und Markierungen sind eigenständige Entwürfe. Keine unabhängige Fachfreigabe.</p>
 </details></section></div>`;
}
anatomy.guess = (button, yes) => {
  if (yes) questXP.win("scapula-direction");
  button.parentElement.nextElementSibling.textContent = yes
    ? "Richtig. Der untere Winkel bewegt sich nach außen, hier nach rechts."
    : "Links liegt hier die Körpermitte. Der untere Winkel bewegt sich nach außen, also nach rechts.";
};
anatomy.control = (el, action) => {
  const root = el.closest(".osteon"),
    slider = root.querySelector("input[type=range]"),
    play = root.querySelector(".bone-play");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const paused = !!root.frame;
  cancelAnimationFrame(root.frame);
  root.frame = 0;
  function paint(value) {
    const turn = value * 0.32;
    slider.value = value;
    const label = value === 0 ? "Ausgangslage" : value === 100 ? "Modellende" : "Zwischenbild";
    slider.setAttribute("aria-valuetext", label);
    root.querySelector(".bone-position").textContent = label;
    root.querySelector(".bone-move").setAttribute("transform", "rotate(" + -turn + " 398 250)");
    root
      .querySelectorAll(".bone-letter")
      .forEach((t) => t.setAttribute("transform", "rotate(" + turn + " " + t.getAttribute("x") + " 0)"));
    play.textContent = root.frame
      ? "Ⅱ Pause"
      : reduce.matches
        ? value === 100
          ? "Zurück zum Start"
          : "Endbild zeigen"
        : value === 100
          ? "↻ Wiederholen"
          : value
            ? "▶ Fortsetzen"
            : "▶ Abspielen";
  }
  if (action === "reset") return paint(0);
  if (action === "set" || paused) return paint(+slider.value);
  if (reduce.matches) return paint(slider.value === "100" ? 0 : 100);
  const from = slider.value === "100" ? 0 : +slider.value,
    start = performance.now();
  function animate(now) {
    if (!root.isConnected) return;
    const n = reduce.matches
      ? +slider.value
      : Math.min(100, from + Math.max(0, now - start) / (slow ? 110 : 55));
    root.frame = n < 100 && !reduce.matches ? requestAnimationFrame(animate) : 0;
    paint(n);
  }
  root.frame = requestAnimationFrame(animate);
};

const assets = {
  night: "/asteria/night.webp",
  marble: "/asteria/marble.webp",
  studio: "/asteria/studio.webp",
  certificate: "/asteria/certificate.webp",
  palaestra: "/asteria/palaestra.webp",
  myra: "/asteria/myra.webp",
  map: "/asteria/map.webp",
  target: "/asteria/target.webp",
  progression: "/asteria/progression.webp",
};
const art = (key) => assets[key];
const { text, q, runs, refs } = {
  text: [
    "<h2>Was wurde eigentlich gemessen?</h2><p><strong>Fiktives Beispiel.</strong> Zwei flache Läufe stehen mit je zehn Kilometern und sechzig Minuten im Protokoll. Gleiche Zahlen, gleiches Training? Nur wenn das Trainingstagebuch inzwischen zum Orakel befördert wurde.</p><p>Eine Frage zu <strong>operationalisieren</strong> heißt festzulegen, welche erfassbaren Merkmale das untersuchte Konstrukt abbilden sollen. Das Protokoll hält die gewählten Werte fest. Distanz und Dauer bilden hier einen Ausschnitt der <strong>äußeren Belastung</strong> ab, also der absolvierten Aufgabe. Die <strong>innere Beanspruchung</strong> ist die individuelle körperliche und psychische Reaktion darauf. In der Literatur heißen diese Ebenen <em>external load</em> und <em>internal load</em>; die verwendeten Messgrößen hängen von der jeweiligen Frage ab. [S05]</p><p>Damit ist bereits eine Grenze sichtbar: Gleiche protokollierte Werte bedeuten zunächst nur, dass diese Werte übereinstimmen. Sie beweisen weder vollständige Gleichheit aller Bedingungen noch eine gleiche Reaktion. Präzision beginnt manchmal mit dem unspektakulären Satz: <strong>Der dokumentierte Ausschnitt war gleich.</strong></p>",
    "<h2>Erst urteilen, dann aufdecken</h2><p>Die beiden Laufkarten zeigen zunächst nur die äußeren Merkmale. Entscheide, welche Aussage dadurch gedeckt ist, und decke anschließend die Reaktionen auf.</p><p>[[interaction:int-ch01-load]]</p><p>Nach dem Aufdecken kannst du Aufgabe und Reaktion getrennt beschreiben und erst dann vergleichen. Was sichtbar wird, ist zunächst eine Beobachtung, keine Ursache. Kontextfragen können Hypothesen liefern. Mehr Selbstvertrauen macht daraus noch keinen Befund.</p>",
    "<h2>Heute ist nicht langfristig</h2><p>Eine <strong>akute Reaktion</strong> gehört nicht auf dieselbe Ebene wie eine längerfristige <strong>Anpassung</strong>. Konzeptionelle Trainingsmodelle trennen akute und chronische Effekte und berücksichtigen individuelle sowie kontextuelle Faktoren. Sie liefern aus zwei Läufen keine persönliche Vorhersageformel. [S06]</p><p>Für den Fall folgt deshalb nur: Die aufgedeckten Angaben beschreiben akute Reaktionen auf die dokumentierte Aufgabe. Ob daraus eine bestimmte langfristige Anpassung entsteht, ist eine neue Frage. Erschöpfung verteilt weiterhin keine Fortschrittszeugnisse.</p>",
    "<h2>Merksatz</h2><p><strong>Lege fest, welche erfassbaren Merkmale die Frage abbilden, halte sie im Protokoll fest und trenne Aufgabe, Reaktion und weitergehenden Schluss.</strong></p>",
  ],
  q: [
    {
      id: "q-ch01-01",
      lesson_id: "ch01-l01",
      objective_ids: ["ch01-o01"],
      kind: "single_choice",
      content_version: "0.2.0",
      prompt:
        "Zwei fiktive Radergometer-Einheiten stimmen in Dauer und eingestellter Leistung überein; Einheit B wird deutlich anstrengender erlebt. Welche Schlussfolgerung trennt die drei Ebenen am saubersten?",
      options: [
        {
          id: "a",
          text: "Einheit B setzte wegen der höheren Beanspruchung sicher den stärkeren langfristigen Anpassungsreiz.",
        },
        {
          id: "b",
          text: "Die protokollierten äußeren Merkmale stimmen überein, die innere Reaktion unterscheidet sich; Ursache und langfristige Anpassung bleiben offen.",
        },
        {
          id: "c",
          text: "Die unterschiedliche Reaktion beweist, dass auch die gesamte äußere Belastung verschieden war.",
        },
      ],
      correct_option: "b",
      feedback_by_option: {
        a: "Eine stärkere akute Beanspruchung beweist keine bestimmte langfristige Anpassung.",
        b: "Richtig: Dokumentierte Aufgabe, beobachtete Reaktion und weitergehende Erklärung bleiben getrennt.",
        c: "Die Reaktion zeigt keine vollständige Gleichheit, beweist aber auch nicht, welches äußere Merkmal verschieden gewesen sein müsste.",
      },
      source_ids: ["S05", "S06"],
      misconception:
        "Eine unterschiedliche akute Reaktion wird unmittelbar zur äußeren Ursache oder langfristigen Anpassung erklärt.",
    },
    {
      id: "q-ch01-02",
      lesson_id: "ch01-l01",
      objective_ids: ["ch01-o01", "ch01-o02"],
      kind: "free_text",
      content_version: "0.2.0",
      prompt:
        "Neuer fiktiver Fall: Bei zwei Krafttrainingseinheiten stehen dieselbe Übung, Last, Satz- und Wiederholungszahl im Protokoll. Die zweite Einheit wird deutlich anstrengender erlebt. Erkläre kurz, was dokumentiert ist, was beobachtet wurde und was offenbleibt.",
      rubric: [
        {
          id: "c1",
          criterion:
            "Die übereinstimmenden protokollierten Aufgabenmerkmale als begrenzten Ausschnitt benennen.",
          required: true,
        },
        {
          id: "c2",
          criterion: "Das unterschiedliche Anstrengungserleben als innere Reaktion getrennt benennen.",
          required: true,
        },
        {
          id: "c3",
          criterion: "Ursache und bestimmte langfristige Anpassung ausdrücklich offenlassen.",
          required: true,
        },
      ],
      model_answer:
        "Übung, Last, Sätze und Wiederholungen stimmen im Protokoll überein. Das Anstrengungserleben als innere Reaktion unterscheidet sich. Ursache und langfristige Anpassung lassen sich daraus nicht bestimmen.",
      feedback:
        "Prüfe, ob deine Antwort den dokumentierten Ausschnitt, die Reaktion und die offene Schlussfolgerung klar voneinander trennt.",
      source_ids: ["S05", "S06"],
      misconception:
        "Gleiche protokollierte Aufgabenmerkmale beweisen gleiche Beanspruchung oder denselben langfristigen Effekt.",
    },
  ],
  runs: [
    "Fiktives Beispiel",
    "Was kannst du allein aus diesen Angaben sagen?",
    "Die dokumentierten Merkmale der äußeren Aufgabe stimmen überein.",
    "Die innere Beanspruchung war sicher gleich.",
    "Die langfristige Anpassung wird gleich sein.",
    "Reaktionen aufdecken",
    "Angenehm erlebt.",
    "Deutlich anstrengender erlebt.",
    "Die dokumentierten Merkmale stimmen überein. Jetzt kennst du zusätzlich eine unterschiedliche innere Reaktion. Warum sie verschieden war, ist noch offen.",
    "Gleiche dokumentierte Strecken- und Zeitangaben reichen nicht für diese Aussage. Das aufgedeckte Erleben unterscheidet sich.",
    "Eine langfristige Veränderung lässt sich aus diesem Vergleich nicht ablesen. Du kennst jetzt erst zwei unmittelbare Reaktionen.",
    "Welche zusätzliche Information könnte bei der Einordnung helfen?",
    "Neu ansehen",
  ],
  refs: [
    "[S05] Impellizzeri, Marcora und Coutts (2019). Internal and External Training Load: 15 Years On. DOI 10.1123/ijspp.2018-0935",
    "[S06] Jeffries et al. (2022). Development of a Revised Conceptual Framework of Physical Training for Use in Research and Practice. DOI 10.1007/s40279-021-01551-5",
  ],
};
const forumExam = moreLesson.forum;

const exams = (() => {
  const key = "athena.asteria.arena.v1";
  const formats = [
    { name: "Mini-Prüfung", title: "Die erste Runde", reward: 20, length: 1 },
    { name: "Epische Quest", title: "Die drei Urteile", reward: 100, length: 3 },
  ];
  const wins = [0, 0];
  let round = null,
    local = true;
  function sync() {
    try {
      const data = JSON.parse(gameStore.getItem(key) || "[]");
      wins.forEach((v, i) => {
        if (Number.isSafeInteger(data[i])) wins[i] = Math.max(v, data[i]);
      });
    } catch {
      local = false;
    }
  }
  sync();
  const total = () => wins.reduce((sum, n, i) => sum + (n ? formats[i].reward * (1 + (n - 1) / 4) : 0), 0);
  const prize = (i) => formats[i].reward / (wins[i] ? 4 : 1);
  function start(i) {
    if (round) return;
    sync();
    round = { i, index: 0, before: wins[i], right: 0, gain: 0 };
    refresh();
  }
  function refresh() {
    render();
    main.querySelector(".ring h1").focus({ preventScroll: true });
    scrollTo(0, 0);
  }
  function pick(index, n) {
    if (!round || round.index !== index || round.choice != null || round.finished) return;
    round.choice = n;
    if (questions()[index].correct === n) {
      round.right++;
      rememberRecall(taskKeys[index]);
    }
    refresh();
  }
  function next(index) {
    if (!round || round.finished || round.index !== index || round.choice == null) return;
    const i = round.i;
    if (++round.index === formats[i].length) {
      round.finished = true;
      sync();
      if (round.right === round.index && wins[i] === round.before) {
        round.gain = prize(i);
        wins[i]++;
        energy.spend();
        try {
          gameStore.setItem(key, JSON.stringify(wins));
        } catch {
          local = false;
        }
      }
    } else delete round.choice;
    refresh();
  }
  function questions() {
    return [
      {
        prompt:
          "Fiktives Beispiel · Lauf A und B jeweils 10 km in 60 Minuten auf flacher Strecke. " + runs[1],
        options: runs.slice(2, 5),
        correct: 0,
        feedback: runs.slice(8, 11),
      },
      {
        prompt: q[0].prompt,
        options: q[0].options.map((o) => o.text),
        correct: q[0].options.findIndex((o) => o.id === q[0].correct_option),
        feedback: q[0].options.map((o) => q[0].feedback_by_option[o.id]),
      },
      forumExam,
    ];
  }
  function content() {
    if (!round) {
      sync();
      return `<div class="kicker">Kolosseum · ${questXP.total()} XP</div><h1 tabindex="-1">Die Prüfungsarena</h1>
   ${oracle.link()}
   <p>Alle Fragen richtig? Dann gehört dir der Lorbeer.</p>
   <small>Spielprüfung ohne Lizenz oder Kapitelabschluss. Kein Einsatz, kein Zeitlimit.</small>
   ${formats.map((f, i) => `<button class="${i ? "epic" : ""}" onclick="exams.start(${i})"><span class="reward">+${prize(i)} XP</span><strong>${f.name}</strong> · ${f.title}<small>${i ? "3 Fragen · Laufbahn, Ergometer und Krafttest" : "1 Frage · Laufvergleich"}</small>${wins[i] ? "Wiederholung starten" : "Prüfung starten"} →</button>`).join("")}
   <p>Erster Erfolg je Prüfung 100 % · jede erfolgreiche Wiederholung 25 %</p>
   <small>Die Mini-Prüfung bringt 20 oder 5 XP, die epische Quest 100 oder 25 XP. Verlassen bricht den Versuch ab.${local ? "" : " Speicher gesperrt. XP gelten nur für diese Sitzung."}</small>`;
    }
    const { i, index, choice, right, gain, finished } = round,
      f = formats[i];
    if (finished)
      return `<div class="kicker">${f.name} · ${right} von ${f.length} richtig</div><h1 tabindex="-1">${right === f.length ? "Lorbeer errungen" : "Runde beendet"}</h1>
  <p class="verdict"><strong>+${gain} XP</strong> · ${questXP.total()} XP gesamt</p>
  <small>${gain && !round.before ? (i ? "40 Gold und die Krone der Agora." : "15 Gold und der Helm der Wache.") : ""} ${gain ? "Im Spielstand verbucht." : right === f.length ? "Bereits verbucht." : "Deine bisherigen XP bleiben erhalten."} ${local ? "" : "Nur für diese Sitzung."}</small>
  <button class="go" onclick="exams.reset()">Zurück zur Prüfungswahl</button>`;
    const item = questions()[index];
    return `<div class="kicker">${f.name} · ${index + 1} / ${f.length} · Ziel +${prize(i)} XP</div><h1 tabindex="-1">${["Laufbahn", "Ergometer", "Krafttest"][index]}</h1>
  <p>${item.prompt}</p>
  ${choice == null ? item.options.map((o, n) => `<button onclick="exams.pick(${index},${n})"><strong>${"ABC"[n]} · </strong>${o}</button>`).join("") : `<div class="verdict"><small>Deine Wahl · ${item.options[choice]}</small><p><strong>${choice === item.correct ? "Treffer" : "Noch nicht"} · </strong>${item.feedback[choice]}</p>${index === 0 ? "<p>Lauf A · " + runs[6] + "<br>Lauf B · " + runs[7] + "</p>" : ""}</div><button class="go" onclick="exams.next(${index})">${index + 1 === f.length ? "Prüfung abschließen" : "Nächste Runde"} →</button>`}
  <p><small>Fiktiver Fall · ${index === 2 ? "Forum · Lektion 2" : "Laufbahn · Lektion 1 · S05 und S06"}</small></p>`;
  }
  function scene() {
    return `<section class="ring"><div class="wreath"><svg viewBox="0 0 100 100" aria-hidden="true" fill="currentColor"><path d="M47 84Q10 63 26 25Q13 62 54 85L47 84M53 84Q90 63 74 25Q87 62 46 85L53 84M49 22L55 43L68 49L55 54L50 73L45 54L32 49L45 43Z"/>${[-1, 1].map((s) => `<g transform="translate(50 50) scale(${s} 1)">${Array.from({ length: 7 }, (_, i) => `<path transform="rotate(${i * 17 - 55})" d="M28 0Q24 -7 33 -13Q35 -6 28 0M27 1Q18 -1 20 -10Q27 -8 27 1"/>`).join("")}</g>`).join("")}</svg></div>${content()}</section>`;
  }
  return {
    start,
    pick,
    next,
    scene,
    total,
    questions,
    won: (i) => wins[i] > 0,
    reset() {
      round = null;
      refresh();
    },
    leave() {
      round = null;
    },
  };
})();

function modelCard() {
  const model = document.createElement("template");
  model.innerHTML = anatomy();
  const slider = model.content.querySelector("input[type=range]");
  slider.value = 100;
  anatomy.control(slider, "set");
  const figure = model.content.querySelector("figure");
  figure.className = "model";
  figure.querySelector("figcaption").textContent += " · Ausgangslage gestrichelt";
  figure.querySelector("desc").textContent = "B markiert den unteren Winkel.";
  return "<small>Anatomieprobe · Fachprüfung offen</small>" + figure.outerHTML;
}
function practice() {
  const ids = taskKeys.filter((id) => questXP.has(id));
  const total = ids.length,
    number = ids.indexOf(practice.id);
  const index = number < 0 ? 0 : number;
  practice.id = ids[index];
  const header = `<section class="trainingDeck"><div class="stand"><h1>Palästra</h1><p class="subline">Freies Üben · Keine zusätzlichen XP</p>`;
  if (!total)
    return (
      header +
      `<article class="wax"><div class="inscription">Kapitel 1 · Kartensammlung</div><h2>Dein Stapel ist noch leer</h2><p>Hier kannst du abgeschlossene Aufgaben wiederholen. Beginne mit den beiden Laufkarten am Hafen.</p><button class="toggle" onclick="travel('ch01-l01')">Zu den Laufkarten →</button></article></div></section>`
    );
  const item = q[0],
    forum = forumExam;
  let name,
    prompt,
    answers,
    correct,
    feedback,
    scene = "",
    category = "Kapitel 1";
  if (gameStore.cases[practice.id]) {
    const c = field.replay(practice.id);
    name = unitById.get(c.id).place;
    category = chapterOf(unitById.get(c.id)).name;
    prompt = c.prompt;
    answers = c.options;
    correct = c.correct;
    feedback = c.feedback;
  } else if (practice.id === "int-ch01-load") {
    name = "Laufvergleich";
    prompt = runs[1];
    answers = runs.slice(2, 5);
    correct = 0;
    feedback = runs.slice(8, 11);
    scene = "<p>Fiktives Beispiel · Lauf A und Lauf B jeweils 10 km in 60 Minuten auf flacher Strecke.</p>";
  } else if (practice.id === "q-ch01-01") {
    name = "Radergometer";
    prompt = item.prompt;
    answers = item.options.map((o) => o.text);
    correct = item.options.findIndex((o) => o.id === item.correct_option);
    feedback = item.options.map((o) => item.feedback_by_option[o.id]);
  } else if (practice.id === "q-ch01-04") {
    name = "Zielgröße";
    prompt = forum.prompt;
    answers = forum.options;
    correct = forum.correct;
    feedback = forum.feedback;
  } else {
    category = "Modellprobe";
    name = "Aufwärtsrotation";
    prompt = "Wohin wandert Punkt B im Bild?";
    answers = ["Nach links", "Nach rechts"];
    correct = 1;
    feedback = [
      "Links liegt hier die Körpermitte. Der untere Winkel bewegt sich nach außen, also nach rechts.",
      "Richtig. Der untere Winkel bewegt sich nach außen, hier nach rechts.",
    ];
    scene = modelCard();
  }
  const pick = practice.pick,
    reverse = practice.reverse;
  const front =
    scene +
    "<p>" +
    prompt +
    "</p>" +
    answers
      .map(
        (answer, i) =>
          `<button class="alt" aria-pressed="${pick === i}" onclick="practice.choose(this,${i})"><b>${"ABCDEF"[i]}</b>${answer}</button>`,
      )
      .join("");
  const back = `${pick != null && pick !== correct ? "<small>Deine Auswahl</small><p>" + answers[pick] + "</p><p>" + feedback[pick] + "</p>" : ""}<div class="solution"><small>Passende Antwort</small><p>${answers[correct]}</p>${practice.id === "int-ch01-load" ? "<p>Lauf A · " + runs[6] + "<br>Lauf B · " + runs[7] + "</p>" : ""}${feedback[correct]}</div>`;
  practice.turn = (delta) => {
    if (delta) {
      practice.id = ids[(index + delta + total) % total];
      practice.pick = null;
      practice.reverse = false;
      practice.revealed = false;
    } else {
      if (!practice.reverse && !practice.revealed && pick === correct) rememberRecall(practice.id);
      practice.revealed = true;
      practice.reverse = !practice.reverse;
    }
    main.innerHTML = practice();
    main.querySelector(".wax").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  return (
    header +
    `<article class="wax ${reverse ? "verso" : ""}" tabindex="-1" aria-label="Karte ${index + 1} von ${total}"><div class="inscription"><span>${category} · ${name}</span><span>${reverse ? "Lösung" : "Aufgabe"}</span></div>
 <h2>${reverse ? "Auflösung" : "Was denkst du?"}</h2>${reverse ? back : front}
 <button class="toggle" ${pick == null ? "disabled" : ""} onclick="practice.turn(0)" >↻ ${reverse ? "Zur Aufgabe" : "Karte umdrehen"}</button></article>
 <nav class="deckNav" aria-label="Übungskarten"><button onclick="practice.turn(-1)" ${total === 1 ? "disabled" : ""}>← Zurück</button><span>${index + 1} / ${total}</span><button onclick="practice.turn(1)" ${total === 1 ? "disabled" : ""}>Weiter →</button></nav>
 </div></section>`
  );
}
practice.choose = (button, index) => {
  practice.pick = index;
  button.closest(".wax").querySelector(".toggle").disabled = false;
  for (const el of button.closest(".wax").querySelectorAll(".alt"))
    el.setAttribute("aria-pressed", String(el === button));
};

const illustrations = {
  helm: "/asteria/helm.webp",
  torso: "/asteria/torso.webp",
  shoulders: "/asteria/shoulders.webp",
  gloves: "/asteria/gloves.webp",
  boots: "/asteria/boots.webp",
  belt: "/asteria/belt.webp",
  bracers: "/asteria/bracers.webp",
  ring1: "/asteria/ring1.webp",
  ring2: "/asteria/ring2.webp",
  amulet: "/asteria/amulet.webp",
  book: "/asteria/book.webp",
  staff: "/asteria/staff.webp",
  crown: "/asteria/crown.webp",
  cloak: "/asteria/cloak.webp",
  pouch: "/asteria/pouch.webp",
  sun: "/asteria/sun.webp",
  short: "/asteria/short.webp",
  curls: "/asteria/curls.webp",
  bun: "/asteria/bun.webp",
};
function relicIcon(id) {
  return `<img alt="" src="${illustrations[id]}">`;
}

const sunMark = `<img class="sun-mark" alt="" src="${illustrations.sun}">`;
const taskKeys = [
  "int-ch01-load",
  "q-ch01-01",
  "q-ch01-04",
  "scapula-direction",
  ...Object.keys(gameStore.cases),
];
const daily = (() => {
  const key = "athena.asteria.days.v1";
  let history = {},
    saved = true,
    answer = null;
  const stamp = () => {
    const d = new Date();
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  };
  function sync() {
    if (!saved) return;
    try {
      history = JSON.parse(gameStore.getItem(key) || "{}") || {};
    } catch {
      saved = false;
    }
  }
  function save() {
    try {
      gameStore.setItem(key, JSON.stringify(history));
    } catch {
      saved = false;
    }
  }
  sync();
  function draw() {
    sync();
    const day = stamp(),
      pool = taskKeys.filter((id) => questXP.has(id));
    if (!history[day] && pool.length) {
      history[day] = { id: pool[Math.floor(Math.random() * pool.length)], done: false };
      save();
    }
    return history[day];
  }
  function question(id) {
    if (gameStore.cases[id]) return field.replay(id);
    const n = taskKeys.indexOf(id);
    if (n < 3) return exams.questions()[n];
    return {
      prompt: "Wohin wandert Punkt B im Bild?",
      options: ["Nach links", "Nach rechts"],
      correct: 1,
      feedback: [
        "Links liegt hier die Körpermitte.",
        "Der untere Winkel bewegt sich nach außen, hier nach rechts.",
      ],
    };
  }
  function pick(day, n) {
    const item = draw();
    if (day === stamp() && item && !item.done) {
      answer = { day, n };
      if (n === question(item.id).correct) {
        item.done = true;
        rememberRecall(item.id);
        save();
        energy.spend();
      }
    }
    render();
    main.querySelector(".ring h1").focus({ preventScroll: true });
  }
  function scene() {
    const item = draw(),
      day = stamp();
    let text =
      '<p>Die erste gelöste Aufgabe füllt deinen Vorrat an Tagesfragen. Die Teilnahme ist freiwillig.</p><button class="go" onclick="travel(\'ch01-l01\')">Zur Laufbahn →</button>';
    if (item) {
      const q = question(item.id),
        choice = item.done ? q.correct : answer?.day === day ? answer.n : null;
      const response =
        choice == null
          ? ""
          : `<p class="verdict">${item.id === taskKeys[0] ? "Lauf A · " + runs[6] + " Lauf B · " + runs[7] + "<br>" : ""}${q.feedback[choice]}</p>`;
      text = item.done
        ? `<p><strong>✓ Heute gelöst · 5 Gold verbucht</strong></p><p>${q.options[q.correct]}</p>${response}<button class="go" onclick="openView('inventory')">Beutel öffnen →</button>`
        : `<small>Freiwillig · 5 Gold${days().length < 6 ? " und ein Erinnerungsstück" : ""}</small>${item.id === "scapula-direction" ? modelCard() : ""}<p>${q.prompt}</p>${response}${q.options.map((o, i) => `<button onclick="daily.pick('${day}',${i})">${o}</button>`).join("")}`;
    }
    return `<section class="ring">${sunMark}<div class="kicker">${day} · Tagesquest</div><h1 tabindex="-1">${item ? unitById.get(item.id)?.place || ["Laufvergleich", "Ergometer", "Krafttest", "Schulterprobe"][taskKeys.indexOf(item.id)] : "Der Morgen am Kai"}</h1>${text}<p><small>Auslassen kostet nichts. ${saved ? "Eine Ziehung pro lokalem Tag." : "Lokaler Speicher gesperrt. Nur für diese Sitzung."}</small></p></section>`;
  }
  function days() {
    return Object.keys(history).filter((d) => history[d].done);
  }
  return { pick, scene, days, complete: () => !!history[stamp()]?.done };
})();
function loot() {
  const items = [
    { id: "staff", origin: "Reisebeginn · Beobachten" },
    { id: "book", origin: "Reisebeginn · Vergleichen und Begründen" },
  ];
  let gold = 0;
  function grant(id, origin, value) {
    gold += value;
    if (id) items.push({ id, origin });
  }
  taskKeys.forEach((key, i) => {
    if (questXP.has(key))
      grant(
        ["boots", "belt", "ring1", "bracers"][i],
        ["Laufvergleich", "Ergometer", "Krafttest im Forum", "Schulterprobe"][i],
        10,
      );
  });
  if (oracle.won()) gold += 80;
  if (exams.won(0)) grant("helm", "Mini-Prüfung · erster Erfolg", 15);
  if (exams.won(1)) grant("crown", "Die drei Urteile · erster Erfolg", 40);
  daily
    .days()
    .forEach((date, i) =>
      grant(["amulet", "gloves", "ring2", "torso", "shoulders", "cloak"][i], "Tagesquest · " + date, 5),
    );
  return { items, gold };
}

const bag = (() => {
  const slots = {
    helm: "Helm",
    torso: "Torso",
    shoulders: "Schultern",
    gloves: "Handschuhe",
    boots: "Stiefel",
    belt: "Gürtel",
    bracers: "Armschienen",
    ring1: "Ring 1",
    ring2: "Ring 2",
    amulet: "Amulett",
    hand: "Hand",
  };
  const names = {
    helm: "Helm der Wache",
    torso: "Bronzeharnisch",
    shoulders: "Schultern des Atlas",
    gloves: "Handschuhe der Botin",
    boots: "Stiefel der Reisenden",
    belt: "Gürtel von Asteria",
    bracers: "Armschienen vom Kai",
    ring1: "Ring der Flut",
    ring2: "Ring der Morgenröte",
    amulet: "Amulett der Eule",
    book: "Buch der Gelehrten",
    staff: "Wanderstab",
    crown: "Krone der Agora",
    cloak: "Mantel des Windes",
  };
  const key = "athena.asteria.gear.v1";
  const fits = (id) =>
    id === "ring1" || id === "ring2"
      ? ["ring1", "ring2"]
      : [{ staff: "hand", book: "hand", crown: "helm", cloak: "torso" }[id] || id];
  let worn = {},
    selected = null,
    place = "helm",
    local = true,
    message = "";
  try {
    const saved = JSON.parse(gameStore.getItem(key) || "{}");
    for (const slot of Object.keys(slots)) {
      const id = saved[slot];
      if (Object.hasOwn(names, id) && fits(id).includes(slot) && !Object.values(worn).includes(id))
        worn[slot] = id;
    }
  } catch {
    local = false;
  }
  const at = (id) => Object.keys(worn).find((s) => worn[s] === id);
  const icon = (id, ghost = false) =>
    `<span aria-hidden="true" class="sat-icon ${ghost ? "sat-ghost" : ""}">${relicIcon(id)}</span>`;
  function bag() {
    const { gold, items } = loot();
    const owned = new Map(items.filter((i) => Object.hasOwn(names, i.id)).map((i) => [i.id, i]));
    for (const s of Object.keys(worn)) if (!owned.has(worn[s])) delete worn[s];
    if (selected === null || (selected && !owned.has(selected))) {
      selected = owned.keys().next().value || null;
      if (selected) place = at(selected) || fits(selected)[0];
    }
    const item = owned.get(selected),
      current = selected && at(selected);
    return `<section class="satchel">
  <header class="sat-top"><div><small>Asteria · Reisegepäck</small><h1>Ausrüstung</h1></div><div class="sat-gold">${gold} Gold</div></header>
  <div class="sat-board"><section class="sat-panel">
  <div class="sat-title"><h2>Am Körper</h2><small>${Object.keys(worn).length} / 11 belegt</small></div>
  <div class="sat-grid">${Object.entries(slots)
    .map(
      ([s, name]) =>
        `<button class="sat-slot" title="${names[worn[s]] || "Leer"}" aria-pressed="${place === s}" aria-label="${name} · ${names[worn[s]] || "leer"}" data-seat="${s}" onclick="bag.pick(this)">${icon(worn[s] || (s === "hand" ? "staff" : s), !worn[s])}${name}</button>`,
    )
    .join("")}</div>
  <p>Blasse Symbole zeigen leere Plätze.</p></section>
  <section class="sat-panel"><div class="sat-title"><h2>Beutel</h2><small>${owned.size} Stück · ✓ angelegt</small></div>
  <div class="sat-items">${[...owned.keys()].map((id) => `<button data-relic="${id}" class="sat-item" aria-label="${names[id]}${at(id) ? " · angelegt" : ""}" aria-pressed="${id === selected}" onclick="bag.pick(this)">${icon(id)}${at(id) ? '<b aria-hidden="true">✓</b>' : ""}</button>`).join("")}</div>
  ${
    item
      ? `<div class="sat-card">${icon(selected)}<div><small>${current ? "Angelegt · " + slots[current] : "Im Beutel · " + slots[place]}</small><h3>${names[selected]}</h3><p>Herkunft · ${escapeText(String(item.origin))}</p></div></div>
  <div class="sat-actions">${fits(selected)
    .map(
      (s) =>
        `<button data-wear="${s}" onclick="bag.wear(this)">${s === current ? "Ablegen" : current && worn[s] ? "Ringe tauschen" : worn[s] ? "Ersetzen" : "Anlegen"}${fits(selected).length > 1 ? " · " + slots[s] : ""}</button>`,
    )
    .join("")}</div>
  ${worn[place] && !current ? `<p>Ersetzt ${names[worn[place]]}.</p>` : ""}`
      : `<p>${owned.size ? slots[place] + " · Noch kein passender Gegenstand im Beutel." : "Dein Beutel ist noch leer."}</p>`
  }
  <p class="sat-status" role="status">${message}</p>
  <p>Zur Hand passt beim Beobachten der Wanderstab, beim Vergleichen oder Begründen das Buch. Du wählst frei.</p></section></div>
  <details class="sat-foot"><summary>Woher kommt mein Gold?</summary><p>Der erste Sieg über das Orakel bringt 80 Gold. Jede neue gelöste Ortsaufgabe bringt 10 Gold. Beim ersten Sieg gibt es für die Mini-Prüfung 15 und für die epische Quest 40 Gold. Jede gelöste Tagesquest bringt 5 Gold. Die ersten sechs Tageserfolge liefern je ein weiteres Erinnerungsstück.</p></details>
  <p class="sat-foot">Reine Spielausstattung · ${local ? "Auswahl lokal auf diesem Gerät" : "Speicher nicht verfügbar, Auswahl nur für diese Sitzung"} · Kein Einfluss auf den Lernstand.</p></section>`;
  }
  function update(el) {
    const selector = ["seat", "relic", "wear"].find((k) => el.dataset[k]);
    const root = el.closest(".satchel");
    root.outerHTML = bag();
    document
      .querySelector(`.satchel [data-${selector}="${el.dataset[selector]}"]`)
      ?.focus({ preventScroll: true });
  }
  bag.pick = (el) => {
    message = "";
    if (el.dataset.seat) {
      place = el.dataset.seat;
      selected =
        worn[place] ||
        loot().items.find((i) => fits(i.id).includes(place) && !at(i.id))?.id ||
        loot().items.find((i) => fits(i.id).includes(place))?.id ||
        "";
    } else {
      selected = el.dataset.relic;
      const choices = fits(selected);
      place = at(selected) || choices.find((s) => !worn[s]) || choices[0];
    }
    update(el);
  };
  bag.wear = (el) => {
    const slot = el.dataset.wear,
      from = at(selected);
    if (!fits(selected).includes(slot) || !loot().items.some((i) => i.id === selected)) return;
    if (slot === from) {
      delete worn[slot];
      message = names[selected] + " abgelegt.";
    } else {
      if (from) {
        if (worn[slot]) worn[from] = worn[slot];
        else delete worn[from];
      }
      worn[slot] = selected;
      message = names[selected] + " angelegt · " + slots[slot] + ".";
    }
    place = slot;
    try {
      gameStore.setItem(key, JSON.stringify(worn));
      local = true;
    } catch {
      local = false;
    }
    update(el);
  };
  return bag;
})();

let step = 0,
  picks = {},
  shown = {},
  answer = "",
  checks = new Set(),
  reflection = false;
function options(items) {
  return items
    .map(
      (item, i) =>
        `<label><input type="radio" name="choice" ${picks[step] === i ? "checked" : ""} ${shown[step] ? "disabled" : ""} onchange="picks[${step}]=${i};document.querySelector('#show').disabled=false">${item}</label>`,
    )
    .join("");
}
function reveal(label, feedback) {
  if (shown[step])
    return `<div class="response" tabindex="-1" role="status">${feedback}</div><button onclick="resetStep()">Neu ansehen</button>`;
  return `<button id="show" class="primary" onclick="shown[step]=true;questXP.answer(step,picks[step]);render();const feedback=document.querySelector('.response');feedback.focus({preventScroll:true});feedback.scrollIntoView({block:'nearest'})" ${(step === 5 ? !answer.trim() : picks[step] == null) ? "disabled" : ""}>${label}</button>`;
}
function body() {
  const [choice, free] = q;
  if (step === 1)
    return (
      diagram() +
      '<button class="primary" onclick="visit(1)">Läufe vergleichen →</button><details><summary>Originaltext · Was wurde eigentlich gemessen?</summary>' +
      text[0] +
      "</details>"
    );
  if (step === 2) {
    const cards = diagram();
    const [intro, end] = text[1].split("<p>[[interaction:int-ch01-load]]</p>");
    return (
      cards +
      "<details><summary>Vollständiger Lerntext · S05 und S06</summary>" +
      text[0] +
      intro +
      end +
      text[2] +
      text[3] +
      "</details>" +
      "<strong>" +
      runs[1] +
      "</strong>" +
      options(runs.slice(2, 5)) +
      reveal("Reaktionen aufdecken", runs[8 + picks[2]]) +
      (shown[2]
        ? `<details ${reflection ? "open" : ""} ontoggle="if(this.isConnected)reflection=this.open"><summary>${runs[11]}</summary>Weitere Aufgabenmerkmale, Kontext und Erfassung des Erlebens. Keine dieser Fragen beweist eine Ursache.</details>`
        : "")
    );
  }

  if (step === 4)
    return (
      "<h2>Welche Aussage passt?</h2><p>" +
      choice.prompt +
      "</p>" +
      options(choice.options.map((o) => o.text)) +
      reveal("Antwort prüfen", choice.feedback_by_option[choice.options[picks[4]]?.id])
    );
  if (step === 5)
    return (
      `<h2>Deine Einordnung</h2><p>${free.prompt}</p><textarea maxlength="4000" aria-label="Deine Antwort" placeholder="Deine Antwort …" ${shown[5] ? "readonly" : ""} oninput="answer=this.value;document.querySelector('#show').disabled=!answer.trim()"></textarea>` +
      reveal(
        "Mit Musterlösung vergleichen",
        "<b>Musterlösung</b><p>" +
          free.model_answer +
          "</p>" +
          free.feedback +
          free.rubric
            .map(
              (c, i) =>
                `<label><input type="checkbox" ${checks.has(i) ? "checked" : ""} onchange="this.checked?checks.add(${i}):checks.delete(${i});if(checks.size){done.add(3);insights[3]=answer}">${c.criterion}</label>`,
            )
            .join(""),
      )
    );
  return (
    text[3] +
    `<details><summary>Quellen und Stand</summary><p>Pilotentwurf 0.2.0 · Keine unabhängige Fachfreigabe</p>${refs.map((r) => "<p>" + r + "</p>").join("")}</details><small>Antworten bleiben im persönlichen Spielstand.</small>`
  );
}
function resetStep() {
  delete picks[step];
  delete shown[step];
  if (step === 5) {
    answer = "";
    checks.clear();
  }
  if (step === 2) reflection = false;
  render();
  main.querySelector("[name=choice],textarea[aria-label]")?.focus({ preventScroll: true });
}

const story = [
  {
    title: "Post vom Kai",
    intro:
      "In unserer fiktiven Hafenstadt trägt die Botin Myra heute zwei Laufprotokolle unter dem Arm. Eine Möwe hat bereits versucht, das obere zu lesen.",
    prompt: "Was würdest du Myra als Erstes fragen?",
  },
  {
    title: "Zwei Tafeln auf der Tribüne",
    intro: "An der Laufbahn legt die fiktive Botin Myra zwei Wachstafeln auf die Tribüne.",
    prompt: "Was fällt dir beim Blick auf die beiden Läufe auf?",
  },
  {
    title: "Der Rat tagt",
    intro:
      "Auf dem Forum sucht unsere fiktive Botin Myra einen freien Platz für die nächste Frage. Zwischen dem Olivenhändler und einem Mann, der seit dem Frühstück das Wort hat, ist noch eine Bank frei.",
    prompt: "Welche Frage würdest du hier zur Diskussion stellen?",
  },
  {
    title: "Ein Platz am Rand",
    intro:
      "In der Palästra reicht dir die fiktive Botin Myra ihren Griffel. „Schreib ruhig in deinen Worten. Die feierliche Abschrift macht mein Bruder, der übt noch.“",
    prompt: "Welche Formulierung möchtest du dir merken?",
  },
  {
    title: "Die letzte freie Zeile",
    intro:
      "Im Hafenarchiv schlägt die fiktive Botin Myra das Logbuch auf. Unter dem Eintrag „Möwe vom Schreibtisch entfernt, zum dritten Mal“ ist noch Platz für dich.",
    prompt: "Was nimmst du aus dem Rundgang mit?",
  },
];
const places = ["Hafen", "Laufbahn", "Forum", "Palästra", "Archiv"];
const done = new Set(),
  notes = {},
  drafts = {};
let current = 0,
  view = "map",
  previous = null;
const main = document.querySelector("main");
const escapeText = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const returnButton = document.createElement("button");
returnButton.className = "exit";
returnButton.onclick = back;
document.body.insertBefore(returnButton, main);
function visit(i) {
  rememberPlace("ch01-l01", i);
  destination = "ch01-l01";
  if (view !== "read" && view !== "map" && view !== "lesson") focusUnit("ch01-l01");
  current = i;
  step = [1, 2, 4, 5, 6][i];
  openView("read");
}
function back() {
  if (previous) {
    const { name, y, focus } = previous;
    openView(name);
    window.scrollTo(0, y);
    main.querySelector(focus)?.focus({ preventScroll: true });
  } else openView("map");
}
function openView(name) {
  if (name === "practice") {
    practice.pick = null;
    practice.reverse = false;
    practice.revealed = false;
  }
  if (name === "week" || name === "map") week = calendarWeek();
  if (view === "arena") exams.leave();
  if (name === "map") activeHelp = -1;
  stopFlight();
  if (["book", "sources"].includes(name)) {
    if (view === "read" || view === "week")
      previous = { name: view, y: scrollY, focus: '.localtools button[data-target="' + name + '"]' };
  } else previous = null;
  view = name;
  render();
  window.scrollTo(0, 0);
  const target =
    view === "map"
      ? document.querySelector('.port[aria-current]:not([style*="display: none"])') || world
      : returnButton;
  target.focus({ preventScroll: true });
}
function noteKey() {
  return view === "lesson" ? destination : current;
}
function noteForm(prompt) {
  const id = noteKey();
  return `<div class="entry"><div class="kicker">Logbuch · freiwillig</div><label for="note">${prompt}</label><textarea maxlength="4000" id="note" oninput="drafts[noteKey()]=this.value;this.nextElementSibling.disabled=!this.value.trim();this.nextElementSibling.textContent='Notiz eintragen'"></textarea><button onclick="record()" ${drafts[id]?.trim() ? "" : "disabled"}>${notes[id] && notes[id] === drafts[id]?.trim() ? "Eingetragen ✓" : "Notiz eintragen"}</button></div>`;
}
function record() {
  const id = noteKey();
  const value = drafts[id]?.trim();
  if (!value) return;
  notes[id] = value;
  done.add(id);
  render();
  document.querySelector(".entry button").focus();
}
function courier(words) {
  return `<aside class="courier"><img alt="" src="${art("myra")}"><div class="speech"><div class="kicker">Myra · Botin von Asteria</div><p class="scene">${words}</p></div><div class="localtools"><button data-target="sources" onclick="openView('sources')">Quellen</button><button data-target="book" onclick="openView('book')">Logbuch</button></div></aside>`;
}
function saveWeek() {
  records[week] = parseInt(week.slice(-2)) % 2 ? runs[8 + attempts[week]] : q[0].feedback_by_option.b;
  render();
  main.querySelector(".later").focus();
}
function weekly() {
  const odd = parseInt(week.slice(-2)) % 2;
  const choices = odd ? runs.slice(2, 5) : q[0].options.map((o) => o.text);
  const selected = attempts[week];
  const feedback =
    selected == null ? "" : odd ? runs[8 + selected] : q[0].feedback_by_option[q[0].options[selected].id];
  return `<div class="stage">${courier(story[odd ? 1 : 2].intro)}
 <article class="scrollcase"><div class="kicker">Wochenquest · Woche ${week} · freiwillig</div>
 <h1>${odd ? "Post von der Laufbahn" : "Botschaft vom Forum"}</h1>
 <div class="copy">${odd ? "<p>Fiktives Beispiel · Lauf A und B jeweils 10 km in 60 Minuten auf flacher Strecke.</p>" : ""}
 <p>${odd ? runs[1] : q[0].prompt}</p>
 ${choices.map((s, i) => `<label><input type="radio" name="weekly" ${selected === i ? "checked" : ""} ${records[week] ? "disabled" : ""} onchange="attempts[week]=${i};questXP.answer(parseInt(week.slice(-2))%2?2:4,${i});render()">${s}</label>`).join("")}</div>
 ${feedback ? `<div class="response" role="status">${feedback}${odd ? "<br>Lauf A · " + runs[6] + " Lauf B · " + runs[7] : ""}</div>` : ""}
 ${records[week] ? "<strong>✓ Wochenquest im Logbuch</strong>" : selected == null ? "" : (odd ? selected === 0 : selected === 1) ? '<button class="primary" onclick="saveWeek()">Ins Logbuch übernehmen</button>' : "Du kannst eine andere Antwort ausprobieren."}
 <button class="later" onclick="openView('book')">Zum Logbuch →</button><small>Jeden Montag wechselt der Fall. Frühere Einträge bleiben im Logbuch.</small></article></div>`;
}
function render() {
  const old = document.activeElement;
  const focus = old.matches("[data-star]")
    ? '[data-star="' + old.dataset.star + '"]'
    : old.matches("[name=weekly]")
      ? "[name=weekly]:checked"
      : old.matches("[data-aid]")
        ? '[data-aid="' + old.dataset.aid + '"]'
        : old.matches(".jr-list button")
          ? ".jr-list [aria-current]"
          : old.closest(".folio") && old.getAttribute("aria-label")
            ? '[aria-label="' + old.getAttribute("aria-label") + '"]'
            : null;
  if (shown[2]) {
    done.add(1);
    insights[1] = runs[8 + picks[2]];
  }
  if (shown[4] && picks[4] === 1) {
    done.add(2);
    insights[2] = q[0].feedback_by_option.b;
  }
  if (shown[5] && checks.size) {
    done.add(3);
    insights[3] = answer;
  }
  document.body.className = view === "map" ? "explore" : view;
  returnButton.hidden = view === "map";
  returnButton.textContent = previous ? "← Zurück" : "← Zur Karte";
  if (view === "map") {
    main.innerHTML = "";
    city();
    return;
  }
  const scene = story[current];
  const place =
    view === "read"
      ? ["map", "palaestra", "certificate", "studio", "marble"][current]
      : view === "inventory"
        ? "studio"
        : view === "daily"
          ? "map"
          : view === "arena" || view === "practice"
            ? "palaestra"
            : view === "lesson"
              ? destination === "ch01-l02"
                ? "certificate"
                : "studio"
              : view === "places"
                ? "map"
                : view === "talents"
                  ? "night"
                  : view === "week"
                    ? parseInt(week.slice(-2)) % 2
                      ? "palaestra"
                      : "certificate"
                    : "marble";
  main.style.setProperty("--place", "url(" + art(place) + ")");
  main.style.setProperty("--anchor", view === "read" && current === 0 ? "left bottom" : "center");
  if (view === "oracle") main.innerHTML = oracle.scene();
  else if (view === "lesson" && gameStore.cases[destination]) {
    const id = destination.slice(0, 4);
    main.style.setProperty(
      "--place",
      id === "ch01" ? "url(" + art("map") + ")" : "url(/asteria/act1/" + id + ".webp)",
    );
    main.innerHTML = field.scene();
    drawArm();
  } else if (view === "inventory") main.innerHTML = bag();
  else if (view === "daily") main.innerHTML = daily.scene();
  else if (view === "arena") main.innerHTML = exams.scene();
  else if (view === "practice") main.innerHTML = practice();
  else if (view === "talents") main.innerHTML = stars();
  else if (view === "book" || view === "sources") main.innerHTML = journal();
  else if (view === "places") main.innerHTML = wayfinder();
  else if (view === "lesson") main.innerHTML = extended();
  else if (view === "anatomy") {
    main.innerHTML = anatomy();
    boneTools();
  } else if (view === "week") main.innerHTML = weekly();
  else {
    main.innerHTML = `<div class="stage">${courier(scene.intro)}<article class="scrollcase"><div class="kicker">Lektion 1 · ${places[current]}</div><h1>${scene.title}</h1><div class="copy">${current === 2 ? (shown[2] ? "" : '<button onclick="visit(1)">Zum Laufvergleich ↗</button>') + "<details><summary>Originaltext · Heute ist nicht langfristig [S06]</summary>" + text[2] + "</details>" : ""}${[1, 3].includes(current) ? support() : ""}${body()}${sectionLinks()}${noteForm(scene.prompt)}<button class="primary" onclick="openView('map')">← Zur Stadtkarte</button></div></article></div>`;
    applyTalent();
    equipLesson();
    if (step === 5) main.querySelector('textarea[aria-label="Deine Antwort"]').value = answer;
  }
  if (view === "read" || view === "lesson") document.querySelector("#note").value = drafts[noteKey()] || "";
  mountLessonActions();
  if (focus) {
    const next = main.querySelector(focus);
    const target = next?.disabled ? main.querySelector(".jr-bottom button:enabled") : next;
    target?.focus({ preventScroll: true });
  }
}
