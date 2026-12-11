/* Floor plans, drawn from the plans in the 1935 official guide (A. De Rinaldis, La R. Galleria Borghese in Roma).
   Front door at the bottom. Units are a 100-wide grid. id links a room to the guide; rooms without one are drawn plain. */
window.ROME_PLANS = window.ROME_PLANS || {};
window.ROME_PLANS.borghese = [
  { name: "Ground floor", sub: "Sculpture", door: "Front door", rooms: [
    { id: "r6", n: "VI", x: 0, y: 0, w: 20, h: 26 },
    { id: "r5", n: "V", x: 20, y: 0, w: 11, h: 26 },
    { id: "r4", n: "IV", x: 31, y: 0, w: 39, h: 26 },
    { t: "Stairs", x: 70, y: 0, w: 10, h: 26 },
    { id: "r3", n: "III", x: 80, y: 0, w: 20, h: 26 },
    { id: "r7", n: "VII", x: 11, y: 26, w: 20, h: 26 },
    { id: "r8", n: "VIII", x: 11, y: 52, w: 20, h: 26 },
    { id: "hall", t: "Entrance Hall", x: 31, y: 26, w: 39, h: 36 },
    { t: "Portico", x: 31, y: 62, w: 39, h: 16, open: 1 },
    { id: "r2", n: "II", x: 70, y: 26, w: 19, h: 26 },
    { id: "r1", n: "I", x: 70, y: 52, w: 19, h: 26 }
  ] },
  { name: "Upper floor", sub: "Paintings", rooms: [
    { n: "XVII", x: 0, y: 0, w: 9, h: 13, s: 1 },
    { n: "XVIII", x: 9, y: 0, w: 9, h: 13, s: 1 },
    { n: "XVI", x: 0, y: 13, w: 18, h: 13, s: 1 },
    { id: "r15", n: "XV", x: 18, y: 0, w: 13, h: 26 },
    { id: "r14", n: "XIV", x: 31, y: 0, w: 39, h: 26 },
    { t: "Stairs", x: 70, y: 0, w: 10, h: 26 },
    { n: "XIII", x: 80, y: 0, w: 10, h: 13, s: 1 },
    { n: "XII", x: 90, y: 0, w: 10, h: 13, s: 1 },
    { n: "XI", x: 80, y: 13, w: 20, h: 13, s: 1 },
    { id: "r19", n: "XIX", x: 11, y: 26, w: 20, h: 26 },
    { id: "r20", n: "XX", x: 11, y: 52, w: 20, h: 26 },
    { t: "Open to the hall below", x: 31, y: 26, w: 39, h: 36, open: 1 },
    { t: "Terrace", x: 31, y: 62, w: 39, h: 16, open: 1 },
    { id: "r9", n: "IX", x: 70, y: 26, w: 19, h: 26 },
    { id: "r10", n: "X", x: 70, y: 52, w: 19, h: 26 }
  ] }
];
