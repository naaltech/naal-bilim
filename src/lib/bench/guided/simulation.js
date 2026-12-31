import { hatchGlass, ink, pencilTexture } from "./pencil.js"
import { experiments } from "./experiments.js"
import { BL, TIP, HZT, ACK } from "./notes.js"
// Kimya motoru: türler, denge çözücü, hız tepkimeleri, ısı. Birimler: mol, mL, °C, kJ.
// k: renk soğurması (R,G,B; M başına). z: yük. s: katı rengi. o: su üstünde ayrı faz.
const SP = {
  Na: { f: "Na⁺", z: 1 },
  K: { f: "K⁺", z: 1 },
  Li: { f: "Li⁺", z: 1 },
  Ag: { f: "Ag⁺", z: 1 },
  Mg: { f: "Mg²⁺", z: 2 },
  Ca: { f: "Ca²⁺", z: 2 },
  Sr: { f: "Sr²⁺", z: 2 },
  Ba: { f: "Ba²⁺", z: 2 },
  Zn: { f: "Zn²⁺", z: 2 },
  Pb: { f: "Pb²⁺", z: 2 },
  Sn: { f: "Sn²⁺", z: 2 },
  Mn2: { f: "Mn²⁺", z: 2, k: [0, 0.1, 0.1] },
  Al: { f: "Al³⁺", z: 3 },
  Fe2: { f: "Fe²⁺", z: 2, k: [2.4, 0.3, 2.2] },
  Fe3: { f: "Fe³⁺", z: 3, k: [0.6, 4, 24] },
  Cu: { f: "Cu²⁺", z: 2, k: [9, 2, 0.2] },
  Ni: { f: "Ni²⁺", z: 2, k: [7, 1.5, 5.2] },
  Co: { f: "Co²⁺", z: 2, k: [0.6, 8, 3] },
  Cr3: { f: "Cr³⁺", z: 3, k: [14, 3, 13] },
  Cl: { f: "Cl⁻", z: -1 },
  Br: { f: "Br⁻", z: -1 },
  I: { f: "I⁻", z: -1 },
  NO3: { f: "NO₃⁻", z: -1 },
  SO4: { f: "SO₄²⁻", z: -2 },
  S2O3: { f: "S₂O₃²⁻", z: -2 },
  TT: { f: "S₄O₆²⁻", z: -2 },
  MnO4: { f: "MnO₄⁻", z: -1, k: [320, 900, 230] },
  SCN: { f: "SCN⁻", z: -1 },
  CuN: { f: "[Cu(NH₃)₄]²⁺", z: 2, k: [95, 42, 3] },
  AgN: { f: "[Ag(NH₃)₂]⁺", z: 1 },
  FeS: { f: "[FeSCN]²⁺", z: 2, k: [40, 1100, 1300] },
  CoC: { f: "[CoCl₄]²⁻", z: -2, k: [75, 28, 1] },
  AlO: { f: "[Al(OH)₄]⁻", z: -1 },
  ZnO4: { f: "[Zn(OH)₄]²⁻", z: -2 },
  Ac: { f: "CH₃COOH / CH₃COO⁻" },
  Formate: { f: "HCOOH / HCOO⁻" },
  NT: { f: "NH₃ / NH₄⁺" },
  CT: { f: "CO₂ / HCO₃⁻ / CO₃²⁻" },
  PT: { f: "H₃PO₄ / PO₄³⁻" },
  Cit: { f: "sitrik asit / sitrat" },
  Asc: { f: "C vitamini" },
  Cr6: { f: "CrO₄²⁻ / Cr₂O₇²⁻" },
  Ox: { f: "okzalat" },
  ClO: { f: "HClO / ClO⁻" },
  I2: { f: "I₂", k: [18, 200, 900] },
  Br2: { f: "Br₂", k: [6, 60, 330] },
  Cl2: { f: "Cl₂", k: [3, 1, 14] },
  HOOH: { f: "H₂O₂" },
  Suc: { f: "C₁₂H₂₂O₁₁" },
  Glu: { f: "C₆H₁₂O₆" },
  Ure: { f: "CO(NH₂)₂" },
  CuT: { f: "Cu²⁺-tartarat", z: 0, k: [75, 24, 1] },
  Car: { f: "karamel", k: [30, 180, 900] },
  St: { f: "nişasta" },
  AgNP: { f: "Ag nanoparçacık", k: [20, 260, 2400] },
  CuNP: { f: "Cu nanoparçacık", k: [25, 260, 420] },
  Soap: { f: "sabun (RCOONa)" },
  Gly: { f: "gliserin" },
  Cas: { f: "kazein" },
  Tea: { f: "çay boyası" },
  Fat: { f: "yağ" },
  EtOH: { f: "C₂H₅OH", M: 46, d: 0.79, b: 78, H: 1367 },
  MeOH: { f: "CH₃OH", M: 32, d: 0.79, b: 65, H: 726 },
  PrOH: { f: "C₃H₇OH", M: 60, d: 0.8, b: 97, H: 2021 },
  Ace: { f: "CH₃COCH₃", M: 58, d: 0.79, b: 56, H: 1790 },
  Glyc: { f: "C₃H₈O₃", M: 92, d: 1.26, b: 290, H: 1655 },
  EtAc: { f: "CH₃COOC₂H₅", M: 88, d: 0.9, b: 77, o: 1, H: 2238 },
  Hex: { f: "C₆H₁₄", M: 86, d: 0.66, b: 69, o: 1, H: 4163 },
  Hexe: { f: "C₆H₁₂", M: 84, d: 0.67, b: 63, o: 1, H: 4003 },
  Oil: { f: "yağ (trigliserit)", M: 880, d: 0.92, b: 300, o: 1, H: 33000, c: [245, 205, 70] },
  Mgs: { f: "Mg(k)", M: 24.3, m: 1, s: [200, 206, 212] },
  Als: { f: "Al(k)", M: 27, m: 1, s: [190, 198, 206] },
  Zns: { f: "Zn(k)", M: 65.4, m: 1, s: [150, 160, 172] },
  Fes: { f: "Fe(k)", M: 55.8, m: 1, s: [98, 100, 106] },
  Nis: { f: "Ni(k)", M: 58.7, m: 1, s: [165, 165, 155] },
  Sns: { f: "Sn(k)", M: 118.7, m: 1, s: [195, 198, 200] },
  Pbs: { f: "Pb(k)", M: 207, m: 1, s: [88, 92, 104] },
  Cus: { f: "Cu(k)", M: 63.5, m: 1, s: [200, 104, 52] },
  Ags: { f: "Ag(k)", M: 107.9, m: 1, s: [225, 230, 238] },
  Cas_: { f: "Ca(k)", M: 40, m: 1, s: [205, 200, 185] },
  Nas: { f: "Na(k)", M: 23, m: 1, s: [215, 215, 205] },
  Lis: { f: "Li(k)", M: 7, m: 1, s: [195, 195, 190] },
  Ks: { f: "K(k)", M: 39, m: 1, s: [180, 185, 200] },
  AgCl: { f: "AgCl↓", M: 143, s: [240, 240, 245] },
  AgBr: { f: "AgBr↓", M: 188, s: [245, 238, 190] },
  AgI: { f: "AgI↓", M: 235, s: [245, 232, 120] },
  Ag2CrO4: { f: "Ag₂CrO₄↓", M: 332, s: [165, 40, 30] },
  PbI2: { f: "PbI₂↓", M: 461, s: [255, 205, 10] },
  PbCl2: { f: "PbCl₂↓", M: 278, s: [245, 245, 248] },
  PbSO4: { f: "PbSO₄↓", M: 303, s: [242, 242, 240] },
  PbCrO4: { f: "PbCrO₄↓", M: 323, s: [255, 190, 0] },
  BaSO4: { f: "BaSO₄↓", M: 233, s: [250, 250, 250] },
  BaCrO4: { f: "BaCrO₄↓", M: 253, s: [245, 225, 80] },
  CaSO4: { f: "CaSO₄↓", M: 136, s: [240, 238, 232] },
  CaCO3: { f: "CaCO₃", M: 100, s: [245, 243, 235] },
  BaCO3: { f: "BaCO₃↓", M: 197, s: [248, 248, 246] },
  MgCO3: { f: "MgCO₃↓", M: 84, s: [245, 245, 245] },
  CuCO3: { f: "CuCO₃↓", M: 123, s: [70, 175, 150] },
  ZnCO3: { f: "ZnCO₃↓", M: 125, s: [240, 240, 240] },
  CaOx: { f: "CaC₂O₄↓", M: 128, s: [245, 245, 245] },
  Ca3P: { f: "Ca₃(PO₄)₂↓", M: 310, s: [245, 245, 240] },
  CuOH: { f: "Cu(OH)₂↓", M: 97.6, s: [80, 160, 225] },
  FeOH3: { f: "Fe(OH)₃↓", M: 107, s: [165, 75, 25] },
  FeOH2: { f: "Fe(OH)₂↓", M: 90, s: [90, 130, 105] },
  MgOH: { f: "Mg(OH)₂", M: 58, s: [245, 247, 250] },
  AlOH: { f: "Al(OH)₃", M: 78, s: [238, 242, 248] },
  ZnOH: { f: "Zn(OH)₂↓", M: 99, s: [240, 242, 245] },
  NiOH: { f: "Ni(OH)₂↓", M: 93, s: [130, 205, 130] },
  CoOH: { f: "Co(OH)₂↓", M: 93, s: [215, 120, 160] },
  PbOH: { f: "Pb(OH)₂↓", M: 241, s: [240, 240, 240] },
  CaOH: { f: "Ca(OH)₂", M: 74, s: [245, 245, 240] },
  CrOH: { f: "Cr(OH)₃↓", M: 103, s: [110, 145, 120] },
  MnO2: { f: "MnO₂", M: 87, s: [40, 34, 34] },
  S: { f: "S₈", M: 32, s: [250, 225, 70] },
  C: { f: "C", M: 12, s: [22, 20, 22] },
  CuO: { f: "CuO", M: 79.5, s: [35, 30, 30] },
  Cu2O: { f: "Cu₂O↓", M: 143, s: [190, 60, 25] },
  CaO: { f: "CaO", M: 56, s: [245, 243, 238] },
  MgO: { f: "MgO", M: 40, s: [252, 252, 252] },
  FeSs: { f: "FeS", M: 88, s: [55, 50, 48] },
  I2s: { f: "I₂(k)", M: 254, s: [62, 42, 82] },
  CuSa: { f: "CuSO₄ (susuz)", M: 160, s: [235, 240, 242] },
  Curd: { f: "kazein pıhtısı", M: 1, s: [250, 244, 225] },
  Yst: { f: "maya", M: 1, s: [200, 170, 120] },
  Sand: { f: "kum (SiO₂)", M: 60, s: [205, 175, 120] },
  Sts: { f: "nişasta(k)", M: 1, s: [250, 250, 250] },
  Zeo: { f: "aktif kömür", M: 12, s: [25, 25, 28] },
}
const WA = {
  Ac: [0, 1.8e-5],
  Formate: [0, 1.8e-4],
  NT: [1, 5.6e-10],
  CT: [0, 4.5e-7, 4.7e-11],
  PT: [0, 7.1e-3, 6.3e-8, 4.5e-13],
  Cit: [0, 7.4e-4, 1.7e-5, 4e-7],
  Asc: [0, 8e-5],
  Cr6: [-1, 3e-7],
  Ox: [0, 0.056, 1.5e-4],
  ClO: [0, 3e-8],
}
const TOK = {
  NH3: ["NT", 1],
  CO3: ["CT", 2],
  HCO3: ["CT", 1],
  H2CO3: ["CT", 0],
  PO4: ["PT", 3],
  C2O4: ["Ox", 2],
  CrO4: ["Cr6", 1],
}
function frac(k, H, i) {
  const w = WA[k]
  let t = 1,
    s = 1,
    a = [1]
  for (let j = 1; j < w.length; j++) {
    t *= w[j] / H
    a.push(t)
    s += t
  }
  return i === undefined ? a.map((x) => x / s) : a[i] / s
}
function charge(sp, V, H) {
  let q = 0
  for (const k in sp) {
    const n = sp[k]
    if (!(n > 0)) continue
    const w = WA[k]
    if (w) {
      let t = 1,
        s = 1,
        z = w[0]
      for (let j = 1; j < w.length; j++) {
        t *= w[j] / H
        s += t
        z += t * (w[0] - j)
      }
      q += (n * z) / s
    } else {
      const p = SP[k]
      if (p && p.z) q += n * p.z
    }
  }
  return q / V + H - 1e-14 / H
}
function calcPH(sp, w) {
  if (w < 0.3) return null
  const V = w / 1000
  let a = -1.3,
    b = 15.3
  for (let i = 0; i < 34; i++) {
    const m = (a + b) / 2
    charge(sp, V, 10 ** -m) > 0 ? (a = m) : (b = m)
  }
  return (a + b) / 2
}
const conc = (sp, w, k, H) => {
  const V = w / 1000
  if (k == "H") return H
  if (k == "OH") return 1e-14 / H
  const t = TOK[k]
  return t ? ((sp[t[0]] || 0) * frac(t[0], H, t[1])) / V : (sp[k] || 0) / V
}
// Dengeler: r → p (çözünmüş) ya da s (katı). lk = log K (çökelme yönünde)
const EQ = [
  ["Ag:1 Cl:1", "AgCl", 9.74, "Ag⁺ + Cl⁻ → AgCl(k)"],
  ["Ag:1 Br:1", "AgBr", 12.3, "Ag⁺ + Br⁻ → AgBr(k)"],
  ["Ag:1 I:1", "AgI", 16.1, "Ag⁺ + I⁻ → AgI(k)"],
  ["Ag:2 CrO4:1", "Ag2CrO4", 11.95, "2Ag⁺ + CrO₄²⁻ → Ag₂CrO₄(k)"],
  ["Pb:1 I:2", "PbI2", (T) => 8.1 - 0.024 * (T - 25), "Pb²⁺ + 2I⁻ → PbI₂(k)"],
  ["Pb:1 Cl:2", "PbCl2", (T) => 4.8 - 0.014 * (T - 25), "Pb²⁺ + 2Cl⁻ ⇌ PbCl₂(k)"],
  ["Pb:1 SO4:1", "PbSO4", 7.7, "Pb²⁺ + SO₄²⁻ → PbSO₄(k)"],
  ["Pb:1 CrO4:1", "PbCrO4", 12.6, "Pb²⁺ + CrO₄²⁻ → PbCrO₄(k)"],
  ["Ba:1 SO4:1", "BaSO4", 9.97, "Ba²⁺ + SO₄²⁻ → BaSO₄(k)"],
  ["Ba:1 CrO4:1", "BaCrO4", 9.9, "Ba²⁺ + CrO₄²⁻ → BaCrO₄(k)"],
  ["Ca:1 SO4:1", "CaSO4", 4.3, "Ca²⁺ + SO₄²⁻ ⇌ CaSO₄(k)"],
  ["Ca:1 CO3:1", "CaCO3", 8.48, "Ca²⁺ + CO₃²⁻ ⇌ CaCO₃(k)"],
  ["Ba:1 CO3:1", "BaCO3", 8.6, "Ba²⁺ + CO₃²⁻ → BaCO₃(k)"],
  ["Mg:1 CO3:1", "MgCO3", 5.2, "Mg²⁺ + CO₃²⁻ → MgCO₃(k)"],
  ["Cu:1 CO3:1", "CuCO3", 9.9, "Cu²⁺ + CO₃²⁻ → CuCO₃(k)"],
  ["Zn:1 CO3:1", "ZnCO3", 10, "Zn²⁺ + CO₃²⁻ → ZnCO₃(k)"],
  ["Ca:1 C2O4:1", "CaOx", 8.6, "Ca²⁺ + C₂O₄²⁻ → CaC₂O₄(k)"],
  ["Ca:3 PO4:2", "Ca3P", 28, "3Ca²⁺ + 2PO₄³⁻ → Ca₃(PO₄)₂(k)"],
  ["Cu:1 OH:2", "CuOH", 19.3, "Cu²⁺ + 2OH⁻ → Cu(OH)₂(k)"],
  ["Fe3:1 OH:3", "FeOH3", 38, "Fe³⁺ + 3OH⁻ → Fe(OH)₃(k)"],
  ["Fe2:1 OH:2", "FeOH2", 16, "Fe²⁺ + 2OH⁻ → Fe(OH)₂(k)"],
  ["Mg:1 OH:2", "MgOH", 11.2, "Mg²⁺ + 2OH⁻ ⇌ Mg(OH)₂(k)"],
  ["Al:1 OH:3", "AlOH", 32.5, "Al³⁺ + 3OH⁻ → Al(OH)₃(k)"],
  ["Zn:1 OH:2", "ZnOH", 16.5, "Zn²⁺ + 2OH⁻ → Zn(OH)₂(k)"],
  ["Ni:1 OH:2", "NiOH", 15.2, "Ni²⁺ + 2OH⁻ → Ni(OH)₂(k)"],
  ["Co:1 OH:2", "CoOH", 14.8, "Co²⁺ + 2OH⁻ → Co(OH)₂(k)"],
  ["Pb:1 OH:2", "PbOH", 14.9, "Pb²⁺ + 2OH⁻ → Pb(OH)₂(k)"],
  ["Ca:1 OH:2", "CaOH", 5.2, "Ca²⁺ + 2OH⁻ ⇌ Ca(OH)₂(k)"],
  ["Cr3:1 OH:3", "CrOH", 30, "Cr³⁺ + 3OH⁻ → Cr(OH)₃(k)"],
  ["Cu:1 NH3:4", "CuN", 15.6, "Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺"],
  ["Ag:1 NH3:2", "AgN", 7.2, "Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺"],
  ["Fe3:1 SCN:1", "FeS", (T) => 2.2 - 0.012 * (T - 25), "Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺"],
  ["Co:1 Cl:4", "CoC", (T) => -2.55 + 0.028 * (T - 25), "[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O"],
  ["Al:1 OH:4", "AlO", 33.3, "Al(OH)₃(k) + OH⁻ → [Al(OH)₄]⁻"],
  ["Zn:1 OH:4", "ZnO4", 17.2, "Zn(OH)₂(k) + 2OH⁻ → [Zn(OH)₄]²⁻"],
].map(([r, p, lk, eq]) => ({
  r: r.split(" ").map((x) => {
    const [a, b] = x.split(":")
    return [a, +b, TOK[a] ? TOK[a][0] : a]
  }),
  p,
  lk,
  eq,
  solid: !!SP[p].s,
}))
// Suda çözünen katılar: iyonlar, molar kütle, çözünürlük g/100 g su (0,50,100 °C), çözünme ısısı, renk
const SOL = {
  NaCl: ["Na:1 Cl:1", 58.4, 35.7, 37, 39.8, 3.9],
  KCl: ["K:1 Cl:1", 74.6, 28, 43, 56, 17.2],
  KNO3: ["K:1 NO3:1", 101, 13, 85, 246, 34.9],
  NH4Cl: ["NT:1 Cl:1", 53.5, 29, 50, 77, 14.8],
  NH4NO3: ["NT:1 NO3:1", 80, 118, 344, 871, 25.7],
  CaCl2: ["Ca:1 Cl:2", 111, 59, 130, 159, -81.3],
  NaOH: ["Na:1", 40, 42, 145, 347, -44.5],
  KOH: ["K:1", 56, 95, 140, 178, -57.6],
  Na2CO3: ["Na:2 CT:1", 106, 7, 47, 45, -27],
  NaHCO3: ["Na:1 CT:1", 84, 6.9, 14.5, 23, 17],
  CuSO4: ["Cu:1 SO4:1", 249.7, 31, 66, 203, 6, [25, 105, 215]],
  KMnO4: ["K:1 MnO4:1", 158, 2.8, 17, 32, 43, [60, 10, 60]],
  K2Cr2O7: ["K:2 Cr6:2", 294, 4.9, 37, 100, 66, [240, 95, 10]],
  Suc: ["Suc:1", 342, 179, 260, 487, 5.4],
  Glu: ["Glu:1", 180, 54, 243, 560, 11],
  NaAc: ["Na:1 Ac:1", 82, 119, 135, 170, -17],
  Cit: ["Cit:1", 192, 96, 244, 525, 18],
  Asc: ["Asc:1", 176, 18, 50, 90, 20],
  Urea: ["Ure:1", 60, 67, 205, 733, 15],
  NaCit: ["Na:3 Cit:1", 258, 60, 100, 150, 5],
  FeCl3: ["Fe3:1 Cl:3", 270, 74, 315, 536, -10, [205, 140, 25]],
  CoCl2: ["Co:1 Cl:2", 238, 43, 90, 106, 5, [205, 35, 85]],
  Na2SO4: ["Na:2 SO4:1", 142, 5, 47, 42, -2],
  H2C2O4: ["Ox:1", 126, 3.5, 31, 120, 40],
  KI: ["K:1 I:1", 166, 128, 168, 206, 20],
}
for (const k in SOL) {
  const a = SOL[k]
  SOL[k] = {
    i: a[0].split(" ").map((x) => [x.split(":")[0], +x.split(":")[1]]),
    M: a[1],
    q: [a[2], a[3], a[4]],
    h: a[5],
    c: a[6] || [250, 250, 252],
  }
  SP["s_" + k] = { f: k + "(k)", M: a[1], s: SOL[k].c, sol: k }
}
SP.s_CuSO4.f = "CuSO₄·5H₂O(k)"
function solub(k, T) {
  const [a, b, c] = SOL[k].q,
    x = Math.max(0, Math.min(1.1, T / 100))
  return x < 0.5 ? a + (b - a) * x * 2 : b + (c - b) * (x - 0.5) * 2
}
const IND = {
  ff: {
    n: "fenolftalein",
    g: [
      [8.2, [0, 0.05, 0]],
      [9.8, [0.1, 2.6, 1]],
    ],
  },
  mo: {
    n: "metil oranj",
    g: [
      [3.1, [0.1, 2.2, 2.2]],
      [4.4, [0.05, 0.55, 2.8]],
    ],
  },
  btb: {
    n: "bromtimol mavisi",
    g: [
      [6, [0.1, 0.35, 2.6]],
      [7.6, [2.6, 1.1, 0.1]],
    ],
  },
  tur: {
    n: "turnusol",
    g: [
      [5, [0.2, 2.2, 1.7]],
      [8, [2, 1.5, 0.2]],
    ],
  },
  uni: {
    n: "evrensel indikatör",
    g: [
      [1, [0.05, 2.8, 2.6]],
      [4, [0.02, 1, 2.8]],
      [6, [0.05, 0.2, 2.6]],
      [7, [1.6, 0.25, 1.8]],
      [9, [2.6, 0.9, 0.25]],
      [11, [2.3, 2.3, 0.15]],
      [13, [1.3, 2.7, 0.25]],
    ],
  },
  lah: {
    n: "kırmızı lahana suyu",
    g: [
      [2, [0.1, 2.6, 1.6]],
      [5, [0.7, 2.1, 0.8]],
      [7, [1.5, 1.8, 0.4]],
      [9, [2.4, 1.1, 0.3]],
      [11, [2, 0.4, 1.2]],
      [13, [0.2, 0.35, 2.4]],
    ],
  },
  cay: {
    n: "demli çay",
    g: [
      [3, [0.1, 0.55, 1.9]],
      [6, [0.25, 1.2, 2.8]],
      [9, [1.1, 2.4, 3.6]],
    ],
  },
}
function indK(id, pH) {
  const g = IND[id].g
  if (pH <= g[0][0]) return g[0][1]
  for (let i = 1; i < g.length; i++)
    if (pH <= g[i][0]) {
      const t = (pH - g[i - 1][0]) / (g[i][0] - g[i - 1][0])
      return g[i - 1][1].map((x, j) => x + (g[i][1][j] - x) * t)
    }
  return g[g.length - 1][1]
}
// Metaller: katı, iyon, yük, E°, asit hızı
const MET = [
  ["Ks", "K", 1, -2.93, 0],
  ["Cas_", "Ca", 2, -2.87, 0],
  ["Nas", "Na", 1, -2.71, 0],
  ["Lis", "Li", 1, -3.04, 0],
  ["Mgs", "Mg", 2, -2.37, 3e-3],
  ["Als", "Al", 3, -1.66, 2e-4],
  ["Zns", "Zn", 2, -0.76, 3.5e-4],
  ["Fes", "Fe2", 2, -0.44, 1e-4],
  ["Nis", "Ni", 2, -0.25, 1e-5],
  ["Sns", "Sn", 2, -0.14, 1.5e-5],
  ["Pbs", "Pb", 2, -0.13, 3e-6],
  ["Cus", "Cu", 2, 0.34, 0],
  ["Ags", "Ag", 1, 0.8, 0],
]
const q10 = (T) => 2 ** ((T - 25) / 10),
  lim = (n, a) => Math.min(1, n / a)
const RX = [],
  kf = (n) => (n == 1 ? "" : n),
  gcd = (a, b) => (b ? gcd(b, a % b) : a)
for (const [m, i, z, E, k] of MET) {
  const nm = SP[m].f.replace("(k)", "")
  if (k)
    RX.push({
      id: m + "H",
      eq:
        z % 2
          ? `2${nm}(k) + ${2 * z}H⁺ → 2${SP[i].f} + ${kf(z)}H₂(g)`
          : `${nm}(k) + ${z}H⁺ → ${SP[i].f} + ${kf(z / 2)}H₂(g)`,
      o: "Metal yüzeyinden renksiz gaz kabarcıkları çıktı, metal aşındı.",
      h: 96.5 * E,
      d: { [m]: -1 / z, [i]: 1 / z },
      g: { H2: 0.5 },
      r: (v, c) => (c("H") > 1e-4 ? k * v.ar(m) * Math.min(c("H"), 4) * q10(v.T) * lim(v.sp[m], 0.002) * 3 : 0),
    })
  if (E < -2.5)
    RX.push({
      id: m + "W",
      eq: `${z == 2 ? "" : 2}${nm}(k) + 2H₂O(s) → ${z == 2 ? "" : 2}${SP[i].f} + 2OH⁻ + H₂(g)`,
      o: "Metal suyla şiddetli tepkimeye girdi; gaz ve ısı çıktı, çözelti bazikleşti.",
      h: -190 / z,
      d: { [m]: -1 / z, [i]: 1 / z },
      g: { H2: 0.5 },
      spark: m != "Cas_",
      r: (v) => (v.w > 5 ? { Ks: 3e-3, Nas: 1.6e-3, Lis: 7e-4, Cas_: 9e-4 }[m] * 3 * lim(v.sp[m], 0.001) : 0),
    })
  for (const [m2, i2, z2, E2] of MET)
    if (E2 > E + 0.05 && E > -2.5 && E2 > -0.8)
      RX.push({
        id: m + i2,
        eq: (() => {
          const g = gcd(z, z2),
            a = kf(z2 / g),
            b = kf(z / g)
          return `${a}${nm}(k) + ${b}${SP[i2].f} → ${a}${SP[i].f} + ${b}${SP[m2].f}`
        })(),
        o: `${SP[i].f} çözeltiye geçti, ${nm} yüzeyinde ${SP[m2].f.replace("(k)", "")} birikti.`,
        h: -96.5 * (E2 - E),
        coat: [m, m2],
        d: { [m]: -1 / z, [i2]: -1 / z2, [i]: 1 / z, [m2]: 1 / z2 },
        r: (v, c) =>
          c(i2) > 1e-5 ? 2.2e-3 * Math.min(1.5, c(i2) * 3) * v.ar(m) * q10(v.T) * lim(v.sp[m], 0.001) : 0,
      })
}
const fast =
  (...ks) =>
  (v) =>
    3 * Math.min(...ks.map(([k, n]) => (v.sp[k] || 0) / n))
RX.push(
  {
    id: "AlOHm",
    eq: "2Al(k) + 2OH⁻ + 6H₂O → 2[Al(OH)₄]⁻ + 3H₂(g)",
    o: "Alüminyum bazda çözündü, H₂ gazı çıktı (amfoter metal).",
    h: -415,
    d: { Als: -1, AlO: 1 },
    g: { H2: 1.5 },
    r: (v, c) =>
      c("OH") > 0.01 ? 1.4e-3 * Math.min(2, c("OH")) * v.ar("Als") * q10(v.T) * lim(v.sp.Als, 0.002) : 0,
  },
  {
    id: "CuHNO3",
    eq: "Cu(k) + 4HNO₃(der.) → Cu(NO₃)₂ + 2NO₂(g) + 2H₂O",
    o: "Kahverengi NO₂ gazı çıktı, çözelti mavi-yeşil oldu. Bu tepkime çeker ocakta yapılır.",
    h: -120,
    d: { Cus: -1, NO3: -2, Cu: 1 },
    g: { NO2: 2 },
    r: (v, c) => (c("H") > 3 && c("NO3") > 3 ? 1.2e-3 * lim(v.sp.Cus, 0.002) * q10(v.T) : 0),
  },
  {
    id: "H2O2",
    eq: "2H₂O₂(suda) → 2H₂O(s) + O₂(g)",
    o: "Hızla oksijen gazı çıktı ve karışım ısındı.",
    h: -98,
    foam: 1,
    d: { HOOH: -1 },
    g: { O2: 0.5 },
    r: (v, c) =>
      v.sp.HOOH *
      q10(v.T) *
      (3e-7 +
        0.05 * lim(v.sp.MnO2 || 0, 0.004) +
        0.08 * Math.min(1, c("I") * 3) * (c("H") < 1e-3) +
        0.14 * lim(v.sp.Yst || 0, 1) * Math.exp(-(((v.T - 38) / 13) ** 2)) +
        0.004 * Math.min(1, c("Fe3") * 10)),
  },
  {
    id: "S2O3",
    eq: "S₂O₃²⁻ + 2H⁺ → S(k) + SO₂(g) + H₂O",
    o: "Çözelti kolloit kükürt nedeniyle yavaş yavaş bulanıklaştı.",
    h: -20,
    d: { S2O3: -1, S: 1 },
    g: { SO2: 0.15 },
    r: (v, c) => (v.sp.I > 1e-4 ? 0 : (0.022 * c("S2O3") * c("H") * q10(v.T) * v.w) / 1000),
  },
  {
    id: "MnFe",
    eq: "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O",
    o: "Mor renk kayboldu: MnO₄⁻ indirgendi, Fe²⁺ yükseltgendi.",
    h: -250,
    d: { MnO4: -1, Fe2: -5, Mn2: 1, Fe3: 5 },
    r: (v, c) => (c("H") > 1e-3 ? fast(["MnO4", 1], ["Fe2", 5])(v) : 0),
  },
  {
    id: "MnHO",
    eq: "2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂(g) + 8H₂O",
    o: "Mor renk kayboldu ve O₂ gazı çıktı.",
    h: -300,
    d: { MnO4: -1, HOOH: -2.5, Mn2: 1 },
    g: { O2: 2.5 },
    r: (v, c) => (c("H") > 1e-3 ? fast(["MnO4", 1], ["HOOH", 2.5])(v) * 0.4 : 0),
  },
  {
    id: "MnOx",
    eq: "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂(g) + 8H₂O",
    o: "Renk önce yavaş, sonra hızla açıldı: oluşan Mn²⁺ katalizör gibi davrandı.",
    h: -300,
    d: { MnO4: -1, Ox: -2.5, Mn2: 1 },
    g: { CO2: 5 },
    r: (v, c) => (c("H") > 1e-3 ? Math.min(v.sp.MnO4, v.sp.Ox / 2.5) * (0.0025 + 18 * c("Mn2")) * q10(v.T) : 0),
  },
  {
    id: "MnAlk",
    eq: "3C₆H₁₂ + 2MnO₄⁻ + 4H₂O → 3C₆H₁₂(OH)₂ + 2MnO₂(k) + 2OH⁻",
    o: "Mor renk kayboldu, kahverengi MnO₂ oluştu: molekülde çift bağ var.",
    h: -100,
    d: { MnO4: -1, Hexe: -1.5, MnO2: 1 },
    r: (v) => 0.35 * Math.min(v.sp.MnO4, v.sp.Hexe / 1.5) * (1 + 3 * v.stir),
  },
  {
    id: "CrEt",
    eq: "3C₂H₅OH + 2Cr₂O₇²⁻ + 16H⁺ → 3CH₃COOH + 4Cr³⁺ + 11H₂O",
    o: "Turuncu Cr₂O₇²⁻ yeşil Cr³⁺ iyonuna indirgendi; alkol yükseltgendi.",
    h: -180,
    d: { Cr6: -1, EtOH: -0.75, Cr3: 1, Ac: 0.75 },
    r: (v, c) => (c("H") > 0.05 ? 0.012 * Math.min(v.sp.Cr6, v.sp.EtOH) * q10(v.T) : 0),
  },
  {
    id: "IHO",
    eq: "H₂O₂ + 2I⁻ + 2H⁺ → I₂ + 2H₂O",
    o: "I⁻ iyonu I₂ye yükseltgendi, sarı-kahverengi renk belirdi.",
    h: -150,
    d: { I: -2, HOOH: -1, I2: 1 },
    r: (v, c) => (c("H") > 1e-3 ? (0.05 * c("HOOH") * c("I") * q10(v.T) * v.w) / 1000 : 0),
  },
  {
    id: "IS",
    eq: "I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻",
    o: "İyodun rengi kayboldu.",
    h: -30,
    d: { I2: -1, S2O3: -2, I: 2, TT: 1 },
    r: fast(["I2", 1], ["S2O3", 2]),
  },
  {
    id: "IAsc",
    eq: "C₆H₈O₆ + I₂ → C₆H₆O₆ + 2I⁻ + 2H⁺",
    o: "C vitamini iyodu indirgedi, renk kayboldu.",
    h: -30,
    d: { I2: -1, Asc: -1, I: 2 },
    r: fast(["I2", 1], ["Asc", 1]),
  },
  {
    id: "ClI",
    eq: "Cl₂ + 2I⁻ → 2Cl⁻ + I₂",
    o: "Klor, iyodu bileşiğinden ayırdı: kahverengi I₂ oluştu.",
    h: -160,
    d: { Cl2: -1, I: -2, Cl: 2, I2: 1 },
    r: fast(["Cl2", 1], ["I", 2]),
  },
  {
    id: "ClBr",
    eq: "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂",
    o: "Klor, bromu bileşiğinden ayırdı: turuncu Br₂ oluştu.",
    h: -90,
    d: { Cl2: -1, Br: -2, Cl: 2, Br2: 1 },
    r: fast(["Cl2", 1], ["Br", 2]),
  },
  {
    id: "BrI",
    eq: "Br₂ + 2I⁻ → 2Br⁻ + I₂",
    o: "Brom, iyodu bileşiğinden ayırdı.",
    h: -70,
    d: { Br2: -1, I: -2, Br: 2, I2: 1 },
    r: fast(["Br2", 1], ["I", 2]),
  },
  {
    id: "BrAlk",
    eq: "C₆H₁₂ + Br₂ → C₆H₁₂Br₂",
    o: "Bromlu suyun turuncu rengi hemen kayboldu: çift bağa katılma oldu.",
    h: -120,
    d: { Br2: -1, Hexe: -1 },
    r: (v) => 0.6 * Math.min(v.sp.Br2, v.sp.Hexe) * (1 + 3 * v.stir),
  },
  {
    id: "ClOI",
    eq: "ClO⁻ + 2I⁻ + H₂O → Cl⁻ + I₂ + 2OH⁻",
    o: "İyodür yükseltgendi, kahverengi I₂ oluştu.",
    h: -100,
    d: { ClO: -1, I: -2, Cl: 1, I2: 1 },
    r: fast(["ClO", 1], ["I", 2]),
  },
  {
    id: "ClO",
    eq: "ClO⁻ + Cl⁻ + 2H⁺ → Cl₂(g) + H₂O",
    warn: "Zehirli klor gazı çıktı! Çamaşır suyu hiçbir zaman asitle karıştırılmaz.",
    o: "Sarı-yeşil, zehirli Cl₂ gazı çıktı.",
    h: -20,
    d: { ClO: -1, Cl: -1 },
    g: { Cl2: 1 },
    r: (v, c) => (c("H") > 1e-5 ? 0.4 * Math.min(v.sp.ClO, v.sp.Cl) : 0),
  },
  {
    id: "CO2",
    eq: "H₂CO₃(suda) → H₂O(s) + CO₂(g)",
    o: "Karbonik asit bozundu, kabarcıklar hâlinde CO₂ gazı çıktı.",
    h: 0,
    foam: 0.5,
    d: { CT: -1 },
    g: { CO2: 1 },
    r: (v, c) =>
      ((Math.max(0, c("H2CO3") - (v.T < 100 ? 0.036 * 2 ** ((25 - v.T) / 22) : 0)) * v.w) / 1000) *
      (0.9 + 2 * v.stir),
  },
  {
    id: "NH3",
    eq: "NH₄⁺ + OH⁻ → NH₃(g) + H₂O",
    o: "Keskin kokulu NH₃ gazı çıktı; nemli kırmızı turnusol maviye döner.",
    h: 30,
    d: { NT: -1 },
    g: { NH3: 1 },
    r: (v, c) => (v.T > 50 && !(v.sp.Kap > 0) ? (((c("NH3") * v.w) / 1000) * 0.02 * (v.T - 50)) / 20 : 0),
  },
  {
    id: "Tol",
    eq: "2[Ag(NH₃)₂]⁺ + RCHO + 3OH⁻ → 2Ag(k) + RCOO⁻ + 4NH₃ + 2H₂O",
    o: "Tüpün iç yüzeyinde parlak gümüş ayna oluştu: aldehit grubu var.",
    h: -150,
    mirror: 1,
    d: { AgN: -2, Glu: -1, Ags: 2, NT: 4 },
    r: (v) => (v.T > 42 ? 0.05 * Math.min(v.sp.AgN / 2, v.sp.Glu) * q10(v.T - 35) : 0),
  },
  {
    id: "Feh",
    eq: "RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O(k) + 3H₂O",
    o: "Mavi çözelti yeşil, sarı, sonra kiremit kırmızısına döndü (Cu₂O): indirgen şeker var.",
    h: -150,
    d: { CuT: -2, Glu: -1, Cu2O: 1 },
    r: (v) => (v.T > 55 ? 0.05 * Math.min(v.sp.CuT / 2, v.sp.Glu) * q10(v.T - 50) : 0),
  },
  {
    id: "CuOHh",
    eq: "Cu(OH)₂(k) → CuO(k) + H₂O",
    o: "Mavi çökelek ısıtılınca siyah CuO oluştu.",
    h: 20,
    d: { CuOH: -1, CuO: 1 },
    r: (v) => (v.T > 65 ? (v.sp.CuOH * 0.03 * (v.T - 60)) / 10 : 0),
  },
  {
    id: "Sab",
    eq: "yağ + 3NaOH → 3RCOONa (sabun) + gliserin",
    o: "Yağ tabakası kayboldu, koyu kıvamlı sabun oluştu.",
    h: -150,
    d: { Oil: -1, Na: -3, Soap: 3, Gly: 1 },
    r: (v, c) =>
      c("OH") > 0.05 && v.T > 45 && !(v.sp.MeOH > 0.1 || v.sp.FAME > 1e-4)
        ? v.sp.Oil * 0.012 * (1 + 4 * v.stir) * q10(v.T - 50)
        : 0,
  },
  {
    id: "Est",
    eq: "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",
    o: "Üstte ayrı faz oluştu, meyvemsi koku duyuldu: etil asetat.",
    h: -5,
    d: { Ac: -1, EtOH: -1, EtAc: 1 },
    r: (v, c) =>
      c("H") > 0.2 && c("SO4") > 0.2 && v.T > 48
        ? Math.max(0, (v.sp.Ac || 0) * (v.sp.EtOH || 0) - (v.sp.EtAc || 0) ** 2 / 4) *
          0.12 *
          q10(v.T - 50) *
          lim(v.sp.Ac, 0.004)
        : 0,
  },
  {
    id: "Kar",
    eq: "C₁₂H₂₂O₁₁(k) → 12C(k) + 11H₂O   (der. H₂SO₄)",
    o: "Şeker karardı, kabardı ve buhar çıkaran gözenekli bir karbon sütunu oluştu.",
    h: -250,
    grow: 1,
    d: { s_Suc: -1, C: 12 },
    g: { H2Ob: 6 },
    r: (v, c) => (c("SO4") > 9 ? v.sp.s_Suc * 0.05 : 0),
  },
  {
    id: "Fer",
    eq: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂(g)",
    o: "Maya şekeri parçaladı, CO₂ çıktı ve etanol oluştu.",
    h: -70,
    foam: 0.6,
    d: { Glu: -1, EtOH: 2 },
    g: { CO2: 2 },
    r: (v) =>
      (v.sp.Yst || 0) > 0.05 && v.T < 60
        ? 2.4e-4 * Math.exp(-(((v.T - 36) / 11) ** 2)) * lim(v.sp.Yst, 2) * lim(v.sp.Glu, 0.01)
        : 0,
  },
  {
    id: "FerS",
    eq: "C₁₂H₂₂O₁₁ + H₂O → 4C₂H₅OH + 4CO₂(g)",
    o: "Maya şekeri parçaladı, CO₂ çıktı ve etanol oluştu.",
    h: -140,
    foam: 0.6,
    d: { Suc: -1, EtOH: 4 },
    g: { CO2: 4 },
    r: (v) =>
      (v.sp.Yst || 0) > 0.05 && v.T < 60
        ? 1.3e-4 * Math.exp(-(((v.T - 36) / 11) ** 2)) * lim(v.sp.Yst, 2) * lim(v.sp.Suc, 0.01)
        : 0,
  },
  {
    id: "Cas",
    eq: "kazein(suda) + asit → kazein pıhtısı(k)",
    o: "Süt kesildi; beyaz kazein pıhtıları ayrıldı.",
    h: 0,
    d: { Cas: -1, Curd: 1 },
    r: (v, c) => (c("H") > 2e-5 ? v.sp.Cas * 0.12 * q10(Math.min(60, v.T) - 30) : 0),
  },
  {
    id: "AgNP",
    eq: "Ag⁺ + sitrat → Ag⁰ (nanoparçacık)",
    o: "Çözelti sarardı: gümüş nanoparçacıklar oluştu. Lazerle Tyndall etkisi görülür.",
    h: 0,
    d: { Ag: -1, AgNP: 1 },
    r: (v) => (v.T > 70 && (v.sp.Cit || 0) > 1e-6 ? (v.sp.Ag * 0.03 * (v.T - 65)) / 15 : 0),
  },
  {
    id: "CuNP",
    eq: "Cu²⁺ + C₆H₈O₆ → Cu⁰ (nanoparçacık) + C₆H₆O₆ + 2H⁺",
    o: "Mavi renk kızıl-kahveye döndü: bakır nanoparçacıklar oluştu.",
    h: 0,
    d: { Cu: -1, Asc: -1, CuNP: 1 },
    r: (v) => (v.T > 55 ? (0.02 * Math.min(v.sp.Cu, v.sp.Asc) * (v.T - 50)) / 10 : 0),
  },
  {
    id: "CaO",
    eq: "CaO(k) + H₂O(s) → Ca²⁺ + 2OH⁻",
    o: "Sönmemiş kireç suyla ısı vererek söndü.",
    h: -65,
    d: { CaO: -1, Ca: 1 },
    r: (v) => (v.w > 1 ? v.sp.CaO * 0.08 : 0),
  },
  {
    id: "MgO",
    eq: "MgO(k) + H₂O(s) → Mg(OH)₂(k)",
    o: "Metal oksit suyla baz oluşturdu.",
    h: -37,
    d: { MgO: -1, MgOH: 1 },
    r: (v) => (v.w > 1 ? v.sp.MgO * 0.05 : 0),
  },
  {
    id: "CuOa",
    eq: "CuO(k) + 2H⁺ → Cu²⁺ + H₂O",
    o: "Siyah bakır(II) oksit asitte çözündü, mavi çözelti oluştu.",
    h: -60,
    d: { CuO: -1, Cu: 1 },
    r: (v, c) => (c("H") > 0.01 ? v.sp.CuO * 0.04 * Math.min(2, c("H")) * q10(v.T) : 0),
  },
  {
    id: "FeO",
    eq: "4Fe(OH)₂(k) + O₂ + 2H₂O → 4Fe(OH)₃(k)",
    o: "Yeşil çökelek havayla temasta kahverengiye döndü.",
    h: -80,
    d: { FeOH2: -1, FeOH3: 1 },
    r: (v) => v.sp.FeOH2 * 0.004,
  },
  {
    id: "Hid",
    eq: "CuSO₄·5H₂O(k) → CuSO₄(k) + 5H₂O(g)",
    o: "Mavi kristaller suyunu kaybetti ve beyazladı.",
    h: 300,
    dry: 110,
    d: { s_CuSO4: -1, CuSa: 1 },
    g: { H2Ob: 5 },
    r: (v) => v.sp.s_CuSO4 * 0.08,
  },
  {
    id: "Reh",
    eq: "CuSO₄(k) + 5H₂O(s) → CuSO₄·5H₂O",
    o: "Beyaz toz suyla temas edince maviye döndü ve ısındı.",
    h: -66,
    d: { CuSa: -1, Cu: 1, SO4: 1 },
    r: (v) => (v.w > 0.5 ? v.sp.CuSa * 0.25 : 0),
  },
  {
    id: "CuC",
    eq: "CuCO₃(k) → CuO(k) + CO₂(g)",
    o: "Yeşil toz siyaha döndü, CO₂ çıktı.",
    h: 45,
    dry: 200,
    d: { CuCO3: -1, CuO: 1 },
    g: { CO2: 1 },
    r: (v) => v.sp.CuCO3 * 0.07,
  },
  {
    id: "NaHd",
    eq: "2NaHCO₃(k) → Na₂CO₃(k) + CO₂(g) + H₂O(g)",
    o: "Kabartma tozu ısıyla bozundu, CO₂ çıktı.",
    h: 65,
    dry: 100,
    d: { s_NaHCO3: -1, s_Na2CO3: 0.5 },
    g: { CO2: 0.5 },
    r: (v) => v.sp.s_NaHCO3 * 0.06,
  },
  {
    id: "SucH",
    eq: "C₁₂H₂₂O₁₁(k) → 12C(k) + 11H₂O(g)",
    o: "Şeker eridi, karamelleşti ve kömürleşti: kimyasal değişim.",
    h: 0,
    dry: 170,
    d: { s_Suc: -1, C: 12 },
    g: { H2Ob: 6 },
    r: (v) => v.sp.s_Suc * 0.04,
  },
  {
    id: "FeSr",
    eq: "Fe(k) + S(k) → FeS(k)",
    o: "Karışım kor hâlinde tepkimeye girdi; mıknatısın çekmediği FeS oluştu.",
    h: -100,
    dry: 180,
    spark: 1,
    d: { Fes: -1, S: -1, FeSs: 1 },
    r: (v) => Math.min(v.sp.Fes, v.sp.S) * 0.12,
  },
  {
    id: "I2sub",
    eq: "I₂(k) → I₂(g)",
    o: "İyot erimeden mor buhara dönüştü: süblimleşme (fiziksel değişim).",
    h: 62,
    dry: 55,
    d: { I2s: -1 },
    g: { I2: 1 },
    r: (v) => (v.sp.I2s * 0.05 * (v.T - 50)) / 50,
  },
)
const GCOL = {
  H2: [235, 245, 255],
  O2: [225, 240, 255],
  CO2: [230, 238, 245],
  NO2: [165, 70, 20],
  Cl2: [190, 215, 70],
  SO2: [235, 235, 215],
  NH3: [240, 245, 250],
  N2: [235, 242, 252],
  C2H2: [232, 240, 246],
  C2H4: [232, 240, 246],
  I2: [140, 50, 180],
  H2Ob: [250, 250, 255],
}
class Vessel {
  get lamp() {
    return clamp(ionS(this) / 0.35, 0, 1)
  }
  constructor(shape, x) {
    this.k = "v"
    this.shape = shape
    this.x = x
    this.y = 0
    this.w = 0
    this.sp = {}
    this.ind = {}
    this.T = 22
    this.stir = 0
    this.pow = {}
    this.log = {}
    this.seen = {}
    this.head = {}
    this.gas = {}
    this.gasIn = {}
    this.pr = {}
    this.cloud = 0
    this.pH = null
    this.coat = {}
    this.t = 0
    this.hist = []
    this.drops = []
  }
  ar(m) {
    return this.pow[m] || 1
  }
  mass() {
    let m = this.w
    for (const k in this.sp) {
      const p = SP[k]
      m +=
        this.sp[k] *
        (p.M ||
          {
            Na: 23,
            K: 39,
            Cl: 35.5,
            NO3: 62,
            SO4: 96,
            Cu: 63.5,
            Ag: 108,
            Pb: 207,
            Ba: 137,
            Ca: 40,
            Mg: 24,
            I: 127,
            CT: 62,
            Ac: 60,
            NT: 17,
            Suc: 342,
            Glu: 180,
            Ety: 28,
            Etyn: 26,
            ZnCl: 136,
            NaOEt: 68,
            NaOPr: 82,
            An: 94,
            NO2i: 46,
            Dzo: 105,
            Naf: 143,
            NBA: 151,
            Pva: 44,
            Nin: 178,
            Gli: 75,
          }[k] ||
          60)
    }
    return m
  }
  // Suyla karışan organik sıvıların hacmi, mL
  alcohol() {
    let V = 0
    for (const k in this.sp) if (SP[k].d && !SP[k].o) V += (this.sp[k] * SP[k].M) / SP[k].d
    return V
  }
  // Türün bulunduğu faz: 1 üstte, 0 karışık, -1 dipte
  layer(k, alcohol = this.alcohol()) {
    const p = SP[k]
    return p.mix && alcohol > 0.5 && this.w <= 2 * alcohol ? 0 : p.o || 0
  }
  org() {
    // [suda yüzen faz, suyla karışan sıvılar, dibe inen faz] mL
    let u = 0,
      l = 0,
      b = 0
    const alcohol = this.alcohol()
    for (const k in this.sp) {
      const p = SP[k]
      if (!p.d || !(this.sp[k] > 0)) continue
      const V = (this.sp[k] * p.M) / p.d,
        o = this.layer(k, alcohol)
      if (o > 0) u += V
      else if (o < 0) b += V
      else l += V
    }
    return [u, l, b]
  }
  vol() {
    const o = this.org()
    return this.w + o[0] + o[1] + o[2]
  }
  upd() {
    if (this.w > 0.3) {
      this.pH = calcPH(this.sp, this.w)
    } else this.pH = null
  }
  // çözeltiyi/katıyı ekle; a: {w,sp,ind,T}
  add(a) {
    const nH = (v) => (v.pH == null ? [0, 0] : [(10 ** -v.pH * v.w) / 1000, (10 ** (v.pH - 14) * v.w) / 1000])
    this.upd()
    const b = nH(this),
      tmp = { sp: a.sp || {}, w: a.w || 0 }
    tmp.pH = calcPH(tmp.sp, tmp.w)
    const c = nH(tmp)
    const C1 = this.cap(),
      C2 = (a.w || 0) * 4.18e-3 + 0.0005
    this.T = (this.T * C1 + (a.T ?? 22) * C2) / (C1 + C2)
    this.w += a.w || 0
    for (const k in a.sp) this.sp[k] = (this.sp[k] || 0) + a.sp[k]
    for (const k in a.ind) this.ind[k] = (this.ind[k] || 0) + a.ind[k]
    if (a.pow) for (const k in a.pow) this.pow[k] = a.pow[k]
    this.upd()
    const d = nH(this),
      f = Math.max(
        0,
        Math.min(b[0] + c[0] - d[0] + 1e-9, b[1] + c[1] - d[1] + 1e-9),
        b[1] + c[1] > 1e-4 ? b[1] + c[1] - d[1] : 0,
      )
    if (this.w > 1 && f > 1e-6 && b[0] + c[0] > 1e-5) {
      this.T += (56 * f) / this.cap()
      if (f > 1e-4) this.note("neu", "H⁺(suda) + OH⁻(suda) → H₂O(s)", "Asit ve baz nötralleşti, ısı açığa çıktı.")
    }
    this.wake = 3
  }
  cap() {
    const o = this.org()
    return this.w * 4.18e-3 + (o[0] + o[1] + o[2]) * 1.9e-3 + 0.02
  }
  note(id, eq, o) {
    if (!this.seen[id]) {
      this.seen[id] = 1
      this.onNote && this.onNote(eq, o)
    }
  }
  emit(g, n) {
    this.gas[g] = (this.gas[g] || 0) + n
    if (g != "H2Ob") this.head[g] = Math.min(0.02, (this.head[g] || 0) + n)
    this.onGas && this.onGas(g, n)
  }
  eq1(e, dt) {
    const sp = this.sp,
      w = this.w,
      V = w / 1000
    let hi = 1e9,
      nt = 0
    for (const [, n, k] of e.r) {
      if (k != "OH" && k != "H") {
        hi = Math.min(hi, (sp[k] || 0) / n)
        nt++
      }
    }
    const p = sp[e.p] || 0
    if (hi < 1e-9 && p < 1e-9) return
    const lk = typeof e.lk == "function" ? e.lk(this.T) : e.lk
    const f = (x) => {
      const s = { ...sp }
      for (const [, n, k] of e.r) if (k != "OH" && k != "H") s[k] = (s[k] || 0) - n * x
      s[e.p] = p + x
      const H = 10 ** -calcPH(s, w)
      let q = lk
      for (const [t, n] of e.r) q += n * Math.log10(Math.max(1e-30, conc(s, w, t, H)))
      return e.solid ? q : q - Math.log10(Math.max(1e-30, s[e.p] / V))
    }
    const f0 = f(0)
    if (e.solid && p <= 0 && f0 < 0.05) return
    if (Math.abs(f0) < 0.01) return
    let a = f0 > 0 ? 0 : -p,
      b = f0 > 0 ? hi : 0
    for (let i = 0; i < 22; i++) {
      const m = (a + b) / 2
      f(m) > 0 ? (a = m) : (b = m)
    }
    let x = (a + b) / 2
    const rate = e.solid
      ? x > 0
        ? 2.2
        : 0.1 *
          (1 + 4 * this.stir) *
          (this.pow[e.p] || 2) *
          (e.p == "CaCO3" || e.p == "MgOH" || e.p == "AlOH" ? 0.35 : 1)
      : 6
    x *= 1 - Math.exp(-rate * dt)
    if (e.solid && x < 0 && e.p == "CaCO3")
      x = Math.max(x, -4e-4 * dt * (this.pow.CaCO3 || 2) * q10(this.T) * lim(p, 0.004) * (1 + 2 * this.stir))
    if (Math.abs(x) < 1e-10) return
    for (const [, n, k] of e.r) if (k != "OH" && k != "H") sp[k] = Math.max(0, (sp[k] || 0) - n * x)
    sp[e.p] = Math.max(0, p + x)
    if (sp[e.p] < 1e-10) delete sp[e.p]
    if (e.solid && x > 0) {
      this.cloud = Math.min(1, this.cloud + x * 9000)
      if (x > 2e-7) this.note(e.p, e.eq, `${SP[e.p].f.replace("↓", "")} çökeleği oluştu.`)
    } else if (!e.solid && x > 1e-7) this.note(e.p, e.eq, "Renkli ya da çözünür kompleks iyon oluştu.")
    this.upd()
  }
  step(dt, env) {
    this.t += dt
    this.once?.(dt)
    const sp = this.sp
    this.stir = Math.max(this.mag ? 1 : 0, this.stir - dt * 0.5)
    this.upd()
    if (this.w > 0.3 && this.T < 101 + 20) {
      for (const e of EQ) this.eq1(e, dt)
    }
    const H = this.pH == null ? 1e-7 : 10 ** -this.pH,
      c = (k) => (this.w > 0.3 ? conc(sp, this.w, k, H) : 0)
    for (const r of RX) {
      let ok = 1
      for (const k in r.d)
        if (r.d[k] < 0 && !(sp[k] > 1e-9)) {
          ok = 0
          break
        }
      if (!ok) continue
      if (r.dry) {
        if (this.w > 1 || this.T < r.dry) continue
      } else if (this.w < 0.3) continue
      let x = r.r(this, c) * dt
      if (!(x > 1e-11)) continue
      for (const k in r.d) if (r.d[k] < 0) x = Math.min(x, sp[k] / -r.d[k])
      for (const k in r.d) {
        sp[k] = (sp[k] || 0) + r.d[k] * x
        if (sp[k] < 1e-10) delete sp[k]
      }
      this.T -= (r.h * x) / this.cap()
      if (this.T > 108 && this.w > 0.5 && this.w >= 1) this.T = 104
      for (const g in r.g || {}) this.emit(g, r.g[g] * x)
      if (r.coat) {
        ;(this.coat[r.coat[0]] ??= [r.coat[1], 0])[1] += x * 400
      }
      if (r.id == "S2O3" || r.id == "Feh" || r.id == "MnAlk" || r.id == "Cas") this.cloud = 1
      if (r.mirror) this.mirror = Math.min(1, (this.mirror || 0) + x * 4000)
      if (r.foam) this.foam = Math.min(1.6, (this.foam || 0) + x * r.foam * 900 * (this.det ? 4 : 0.5))
      if (r.spark) this.sparkle = 0.5
      if (x / dt > 1e-7 || x > 1e-7) {
        this.note(r.id, r.eq, r.o)
        if (r.warn && !this.seen["w" + r.id]) {
          this.seen["w" + r.id] = 1
          this.onWarn && this.onWarn(r.warn)
        }
      }
      this.upd()
    }
    // çözünen katılar
    for (const k in SOL) {
      const S = SOL[k],
        sk = "s_" + k
      const n = sp[sk] || 0
      if (this.w < 0.5) continue
      let m = 1e9
      for (const [i, z] of S.i) m = Math.min(m, (sp[i] || 0) / z)
      const mx = ((solub(k, this.T) / 100) * this.w) / S.M
      if (n > 0 && m < mx) {
        let x =
          Math.min(n, mx - m) *
          (1 -
            Math.exp(
              -dt * (0.06 + 0.5 * this.stir) * (this.T > 40 ? 1.8 : 1) * (k == "CaCl2" || k == "NaOH" ? 3 : 1),
            ))
        if (n < 2e-5) x = n
        for (const [i, z] of S.i) sp[i] = (sp[i] || 0) + z * x
        sp[sk] = n - x
        if (sp[sk] <= 1e-9) delete sp[sk]
        this.T -= (S.h * x) / this.cap()
        this.upd()
      } else if (
        m > mx * (n > 0 ? 1.005 : 1.06) &&
        m < 1e8 &&
        (n > 0 || this.cryst !== 0) &&
        ["KNO3", "NaCl", "CuSO4", "NaAc", "KCl", "Suc", "NH4Cl", "K2Cr2O7"].includes(k) &&
        (n > 0 || (k != "NaAc" && this.log[k]))
      ) {
        const x = (m - mx) * (1 - Math.exp(-dt * 0.35))
        for (const [i, z] of S.i) sp[i] -= z * x
        sp[sk] = n + x
        this.crys = 1
        this.T += ((S.h * x) / this.cap()) * 0.5
        this.note(
          "cr" + k,
          `${SP[sk].f} kristalleri`,
          "Çözelti soğuyunca (ya da su buharlaşınca) çözünürlük aşıldı ve kristaller oluştu.",
        )
      }
    }
    if ((sp.I2s || 0) > 0 && this.w > 0.5) {
      const o = this.org()[0],
        mx = (1.3e-3 * this.w) / 1000 + (sp.I > 0 ? 0.6 * sp.I : 0) + o * 2e-4 + (sp.EtOH || 0) * 0.05,
        x = Math.min(sp.I2s, Math.max(0, mx - (sp.I2 || 0))) * (1 - Math.exp(-dt * (0.1 + 0.6 * this.stir)))
      sp.I2 = (sp.I2 || 0) + x
      sp.I2s -= x
    }
    if (sp.Sts > 0 && this.w > 1) {
      const x = Math.min(sp.Sts, sp.Sts * dt * 0.1 * (1 + this.stir * 2))
      sp.St = (sp.St || 0) + x / 160
      sp.Sts -= x
    }
    // ısı alışverişi
    let P = 0,
      Te = 22
    const h = env || {}
    if (h.P) {
      P = h.P
    }
    if (h.bath != null) Te = h.bath
    const C = this.cap()
    const kL = (this.shape == "kalori" ? 0.00015 : h.bath != null ? 0.028 : 0.0011) * (this.lid ? 0.6 : 1)
    const hot = Math.max(1, (720 - this.T) / 700)
    this.T +=
      ((P
        ? ((P * dt) / 1000) *
          (this.w > 1 || this.org()[0] + this.org()[1] > 1 ? 1 : Math.max(0.02, (h.Tm - this.T) / 700))
        : 0) -
        (this.T - Te) * kL * dt) /
      C
    if (this.fire) {
      const k = this.fire,
        p = SP[k],
        n = sp[k] || 0,
        x = Math.min(n, 4e-4 * dt * (this.shape == "petri" || this.shape == "kapsul" ? 1.5 : 1))
      if (n <= 1e-6 || this.lid) {
        this.fire = null
      } else {
        sp[k] -= x
        this.T = Math.min(p.b, this.T + (p.H * x * 0.08) / this.cap())
        this.emit("CO2", x * 2)
      }
    }
    const mol =
      this.w > 1
        ? Object.keys(sp).reduce(
            (s, k) => s + (SP[k].z !== undefined || WA[k] || k == "Suc" || k == "Glu" || k == "Ure" ? sp[k] : 0),
            0,
          ) /
          (this.w / 1000)
        : 0
    this.Tb = 100 + 0.51 * Math.min(20, mol)
    this.boil = 0
    for (const k of ["MeOH", "EtOH", "Hex", "Hexe", "EtAc", "Ace", "PrOH"]) {
      const n = sp[k]
      if (n > 1e-6 && this.T > SP[k].b - 1 && (P || this.dist || this.fire)) {
        const x = Math.min(n, (Math.max(0, this.T - SP[k].b + 1) * this.cap()) / 40)
        sp[k] -= x
        this.T = Math.min(this.T, SP[k].b + (this.w > 5 ? 6 : 1))
        this.boil = 1
        this.dist && this.dist(k, x)
      }
    }
    if (this.w > 0 && this.T > this.Tb) {
      const x = Math.min(this.w, ((this.T - this.Tb) * C) / 2.26)
      this.w -= x
      this.T = this.Tb
      this.boil = 1
      this.dist ? this.dist("w", x) : this.emit("H2Ob", x / 18)
      if (this.w < 0.4) {
        this.w = 0
        for (const k in SOL) {
          const S = SOL[k]
          let m = 1e9
          for (const [i, z] of S.i) m = Math.min(m, (sp[i] || 0) / z)
          if (m > 1e-6 && m < 1e8) {
            for (const [i, z] of S.i) sp[i] -= z * m
            sp["s_" + k] = (sp["s_" + k] || 0) + m
          }
        }
        this.note("buh", "Su buharlaştı", "Kapta çözünmüş katı kaldı.")
      }
    }
    if (this.T < -4) this.T = -4
    this.T = Math.min(this.T, 1150)
    this.cloud = Math.max(0, this.cloud - dt * 0.012 * (1 - Math.min(1, this.stir)))
    if (this.stir > 0.2) this.cloud = Math.max(this.cloud, Math.min(1, this.solids().g * 0.8))
    this.foam = Math.max(0, (this.foam || 0) - dt * (this.det ? 0.02 : 0.35))
    for (const g in this.head) this.head[g] *= 1 - 0.06 * dt
    if (this.sparkle) this.sparkle = Math.max(0, this.sparkle - dt)
    this.sonra?.(dt)
  }
  solids() {
    let g = 0,
      c = [0, 0, 0],
      mt = []
    for (const k in this.sp) {
      const p = SP[k]
      if (!p.s) continue
      const m = this.sp[k] * p.M
      if (p.m && this.pow[k] !== 5 && !(k == "Ags" && !this.log.Ag_m) && this.log[k]) {
        if (m > 0.001) mt.push([k, m])
      } else if (m > 0) {
        const q = Math.max(m, 0.0001) * (p.w || 1)
        g += q
        for (let i = 0; i < 3; i++) c[i] += p.s[i] * q
      }
    }
    return { g, c: g ? c.map((x) => x / g) : [0, 0, 0], m: mt }
  }
  // Beer-Lambert ile renk: [r,g,b,alfa], üst faz rengi
  color() {
    const w = Math.max(this.w + this.org()[1], 0.01),
      V = w / 1000,
      sp = this.sp
    let A = [0, 0, 0],
      B = null
    const ad = (k, n) => {
      for (let i = 0; i < 3; i++) A[i] += k[i] * n
    }
    const o = this.org()[0]
    let i2 = sp.I2 || 0
    if (o > 1 && i2 > 0) {
      const f = (o * 90) / (o * 90 + w)
      const cc = (i2 * f) / (o / 1000)
      B = [230, 700, 150].map((x) => x * Math.min(cc, 0.02))
      i2 *= 1 - f
    }
    // Brom da organik fazda sudakinden çok daha iyi çözünür.
    let br = sp.Br2 || 0
    if (o > 1 && br > 0) {
      const f = (o * 30) / (o * 30 + w),
        cc = Math.min((br * f) / (o / 1000), 0.012)
      B = SP.Br2.k.map((x, i) => x * cc + (B ? B[i] : 0))
      br *= 1 - f
    }
    for (const k in sp) {
      const p = SP[k]
      if (p.k && k != "I2") ad(p.k, (k == "Br2" ? br : sp[k]) / V)
    }
    if (sp.Cr6 > 0 && this.pH != null) {
      const f = frac("Cr6", 10 ** -this.pH, 1)
      ad([2 * (1 - f) + 0.2 * f, 26 * (1 - f) + 3 * f, 150], sp.Cr6 / V)
    }
    if (i2 > 0) {
      ad(SP.I2.k, i2 / V)
      if (sp.St > 0 && this.T < 75) ad([5000, 4200, 1800], Math.min(i2 / V, 0.004))
    }
    if (sp.EBT > 0) {
      const f = Math.min(1, ((sp.Ca || 0) + (sp.Mg || 0)) / V / 3e-5)
      ad(
        [0.4 * f + 3 * (1 - f), 3 * f + 1.3 * (1 - f), 1.3 * f + 0.15 * (1 - f)],
        Math.min(1.4, (sp.EBT / V) * 8e3),
      )
    }
    if (this.pH != null)
      for (const id in this.ind) {
        const s = Math.min(1.6, (this.ind[id] * 28) / w)
        ad(indK(id, this.pH), s)
      }
    const t = A.map((a) => Math.exp(-Math.min(a, 6)))
    let milk = ((sp.Cas || 0) * 14) / w
    const base = [176, 224, 246]
    let col = t.map((x, i) => base[i] * x),
      al = 0.34 + 0.6 * (1 - Math.min(...t))
    const S = this.solids(),
      cl = Math.min(
        1,
        this.cloud * (S.g > 0.002 ? Math.min(1, 0.45 + 1.5 * Math.sqrt((S.g * 30) / Math.max(20, w))) : 0),
      )
    const sc = S.c
    col = col.map((x, i) => x * (1 - cl * 0.8) + sc[i] * cl * 0.8)
    al = al + (1 - al) * cl * 0.92
    if (milk > 0.02) {
      const m = Math.min(0.95, milk)
      col = col.map((x) => x * (1 - m) + 248 * m)
      al = al + (1 - al) * m
    }
    if ((sp.Soap || 0) > 0) {
      const m = Math.min(0.9, (sp.Soap * 300 * 12) / w)
      col = col.map((x, i) => x * (1 - m) + [250, 240, 205][i] * m)
      al = al + (1 - al) * m
    }
    let up = null
    if (o > 0.5) {
      const b = B ? B.map((a) => Math.exp(-a)) : [1, 1, 1]
      const cc = (sp.Oil || 0) > 1e-5 ? SP.Oil.c : [235, 240, 245]
      up = [...cc.map((x, i) => x * b[i]), B ? 0.35 + 0.6 * (1 - Math.min(...b)) : sp.Oil > 1e-5 ? 0.8 : 0.32]
    }
    return { c: [...col, al], up, low: this.org()[2] > 0.4 ? [226, 214, 176, 0.62] : null }
  }
}

// Periyodik tablodaki metaller. sembol|ad|Z|yoğunluk g/cm³|erime °C|kaynama °C|E°|yük|asit hızı|su hızı|biçim|r,g,b|bilgi
// biçim: kul külçe, gra granül, kri kristal, tel, ser şerit, lev levha, yag yağ altında, amp kapalı ampul, dam sıvı damla, toz, fol folyo. * = radyoaktif, yalnız inceleme
const MTX = `Li|Lityum|3|0.534|180.5|1342|-3.04|1|0|7e-4|yag|206,206,200|En hafif metaldir, suda ve yağda yüzer. Cep telefonu pillerinin temel maddesidir.
Be|Berilyum|4|1.85|1287|2469|-1.85|2|1.5e-4|0|gra|150,156,160|Hafif ve çok serttir, X-ışınlarını geçirir. Tozu zehirlidir.
Na|Sodyum|11|0.968|97.8|883|-2.71|1|0|1.6e-3|yag|218,218,208|Bıçakla kesilir. Havada matlaştığı için mineral yağ altında saklanır.
Mg|Magnezyum|12|1.738|650|1090|-2.37|2|3e-3|0|ser|200,206,212|Göz alıcı beyaz ışıkla yanar. Hafif alaşımlarda kullanılır.
Al|Alüminyum|13|2.70|660.3|2470|-1.66|3|2e-4|0|fol|205,211,218|Yer kabuğunda en bol bulunan metaldir. Yüzeyindeki oksit tabakası onu paslanmaktan korur.
K|Potasyum|19|0.862|63.5|759|-2.93|1|0|3e-3|yag|190,195,205|Suyla sodyumdan daha şiddetli tepkir, menekşe alevle yanar.
Ca|Kalsiyum|20|1.55|842|1484|-2.87|2|0|9e-4|gra|205,200,185|Kemik ve kabukların iyonudur. Metal hâli suyla H₂ çıkarır.
Sc|Skandiyum|21|2.985|1541|2836|-2.08|3|3e-4|0|kri|205,200,190|Alüminyuma az miktarda katılınca hafif ve çok sağlam alaşım verir.
Ti|Titanyum|22|4.506|1668|3287|-1.63|2|0|0|lev|168,168,172|Hafif, sağlam ve korozyona dayanıklıdır. Vücut protezlerinde kullanılır.
V|Vanadyum|23|6.11|1910|3407|-1.18|2|0|0|kri|150,158,168|İyonları dört ayrı renk verir. Çeliği sertleştirir.
Cr|Krom|24|7.15|1907|2671|-0.74|3|5e-5|0|kri|190,198,208|Paslanmaz çeliğin parlaklığını ve dayanıklılığını sağlar.
Mn|Mangan|25|7.21|1246|2061|-1.18|2|8e-4|0|kri|140,134,130|Sert ve kırılgandır. Çelik üretiminde vazgeçilmezdir.
Fe|Demir|26|7.874|1538|2861|-0.44|2|1e-4|0|civ|112,114,120|En çok üretilen metaldir. Mıknatıs çeker, nemli havada paslanır.
Co|Kobalt|27|8.90|1495|2927|-0.28|2|1.5e-5|0|gra|150,152,162|Mıknatıs çeker. Bileşikleri camı koyu mavi boyar.
Ni|Nikel|28|8.908|1455|2730|-0.25|2|1e-5|0|gra|180,178,166|Mıknatıs çeker. Kaplamada, madeni paralarda ve pillerde bulunur.
Cu|Bakır|29|8.96|1084.6|2562|0.34|2|0|0|tel|205,110,60|Elektriği gümüşten sonra en iyi iletir. Kızıl rengiyle hemen tanınır.
Zn|Çinko|30|7.14|419.5|907|-0.76|2|3.5e-4|0|gra|160,170,182|Demiri paslanmaktan korumak için kaplama olarak kullanılır (galvaniz).
Ga|Galyum|31|5.91|29.8|2400|-0.55|3|3e-5|0|gra|196,204,214|Avuç içinde erir! LED ve yarı iletkenlerde kullanılır.
Rb|Rubidyum|37|1.532|39.3|688|-2.98|1|0|5e-3|amp|205,200,190|Havayla kendiliğinden tutuşur, kapalı cam ampulde saklanır.
Sr|Stronsiyum|38|2.64|777|1377|-2.90|2|0|1.5e-3|yag|212,206,178|Tuzları havai fişeklere kırmızı renk verir.
Y|İtriyum|39|4.472|1526|2930|-2.37|3|4e-4|0|kri|182,180,178|Beyaz LED’lerin ışıldayan tabakasında bulunur.
Zr|Zirkonyum|40|6.52|1855|4377|-1.45|4|0|0|kri|172,176,182|Korozyona çok dayanıklıdır. Nükleer yakıt kılıflarında kullanılır.
Nb|Niyobyum|41|8.57|2477|4744|-1.10|3|0|0|lev|160,164,180|Süper iletken mıknatısların telidir (MR cihazları).
Mo|Molibden|42|10.28|2623|4639|-0.20|3|0|0|gra|148,152,160|Çok yüksek sıcaklığa dayanır. Çelik alaşımlarını güçlendirir.
Tc|Teknesyum|43|11|2157|4265|0.40|4|0|0|amp*|160,160,165|Yapay olarak elde edilen ilk elementtir. Tıbbi görüntülemede kullanılır.
Ru|Rutenyum|44|12.45|2334|4150|0.45|2|0|0|kri|155,160,170|Platin grubundandır. Elektrik kontaklarında ve katalizörlerde bulunur.
Rh|Rodyum|45|12.41|1964|3695|0.76|3|0|0|gra|214,216,222|Dünyanın en pahalı metallerindendir. Egzoz katalizörlerinde kullanılır.
Pd|Paladyum|46|12.02|1554.9|2963|0.95|2|0|0|gra|200,202,206|Kendi hacminin yüzlerce katı hidrojeni soğurabilir.
Ag|Gümüş|47|10.49|961.8|2162|0.80|1|0|0|tel|228,232,240|Isıyı ve elektriği en iyi ileten metaldir.
Cd|Kadmiyum|48|8.65|321.1|767|-0.40|2|8e-6|0|gra|186,192,204|Zehirlidir. Eski şarjlı pillerde kullanılırdı.
In|İndiyum|49|7.31|156.6|2072|-0.34|3|1e-5|0|kul|206,208,218|Tırnakla çizilecek kadar yumuşaktır. Dokunmatik ekranlarda kullanılır.
Sn|Kalay|50|7.265|231.9|2602|-0.14|2|1.5e-5|0|gra|204,206,208|Bükülünce çıtırdar. Lehim ve bronz yapımında kullanılır.
Cs|Sezyum|55|1.93|28.5|671|-3.03|1|0|7e-3|amp|228,198,120|Altın renkli bir alkali metaldir. Atom saatlerinde kullanılır.
Ba|Baryum|56|3.51|727|1845|-2.91|2|0|2.2e-3|yag|200,198,176|Tuzları alevi yeşile boyar. Çözünen bileşikleri zehirlidir.
La|Lantan|57|6.16|920|3464|-2.38|3|6e-4|0|kri|190,188,182|Lantanitlerin ilk üyesidir. Fotoğraf merceklerinde bulunur.
Ce|Seryum|58|6.77|795|3443|-2.34|3|6e-4|0|kri|168,166,162|Çakmak taşının kıvılcım veren bileşenidir.
Pr|Praseodim|59|6.77|935|3130|-2.35|3|6e-4|0|kri|186,186,162|Kaynakçı gözlüğü camlarını sarı-yeşile boyar.
Nd|Neodim|60|7.01|1024|3074|-2.32|3|6e-4|0|kri|180,176,170|En güçlü kalıcı mıknatısların bileşenidir.
Pm|Prometyum|61|7.26|1042|3000|-2.30|3|0|0|amp*|170,168,164|Kararlı izotopu yoktur. Eskiden ışıklı kadranlarda kullanıldı.
Sm|Samaryum|62|7.52|1072|1900|-2.30|3|5e-4|0|kri|188,184,172|Yüksek sıcaklığa dayanıklı mıknatıslarda kullanılır.
Eu|Evropiyum|63|5.24|826|1529|-1.99|3|7e-4|4e-5|yag|196,186,120|En tepkin lantanittir. Banknotların UV’de parlayan mürekkebinde bulunur.
Gd|Gadolinyum|64|7.90|1312|3000|-2.28|3|5e-4|0|kri|180,180,178|Yaklaşık 20 °C altında mıknatıs çeker. MR kontrast maddesidir.
Tb|Terbiyum|65|8.23|1356|3123|-2.28|3|5e-4|0|kri|176,176,174|Yeşil ışıldayan ekran maddelerinde kullanılır.
Dy|Disprosyum|66|8.54|1407|2567|-2.30|3|5e-4|0|kri|182,182,180|Rüzgâr türbini mıknatıslarını ısıya dayanıklı yapar.
Ho|Holmiyum|67|8.79|1461|2600|-2.33|3|5e-4|0|kri|186,184,174|Doğal elementler içinde en yüksek manyetik momente sahiptir.
Er|Erbiyum|68|9.07|1529|2868|-2.33|3|5e-4|0|kri|184,184,182|Fiber optik kablolarda sinyali güçlendirir. Tuzları pembedir.
Tm|Tulyum|69|9.32|1545|1950|-2.32|3|5e-4|0|kri|188,188,186|En az bulunan kararlı lantanittir. Cerrahi lazerlerde kullanılır.
Yb|İterbiyum|70|6.90|824|1196|-2.19|3|6e-4|0|kri|206,200,172|En kararlı atom saatlerinden birinde kullanılır.
Lu|Lutesyum|71|9.84|1652|3402|-2.28|3|4e-4|0|kri|186,186,188|Lantanitlerin en yoğunu ve en serttir. PET tarayıcılarında kullanılır.
Hf|Hafniyum|72|13.31|2233|4603|-1.55|4|0|0|kri|166,172,184|Nötronları iyi soğurur, reaktör denetim çubuklarında kullanılır.
Ta|Tantal|73|16.69|3017|5458|-0.60|5|0|0|lev|142,148,166|Vücut dokusuyla uyumludur. Telefon kondansatörlerinde bulunur.
W|Volfram|74|19.25|3422|5555|0.10|4|0|0|gra|140,142,146|Erime noktası en yüksek metaldir. Ampul telinde kullanıldı.
Re|Renyum|75|21.02|3186|5596|0.30|3|0|0|gra|162,164,168|Jet motoru kanatçıklarında kullanılır, çok nadirdir.
Os|Osmiyum|76|22.59|3033|5012|0.80|3|0|0|kri|138,152,176|En yoğun elementtir: bir su bardağı kadarı 4 kilogramı aşar.
Ir|İridyum|77|22.56|2446|4130|1.16|3|0|0|gra|210,212,216|Korozyona en dayanıklı metaldir. Göktaşı izlerinde bulunur.
Pt|Platin|78|21.45|1768.3|3825|1.20|2|0|0|gra|206,206,204|Asitlerden etkilenmez. Katalizör ve elektrot yapımında kullanılır.
Au|Altın|79|19.30|1064.2|2970|1.50|3|0|0|kul|246,196,70|Bir gramından 2 kilometreden uzun tel çekilebilir. Yalnız kral suyunda çözünür.
Hg|Cıva|80|13.53|-38.8|356.7|0.85|2|0|0|dam|196,202,208|Oda sıcaklığında sıvı olan tek metaldir. Buharı zehirlidir.
Tl|Talyum|81|11.85|304|1473|-0.34|1|1e-5|0|amp|168,174,184|Çok zehirlidir. Kızılötesi dedektörlerde kullanılır.
Pb|Kurşun|82|11.34|327.5|1749|-0.13|2|3e-6|0|gra|98,102,114|Yumuşak ve yoğundur. Akülerde ve radyasyon kalkanında kullanılır.
Bi|Bizmut|83|9.78|271.4|1564|0.31|3|0|0|biz|206,180,190|Oksit tabakası gökkuşağı renkleri verir. Mide ilaçlarında bileşiği bulunur.
Po|Polonyum|84|9.20|254|962|0.37|2|0|0|amp*|170,172,178|Marie ve Pierre Curie buldu. Çok kuvvetli alfa ışır.
Ra|Radyum|88|5.5|700|1737|-2.80|2|0|0|amp*|214,212,200|Karanlıkta hafifçe parlayan tuzlarıyla ünlüdür.
Ac|Aktinyum|89|10|1050|3200|-2.20|3|0|0|amp*|196,200,214|Işıması nedeniyle karanlıkta mavi parlar.
Th|Toryum|90|11.7|1750|4788|-1.90|4|0|0|amp*|160,162,166|Doğada uranyumdan birkaç kat daha boldur.
Pa|Protaktinyum|91|15.4|1568|4027|-1.20|5|0|0|amp*|176,176,178|Çok nadir ve zehirlidir, yalnız araştırmada kullanılır.
U|Uranyum|92|19.1|1132|4131|-1.66|3|0|0|amp*|126,128,132|Nükleer santrallerin yakıtıdır.
Np|Neptünyum|93|20.2|639|4174|-1.79|3|0|0|amp*|158,158,162|Uranyumdan sonra gelen ilk elementtir.
Pu|Plütonyum|94|19.8|640|3228|-2.00|3|0|0|amp*|150,146,140|Uzay araçlarının ısı kaynağıdır. Dokunulunca ılıktır.
Am|Amerikyum|95|12|1176|2607|-2.07|3|0|0|amp*|184,184,186|Bazı duman dedektörlerinde mikrogram düzeyinde bulunur.
Cm|Küriyum|96|13.5|1340|3110|-2.06|3|0|0|amp*|190,190,192|Karanlıkta mor-kırmızı ışır. Adını Curie ailesinden alır.
Bk|Berkelyum|97|14.8|986|2627|-1.97|3|0|0|amp*|190,190,190|Yılda yalnız miligramlarca üretilebilir.
Cf|Kaliforniyum|98|15.1|900|1470|-2.01|3|0|0|amp*|192,192,192|Nötron kaynağı olarak petrol aramada kullanılır.
Es|Aynştaynyum|99|8.84|860|996|-1.98|3|0|0|amp*|194,194,198|Gözle görülecek miktarda elde edilmiş en ağır elementtir.`
const METD = {}
for (const q of MTX.split("\n")) {
  const a = q.split("|"),
    rad = a[10].endsWith("*")
  METD[a[0]] = {
    s: a[0],
    ad: a[1],
    Z: +a[2],
    d: +a[3],
    mp: +a[4],
    bp: +a[5],
    E: +a[6],
    z: +a[7],
    ka: +a[8],
    kw: +a[9],
    form: a[10].replace("*", ""),
    rad,
    c: a[11].split(",").map(Number),
    t: a[12],
  }
}
const SUP = { 1: "⁺", 2: "²⁺", 3: "³⁺", 4: "⁴⁺", 5: "⁵⁺" }
// var olan katı ve iyon anahtarları
const MKS = { Ca: "Cas_" },
  MKI = { Mn: "Mn2", Fe: "Fe2", Cr: "Cr3" },
  mk_ = (s) => MKS[s] || s + "s",
  mi_ = (s) => MKI[s] || (s == "V" ? "V2" : s)
const AW = {
  Be: 9,
  Sc: 45,
  Ti: 47.9,
  V: 50.9,
  Cr: 52,
  Mn: 54.9,
  Co: 58.9,
  Ga: 69.7,
  Rb: 85.5,
  Sr: 87.6,
  Y: 88.9,
  Zr: 91.2,
  Nb: 92.9,
  Mo: 96,
  Ru: 101,
  Rh: 102.9,
  Pd: 106.4,
  Cd: 112.4,
  In: 114.8,
  Cs: 132.9,
  Ba: 137.3,
  La: 138.9,
  Ce: 140.1,
  Pr: 140.9,
  Nd: 144.2,
  Sm: 150.4,
  Eu: 152,
  Gd: 157.3,
  Tb: 158.9,
  Dy: 162.5,
  Ho: 164.9,
  Er: 167.3,
  Tm: 168.9,
  Yb: 173,
  Lu: 175,
  Hf: 178.5,
  Ta: 180.9,
  W: 183.8,
  Re: 186.2,
  Os: 190.2,
  Ir: 192.2,
  Pt: 195.1,
  Au: 197,
  Hg: 200.6,
  Tl: 204.4,
  Bi: 209,
}
const IK_ = {
  V2: [5, 9, 3],
  Ti: [4, 8, 2],
  Pr: [1, 0.15, 3],
  Nd: [0.9, 2.6, 0.3],
  Er: [0.1, 1.8, 0.6],
  Ho: [0, 0.3, 1.8],
  Sm: [0, 0.1, 1.1],
  Au: [1, 14, 900],
  Pt: [5, 90, 700],
  Pd: [12, 120, 600],
  Ce: [0, 0, 0.3],
}

// Ek türler, metaller ve tepkimeler
const sp_ = (k, o) => (SP[k] = o)
for (const s in METD) {
  const m = METD[s],
    k = mk_(s),
    i = mi_(s)
  if (m.rad) continue
  if (!SP[k]) sp_(k, { f: s + (m.form == "dam" ? "(s)" : "(k)"), M: AW[s], m: 1, s: m.c })
  else SP[k].s = m.c
  SP[k].form = m.form
  SP[k].sym = s
  if (!SP[i])
    sp_(i, {
      f: s == "Au" ? "[AuCl₄]⁻" : s == "Pt" ? "[PtCl₆]²⁻" : s + SUP[m.z],
      z: s == "Au" ? -1 : s == "Pt" ? -2 : m.z,
      k: IK_[i],
    })
}
Object.assign(SP, {
  V5: { f: "VO₂⁺", z: 1, k: [0.6, 5, 75] },
  V4: { f: "VO²⁺", z: 2, k: [20, 7, 0.8] },
  V3: { f: "V³⁺", z: 3, k: [13, 3, 9] },
  CO2k: { f: "CO₂(k)", M: 44, s: [246, 250, 253] },
  MB: { f: "metilen mavisi", k: [24000, 8500, 500] },
  MBr: { f: "renksiz metilen mavisi" },
  MnG: { f: "MnO₄²⁻", z: -2, k: [2600, 260, 2000] },
  Mn4: { f: "MnO₂ (kolloit)", k: [40, 330, 1900] },
  CHI3: { f: "CHI₃↓", M: 394, s: [250, 228, 70] },
  DNP: { f: "2,4-DNFH", k: [1, 40, 800] },
  DNPz: { f: "hidrazon↓", M: 240, s: [243, 140, 25] },
  Ald: { f: "CH₃CHO" },
  Fen: { f: "C₆H₅OH" },
  FeFen: { f: "Fe³⁺-fenol", z: 2, k: [180, 400, 90] },
  Sal: { f: "salisilik asit" },
  FeSal: { f: "Fe³⁺-salisilat", z: 2, k: [380, 800, 190] },
  Sals: { f: "salisilik asit(k)", M: 138, s: [250, 250, 250] },
  AnA: { f: "(CH₃CO)₂O", M: 102, d: 1.08, b: 140, H: 1800 },
  Asp: { f: "aspirin (çözünmüş)" },
  Aspk: { f: "aspirin(k)", M: 180, s: [252, 252, 254] },
  Lum: { f: "luminol" },
  Apa: { f: "3-aminoftalat²⁻", z: -2 },
  Hcf: { f: "[Fe(CN)₆]⁴⁻", z: -4, k: [0.05, 0.4, 6] },
  PB: { f: "Prusya mavisi↓", M: 307, s: [18, 42, 120] },
  Scum: { f: "(RCOO)₂Ca↓", M: 606, s: [232, 230, 220] },
  Kil: { f: "kil taneciği", M: 100, s: [150, 112, 70] },
  Boy: { f: "boya kirliliği", k: [300, 2600, 1400] },
  EDT: { f: "EDTA", z: -2 },
  CaE: { f: "[Ca-EDTA]²⁻", z: -2 },
  MgE: { f: "[Mg-EDTA]²⁻", z: -2 },
  EBT: { f: "Eriokrom siyahı T" },
  NiN: { f: "[Ni(NH₃)₆]²⁺", z: 2, k: [13, 8, 1.4] },
  AuNP: { f: "Au nanoparçacık", k: [700, 9500, 3800] },
  CuI: { f: "CuI↓", M: 190, s: [238, 232, 218] },
  AgCld: { f: "AgCl + Ag", M: 143, s: [112, 96, 126] },
  Kin: { f: "kinin" },
  Flo: { f: "fluoresein", k: [1, 14, 150] },
  Prot: { f: "protein" },
  CuPr: { f: "Cu²⁺-protein", z: 0, k: [60, 120, 14] },
  FAME: { f: "biyodizel (FAME)", M: 296, d: 0.88, b: 340, o: 1, H: 11800, c: [250, 218, 105] },
  Tuz: { f: "tuz", s: [250, 250, 250], M: 58 },
})
WA.EDT_ = [0, 1]
delete WA.EDT_
const eq_ = (r, p, lk, eq) =>
  EQ.push({
    r: r.split(" ").map((x) => {
      const [a, b] = x.split(":")
      return [a, +b, TOK[a] ? TOK[a][0] : a]
    }),
    p,
    lk,
    eq,
    solid: !!SP[p].s,
  })
// hidroksitler: iyon, yük, −log Kçç, renk
for (const [i, z, lk, c] of [
  ["Mn2", 2, 12.7, [222, 205, 178]],
  ["Be", 2, 21, [242, 244, 246]],
  ["Sc", 3, 30, [242, 244, 246]],
  ["Y", 3, 22, [242, 244, 246]],
  ["Cd", 2, 14.1, [240, 242, 244]],
  ["Ga", 3, 35, [240, 242, 244]],
  ["In", 3, 33, [240, 240, 236]],
  ["La", 3, 20, [244, 244, 244]],
  ["Ce", 3, 20, [238, 232, 205]],
  ["Pr", 3, 23, [214, 224, 170]],
  ["Nd", 3, 22, [214, 190, 222]],
  ["Er", 3, 24, [244, 208, 216]],
  ["Gd", 3, 23, [244, 244, 244]],
  ["Bi", 3, 31, [246, 246, 244]],
]) {
  const k = i + "OH_",
    n = SP[i].f.replace(/[⁰¹²³⁴⁵⁺]/g, "")
  SP[k] = { f: `${n}(OH)${z == 2 ? "₂" : "₃"}↓`, M: 120, s: c }
  eq_(`${i}:1 OH:${z}`, k, lk, `${SP[i].f} + ${z}OH⁻ → ${n}(OH)${z == 2 ? "₂" : "₃"}(k)`)
}
eq_("Ni:1 NH3:6", "NiN", 11.6, "Ni²⁺ + 6NH₃ ⇌ [Ni(NH₃)₆]²⁺")
eq_("Fe3:1 Fen:1", "FeFen", 2.6, "Fe³⁺ + C₆H₅OH ⇌ [Fe(OC₆H₅)]²⁺ + H⁺")
eq_("Fe3:1 Sal:1", "FeSal", 3.4, "Fe³⁺ + salisilik asit ⇌ mor kompleks + H⁺")
eq_("Fe3:1 Hcf:1", "PB", 14, "4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃(k)")
eq_("Ca:1 EDT:1", "CaE", 8, "Ca²⁺ + H₂EDTA²⁻ → [CaEDTA]²⁻ + 2H⁺")
eq_("Mg:1 EDT:1", "MgE", 6.6, "Mg²⁺ + H₂EDTA²⁻ → [MgEDTA]²⁻ + 2H⁺")
for (const [k, a] of Object.entries({
  MnSO4: ["Mn2:1 SO4:1", 169, 52, 64, 35, -5, [246, 210, 216]],
  CrCl3: ["Cr3:1 Cl:3", 266, 58, 62, 70, 5, [70, 100, 78]],
  Alum: ["K:1 Al:1 SO4:2", 474, 5.7, 36, 154, 28],
  NiSO4: ["Ni:1 SO4:1", 263, 57, 95, 150, 5, [60, 170, 120]],
  ZnSO4: ["Zn:1 SO4:1", 287, 70, 130, 100, 6],
  FeSO4: ["Fe2:1 SO4:1", 278, 29, 95, 60, 11, [140, 200, 170]],
  CaNO3: ["Ca:1 NO3:2", 164, 102, 280, 363, -19],
  KSCN: ["K:1 SCN:1", 97, 177, 330, 500, 24],
})) {
  SOL[k] = {
    i: a[0].split(" ").map((x) => [x.split(":")[0], +x.split(":")[1]]),
    M: a[1],
    q: [a[2], a[3], a[4]],
    h: a[5],
    c: a[6] || [250, 250, 252],
  }
  SP["s_" + k] = { f: k + "(k)", M: a[1], s: SOL[k].c, sol: k }
}
SP.s_MnSO4.f = "MnSO₄(k)"
SP.s_CrCl3.f = "CrCl₃(k)"
SP.s_Alum.f = "şap(k)"
SP.s_NiSO4.f = "NiSO₄(k)"
SP.s_ZnSO4.f = "ZnSO₄(k)"
SP.s_FeSO4.f = "FeSO₄(k)"
SP.s_CaNO3.f = "Ca(NO₃)₂(k)"
SP.s_KSCN.f = "KSCN(k)"
// yeni metallerin tepkimeleri
{
  const old = new Set(MET.map((m) => m[0]))
  for (const s in METD) {
    const m = METD[s],
      k = mk_(s),
      i = mi_(s),
      z = m.z
    if (m.rad || old.has(k)) continue
    const nm = s
    if (m.ka)
      RX.push({
        id: k + "H",
        eq:
          z % 2
            ? `2${nm}(k) + ${2 * z}H⁺ → 2${SP[i].f} + ${kf(z)}H₂(g)`
            : `${nm}(k) + ${z}H⁺ → ${SP[i].f} + ${kf(z / 2)}H₂(g)`,
        o: "Metal yüzeyinden H₂ kabarcıkları çıktı, metal aşındı.",
        h: 96.5 * m.E,
        d: { [k]: -1 / z, [i]: 1 / z },
        g: { H2: 0.5 },
        r: (v, c) =>
          c("H") > 1e-4 ? m.ka * v.ar(k) * Math.min(c("H"), 4) * q10(v.T) * lim(v.sp[k], 0.002) * 3 : 0,
      })
    if (m.kw)
      RX.push({
        id: k + "W",
        eq: `${z == 2 ? "" : 2}${nm}(k) + ${z == 3 ? 6 : 2}H₂O(s) → ${z == 2 ? "" : 2}${SP[i].f} + ${z == 3 ? 6 : 2}OH⁻ + ${z == 3 ? 3 : ""}H₂(g)`,
        o: "Metal suyla tepkimeye girdi; H₂ gazı ve ısı çıktı, çözelti bazikleşti.",
        h: -190 / z,
        d: { [k]: -1 / z, [i]: 1 / z },
        g: { H2: 0.5 },
        spark: z == 1,
        r: (v) => (v.w > 5 ? m.kw * 3 * lim(v.sp[k], 0.001) : 0),
      })
    if (m.ka || s == "Hg" || s == "Bi")
      for (const [i2, z2, E2, m2] of [
        ["Cu", 2, 0.34, "Cus"],
        ["Ag", 1, 0.8, "Ags"],
      ])
        if (E2 > m.E + 0.05) {
          const g = gcd(z, z2),
            a = kf(z2 / g),
            b = kf(z / g)
          RX.push({
            id: k + i2,
            eq: `${a}${nm} + ${b}${SP[i2].f} → ${a}${SP[i].f} + ${b}${SP[m2].f}`,
            o: `${nm} çözeltiye geçti, yüzeyinde ${SP[m2].f.replace("(k)", "")} birikti.`,
            h: -96.5 * (E2 - m.E),
            coat: [k, m2],
            d: { [k]: -1 / z, [i2]: -1 / z2, [i]: 1 / z, [m2]: 1 / z2 },
            r: (v, c) =>
              c(i2) > 1e-5 ? 2e-3 * Math.min(1.5, c(i2) * 3) * v.ar(k) * q10(v.T) * lim(v.sp[k], 0.001) : 0,
          })
        }
  }
  for (const [k, i, z] of [
    ["Cus", "Cu", 2],
    ["Zns", "Zn", 2],
    ["Fes", "Fe2", 2],
    ["Mgs", "Mg", 2],
    ["Ags", "Ag", 1],
  ])
    RX.push({
      id: k + "Au",
      eq: `${z == 2 ? 3 : 3}${SP[k].f} + ${z == 2 ? 2 : 1}[AuCl₄]⁻ → ${3}${SP[i].f} + ${z == 2 ? "2" : ""}Au(k) + ${z == 2 ? 8 : 4}Cl⁻`,
      o: "Altın iyonu indirgendi, metal yüzeyi altınla kaplandı.",
      h: -90,
      coat: [k, "Aus"],
      d: { [k]: -3 / z, Au: -1, [i]: 3 / z, Aus: 1, Cl: 4 },
      r: (v, c) => (c("Au") > 1e-6 ? 0.03 * v.sp.Au * (0.6 + v.stir) * lim(v.sp[k], 0.001) * 3 : 0),
    })
}
RX.push(
  {
    id: "AgHNO3",
    eq: "Ag(k) + 2HNO₃ → AgNO₃ + NO₂(g) + H₂O",
    o: "Gümüş nitrik asitte çözündü, kahverengi NO₂ gazı çıktı.",
    h: -60,
    d: { Ags: -1, NO3: -1, Ag: 1 },
    g: { NO2: 1 },
    r: (v, c) => (c("H") > 3 && c("NO3") > 3 ? 1e-3 * lim(v.sp.Ags, 0.002) * q10(v.T) : 0),
  },
  {
    id: "HgHNO3",
    eq: "Hg(s) + 4HNO₃ → Hg(NO₃)₂ + 2NO₂(g) + 2H₂O",
    o: "Cıva nitrik asitte çözündü, NO₂ gazı çıktı.",
    h: -60,
    d: { Hgs: -1, NO3: -2, Hg: 1 },
    g: { NO2: 2 },
    r: (v, c) => (c("H") > 3 && c("NO3") > 3 ? 5e-4 * lim(v.sp.Hgs, 0.002) * q10(v.T) : 0),
  },
  {
    id: "BiHNO3",
    eq: "Bi(k) + 6HNO₃ → Bi(NO₃)₃ + 3NO₂(g) + 3H₂O",
    o: "Bizmut nitrik asitte çözündü.",
    h: -60,
    d: { Bis: -1, NO3: -3, Bi: 1 },
    g: { NO2: 3 },
    r: (v, c) => (c("H") > 3 && c("NO3") > 3 ? 5e-4 * lim(v.sp.Bis, 0.002) * q10(v.T) : 0),
  },
  {
    id: "PdHNO3",
    eq: "Pd(k) + 4HNO₃ → Pd(NO₃)₂ + 2NO₂(g) + 2H₂O",
    o: "Paladyum derişik nitrik asitte yavaşça çözündü.",
    h: -40,
    d: { Pds: -1, NO3: -2, Pd: 1 },
    g: { NO2: 2 },
    r: (v, c) => (c("H") > 3 && c("NO3") > 3 ? 2e-4 * lim(v.sp.Pds, 0.002) * q10(v.T) : 0),
  },
  {
    id: "AuKral",
    eq: "Au(k) + HNO₃ + 4HCl → H[AuCl₄] + NO(g) + 2H₂O",
    o: "Altın kral suyunda çözündü, çözelti altın sarısı oldu.",
    h: -40,
    d: { Aus: -1, NO3: -1, Cl: -4, Au: 1 },
    g: { NO2: 1 },
    r: (v, c) => (c("H") > 3 && c("NO3") > 1.5 && c("Cl") > 3 ? 4e-4 * lim(v.sp.Aus, 0.001) * q10(v.T) : 0),
  },
  {
    id: "PtKral",
    eq: "3Pt(k) + 4HNO₃ + 18HCl → 3H₂[PtCl₆] + 4NO(g) + 8H₂O",
    o: "Platin sıcak kral suyunda çözündü, çözelti turuncu oldu.",
    h: -40,
    d: { Pts: -1, NO3: -1.33, Cl: -6, Pt: 1 },
    g: { NO2: 1.33 },
    r: (v, c) =>
      c("H") > 3 && c("NO3") > 1.5 && c("Cl") > 3 && v.T > 45 ? 1.5e-4 * lim(v.sp.Pts, 0.001) * q10(v.T) : 0,
  },
  {
    id: "CO2k",
    eq: "CO₂(k) → CO₂(g)",
    o: "Kuru buz erimeden gaza dönüştü; soğuyan su buharı beyaz sis oluşturdu (süblimleşme).",
    h: 25,
    foam: 0.02,
    d: { CO2k: -1, CT: 0.03 },
    g: { CO2: 0.97 },
    r: (v) => Math.min(2.2e-3, v.sp.CO2k * 0.09),
  },
  {
    id: "CO2kd",
    eq: "CO₂(k) → CO₂(g)",
    o: "Kuru buz sıvılaşmadan gaza dönüştü (süblimleşme).",
    h: 25,
    dry: -90,
    d: { CO2k: -1 },
    g: { CO2: 1 },
    r: (v) => Math.min(6e-4, v.sp.CO2k * 0.02),
  },
  {
    id: "MBind",
    eq: "metilen mavisi + glikoz → renksiz biçim + glukonik asit",
    o: "Glikoz boyayı indirgedi, mavi renk kayboldu.",
    h: 0,
    d: { MB: -1, MBr: 1 },
    r: (v, c) => (c("OH") > 0.02 && (v.sp.Glu || 0) > 1e-4 && v.stir < 0.35 ? v.sp.MB * 0.28 * q10(v.T) : 0),
  },
  {
    id: "MByuk",
    eq: "2 renksiz biçim + O₂ → 2 metilen mavisi + 2H₂O",
    o: "Çalkalayınca havanın oksijeni çözündü ve boya yeniden mavileşti.",
    h: 0,
    d: { MBr: -1, MB: 1 },
    r: (v) => (v.stir > 0.35 ? v.sp.MBr * 2.2 : 0),
  },
  {
    id: "Buk1",
    eq: "2MnO₄⁻ + C₆H₁₂O₆ + 3OH⁻ → 2MnO₄²⁻ + C₆H₁₁O₇⁻ + 2H₂O",
    o: "Mor renk yeşile döndü: Mn +7’den +6’ya indirgendi.",
    h: 0,
    d: { MnO4: -1, Glu: -0.5, MnG: 1 },
    r: (v, c) => (c("OH") > 0.03 && (v.sp.Glu || 0) > 1e-5 ? v.sp.MnO4 * 0.14 * q10(v.T) : 0),
  },
  {
    id: "Buk2",
    eq: "MnO₄²⁻ + C₆H₁₂O₆ → MnO₂ + C₆H₁₁O₇⁻ + OH⁻",
    o: "Yeşil renk sarı-kahverengiye döndü: Mn +4’e indirgendi.",
    h: 0,
    d: { MnG: -1, Glu: -1, Mn4: 1 },
    r: (v, c) => ((v.sp.Glu || 0) > 1e-5 && (v.sp.MnO4 || 0) < 2e-6 ? v.sp.MnG * 0.09 * q10(v.T) : 0),
  },
  {
    id: "Iyof",
    eq: "CH₃COCH₃ + 3I₂ + 4OH⁻ → CHI₃(k) + CH₃COO⁻ + 3I⁻ + 3H₂O",
    o: "Kahverengi iyot kayboldu, sarı ve keskin kokulu iyodoform çöktü.",
    h: -90,
    d: { Ace: -1, I2: -3, CHI3: 1, Ac: 1, I: 3 },
    r: (v, c) => (c("OH") > 0.01 ? 0.35 * Math.min(v.sp.Ace, (v.sp.I2 || 0) / 3) : 0),
  },
  {
    id: "IyofE",
    eq: "C₂H₅OH + 4I₂ + 6OH⁻ → CHI₃(k) + HCOO⁻ + 5I⁻ + 5H₂O",
    o: "Etanol de sarı iyodoform verdi: CH₃–CH(OH)– grubu var.",
    h: -90,
    d: { EtOH: -1, I2: -4, CHI3: 1, Formate: 1, I: 5 },
    r: (v, c) => (c("OH") > 0.01 && v.T > 40 ? 0.12 * Math.min(v.sp.EtOH, (v.sp.I2 || 0) / 4) : 0),
  },
  {
    id: "DnpA",
    eq: "CH₃COCH₃ + 2,4-DNFH → hidrazon(k) + H₂O",
    o: "Turuncu çökelek: karbonil (C=O) grubu var.",
    h: -20,
    d: { Ace: -1, DNP: -1, DNPz: 1 },
    r: (v) => 0.5 * Math.min(v.sp.Ace, v.sp.DNP),
  },
  {
    id: "DnpB",
    eq: "CH₃CHO + 2,4-DNFH → hidrazon(k) + H₂O",
    o: "Turuncu çökelek: karbonil (C=O) grubu var.",
    h: -20,
    d: { Ald: -1, DNP: -1, DNPz: 1 },
    r: (v) => 0.5 * Math.min(v.sp.Ald, v.sp.DNP),
  },
  {
    id: "FehA",
    eq: "CH₃CHO + 2Cu²⁺ + 5OH⁻ → CH₃COO⁻ + Cu₂O(k) + 3H₂O",
    o: "Kiremit kırmızısı Cu₂O çöktü: aldehit yükseltgendi.",
    h: -150,
    d: { CuT: -2, Ald: -1, Cu2O: 1, Ac: 1 },
    r: (v) => (v.T > 50 ? 0.06 * Math.min(v.sp.CuT / 2, v.sp.Ald) * q10(v.T - 50) : 0),
  },
  {
    id: "AspS",
    eq: "C₇H₆O₃ + (CH₃CO)₂O → C₉H₈O₄ + CH₃COOH",
    o: "Salisilik asit asetillendi: aspirin oluştu, sirke kokusu duyuldu.",
    h: -60,
    d: { Sals: -1, AnA: -1, Asp: 1, Ac: 1 },
    r: (v, c) => (v.T > 50 && c("SO4") > 0.5 ? 0.05 * Math.min(v.sp.Sals, v.sp.AnA) * q10(v.T - 55) : 0),
  },
  {
    id: "AspK",
    eq: "aspirin(çöz.) → aspirin(k)",
    o: "Soğuyunca beyaz, iğne biçimli aspirin kristalleri ayrıldı.",
    h: -10,
    crys: 1,
    d: { Asp: -1, Aspk: 1 },
    r: (v) => (v.T < 34 && v.w > 15 ? ((v.crys = 1), v.sp.Asp * 0.12) : 0),
  },
  {
    id: "AnAH",
    eq: "(CH₃CO)₂O + H₂O → 2CH₃COOH",
    o: "Artan asetik anhidrit suyla asetik aside dönüştü.",
    h: -58,
    d: { AnA: -1, Ac: 2 },
    r: (v) => (v.w > 15 ? v.sp.AnA * 0.1 : 0),
  },
  {
    id: "Lumi",
    eq: "C₈H₇N₃O₂ + 2H₂O₂ + 2OH⁻ → C₈H₅NO₄²⁻ + N₂ + 4H₂O + ışık",
    o: "Uyarılmış ürün daha düşük enerji düzeyine geçerken mavi ışık yaydı.",
    h: -50,
    d: { Lum: -1, HOOH: -2, Apa: 1 },
    r: (v, c) =>
      c("OH") > 0.003
        ? v.sp.Lum * (0.002 + 0.1 * Math.min(1, (c("Cu") + c("CuN") + c("Fe3") + c("Hcf") + c("CuT")) * 200))
        : 0,
  },
  {
    id: "Scum",
    eq: "Ca²⁺ + 2RCOO⁻ → (RCOO)₂Ca(k)",
    o: "Kalsiyum iyonları sabunu çöktürdü: köpük yerine beyaz tortu oluştu.",
    h: 0,
    d: { Ca: -1, Soap: -2, Scum: 1 },
    r: fast(["Ca", 1], ["Soap", 2]),
  },
  {
    id: "Boya",
    eq: "boya + aktif kömür → yüzeye tutunma (adsorpsiyon)",
    o: "Aktif kömür renkli kirliliği yüzeyinde tuttu, su berraklaştı.",
    h: 0,
    d: { Boy: -1 },
    r: (v) => ((v.sp.Zeo || 0) > 1e-3 ? v.sp.Boy * (0.05 + 0.25 * v.stir) : 0),
  },
  {
    id: "CaCO3h",
    eq: "CaCO₃(k) → CaO(k) + CO₂(g)",
    o: "Kireç taşı kızgın fırında bozundu, geriye sönmemiş kireç kaldı.",
    h: 178,
    dry: 800,
    d: { CaCO3: -1, CaO: 1 },
    g: { CO2: 1 },
    r: (v) => v.sp.CaCO3 * 0.12,
  },
  {
    id: "CuRed",
    eq: "2CuO(k) + C(k) → 2Cu(k) + CO₂(g)",
    o: "Karbon, bakır oksidin oksijenini aldı; kızıl bakır tanecikleri göründü.",
    h: -20,
    dry: 420,
    d: { CuO: -1, Zeo: -0.5, Cus: 1 },
    g: { CO2: 0.5 },
    r: (v) => {
      v.pow.Cus = 5
      return Math.min(v.sp.CuO, v.sp.Zeo * 2) * 0.09
    },
  },
  {
    id: "ZnI",
    eq: "Zn(k) + I₂(suda) → Zn²⁺ + 2I⁻",
    o: "İyodun kahverengi rengi kayboldu ve karışım ısındı: çinko iyodür oluştu.",
    h: -208,
    d: { Zns: -1, I2: -1, Zn: 1, I: 2 },
    r: (v) => 0.12 * v.sp.I2 * (0.5 + v.stir) * lim(v.sp.Zns, 0.002),
  },
  {
    id: "CuI",
    eq: "2Cu²⁺ + 4I⁻ → 2CuI(k) + I₂",
    o: "Kahverengi I₂ ve krem renkli CuI oluştu.",
    h: -40,
    d: { Cu: -2, I: -4, CuI: 2, I2: 1 },
    r: (v) => 0.8 * Math.min(v.sp.Cu / 2, v.sp.I / 4),
  },
  {
    id: "V54",
    eq: "2VO₂⁺ + Zn(k) + 4H⁺ → 2VO²⁺ + Zn²⁺ + 2H₂O",
    o: "Sarı VO₂⁺ mavi VO²⁺ iyonuna indirgendi (V: +5 → +4).",
    h: -120,
    d: { V5: -1, Zns: -0.5, V4: 1, Zn: 0.5 },
    r: (v, c) => (c("H") > 0.02 ? v.sp.V5 * 0.16 * lim(v.sp.Zns, 0.004) : 0),
  },
  {
    id: "V43",
    eq: "2VO²⁺ + Zn(k) + 4H⁺ → 2V³⁺ + Zn²⁺ + 2H₂O",
    o: "Mavi VO²⁺ yeşil V³⁺ iyonuna indirgendi (V: +4 → +3).",
    h: -100,
    d: { V4: -1, Zns: -0.5, V3: 1, Zn: 0.5 },
    r: (v, c) => (c("H") > 0.02 && (v.sp.V5 || 0) < v.sp.V4 * 0.05 ? v.sp.V4 * 0.11 * lim(v.sp.Zns, 0.004) : 0),
  },
  {
    id: "V32",
    eq: "2V³⁺ + Zn(k) → 2V²⁺ + Zn²⁺",
    o: "Yeşil V³⁺ menekşe V²⁺ iyonuna indirgendi (V: +3 → +2).",
    h: -60,
    d: { V3: -1, Zns: -0.5, V2: 1, Zn: 0.5 },
    r: (v, c) => (c("H") > 0.02 && (v.sp.V4 || 0) < v.sp.V3 * 0.05 ? v.sp.V3 * 0.09 * lim(v.sp.Zns, 0.004) : 0),
  },
  {
    id: "AuNP",
    eq: "[AuCl₄]⁻ + sitrat → Au⁰ (nanoparçacık)",
    o: "Soluk sarı çözelti önce griye, sonra yakut kırmızısına döndü: altın nanoparçacıklar oluştu.",
    h: 0,
    d: { Au: -1, AuNP: 1, Cl: 4 },
    r: (v) => (v.T > 75 && (v.sp.Cit || 0) > 1e-6 ? (v.sp.Au * 0.05 * (v.T - 70)) / 15 : 0),
  },
  {
    id: "Biy",
    eq: "yağ + 3CH₃OH → 3 biyodizel (RCOOCH₃) + gliserin",
    o: "Yağ, metanolle biyodizele dönüştü; gliserin alt tabakada kaldı.",
    h: -10,
    d: { Oil: -1, MeOH: -3, FAME: 3, Glyc: 1 },
    r: (v, c) =>
      c("OH") > 0.05 && v.T > 40 && v.sp.MeOH > 0.05 ? v.sp.Oil * 0.02 * (1 + 4 * v.stir) * q10(v.T - 50) : 0,
  },
  {
    id: "Biu",
    eq: "Cu²⁺ + peptit bağları → mor kompleks",
    o: "Mavi çözelti mora döndü: peptit bağı, yani protein var.",
    h: 0,
    d: { CuT: -1, Prot: -0.2, CuPr: 1 },
    r: (v) => 0.4 * Math.min(v.sp.CuT, v.sp.Prot * 5),
  },
  {
    id: "Den",
    eq: "protein (çözünür) → pıhtılaşmış protein",
    o: "Isıyla proteinin üç boyutlu yapısı bozuldu ve beyaz pıhtı oluştu (denatürasyon).",
    h: 0,
    d: { Prot: -1, Curd: 4000 },
    r: (v) => (v.T > 62 ? v.sp.Prot * 0.08 : 0),
  },
  {
    id: "AgIsik",
    eq: "2AgCl(k) + ışık → 2Ag(k) + Cl₂",
    o: "Beyaz AgCl ışık alınca morumsu griye döndü: Ag⁺ indirgendi.",
    h: 0,
    d: { AgCl: -1, AgCld: 1 },
    r: (v) => (v.uv > 0 ? v.sp.AgCl * 0.12 : 0),
  },
  {
    id: "AgCl3",
    eq: "AgCl(k) + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻",
    o: "Beyaz AgCl çökeleği amonyakta çözündü.",
    h: 0,
    d: { AgCl: -1, NT: -2, AgN: 1, Cl: 1 },
    r: (v, c) => (c("NH3") > 0.5 ? v.sp.AgCl * 0.2 * (1 + v.stir) : 0),
  },
  {
    id: "CuOH3",
    eq: "Cu(OH)₂(k) + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻",
    o: "Açık mavi çökelek fazla amonyakta çözündü, lacivert kompleks oluştu.",
    h: 0,
    d: { CuOH: -1, NT: -4, CuN: 1 },
    r: (v, c) => (c("NH3") > 0.35 ? v.sp.CuOH * 0.3 * (1 + v.stir) : 0),
  },
  {
    id: "NiOH3",
    eq: "Ni(OH)₂(k) + 6NH₃ → [Ni(NH₃)₆]²⁺ + 2OH⁻",
    o: "Yeşil çökelek fazla amonyakta çözündü, mavi-menekşe kompleks oluştu.",
    h: 0,
    d: { NiOH: -1, NT: -6, NiN: 1 },
    r: (v, c) => (c("NH3") > 0.35 ? v.sp.NiOH * 0.3 * (1 + v.stir) : 0),
  },
  {
    id: "AlAmf",
    eq: "Al(OH)₃(k) + OH⁻ → [Al(OH)₄]⁻",
    o: "Beyaz çökelek fazla bazda çözündü (amfoter).",
    h: 0,
    d: { AlOH: -1, AlO: 1 },
    r: (v, c) => (c("OH") > 0.06 ? v.sp.AlOH * 0.25 * (1 + v.stir) : 0),
  },
  {
    id: "ZnAmf",
    eq: "Zn(OH)₂(k) + 2OH⁻ → [Zn(OH)₄]²⁻",
    o: "Beyaz çökelek fazla bazda çözündü (amfoter).",
    h: 0,
    d: { ZnOH: -1, ZnO4: 1 },
    r: (v, c) => (c("OH") > 0.12 ? v.sp.ZnOH * 0.25 * (1 + v.stir) : 0),
  },
  {
    id: "MnOHo",
    eq: "2Mn(OH)₂(k) + O₂ → 2MnO₂(k) + 2H₂O",
    o: "Ten rengi çökelek havayla temasta kahverengileşti.",
    h: -80,
    d: { Mn2OH_: -1, MnO2: 1 },
    r: (v) => v.sp.Mn2OH_ * 0.01,
  },
)
// her adımdan sonra çalışan ek etkiler
Vessel.prototype.sonra = function (dt) {
  const s = this.sp
  for (const k in this.gasIn) {
    const [g, most] = GAS[k],
      x = Math.max(0, Math.min(this.gasIn[k], (most * this.w) / 1000 - (s[k] || 0)) * (1 - Math.exp(-4 * dt)))
    s[k] = (s[k] || 0) + x
    const out = (this.gasIn[k] - x) * (1 - Math.exp(-0.06 * dt))
    this.emit(g, out)
    this.gasIn[k] -= x + out
    if (this.gasIn[k] < 1e-6) delete this.gasIn[k]
  }
  if (this.uv > 0) this.uv -= dt
  const L = s.Lum || 0,
    h = this._L === undefined ? 0 : Math.max(0, this._L - L) / dt
  this._L = L
  let g = [0, 0, 0],
    a = 0
  if (h > 1e-9) {
    a = Math.min(1, h / 4e-6)
    g = [70, 130, 255]
  }
  if (this.uv > 0 && s.Kin > 0) {
    a = 0.75
    g = [90, 170, 255]
  }
  if (this.uv > 0 && s.Flo > 0) {
    a = 0.9
    g = [120, 255, 70]
  }
  this.glow = (this.glow || 0) + (a - (this.glow || 0)) * Math.min(1, dt * 3)
  if (a) this.glowC = g
  if (s.Soap > 2e-5 && this.stir > 0.6 && (s.Ca || 0) + (s.Mg || 0) < 2e-5 && this.w > 5)
    this.foam = Math.min(0.9, (this.foam || 0) + dt * 0.9)
  // İnce organik çökelekler ve damlacıklar karışımı bulanık tutar.
  if ((s.Azo || 0) + (s.Ind || 0) + (s.LRCl || 0) + (s.Slm || 0) > 1e-5) this.cloud = Math.max(this.cloud, 0.95)
  else if ((s.TBF || 0) + (s.Ag2C2 || 0) > 1e-5) this.cloud = Math.max(this.cloud, 0.7)
  if ((this.log.BuCl || this.log.BuBr || this.log.BuI) && (s.AgCl || 0) + (s.AgBr || 0) + (s.AgI || 0) > 2e-6)
    this.cloud = Math.max(this.cloud, 0.9)
  if (s.Slm > 1e-4) this.foam = 0
  if (s.Kil > 0 && this.w > 1) {
    if ((s.AlOH || 0) + (s.FeOH3 || 0) > 2e-5) {
      this.cloud = Math.max(0, this.cloud - dt * 0.09 * (1 - Math.min(1, this.stir)))
      if (this.cloud < 0.3)
        this.note(
          "floc",
          "kil + Al(OH)₃ → yumak(k)",
          "Al(OH)₃ yumakları kil taneciklerini topladı ve dibe çöktü (koagülasyon).",
        )
    } else this.cloud = Math.max(this.cloud, 0.9)
  }
  if (this.fire && (this.head.CO2 || 0) > 0.004 && this.k2) {
    this.fire = null
    this.note("yks", "CO₂ ile söndürme", "Havadan yoğun CO₂ alevin üstünü örttü, oksijen kesildi ve alev söndü.")
  }
  if (s.Yst > 0 && this.T > 58 && !this.ynk) {
    this.yo = (this.yo || 0) + dt
    if (this.yo > 4) {
      delete s.Yst
      s.Curd = (s.Curd || 0) + 1
      this.ynk = 1
      this.note(
        "enz",
        "katalaz (ısı) → denatüre enzim",
        "Enzim yüksek sıcaklıkta yapısını yitirdi, tepkime durdu.",
      )
    }
  }
}

SP.Ag2CrO4.w = 22

// Kimyasal dolabı. t: a=çözelti(M) o=organik sıvı s=katı(g) m=metal(g) g=gaz(mL) i=indikatör(damla) x=özel sıvı. p: 1 M için iyonlar.
const CH = {}
{
  const A = (id, n, f, t, p, u, h, c) => (CH[id] = { id, n, f, t, p, u, h, c })
  const a = (id, n, f, M, p, h) =>
    A(id, n + " " + String(M).replace(".", ",") + " M", f, "a", { M, p }, [5, 20, 50], h || "")
  a("HCl", "Hidroklorik asit", "HCl", 1, "Cl:1", "aşındırıcı")
  a("HCl6", "Derişik hidroklorik asit", "HCl", 10, "Cl:1", "aşındırıcı")
  a("H2SO4", "Sülfürik asit", "H₂SO₄", 1, "SO4:1", "aşındırıcı")
  a("H2SO4c", "Derişik sülfürik asit", "H₂SO₄", 18, "SO4:1", "aşındırıcı")
  a("HNO3", "Nitrik asit", "HNO₃", 1, "NO3:1", "aşındırıcı")
  a("HNO3c", "Derişik nitrik asit", "HNO₃", 14, "NO3:1", "oksitleyici")
  a("HAc", "Asetik asit", "CH₃COOH", 1, "Ac:1", "tahriş edici")
  a("Sirke", "Sirke", "CH₃COOH", 0.8, "Ac:1")
  a("H3PO4", "Fosforik asit", "H₃PO₄", 1, "PT:1", "aşındırıcı")
  a("HClt", "Hidroklorik asit", "HCl", 0.1, "Cl:1")
  a("HAct", "Asetik asit", "CH₃COOH", 0.1, "Ac:1")
  a("NaOH", "Sodyum hidroksit", "NaOH", 1, "Na:1", "aşındırıcı")
  a("NaOHt", "Sodyum hidroksit", "NaOH", 0.1, "Na:1", "tahriş edici")
  a("KOH", "Potasyum hidroksit", "KOH", 1, "K:1", "aşındırıcı")
  a("NH3", "Amonyak çözeltisi", "NH₃", 2, "NT:1", "tahriş edici")
  a("CaOH2", "Kireç suyu", "Ca(OH)₂", 0.02, "Ca:1")
  a("BaOH2", "Baryum hidroksit", "Ba(OH)₂", 0.1, "Ba:1", "zehirli")
  a("NaCl", "Sodyum klorür", "NaCl", 1, "Na:1 Cl:1")
  a("KIa", "Potasyum iyodür", "KI", 0.2, "K:1 I:1")
  a("KBr", "Potasyum bromür", "KBr", 0.2, "K:1 Br:1")
  a("KSCN", "Potasyum tiyosiyanat", "KSCN", 0.02, "K:1 SCN:1")
  a("AgNO3", "Gümüş nitrat", "AgNO₃", 0.1, "Ag:1 NO3:1", "leke yapar")
  a("PbNO3", "Kurşun(II) nitrat", "Pb(NO₃)₂", 0.1, "Pb:1 NO3:2", "zehirli")
  a("CuSO4a", "Bakır(II) sülfat", "CuSO₄", 0.5, "Cu:1 SO4:1", "çevreye zararlı")
  a("CuNO3", "Bakır(II) nitrat", "Cu(NO₃)₂", 0.5, "Cu:1 NO3:2", "çevreye zararlı")
  a("CuCl2", "Bakır(II) klorür", "CuCl₂", 0.5, "Cu:1 Cl:2", "çevreye zararlı")
  a("ZnSO4", "Çinko sülfat", "ZnSO₄", 0.5, "Zn:1 SO4:1")
  a("FeSO4", "Demir(II) sülfat", "FeSO₄", 0.1, "Fe2:1 SO4:1")
  a("FeCl3a", "Demir(III) klorür", "FeCl₃", 0.1, "Fe3:1 Cl:4", "aşındırıcı")
  a("FeNO3", "Demir(III) nitrat", "Fe(NO₃)₃", 0.02, "Fe3:1 NO3:8")
  a("NiSO4", "Nikel(II) sülfat", "NiSO₄", 0.3, "Ni:1 SO4:1", "zehirli")
  a("CoCl2a", "Kobalt(II) klorür", "CoCl₂", 0.3, "Co:1 Cl:2", "zehirli")
  a("SnCl2", "Kalay(II) klorür", "SnCl₂", 0.1, "Sn:1 Cl:2")
  a("AlCl3", "Alüminyum klorür", "AlCl₃", 0.3, "Al:1 Cl:3")
  a("MgSO4", "Magnezyum sülfat", "MgSO₄", 0.5, "Mg:1 SO4:1")
  a("CaCl2a", "Kalsiyum klorür", "CaCl₂", 0.5, "Ca:1 Cl:2")
  a("BaCl2", "Baryum klorür", "BaCl₂", 0.2, "Ba:1 Cl:2", "zehirli")
  a("SrCl2", "Stronsiyum klorür", "SrCl₂", 0.5, "Sr:1 Cl:2")
  a("LiCl", "Lityum klorür", "LiCl", 0.5, "Li:1 Cl:1")
  a("Na2SO4a", "Sodyum sülfat", "Na₂SO₄", 0.2, "Na:2 SO4:1")
  a("Na2CO3a", "Sodyum karbonat", "Na₂CO₃", 0.5, "Na:2 CT:1")
  a("Na3PO4", "Sodyum fosfat", "Na₃PO₄", 0.2, "Na:3 PT:1")
  a("Na2S2O3", "Sodyum tiyosülfat", "Na₂S₂O₃", 0.2, "Na:2 S2O3:1")
  a("K2CrO4", "Potasyum kromat", "K₂CrO₄", 0.05, "K:2 Cr6:1", "zehirli")
  a("K2Cr2O7a", "Potasyum dikromat", "K₂Cr₂O₇", 0.05, "K:2 Cr6:2", "zehirli, oksitleyici")
  a("KMnO4a", "Potasyum permanganat", "KMnO₄", 0.02, "K:1 MnO4:1", "oksitleyici")
  a("Ox", "Okzalik asit", "H₂C₂O₄", 0.1, "Ox:1", "zehirli")
  a("NaCit", "Sodyum sitrat", "Na₃C₆H₅O₇", 0.04, "Na:3 Cit:1")
  a("Asca", "C vitamini çözeltisi", "C₆H₈O₆", 0.1, "Asc:1")
  a("H2O2", "Hidrojen peroksit (%10)", "H₂O₂", 3, "HOOH:1", "oksitleyici")
  a("NaClO", "Çamaşır suyu", "NaClO", 0.7, "Na:2 Cl:1 ClO:1", "asitle karıştırma")
  a("Cl2w", "Klorlu su", "Cl₂(suda)", 0.05, "Cl2:1", "zehirli")
  a("Br2w", "Bromlu su", "Br₂(suda)", 0.02, "Br2:1", "zehirli")
  a("I2w", "İyot çözeltisi", "I₂ / KI", 0.02, "I2:1 K:2 I:2")
  a("Glua", "Glikoz çözeltisi", "C₆H₁₂O₆", 0.5, "Glu:1")
  a("Feh", "Fehling çözeltisi", "Cu²⁺-tartarat", 0.1, "CuT:1 Na:6", "aşındırıcı")
  a("Limon", "Limon suyu", "sitrik asit", 0.3, "Cit:1")
  const o = (id, n, f, k, h) => A(id, n, f, "o", k, [5, 20, 50], h)
  o("EtOH", "Etanol", "C₂H₅OH", "EtOH", "alevlenir")
  o("MeOH", "Metanol", "CH₃OH", "MeOH", "alevlenir, zehirli")
  o("PrOH", "2-Propanol", "C₃H₇OH", "PrOH", "alevlenir")
  o("Ace", "Aseton", "CH₃COCH₃", "Ace", "alevlenir")
  o("Glyc", "Gliserin", "C₃H₈O₃", "Glyc", "")
  o("Hex", "Hekzan", "C₆H₁₄", "Hex", "alevlenir")
  o("Hexe", "1-Hekzen", "C₆H₁₂", "Hexe", "alevlenir")
  o("Oil", "Zeytinyağı", "trigliserit", "Oil", "")
  o("EtAc", "Etil asetat", "CH₃COOC₂H₅", "EtAc", "alevlenir")
  A("H2O", "Saf su", "H₂O", "x", { w: 1 }, [10, 50, 100], "")
  A("H2Oh", "Sıcak su (80 °C)", "H₂O", "x", { w: 1, T: 80 }, [10, 50, 100], "")
  A("Buz", "Buzlu su (1 °C)", "H₂O", "x", { w: 1, T: 1 }, [10, 50, 100], "")
  A("Sut", "Süt", "kazein", "x", { w: 1, sp: { Cas: 0.03, Ca: 3e-5, Cl: 6e-5 } }, [20, 50, 100], "")
  A("Nis", "Nişasta çözeltisi", "(C₆H₁₀O₅)ₙ", "x", { w: 1, sp: { St: 6e-5 } }, [2, 5, 20], "")
  A("Det", "Sıvı deterjan", "yüzey aktif", "x", { w: 0.5, det: 1 }, [5], "")
  const s = (id, n, f, k, u, h, pw) => A(id, n, f, "s", { k, pw }, u || [1, 5, 10], h || "")
  for (const [id, n, f, h, u] of [
    ["sNaCl", "Sodyum klorür (sofra tuzu)", "NaCl"],
    ["sKNO3", "Potasyum nitrat", "KNO₃", "oksitleyici", [5, 20, 50]],
    ["sKCl", "Potasyum klorür", "KCl"],
    ["sNH4Cl", "Amonyum klorür", "NH₄Cl"],
    ["sNH4NO3", "Amonyum nitrat", "NH₄NO₃", "oksitleyici"],
    ["sCaCl2", "Kalsiyum klorür", "CaCl₂"],
    ["sNaOH", "Sodyum hidroksit", "NaOH", "aşındırıcı", [1, 2, 4]],
    ["sKOH", "Potasyum hidroksit", "KOH", "aşındırıcı", [1, 2, 4]],
    ["sNa2CO3", "Sodyum karbonat", "Na₂CO₃"],
    ["sNaHCO3", "Sodyum bikarbonat (kabartma tozu)", "NaHCO₃"],
    ["sCuSO4", "Bakır(II) sülfat pentahidrat", "CuSO₄·5H₂O", "çevreye zararlı"],
    ["sKMnO4", "Potasyum permanganat", "KMnO₄", "oksitleyici", [0.1, 0.5, 1]],
    ["sK2Cr2O7", "Potasyum dikromat", "K₂Cr₂O₇", "zehirli", [0.5, 1, 5]],
    ["sSuc", "Çay şekeri (sakkaroz)", "C₁₂H₂₂O₁₁", "", [5, 10, 20]],
    ["sGlu", "Glikoz", "C₆H₁₂O₆"],
    ["sNaAc", "Sodyum asetat", "CH₃COONa", "", [5, 20, 50]],
    ["sCit", "Sitrik asit", "C₆H₈O₇"],
    ["sAsc", "C vitamini (askorbik asit)", "C₆H₈O₆", "", [0.5, 1, 5]],
    ["sUrea", "Üre", "CO(NH₂)₂"],
    ["sFeCl3", "Demir(III) klorür", "FeCl₃·6H₂O", "aşındırıcı"],
    ["sCoCl2", "Kobalt(II) klorür", "CoCl₂·6H₂O", "zehirli"],
    ["sNa2SO4", "Sodyum sülfat", "Na₂SO₄"],
    ["sH2C2O4", "Okzalik asit", "H₂C₂O₄·2H₂O", "zehirli"],
    ["sKI", "Potasyum iyodür", "KI"],
  ])
    s(id, n, f, "s_" + id.slice(1), u, h)
  s("CaCO3p", "Kalsiyum karbonat (toz)", "CaCO₃", "CaCO3", [1, 2, 5], "", 5)
  s("CaCO3m", "Mermer parçası", "CaCO₃", "CaCO3", [1, 2, 5], "", 0.7)
  s("MgOH2", "Magnezyum hidroksit", "Mg(OH)₂", "MgOH", [0.5, 1, 5])
  s("AlOH3", "Alüminyum hidroksit", "Al(OH)₃", "AlOH", [0.5, 1, 5])
  s("CaO", "Kalsiyum oksit (sönmemiş kireç)", "CaO", "CaO", [1, 2, 5], "aşındırıcı")
  s("MgO", "Magnezyum oksit", "MgO", "MgO")
  s("CuO", "Bakır(II) oksit", "CuO", "CuO", [0.5, 1, 5])
  s("CuCO3", "Bakır(II) karbonat", "CuCO₃", "CuCO3")
  s("MnO2", "Mangan dioksit", "MnO₂", "MnO2", [0.2, 0.5, 1])
  s("S", "Kükürt", "S₈", "S")
  s("I2k", "İyot kristali", "I₂", "I2s", [0.05, 0.2, 1], "zararlı")
  s("C", "Aktif kömür", "C", "Zeo")
  s("Kum", "Kum", "SiO₂", "Sand", [5, 10, 20])
  s("Maya", "Kuru maya", "Saccharomyces", "Yst", [1, 3, 5])
  s("Nist", "Nişasta", "(C₆H₁₀O₅)ₙ", "Sts", [1, 5, 10])
  s("Fep", "Demir tozu", "Fe", "Fes", [1, 2, 5], "", 5)
  s("Znp", "Çinko tozu", "Zn", "Zns", [0.5, 1, 2], "", 5)
  for (const [id, n, k, h] of [
    ["Mg", "Magnezyum şerit", "Mgs", "alevlenir"],
    ["Al", "Alüminyum folyo", "Als"],
    ["Zn", "Çinko levha", "Zns"],
    ["Fe", "Demir çivi", "Fes"],
    ["Ni", "Nikel levha", "Nis"],
    ["Sn", "Kalay parçası", "Sns"],
    ["Pb", "Kurşun levha", "Pbs", "zehirli"],
    ["Cu", "Bakır tel", "Cus"],
    ["Ag", "Gümüş tel", "Ags"],
    ["Ca", "Kalsiyum", "Cas_", "suyla tepkir"],
    ["Na", "Sodyum (yağ altında)", "Nas", "suyla şiddetli tepkir"],
    ["Li", "Lityum (yağ altında)", "Lis", "suyla tepkir"],
    ["K", "Potasyum (yağ altında)", "Ks", "suyla şiddetli tepkir"],
  ])
    A(
      id,
      n,
      k == "Cas_" ? "Ca" : k.slice(0, -1),
      "m",
      { k },
      ["Na", "K", "Li"].includes(id) ? [0.1] : id == "Mg" ? [0.1, 0.25, 0.5] : [0.5, 1, 3],
      h || "",
    )
  A("CO2", "Karbondioksit gazı", "CO₂", "g", { sp: "CT" }, [50, 200, 500], "")
  A("O2", "Oksijen gazı", "O₂", "g", { head: "O2" }, [200], "yakıcı")
  A("N2", "Azot gazı", "N₂", "g", { head: "N2" }, [200], "")
  A("H2", "Hidrojen gazı", "H₂", "g", { head: "H2" }, [200], "alevlenir")
  A("NH3g", "Amonyak gazı", "NH₃", "g", { sp: "NT" }, [50, 200], "tahriş edici")
  for (const id in IND)
    A(
      "i_" + id,
      IND[id].n[0].toLocaleUpperCase("tr") + IND[id].n.slice(1),
      id == "cay" ? "doğal indikatör" : id == "lah" ? "antosiyanin" : "indikatör",
      "i",
      id,
      id == "cay" || id == "lah" ? [20, 40] : [3, 10],
      id == "ff" ? "alevlenir" : "",
    )
}
const CAT = [
  [
    "Asitler",
    ["HCl", "HClt", "HCl6", "H2SO4", "H2SO4c", "HNO3", "HNO3c", "HAc", "HAct", "Sirke", "H3PO4", "Ox", "Limon"],
  ],
  ["Bazlar", ["NaOH", "NaOHt", "KOH", "NH3", "CaOH2", "BaOH2", "sNaOH", "sKOH", "MgOH2", "AlOH3", "CaO"]],
  [
    "Tuz çözeltileri",
    [
      "NaCl",
      "KIa",
      "KBr",
      "KSCN",
      "AgNO3",
      "PbNO3",
      "CuSO4a",
      "CuNO3",
      "CuCl2",
      "ZnSO4",
      "FeSO4",
      "FeCl3a",
      "FeNO3",
      "NiSO4",
      "CoCl2a",
      "SnCl2",
      "AlCl3",
      "MgSO4",
      "CaCl2a",
      "BaCl2",
      "SrCl2",
      "LiCl",
      "Na2SO4a",
      "Na2CO3a",
      "Na3PO4",
      "Na2S2O3",
      "NaCit",
    ],
  ],
  [
    "Yükseltgen ve indirgenler",
    [
      "KMnO4a",
      "K2CrO4",
      "K2Cr2O7a",
      "H2O2",
      "NaClO",
      "Cl2w",
      "Br2w",
      "I2w",
      "Asca",
      "sAsc",
      "sKMnO4",
      "sK2Cr2O7",
      "MnO2",
    ],
  ],
  [
    "Katılar",
    [
      "sNaCl",
      "sKNO3",
      "sKCl",
      "sNH4Cl",
      "sNH4NO3",
      "sCaCl2",
      "sNa2CO3",
      "sNaHCO3",
      "sCuSO4",
      "sNaAc",
      "sCit",
      "sUrea",
      "sFeCl3",
      "sCoCl2",
      "sNa2SO4",
      "sH2C2O4",
      "sKI",
      "CaCO3p",
      "CaCO3m",
      "MgO",
      "CuO",
      "CuCO3",
      "S",
      "I2k",
      "C",
      "Kum",
      "Fep",
      "Znp",
    ],
  ],
  ["Metaller", ["Mg", "Al", "Zn", "Fe", "Ni", "Sn", "Pb", "Cu", "Ag", "Ca", "Na", "Li", "K"]],
  [
    "Organik",
    [
      "EtOH",
      "MeOH",
      "PrOH",
      "Ace",
      "Glyc",
      "Hex",
      "Hexe",
      "EtAc",
      "Oil",
      "sSuc",
      "sGlu",
      "Glua",
      "Feh",
      "Nis",
      "Nist",
      "Maya",
      "Sut",
      "Det",
    ],
  ],
  ["İndikatörler", Object.keys(IND).map((x) => "i_" + x)],
  ["Su ve gazlar", ["H2O", "H2Oh", "Buz", "CO2", "O2", "N2", "H2", "NH3g"]],
]
function dose(id, q) {
  const c = CH[id],
    o = { w: 0, sp: {}, ind: {}, T: 22, pow: {} }
  if (c.t == "a") {
    o.w = q
    for (const x of c.p.p.split(" ")) {
      const [k, z] = x.split(":")
      o.sp[k] = (c.p.M * z * q) / 1000
    }
    if (id == "H2SO4c") ((o.w = q * 0.35), (o.heat = 0.018 * q * 35))
  } else if (c.t == "o") {
    o.sp[c.p] = (q * SP[c.p].d) / SP[c.p].M
  } else if (c.t == "x") {
    o.w = q * c.p.w
    if (c.p.T != null) o.T = c.p.T
    for (const k in c.p.sp || {}) o.sp[k] = c.p.sp[k] * q
    o.det = c.p.det
  } else if (c.t == "s" || c.t == "m") {
    const k = c.p.k
    o.sp[k] = q / SP[k].M
    if (c.p.pw) o.pow[k] = c.p.pw
  } else if (c.t == "g") {
    if (c.p.sp) o.sp[c.p.sp] = q / 24500
    else o.head = [c.p.head, q / 24500]
    o.gas = 1
  } else if (c.t == "i") {
    o.ind[c.p] = c.p == "cay" || c.p == "lah" ? q / 10 : q * 0.6
    o.w = c.p == "cay" || c.p == "lah" ? q : q * 0.05
  }
  return o
}
const unit = (c) => (c.t == "s" || c.t == "m" ? "g" : c.t == "i" && c.p != "cay" && c.p != "lah" ? "damla" : "mL")
function addChem(v, id, q) {
  const o = dose(id, q),
    c = CH[id]
  if (c.t == "g" && c.p.sp && v.w < 1) {
    o.head = [{ CT: "CO2", NT: "NH3", Ety: "C2H4", Etyn: "C2H2" }[c.p.sp], o.sp[c.p.sp]]
    o.sp = {}
  }
  // Gaz önce kabarcık olur; doygunluğa kadar çözünür, kalanı kaçar.
  if (c.t == "g" && GAS[c.p.sp] && v.w >= 1) {
    v.gasIn[c.p.sp] = (v.gasIn[c.p.sp] || 0) + o.sp[c.p.sp]
    o.sp = {}
  }
  v.log[id] = (v.log[id] || 0) + q
  if (c.t == "m") ((v.log[c.p.k] = 1), (v.log[id + "_m"] = 1))
  if (c.t == "s" && c.p.k.startsWith("s_")) v.log[c.p.k.slice(2)] = 1
  const w0 = v.w
  v.add(o)
  if (o.det) v.det = 1
  if (o.heat && w0 > 1) v.T = Math.min(110, v.T + (o.heat / v.cap()) * 0.25)
  if (o.head) v.head[o.head[0]] = o.head[1]
  v.add({ w: 0 })
  return o
}

// Tezgâh: kaplar, araçlar, çizim ve fizik efektleri
const HH = 640,
  BY = 556
let W = 1000,
  SC = 1,
  PX = 0,
  DPR = 1,
  Z = 1,
  W0 = 1000,
  YT = 0,
  upan = false
const cv = document.getElementById("cv"),
  X_ = cv.getContext("2d")
let X = X_
const withCtx = (c, f) => {
  X = c
  try {
    f()
  } finally {
    X = X_
  }
}
const hf = (a, b, c) => {
  const q = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
  return q - Math.floor(q)
}
const rnd = (a, b) => a + Math.random() * (b - a),
  rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`,
  mixc = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t),
  clamp = (x, a, b) => Math.max(a, Math.min(b, x))
const SH = {
  beher: {
    n: "Beher 250 mL",
    cap: 250,
    h: 142,
    p: [
      [0, 48],
      [0.05, 54],
      [1, 54],
    ],
    lip: 6,
    gr: 5,
  },
  beher1: {
    n: "Beher 100 mL",
    cap: 100,
    h: 100,
    p: [
      [0, 34],
      [0.05, 39],
      [1, 39],
    ],
    lip: 5,
    gr: 4,
  },
  erlen: {
    n: "Erlenmayer 250 mL",
    cap: 250,
    h: 156,
    p: [
      [0, 56],
      [0.05, 62],
      [0.7, 20],
      [0.96, 20],
      [1, 24],
    ],
    gr: 4,
  },
  tup: {
    n: "Deney tüpü",
    cap: 25,
    h: 132,
    p: [
      [0, 3],
      [0.03, 9],
      [0.08, 14],
      [0.95, 14],
      [1, 17],
    ],
  },
  mezur: {
    n: "Mezür 100 mL",
    cap: 100,
    h: 190,
    p: [
      [0, 20],
      [0.02, 22],
      [0.96, 22],
      [1, 25],
    ],
    foot: 36,
    gr: 10,
  },
  joje: {
    n: "Balon joje 100 mL",
    cap: 100,
    h: 176,
    p: [
      [0, 26],
      [0.05, 36],
      [0.2, 46],
      [0.36, 38],
      [0.47, 12],
      [0.55, 8],
      [1, 9],
    ],
    mark: 0.62,
  },
  balon: {
    n: "Dibi yuvarlak balon",
    cap: 250,
    h: 158,
    p: [
      [0, 14],
      [0.06, 34],
      [0.18, 52],
      [0.32, 58],
      [0.46, 52],
      [0.6, 30],
      [0.68, 17],
      [1, 17],
    ],
    ring: 1,
  },
  kroze: {
    n: "Porselen kroze",
    cap: 30,
    h: 52,
    p: [
      [0, 20],
      [0.1, 24],
      [1, 36],
    ],
    por: 1,
  },
  kapsul: {
    n: "Porselen kapsül",
    cap: 80,
    h: 44,
    p: [
      [0, 18],
      [0.15, 34],
      [0.6, 54],
      [1, 60],
    ],
    por: 1,
  },
  petri: {
    n: "Petri kabı",
    cap: 40,
    h: 22,
    p: [
      [0, 60],
      [0.1, 62],
      [1, 62],
    ],
  },
  saat: {
    n: "Saat camı",
    cap: 15,
    h: 16,
    p: [
      [0, 14],
      [0.3, 38],
      [1, 56],
    ],
  },
  havan: {
    n: "Havan ve tokmak",
    cap: 60,
    h: 64,
    p: [
      [0, 24],
      [0.2, 42],
      [0.6, 54],
      [1, 60],
    ],
    por: 1,
  },
  krist: {
    n: "Kristalizuar",
    cap: 300,
    h: 66,
    p: [
      [0, 72],
      [0.06, 78],
      [1, 78],
    ],
    lip: 4,
  },
  kalori: {
    n: "Kalorimetre kabı",
    cap: 150,
    h: 118,
    p: [
      [0, 34],
      [0.04, 38],
      [1, 46],
    ],
    foamc: 1,
  },
  ayir: {
    n: "Ayırma hunisi",
    cap: 120,
    h: 150,
    p: [
      [0, 3],
      [0.2, 6],
      [0.24, 14],
      [0.5, 42],
      [0.72, 46],
      [0.88, 24],
      [1, 13],
    ],
    stand: 70,
  },
  nuce: {
    n: "Nuçe erleni",
    cap: 250,
    h: 150,
    p: [
      [0, 56],
      [0.05, 62],
      [0.72, 22],
      [0.96, 22],
      [1, 25],
    ],
    arm: 1,
  },
}
for (const k in SH) {
  const s = SH[k],
    N = 60
  s.r = (y) => {
    const p = s.p
    for (let i = 1; i < p.length; i++)
      if (y <= p[i][0]) {
        const t = (y - p[i - 1][0]) / (p[i][0] - p[i - 1][0])
        return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t
      }
    return p[p.length - 1][1]
  }
  s.cum = [0]
  for (let i = 1; i <= N; i++) s.cum.push(s.cum[i - 1] + s.r((i - 0.5) / N) ** 2)
  s.fmax = k == "joje" ? 0.9 : 0.93
  const ref = s.cum[Math.round((s.mark || 0.84) * N)]
  s.lev = (ml) => {
    const t = (ml / s.cap) * ref
    if (t <= 0) return 0
    for (let i = 1; i <= N; i++)
      if (s.cum[i] >= t) return Math.min(s.fmax, (i - 1 + (t - s.cum[i - 1]) / (s.cum[i] - s.cum[i - 1])) / N)
    return s.fmax
  }
}
const TL = {
  bunsen: ["Bunsen beki ve sacayak", "h", "Kabı üstüne bırak, ısıt", 250],
  ispirto: ["İspirto ocağı", "h", "Yavaş ısıtır", 110],
  isitici: ["Manyetik karıştırıcılı ısıtıcı", "h", "Hem ısıtır hem karıştırır", 170],
  subanyo: ["Su banyosu", "h", "Kabı 85 °C suda ısıtır"],
  buzbanyo: ["Buz banyosu", "h", "Kabı 1 °C’a soğutur"],
  terazi: ["Hassas terazi", "h", "Kabı üstüne koy, kütlesini oku"],
  tupluk: ["Tüplük", "h", "Deney tüplerini dik tutar"],
  termo: ["Termometre", "p", "Sıcaklığı ölçer"],
  phm: ["pH metre", "p", "pH ölçer"],
  ilet: ["İletkenlik ölçer", "p", "İletkenliği karşılaştır"],
  siringa: ["Gaz şırıngası", "p", "Çıkan gazın hacmini ölçer"],
  balonl: ["Lastik balon", "p", "Çıkan gazla şişer"],
  huni: ["Huni ve süzgeç kâğıdı", "p", "Üstüne boşalt, katı süzgeçte kalır"],
  buret: ["Büret ve statif", "p", "Damla damla çözelti ekler"],
  sogut: ["Geri soğutucu (Liebig)", "p", "Buharı yoğunlaştırıp yandaki kaba aktarır"],
  hortum: ["Gaz iletim borusu", "p", "Çıkan gazı sağdaki kaba gönderir"],
  guc: ["DC güç kaynağı ve grafit elektrotlar", "p", "Çözeltiyi elektroliz eder"],
  lazer: ["Lazer işaretleyici", "p", "Kolloitte ışık yolunu gösterir"],
  kapak: ["Lastik tıpa", "p", "Kabı kapatır"],
  kopru: ["Tuz köprüsü ve voltmetre", "p", "İki yarı hücreyi bağlar"],
  baget: ["Cam baget", "a", "Karıştırır"],
  cakmak: ["Çakmak", "a", "Alkolü ya da Mg şeridi yakar"],
  kibrit: ["Yanan çöp", "a", "H₂ patlama sesiyle yanar, CO₂ söndürür"],
  kor: ["Kor hâlinde çöp", "a", "O₂ varsa yeniden alev alır"],
  tkirmizi: ["Kırmızı turnusol", "a", "Bazda maviye döner"],
  tmavi: ["Mavi turnusol", "a", "Asitte kırmızıya döner"],
  phk: ["pH kâğıdı", "a", "Renkten pH tahmin edilir"],
  tokmak: ["Tokmak", "a", "Katıyı ezer, temas yüzeyini artırır"],
  mikrop: ["Pipet (10 mL)", "a", "Bir kaptan çek, ötekine boşalt"],
  damlalik: ["Damlalık (1 mL)", "a", "Az miktarda sıvı aktarır"],
  enjek: ["Enjektör (20 mL)", "a", "Sıvı aktarır"],
  spatul: ["Spatül", "a", "Katıyı kaptan kaba taşır"],
  masa: ["Maşa", "a", "Metali kaptan çıkarır"],
  piset: ["Piset (saf su)", "a", "10 mL saf su ekler"],
  santrif: ["Santrifüj", "a", "Çökeleği hızla dibe indirir"],
  miknatis: ["Mıknatıs", "a", "Demiri ayırır"],
  tel: ["Platin tel (alev testi)", "a", "Çözeltiye batır, beki renklendirir"],
  ortu: ["Yangın battaniyesi", "a", "Alevi söndürür"],
  firca: ["Tüp fırçası", "a", "Kabı temizler"],
  gozluk: ["Koruyucu gözlük", "s", "Tak"],
  onluk: ["Laboratuvar önlüğü", "s", "Giy"],
  eldiven: ["Eldiven", "s", "Giy"],
  ceker: ["Çeker ocak", "s", "Zararlı gazları çeker"],
}
// simgeler 100x100: r x y w h renk köşe | c x y yarıçap renk | l kalınlık renk x y x y ... | t metin
const IC = {
  bunsen: "r 30 84 40 8 #5b6b75 3|r 44 40 12 46 #c9a24a 2|f 50 40 1|l 4 #7d8c95 14 92 24 22 76 22 86 92",
  ispirto: "e 50 74 28 16 #9fd0e8|r 42 48 16 14 #b88a3a 3|f 50 46 .9",
  isitici: "r 12 56 76 34 #e8edf0 6|r 18 48 64 10 #4a5a64 3|c 32 74 7 #ff6a2b|c 68 74 7 #2f8fd0",
  subanyo: "r 14 36 72 50 #cfd9de 6|r 20 30 60 22 #57b4e6 3|c 50 72 6 #ff6a2b",
  buzbanyo: "r 14 40 72 46 #d8e6ee 6|r 24 30 16 16 #e9f8ff 3|r 44 26 16 16 #c9ecff 3|r 62 32 14 14 #e9f8ff 3",
  terazi: "r 16 62 68 26 #e8edf0 5|r 26 54 48 6 #9fb0b9 2|r 34 68 32 13 #17323c 2|t 0.00 50 78 9 #7ff0c0",
  tupluk:
    "r 10 40 80 8 #b87a45 2|r 10 80 80 8 #9c6335 2|r 22 20 10 62 #cfeaf4 5|r 46 20 10 62 #ffd6e2 5|r 70 20 10 62 #d9f2c4 5",
  termo: "r 46 12 8 64 #eef6fa 4|r 48 34 4 44 #e2362e 0|c 50 80 9 #e2362e",
  phm: "r 24 12 40 44 #ffd24a 6|r 30 18 28 14 #17323c 2|t 7.0 44 29 9 #7ff0c0|l 3 #333 64 40 78 50 74 66|r 70 62 8 28 #6b7a83 3",
  ilet: "r 26 60 48 26 #38505b 5|c 50 36 14 #ffe36b|r 44 48 12 12 #9aa 0",
  siringa: "r 20 38 58 20 #e3f1f7 3|r 58 34 5 28 #8fa3ad 1|r 62 45 26 6 #8fa3ad 1|r 10 45 10 6 #c0ccd2 1",
  balonl: "c 50 38 26 #ff4f6d|c 41 29 6 #ff9aac|l 2 #b22 50 64 48 78 52 90",
  huni: "p #e3f1f7 18 22 82 22 56 56 56 86 44 86 44 56|p #fffaf0 26 24 74 24 50 52",
  buret:
    "r 24 8 5 84 #8494a0 2|r 24 88 50 6 #6b7a83 2|r 52 8 9 62 #cfeaf4 2|r 52 24 9 46 #ff7fb0 0|r 46 70 20 5 #2f8fd0 2",
  sogut: "g|l 16 #cfeaf4 16 30 84 66|l 6 #7fc4ea 16 30 84 66",
  hortum: "l 6 #d98a4a 14 80 14 26 60 26 84 50 84 86",
  guc: "r 14 48 72 38 #38505b 5|c 34 66 7 #e2362e|c 66 66 7 #222|l 3 #e2362e 34 60 34 14|l 3 #222 66 60 66 14",
  lazer: "r 12 42 40 16 #38505b 4|l 4 #ff3355 52 50 94 50",
  kapak: "p #5b4a42 28 34 72 34 64 72 36 72",
  kopru: "l 11 #f2e3c0 20 84 20 34 34 20 66 20 80 34 80 84",
  baget: "l 6 #bfe3f0 24 86 76 14",
  cakmak: "r 36 40 28 48 #e2362e 5|r 40 30 20 10 #aab 2|f 50 30 .8",
  kibrit: "l 6 #d9a864 26 88 58 44|f 60 44 .9",
  kor: "l 6 #d9a864 26 88 62 38|c 64 35 7 #ff5a1f",
  tkirmizi: "r 38 12 24 76 #e8586a 2",
  tmavi: "r 38 12 24 76 #4f7fe0 2",
  phk: "r 38 12 24 19 #e8465a 0|r 38 31 24 19 #f7b32b 0|r 38 50 24 19 #59b84f 0|r 38 69 24 19 #4358c8 0",
  tokmak: "l 13 #e9e4da 30 20 60 66|c 63 71 12 #e9e4da",
  mikrop: "l 4 #bfe3f0 50 10 50 90|r 42 34 16 26 #9fd4ea 7|c 50 16 9 #e2362e",
  damlalik: "r 42 10 16 30 #e2502e 8|r 46 40 8 34 #cfeaf4 2|c 50 84 5 #57b4e6",
  enjek: "r 38 26 24 42 #e3f1f7 2|r 47 10 6 30 #8fa3ad 0|r 48 68 4 22 #8fa3ad 0|r 38 46 24 22 #57b4e6 0",
  spatul: "l 6 #aab7bf 24 86 62 34|l 14 #c6d1d7 62 34 74 18",
  masa: "l 5 #8494a0 30 88 46 50 34 16|l 5 #8494a0 70 88 50 50 66 16",
  piset: "r 32 38 36 50 #f4f8fa 8|l 5 #2f8fd0 50 38 50 22 78 16 88 26|t H₂O 50 68 13 #2f8fd0",
  santrif: "c 50 54 34 #dfe7eb|c 50 54 20 #8fa3ad|l 6 #17323c 36 40 64 68|l 6 #17323c 64 40 36 68",
  miknatis: "l 16 #e2362e 28 40 28 60 50 78 72 60 72 40|r 20 22 16 18 #dfe7eb 0|r 64 22 16 18 #dfe7eb 0",
  tel: "l 8 #cfeaf4 22 86 52 46|l 3 #889 52 46 76 16|c 78 14 5 #ff8a3d",
  ortu: "r 18 24 64 56 #e2362e 4|t YANGIN 50 56 13 #fff",
  firca: "l 4 #aab 24 88 44 60|l 18 #f4f0e4 44 60 72 20",
  gozluk: "e 32 50 18 14 #9fd4ea|e 68 50 18 14 #9fd4ea|l 5 #38505b 10 46 90 46",
  onluk: "p #ffffff 30 16 70 16 88 36 76 46 74 90 26 90 24 46 12 36|l 2 #b8c6cd 50 20 50 90",
  eldiven:
    "r 32 42 36 46 #57b4e6 8|l 9 #57b4e6 36 46 32 18|l 9 #57b4e6 46 44 45 12|l 9 #57b4e6 56 44 57 12|l 9 #57b4e6 65 48 74 22",
  ceker:
    "r 12 12 76 76 #8fa3ad 4|r 20 22 60 40 #cfeaf4 2|l 3 #fff 34 56 34 32|l 3 #fff 50 56 50 32|l 3 #fff 66 56 66 32",
}
function icon(c, id, x, y, s) {
  const S = IC[id]
  if (!S) return
  c.save()
  c.translate(x, y)
  c.scale(s / 100, s / 100)
  c.lineCap = "round"
  c.lineJoin = "round"
  for (const q of S.split("|")) {
    const a = q.split(" "),
      n = a.map(Number)
    switch (a[0]) {
      case "r":
        c.fillStyle = a[5]
        c.beginPath()
        c.roundRect(n[1], n[2], n[3], n[4], n[6] || 0)
        c.fill()
        c.fillStyle = "rgba(255,255,255,.22)"
        c.fillRect(n[1] + n[3] * 0.12, n[2] + 1, n[3] * 0.14, n[4] - 2)
        break
      case "c":
        c.fillStyle = a[4]
        c.beginPath()
        c.arc(n[1], n[2], n[3], 0, 7)
        c.fill()
        break
      case "e":
        c.fillStyle = a[5]
        c.beginPath()
        c.ellipse(n[1], n[2], n[3], n[4], 0, 0, 7)
        c.fill()
        break
      case "l":
        c.strokeStyle = a[2]
        c.lineWidth = n[1]
        c.beginPath()
        for (let i = 3; i < a.length; i += 2) i == 3 ? c.moveTo(n[i], n[i + 1]) : c.lineTo(n[i], n[i + 1])
        c.stroke()
        break
      case "p":
        c.fillStyle = a[1]
        c.beginPath()
        for (let i = 2; i < a.length; i += 2) i == 2 ? c.moveTo(n[i], n[i + 1]) : c.lineTo(n[i], n[i + 1])
        c.fill()
        break
      case "t":
        c.fillStyle = a[5]
        c.font = `700 ${n[4]}px sans-serif`
        c.textAlign = "center"
        c.fillText(a[1], n[2], n[3])
        break
      case "f":
        flame(c, n[1], n[2], n[3] * 26, [255, 140, 40], 0)
    }
  }
  c.restore()
}
function flame(c, x, y, h, col, t, blue) {
  const k = 1 + 0.12 * Math.sin(t * 17) + 0.08 * Math.sin(t * 29 + 1)
  h *= k
  const sw = Math.sin(t * 9) * h * 0.05
  for (const [s, cl, a] of [
    [1, col, 0.55],
    [0.74, mixc(col, [255, 225, 120], 0.6), 0.8],
    [0.42, blue ? [120, 190, 255] : [255, 250, 225], 0.95],
  ]) {
    const g = c.createLinearGradient(0, y, 0, y - h * s)
    g.addColorStop(0, rgb(blue ? [70, 120, 255] : cl, a * 0.6))
    g.addColorStop(0.5, rgb(cl, a))
    g.addColorStop(1, rgb(cl, 0))
    c.fillStyle = g
    const w = h * 0.24 * s
    c.beginPath()
    c.moveTo(x, y + 2)
    c.bezierCurveTo(x - w * 1.5, y - h * s * 0.15, x - w * 0.9, y - h * s * 0.6, x + sw, y - h * s)
    c.bezierCurveTo(x + w * 0.9, y - h * s * 0.6, x + w * 1.5, y - h * s * 0.15, x, y + 2)
    c.fill()
  }
}
// yumuşak parçacık resimleri
const PUF = {}
function puff(col) {
  const k = col.map((x) => x >> 3).join()
  if (PUF[k]) return PUF[k]
  const o = document.createElement("canvas")
  o.width = o.height = 64
  const g = o.getContext("2d"),
    r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, rgb(col, 0.85))
  r.addColorStop(0.5, rgb(col, 0.32))
  r.addColorStop(1, rgb(col, 0))
  g.fillStyle = r
  g.fillRect(0, 0, 64, 64)
  return (PUF[k] = o)
}
let P = []
const addP = (o) => {
  if (P.length < 900) P.push({ vx: 0, vy: 0, r: 4, a: 1, l: 1, t: 0, g: 0, gr: 0, ...o })
}
function stepP(dt) {
  for (const p of P) {
    p.t += dt
    p.x += p.vx * dt
    p.y += p.vy * dt
    p.vy += p.g * dt
    p.r += p.gr * dt
    if (p.sw) p.x += Math.sin(p.t * 5 + p.sw) * 10 * dt
    if (p.fl && p.y > p.fl) {
      p.y = p.fl
      p.vy *= -0.3
      p.vx *= 0.6
    }
  }
  P = P.filter((p) => p.t < p.l && !(p.top && p.y < p.top))
}

const paper = pencilTexture(X_)
// ---- kaplar ----
let items = [],
  sel = null,
  drag = null,
  speed = 1,
  time = 0,
  safe = {},
  microOn = false
const vs = () => items.filter((i) => i.k == "v"),
  V_ = (n) => items.find((i) => i.name == n)

function hook(v) {
  v.onNote = (eq, o) => UI.log(v, eq, o)
  v.onWarn = (w) => UI.toast(w, 1)
  v.onGas = (g, n) => gasFX(v, g, n)
  v.dist = null
  return v
}
function mk(shape, x, name) {
  const v = hook(new Vessel(shape, x))
  v.name = name
  v.y = BY
  v.s = SH[shape]
  v.ph = rnd(0, 9)
  v.bub = 0
  v.fall = []
  return v
}
const topY = (v) => v.y - v.s.h - (v.s.stand || 0),
  baseY = (v) => v.y - (v.s.stand || 0)
function surf(v) {
  return baseY(v) - v.s.lev(v.vol()) * v.s.h
}
function gasFX(v, g, n) {
  v.bq = (v.bq || 0) + n * 9000
  v.lastG = g
  v.lastGt = time
  if (v.pr.hortum) {
    const t = nextV(v)
    if (t) {
      const k = { CO2: "CT", NH3: "NT", Cl2: "Cl2", SO2: "CT" }[g]
      if (k && t.w > 1) {
        t.sp[k] = (t.sp[k] || 0) + n
        t.bq = (t.bq || 0) + n * 9000
        t.lastG = g
        v.head[g] *= 0.5
      } else {
        t.head[g] = Math.min(0.02, (t.head[g] || 0) + n)
        t.k2 = 1
      }
    }
  }
}
const nextV = (v) =>
  vs()
    .filter((u) => u != v && u.x > v.x)
    .sort((a, b) => a.x - b.x)[0] || vs().find((u) => u != v)

const ecell = (v) => {
  let b = null
  for (const [m, i, z, E] of MET)
    if (v.sp[m] > 1e-5 && v.log[m]) {
      const c = Math.max(1e-6, (v.sp[i] || 0) / (v.w / 1000))
      b = b && b.E < E ? b : { E: E + ((0.0592 / z) * Math.log10(c) * (v.T + 273)) / 298, m, i }
    }
  return b
}
function drawPr(v) {
  const x = v.x,
    s = v.s,
    y = baseY(v),
    ty = topY(v),
    t = time,
    p = v.pr,
    sy = surf(v)
  let tx = 0
  const lbl = (q, c) => {
    tag(q, x + s.r(1) + 44, ty + 12 + tx * 28, c)
    tx++
  }
  if (p.termo) {
    X.fillStyle = "rgba(240,250,255,.9)"
    X.beginPath()
    X.roundRect(x + 6, ty - 42, 8, s.h + 30, 4)
    X.fill()
    const f = clamp((v.T + 10) / 130, 0.03, 1)
    X.fillStyle = "#e2362e"
    X.fillRect(x + 8.5, ty - 12 + s.h - 6 - (s.h + 20) * f, 3, (s.h + 20) * f)
    X.beginPath()
    X.arc(x + 10, ty + s.h - 14, 6, 0, 7)
    X.fill()
    lbl(v.T.toFixed(1).replace(".", ",") + " °C", "#ff9d7a")
  }
  if (p.phm) {
    X.fillStyle = "#5f6f78"
    X.beginPath()
    X.roundRect(x - 16, ty - 26, 8, s.h + 12, 4)
    X.fill()
    X.fillStyle = "#bfe8f5"
    X.beginPath()
    X.arc(x - 12, ty + s.h - 14, 5, 0, 7)
    X.fill()
    lbl("pH " + (v.pH == null ? "—" : clamp(v.pH, 0, 14).toFixed(2).replace(".", ",")), "#7ff0c0")
  }
  if (p.ilet) {
    const L = v.lamp
    X.strokeStyle = "#333"
    X.lineWidth = 2
    X.beginPath()
    X.moveTo(x - 9, sy + 22)
    X.lineTo(x - 9, ty - 14)
    X.lineTo(x - 4, ty - 34)
    X.moveTo(x + 3, sy + 22)
    X.lineTo(x + 3, ty - 14)
    X.lineTo(x, ty - 34)
    X.stroke()
    if (L > 0.01) {
      X.globalAlpha = Math.min(1, 0.25 + L)
      X.drawImage(puff([255, 230, 110]), x - 2 - 60 * L - 20, ty - 52 - 60 * L - 20, 120 * L + 40, 120 * L + 40)
      X.globalAlpha = 1
    }
    X.fillStyle = L > 0.01 ? rgb(mixc([120, 110, 80], [255, 245, 170], Math.min(1, L + 0.2))) : "#68757c"
    X.beginPath()
    X.arc(x - 2, ty - 50, 13, 0, 7)
    X.fill()
    X.fillStyle = "#aab7bf"
    X.fillRect(x - 8, ty - 39, 12, 8)
    lbl("Bağıl iletkenlik " + N1(ionS(v) * 100, 2), "#ffe36b")
  }
  if (p.kapak && !p.balonl && !p.siringa) {
    X.fillStyle = "#5b4a42"
    X.beginPath()
    X.moveTo(x - s.r(1) - 2, ty - 14)
    X.lineTo(x + s.r(1) + 2, ty - 14)
    X.lineTo(x + s.r(1) - 4, ty + 8)
    X.lineTo(x - s.r(1) + 4, ty + 8)
    X.fill()
  }
  const gv = Object.entries(v.gas).reduce((a, [g, n]) => (g == "H2Ob" ? a : a + n), 0) - (v.g0 || 0)
  if (p.balonl) {
    const r = clamp(8 + Math.cbrt(gv * 24500) * 7, 8, 78)
    X.fillStyle = "rgba(255,70,105,.88)"
    X.beginPath()
    X.ellipse(x, ty - r * 1.1, r, r * 1.15, 0, 0, 7)
    X.fill()
    X.fillRect(x - s.r(1) * 0.8, ty - 6, s.r(1) * 1.6, 12)
    X.fillStyle = "rgba(255,255,255,.5)"
    X.beginPath()
    X.ellipse(x - r * 0.35, ty - r * 1.5, r * 0.18, r * 0.3, 0.5, 0, 7)
    X.fill()
  }
  if (p.siringa) {
    const ml = (gv * 24500 * (273 + 22)) / 298,
      f = clamp(ml / 500, 0, 1)
    X.strokeStyle = "#d98a4a"
    X.lineWidth = 5
    X.beginPath()
    X.moveTo(x, ty + 2)
    X.lineTo(x, ty - 26)
    X.lineTo(x + 40, ty - 26)
    X.stroke()
    X.fillStyle = "rgba(230,246,252,.35)"
    X.strokeStyle = "rgba(240,252,255,.9)"
    X.lineWidth = 2
    X.beginPath()
    X.roundRect(x + 40, ty - 40, 130, 28, 4)
    X.fill()
    X.stroke()
    X.fillStyle = "#8fa3ad"
    X.fillRect(x + 42 + 120 * f, ty - 38, 7, 24)
    X.fillRect(x + 48 + 120 * f, ty - 28, 70, 5)
    lbl(ml.toFixed(0) + " mL gaz", "#bfe8ff")
  }
  if (p.huni) {
    const w = 46
    X.fillStyle = "rgba(230,246,252,.35)"
    X.strokeStyle = "rgba(240,252,255,.9)"
    X.lineWidth = 2
    X.beginPath()
    X.moveTo(x - w, ty - 58)
    X.lineTo(x + w, ty - 58)
    X.lineTo(x + 5, ty - 10)
    X.lineTo(x + 4, ty + 24)
    X.lineTo(x - 4, ty + 24)
    X.lineTo(x - 5, ty - 10)
    X.closePath()
    X.fill()
    X.stroke()
    X.fillStyle = "rgba(255,252,240,.85)"
    X.beginPath()
    X.moveTo(x - w + 7, ty - 55)
    X.lineTo(x + w - 7, ty - 55)
    X.lineTo(x, ty - 15)
    X.fill()
    const F = v.filt
    if (F && F.g > 0) {
      X.fillStyle = rgb(F.c)
      const h = clamp(Math.sqrt(F.g) * 12, 5, 30)
      X.beginPath()
      X.moveTo(x - h * 1.05, ty - 15 - h)
      X.quadraticCurveTo(x, ty - 19 - h, x + h * 1.05, ty - 15 - h)
      X.lineTo(x, ty - 15)
      X.fill()
    }
  }
  if (v.bur) {
    const b = v.bur,
      c = b.v.color().c,
      H = 170,
      yb = ty - 24,
      f = clamp(1 - b.used / 50, 0, 1)
    X.fillStyle = mgr(X, x - 104, x - 34, [92, 102, 110])
    X.beginPath()
    X.roundRect(x - 108, BY - 7, 78, 10, 3)
    X.fill()
    X.fillStyle = mgr(X, x - 75, x - 67, [175, 186, 194])
    X.fillRect(x - 75, yb - H - 26, 8, BY - 8 - (yb - H - 26))
    X.fillStyle = vgr(X, yb - H * 0.7 - 4, yb - H * 0.7 + 5, "#dfe7eb", "#7b8a94", "#4a565e")
    X.fillRect(x - 74, yb - H * 0.7 - 4, 68, 9)
    X.fillStyle = "#38454d"
    X.beginPath()
    X.roundRect(x - 80, yb - H * 0.7 - 8, 17, 17, 3)
    X.fill()
    X.fillStyle = "rgba(205,232,241,.18)"
    X.fillRect(x - 7, yb - H, 14, H - 20)
    X.fillStyle = cylG(x, 7, c.slice(0, 3), Math.max(0.45, c[3]))
    X.fillRect(x - 6, yb - 20 - (H - 20) * f, 12, (H - 20) * f)
    X.strokeStyle = "rgba(240,252,255,.95)"
    X.lineWidth = 2
    X.strokeRect(x - 7, yb - H, 14, H - 20)
    X.beginPath()
    X.moveTo(x - 3, yb - 20)
    X.lineTo(x - 2, yb + 6)
    X.lineTo(x + 2, yb + 6)
    X.lineTo(x + 3, yb - 20)
    X.stroke()
    X.fillStyle = b.open ? "#ff6a2b" : "#2f8fd0"
    X.save()
    X.translate(x, yb - 14)
    X.rotate(b.open ? 1.57 : 0)
    X.fillRect(-13, -3.5, 26, 7)
    X.restore()
    for (let i = 0; i <= 10; i++) {
      X.fillStyle = "#fff"
      X.fillRect(x + 7, yb - 20 - ((H - 20) * i) / 10, i % 5 ? 4 : 8, 1.2)
    }
    lbl(b.used.toFixed(1).replace(".", ",") + " mL eklendi", "#ff9fc6")
  }
  if (p.guc) {
    const a = sy + 8
    X.lineWidth = 7
    X.lineCap = "butt"
    for (const [d, cl] of [
      [-22, "#e2362e"],
      [14, "#1c1f22"],
    ]) {
      X.strokeStyle = "#3a3f44"
      X.beginPath()
      X.moveTo(x + d, ty - 12)
      X.lineTo(x + d, y - 12)
      X.stroke()
      X.strokeStyle = cl
      X.lineWidth = 3
      X.beginPath()
      X.moveTo(x + d, ty - 12)
      X.quadraticCurveTo(x + d, ty - 70, x + d * 0.4 - 4, ty - 74)
      X.stroke()
      X.lineWidth = 7
    }
    X.fillStyle = "#38505b"
    X.beginPath()
    X.roundRect(x - 50, ty - 108, 92, 38, 6)
    X.fill()
    tag((v.dcV || 6).toFixed(1).replace(".", ",") + " V", x - 4, ty - 88)
    if (v.dep > 0) {
      X.fillStyle = rgb(SP[v.depK || "Cus"].s)
      X.fillRect(x + 9 - Math.min(6, v.dep * 3), sy + 4, 11 + Math.min(12, v.dep * 6), y - 14 - sy)
    }
    X.fillStyle = "#fff"
    X.font = "700 15px sans-serif"
    X.textAlign = "center"
    X.fillText("+ anot", x - 40, ty - 8)
    X.fillText("katot −", x + 44, ty - 8)
  }
  if (p.lazer) {
    X.fillStyle = "#38505b"
    X.fillRect(x - s.r(0.3) - 74, y - s.h * 0.3 - 7, 44, 14)
    X.strokeStyle = "rgba(255,50,80,.95)"
    X.lineWidth = 2
    const r = s.r(0.3),
      yy = y - s.h * 0.3
    X.beginPath()
    X.moveTo(x - r - 30, yy)
    X.lineTo(x - r, yy)
    X.moveTo(x + r, yy)
    X.lineTo(x + r + 40, yy)
    X.stroke()
    const col =
      (v.sp.AgNP || 0) + (v.sp.CuNP || 0) + (v.sp.AuNP || 0) > 1e-6 ||
      v.sp.Cas > 0 ||
      v.sp.Soap > 0 ||
      v.sp.St > 0 ||
      v.cloud > 0.15
    const g = X.createLinearGradient(0, yy - 7, 0, yy + 7)
    g.addColorStop(0, "rgba(255,60,90,0)")
    g.addColorStop(0.5, `rgba(255,70,100,${col ? 0.95 : 0.05})`)
    g.addColorStop(1, "rgba(255,60,90,0)")
    X.fillStyle = g
    X.fillRect(x - r, yy - 7, 2 * r, 14)
    lbl(col ? "Işık yolu görünüyor: kolloit" : "Işık yolu yok: çözelti", "#ff9fb4")
  }
  if (p.sogut) {
    const u = nextV(v)
    X.lineCap = "round"
    X.strokeStyle = "rgba(230,246,252,.9)"
    X.lineWidth = 9
    X.beginPath()
    X.moveTo(x, ty + 4)
    X.lineTo(x, ty - 40)
    X.lineTo(x + 30, ty - 44)
    X.stroke()
    const x2 = u ? u.x - 4 : x + 190,
      y2 = u ? topY(u) - 20 : ty + 60
    X.lineWidth = 26
    X.strokeStyle = "rgba(120,200,240,.55)"
    X.beginPath()
    X.moveTo(x + 44, ty - 40)
    X.lineTo(x2 - 26, y2 - 16)
    X.stroke()
    X.lineWidth = 8
    X.strokeStyle = "rgba(245,253,255,.95)"
    X.beginPath()
    X.moveTo(x + 30, ty - 44)
    X.lineTo(x2 - 8, y2 - 6)
    X.lineTo(x2, y2 + 14)
    X.stroke()
  }
  if (p.hortum) {
    const u = nextV(v)
    if (u) {
      X.strokeStyle = "#d98a4a"
      X.lineWidth = 6
      X.lineCap = "round"
      X.beginPath()
      X.moveTo(v.x, ty + 6)
      X.bezierCurveTo(v.x, ty - 80, u.x - 10, topY(u) - 90, u.x, baseY(u) - 14)
      X.stroke()
    }
  }
  if (p.kopru) {
    const u = nextV(v)
    if (u) {
      const h = Math.min(ty, topY(u)) - 34
      X.lineCap = "round"
      X.lineJoin = "round"
      X.strokeStyle = "#f2e3c0"
      X.lineWidth = 15
      X.beginPath()
      X.moveTo(v.x + 24, surf(v) + 28)
      X.lineTo(v.x + 24, h + 20)
      X.lineTo(u.x - 24, h + 20)
      X.lineTo(u.x - 24, surf(u) + 28)
      X.stroke()
      const a = ecell(v),
        b = ecell(u),
        mx = (v.x + u.x) / 2
      X.strokeStyle = "#e2362e"
      X.lineWidth = 3
      X.beginPath()
      X.moveTo(v.x - 6, ty + 30)
      X.quadraticCurveTo(v.x - 6, h - 50, mx - 34, h - 52)
      X.stroke()
      X.strokeStyle = "#1c1f22"
      X.beginPath()
      X.moveTo(u.x + 6, topY(u) + 30)
      X.quadraticCurveTo(u.x + 6, h - 50, mx + 34, h - 52)
      X.stroke()
      X.fillStyle = "#ffd24a"
      X.beginPath()
      X.roundRect(mx - 42, h - 86, 84, 62, 8)
      X.fill()
      const E = a && b ? Math.abs(a.E - b.E) : 0
      tag(E.toFixed(2).replace(".", ",") + " V", mx, h - 58)
      v.Ecell = E
      if (E > 0.02) {
        const dir = a.E < b.E ? 1 : -1
        for (let i = 0; i < 4; i++) {
          const q = (time * 0.35 + i / 4) % 1,
            k = dir > 0 ? q : 1 - q
          const px =
            k < 0.5 ? v.x - 6 + (mx - 34 - v.x + 6) * k * 2 : mx + 34 + (u.x + 6 - mx - 34) * (k - 0.5) * 2
          X.fillStyle = "#57e0ff"
          X.beginPath()
          X.arc(px, h - 52 + Math.abs(k - 0.5) * 80 * Math.abs(k - 0.5) * 2, 6, 0, 7)
          X.fill()
          X.fillStyle = "#07303c"
          X.font = "700 11px sans-serif"
          X.textAlign = "center"
          X.fillText("e⁻", px, h - 48 + Math.abs(k - 0.5) * 80 * Math.abs(k - 0.5) * 2)
        }
      }
    }
  }
  if (v.on?.id == "terazi") tag(v.mass().toFixed(2).replace(".", ",") + " g", v.x, BY - 16)
}
const ionS = (v) => {
  if (v.w < 1) return 0
  let q = 0
  const H = 10 ** -v.pH,
    V = v.w / 1000
  for (const k in v.sp) {
    const p = SP[k]
    if (p.z && !p.s) q += (Math.abs(p.z) * v.sp[k]) / V
    const w = WA[k]
    if (w) {
      let i = 0
      for (const f of frac(k, H)) q += (Math.abs(w[0] - i++) * f * v.sp[k]) / V
    }
  }
  return q * 0.055 + H * 0.3 + (1e-14 / H) * 0.15
}

const hTop = (id) =>
  ({ bunsen: 121, ispirto: 121, isitici: 50, subanyo: 8, buzbanyo: 8, terazi: 42, tupluk: 10, firin: 34 })[id]

const BC = {}
function chemCol(id) {
  if (BC[id]) return BC[id]
  const c = CH[id],
    v = new Vessel("beher", 0)
  v.dummy = 1
  let o
  if (c.t == "s" || c.t == "m") o = [...SP[c.p.k].s, 1]
  else if (c.t == "g") o = [210, 235, 245, 0.3]
  else if (c.t == "i")
    o = [
      ...{
        ff: [245, 235, 240],
        mo: [250, 150, 40],
        btb: [60, 140, 90],
        tur: [120, 60, 150],
        uni: [70, 170, 70],
        lah: [130, 50, 140],
        cay: [165, 80, 25],
      }[c.p],
      0.92,
    ]
  else {
    addChem(v, id, 100)
    const q = v.color()
    o = q.up || q.c
  }
  return (BC[id] = o)
}
function bottle(c, id, x, y, s) {
  const q = CH[id],
    col = chemCol(id)
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  if (q.t == "g") {
    const g = c.createLinearGradient(-20, 0, 20, 0)
    const cc = { CO2: "#6b7a83", O2: "#2f8fd0", N2: "#3c9a6a", H2: "#d8412f", NH3g: "#e0b52c" }[id]
    g.addColorStop(0, "#1b3a45")
    g.addColorStop(0.4, cc)
    g.addColorStop(1, "#1b3a45")
    c.fillStyle = g
    c.beginPath()
    c.roundRect(-20, -92, 40, 92, [18, 18, 4, 4])
    c.fill()
    c.fillStyle = "#c9a24a"
    c.fillRect(-6, -104, 12, 14)
  } else {
    const solid = q.t == "s" || q.t == "m",
      w = q.t == "i" ? 20 : 31,
      h = q.t == "i" ? 54 : 78
    c.fillStyle = solid ? "rgba(245,250,252,.5)" : "rgba(225,245,252,.4)"
    c.beginPath()
    c.roundRect(-w, -h, 2 * w, h, 9)
    c.fill()
    c.save()
    c.clip()
    c.fillStyle = rgb(col, Math.max(0.5, col[3]))
    if (q.t == "m") {
      c.fillStyle = "rgba(240,225,170,.35)"
      c.fillRect(-w, -h * 0.6, 2 * w, h)
      c.fillStyle = rgb(col)
      for (let i = 0; i < 5; i++) {
        c.save()
        c.translate(-w * 0.55 + i * w * 0.3, -10 - (i % 2) * 12)
        c.rotate(i * 0.9)
        c.fillRect(-6, -12, 11, 24)
        c.restore()
      }
    } else c.fillRect(-w, -h * 0.72, 2 * w, h)
    c.fillStyle = "rgba(255,255,255,.35)"
    c.fillRect(-w + 5, -h, 5, h)
    c.restore()
    c.strokeStyle = "rgba(255,255,255,.85)"
    c.lineWidth = 1.8
    c.beginPath()
    c.roundRect(-w, -h, 2 * w, h, 9)
    c.stroke()
    c.fillStyle = q.t == "o" ? "#e2502e" : q.t == "a" ? "#0b5d70" : solid ? "#f2b632" : "#ff5f8f"
    c.beginPath()
    c.roundRect(-w * 0.55, -h - 15, w * 1.1, 17, 4)
    c.fill()
    c.fillStyle = "#fff"
    c.fillRect(-w + 1, -h * 0.58, 2 * w - 2, h * 0.36)
    c.fillStyle = "#07303c"
    let f = 14
    c.font = `700 ${f}px "Geist Variable",sans-serif`
    const tw = c.measureText(q.f).width
    if (tw > 2 * w - 6) {
      f = Math.max(7, (f * (2 * w - 6)) / tw)
      c.font = `700 ${f}px "Geist Variable",sans-serif`
    }
    c.textAlign = "center"
    c.fillText(q.f, 0, -h * 0.58 + h * 0.18 + f * 0.36, 2 * w - 4)
  }
  c.restore()
}
// ---- aktarma ----
function take(v, ml, bottom) {
  const tot = v.vol()
  if (tot < 0.05) {
    const out = { w: 0, sp: {}, ind: {}, T: v.T, pow: {} }
    const f = 0.12
    for (const k in v.sp)
      if (SP[k].s && !(SP[k].m && v.pow[k] !== 5)) {
        out.sp[k] = v.sp[k] * f
        v.sp[k] *= 1 - f
      }
    return out
  }
  ml = Math.min(ml, tot)
  const o = v.org()[0],
    alcohol = v.alcohol(),
    aq = tot - o,
    out = { w: 0, sp: {}, ind: {}, T: v.T, pow: { ...v.pow } }
  let m1, m2
  if (bottom) {
    m1 = Math.min(ml, aq)
    m2 = ml - m1
  } else if (o > 1 && aq > 1) {
    m2 = Math.min(ml, o)
    m1 = ml - m2
  } else {
    m1 = (ml * aq) / tot
    m2 = ml - m1
  }
  const fa = aq > 0 ? m1 / aq : 0,
    fo = o > 0 ? m2 / o : 0
  out.w = v.w * fa
  v.w -= out.w
  for (const k in v.sp) {
    const p = SP[k]
    let f =
      v.layer(k, alcohol) > 0
        ? fo
        : p.s
          ? p.m && v.pow[k] !== 5
            ? 0
            : fa * (bottom ? 1 : 0.25 + 0.75 * Math.max(v.cloud, tot < 25 ? 1 : 0))
          : fa
    const K = { I2: 90, Br2: 30 }[k]
    if (K && o > 1) f = (fo * o * K + fa * aq) / (o * K + aq)
    if (f > 0) {
      out.sp[k] = v.sp[k] * f
      v.sp[k] *= 1 - f
    }
  }
  for (const k in v.ind) {
    out.ind[k] = v.ind[k] * fa
    v.ind[k] *= 1 - fa
  }
  out.cl = v.cloud
  v.upd()
  return out
}
function put(v, a, col) {
  if (v.filt || v.pr.huni) {
    v.filt ??= { g: 0, c: [0, 0, 0], sp: {} }
    for (const k in a.sp)
      if (SP[k].s) {
        const m = a.sp[k] * SP[k].M
        v.filt.c = mixc(v.filt.c, SP[k].s, m / (v.filt.g + m || 1))
        v.filt.g += m
        v.filt.sp[k] = (v.filt.sp[k] || 0) + a.sp[k]
        if (m > 0.0005) v.filtered = 1
        delete a.sp[k]
      }
    a.cl = 0
  }
  if (v.vol() + a.w > v.s.cap * 1.12 && a.w > 0) {
    UI.toast(v.s.n + " doldu, fazlası taşıyor.")
    return
  }
  for (const k in a.sp) if (SP[k].m) v.log[k] = 1
  v.add(a)
  if (a.cl) v.cloud = Math.max(v.cloud, a.cl * 0.7)
  if (a.w > 0 && v.vol() > 1 && v.fall.length < 14 && col)
    v.fall.push({ x: rnd(-14, 14), y: 0, t: 0, l: 2.4, p: rnd(0, 6), c: col })
}
function pourBottle(b, v, dt) {
  const c = CH[b.id],
    q = b.q ?? c.u[0]
  b.left ??= q
  if (b.left <= 0) return
  const rate = (q / 1.1) * dt,
    d = Math.min(b.left, rate)
  b.left -= d
  const n = c.t == "m" ? q : d
  if (c.t == "m") {
    b.left = 0
    addChem(v, b.id, q)
  } else if (v.pr.huni && c.t == "s") {
    put(v, dose(b.id, d))
  } else {
    if (v.vol() + (c.t == "s" ? 0 : d) > v.s.cap * 1.12 && c.t != "g" && c.t != "s" && c.t != "i") {
      UI.toast(v.s.n + " doldu.")
      b.left = 0
      return
    }
    addChem(v, b.id, d)
  }
  const col = chemCol(b.id),
    tx = v.x + rnd(-5, 5),
    ty = topY(v) - (v.pr.huni ? 50 : 0)
  if (c.t == "a" || c.t == "o" || c.t == "x" || c.t == "i") {
    v.streamT = time + 0.09
    v.streamC = col
    if (v.vol() > 2 && v.fall.length < 16 && Math.random() < 0.4)
      v.fall.push({ x: rnd(-10, 10), y: 0, t: 0, l: 2.2, p: rnd(0, 6), c: col })
  } else if (c.t == "s")
    for (let i = 0; i < 4; i++)
      addP({
        k: "",
        x: tx + rnd(-6, 6),
        y: ty - 30,
        vy: rnd(150, 230),
        c: col,
        r: rnd(1.2, 2.6),
        l: 0.6,
        fl: Math.min(surf(v), baseY(v)),
      })
  else if (c.t == "m") {
    addP({ k: "tx", s: c.f, x: v.x, y: ty - 20, vy: 60, r: 20, c: [255, 255, 255], l: 0.8 })
  } else if (v.w > 1) {
    v.bq = (v.bq || 0) + 3
    v.lastG = b.id
  }
  UI.dirty = 1
  if (b.left <= 0) UI.act()
}
// ---- araç etkileri ----
const say = (v, s, c) =>
  addP({ k: "tx", s, x: v.x, y: topY(v) - 34, vy: -14, r: 21, c: c || [255, 240, 200], l: 3 })
let held = null
function useTool(id, v) {
  UI.used(v, id)
  const T = TL[id]
  if (T[1] == "p") {
    if (id == "buret") {
      if (v.bur) v.bur = null
      else {
        setBur(v, "NaOHt")
      }
    } else {
      v.pr[id] = !v.pr[id]
      if (id == "huni" && !v.pr.huni) {
        v.filt = null
      }
      if (id == "kapak") v.lid = v.pr.kapak
      if (id == "siringa" || id == "balonl")
        v.g0 = Object.entries(v.gas).reduce((a, [g, n]) => (g == "H2Ob" ? a : a + n), 0)
      v.dist = v.pr.sogut
        ? (k, n) => {
            const u = nextV(v)
            if (u) {
              k == "w" ? (u.w += n) : (u.sp[k] = (u.sp[k] || 0) + n)
              u.T = Math.max(u.T, 24)
              u.drip = time + 0.2
              u.dtot = (u.dtot || 0) + 1
            }
          }
        : null
    }
    UI.dirty = 1
    return
  }
  const g = (k) => (v.head[k] || 0) > 3e-5
  switch (id) {
    case "baget":
      v.stir = 1.6
      v.cloud = Math.max(v.cloud, v.solids().g > 0 ? 0.8 : 0)
      v.rod = time + 3
      break
    case "cakmak":
      {
        const f = ["EtOH", "MeOH", "PrOH", "Ace", "Hex", "Hexe", "EtAc", "FAME", "Oil"].find(
          (k) => ((v.sp[k] || 0) * SP[k].M) / SP[k].d > v.w * 0.7 && k != "Oil",
        )
        if (f) {
          v.fire = f
          v.note(
            "fire" + f,
            {
              EtOH: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",
              MeOH: "2CH₃OH + 3O₂ → 2CO₂ + 4H₂O",
              PrOH: "2C₃H₇OH + 9O₂ → 6CO₂ + 8H₂O",
            }[f] || "organik sıvı + O₂ → CO₂ + H₂O",
            "Sıvı alev alarak yandı, ısı ve ışık yayıldı.",
          )
        } else if (v.sp.Mgs > 0 && v.w < 1) {
          v.sp.MgO = (v.sp.MgO || 0) + v.sp.Mgs
          delete v.sp.Mgs
          v.flash = 2.6
          v.T = Math.min(700, v.T + 300)
          v.note(
            "MgO2",
            "2Mg(k) + O₂(g) → 2MgO(k)",
            "Magnezyum göz alıcı beyaz ışıkla yandı, geriye beyaz MgO tozu kaldı.",
          )
        } else if (v.sp.Fes > 0 && v.pow.Fes == 5 && v.w < 1 && !v.sp.S) {
          for (let i = 0; i < 60; i++)
            addP({
              k: "sp",
              x: v.x,
              y: topY(v),
              vx: rnd(-160, 160),
              vy: rnd(-320, -80),
              g: 380,
              r: 1.6,
              c: [255, 190, 70],
              l: rnd(0.5, 1.2),
            })
          v.sp.FeOH3 = (v.sp.FeOH3 || 0) + v.sp.Fes * 0.5
          v.sp.Fes *= 0.5
          v.note("FeO", "4Fe(k) + 3O₂(g) → 2Fe₂O₃(k)", "Demir tozu kıvılcımlar saçarak yandı.")
        } else if (g("H2")) pop(v)
        else say(v, "Yanacak madde yok")
      }
      break
    case "kibrit":
      g("H2")
        ? pop(v)
        : g("O2")
          ? (say(v, "Alev parladı: O₂"), glow(v))
          : g("CO2")
            ? (say(v, "Çöp söndü: CO₂"), v.note("tCO2", "CO₂ testi", "Yanan çöp söndü. CO₂ yanmayı desteklemez."))
            : say(v, "Değişiklik yok")
      break
    case "kor":
      g("O2")
        ? (say(v, "Yeniden alevlendi: O₂"),
          glow(v),
          v.note("tO2", "O₂ testi", "Kor hâlindeki çöp yeniden alev aldı. O₂ yakıcı gazdır."))
        : say(v, "Alev almadı")
      break
    case "tkirmizi":
    case "tmavi":
    case "phk":
      {
        let p = v.pH
        if (v.w < 1) p = v.head.NH3 > 3e-5 ? 10 : v.head.CO2 > 3e-5 ? 5 : null
        if (v.head.NH3 > 3e-5 && v.T > 45) p = 10.5
        if (p == null) {
          say(v, "Kâğıt kuru, renk değişmedi")
          break
        }
        const c =
          id == "phk"
            ? phCol(p)
            : id == "tkirmizi"
              ? p > 8
                ? [70, 110, 230]
                : [232, 88, 106]
              : p < 5.5
                ? [232, 70, 90]
                : [79, 127, 224]
        v.paper = { c, t: time + 6 }
        say(
          v,
          id == "phk"
            ? "pH ≈ " + Math.round(clamp(p, 0, 14))
            : id == "tkirmizi"
              ? p > 8
                ? "Maviye döndü: baz"
                : "Kırmızı kaldı"
              : p < 5.5
                ? "Kırmızıya döndü: asit"
                : "Mavi kaldı",
          c.map((q) => Math.min(255, q + 60)),
        )
      }
      break
    case "tokmak":
      for (const k in v.sp) if (SP[k].s && !SP[k].m) v.pow[k] = 5
      v.grind = 2
      v.ground = 1
      say(v, "Toz hâline geldi")
      break
    case "mikrop":
    case "damlalik":
    case "enjek":
      {
        const q = { mikrop: 10, damlalik: 1, enjek: 20 }[id]
        if (held && held.id == id) {
          put(v, held.a, held.c)
          held = null
          UI.toast("Sıvı kaba boşaltıldı.")
        } else {
          if (v.vol() < 0.5) {
            say(v, "Çekilecek sıvı yok")
            break
          }
          const c = v.color().c
          const cl = v.cloud
          v.cloud = 0
          held = { id, a: take(v, q), c }
          v.cloud = cl
          UI.toast(`${q} mL çekildi. Şimdi aktaracağın kaba dokun.`)
        }
      }
      break
    case "spatul":
      {
        if (held && held.id == id) {
          put(v, held.a)
          held = null
        } else {
          const a = { w: 0, sp: {}, ind: {}, T: v.T, pow: v.pow }
          let any = 0
          for (const k in v.sp)
            if (SP[k].s && !SP[k].m) {
              a.sp[k] = v.sp[k] * 0.5
              v.sp[k] *= 0.5
              any = 1
            }
          if (any) {
            held = { id, a }
            UI.toast("Katının yarısı alındı. Aktaracağın kaba dokun.")
          } else say(v, "Alınacak katı yok")
        }
      }
      break
    case "masa":
      {
        let any = 0
        for (const k in v.sp)
          if (SP[k].m && k != "Ags") {
            delete v.sp[k]
            any = 1
          }
        say(v, any ? "Metal çıkarıldı" : "Metal yok")
      }
      break
    case "piset":
      addChem(v, "H2O", 10)
      v.fall.push({ x: 0, y: 0, t: 0, l: 2, p: 1, c: [230, 245, 255] })
      break
    case "santrif":
      v.cloud = 0
      v.stir = 0
      v.spun = 1
      say(v, "Çökelek dibe indi")
      break
    case "miknatis":
      if (v.sp.Fes > 0) {
        delete v.sp.Fes
        say(v, "Demir mıknatısa yapıştı")
        v.note("mk", "Mıknatısla ayırma", "Demir ayrıldı, öteki madde kapta kaldı (fiziksel ayırma).")
      } else say(v, "Çekilen madde yok")
      break
    case "tel":
      {
        const L = [
          ["Li", [230, 30, 60], "lityum: kızıl"],
          ["Na", [255, 190, 20], "sodyum: sarı"],
          ["Sr", [255, 40, 30], "stronsiyum: kırmızı"],
          ["Ba", [150, 230, 60], "baryum: sarı-yeşil"],
          ["Cu", [40, 220, 140], "bakır: yeşil-mavi"],
          ["Ca", [255, 110, 40], "kalsiyum: kiremit"],
          ["K", [180, 110, 240], "potasyum: menekşe"],
        ].find((q) => (v.sp[q[0]] || 0) > 1e-5 || (v.sp["s_" + q[0] + "Cl"] || 0) > 0)
        const h = items.find((i) => i.k == "h" && (i.id == "bunsen" || i.id == "ispirto"))
        if (!h) {
          UI.toast("Alev testi için tezgâha bir bek koy.")
          break
        }
        if (L) {
          h.on = 1
          h.fc = L[1]
          h.fct = time + 7
          say(
            v,
            L[2],
            L[1].map((q) => Math.min(255, q + 50)),
          )
          v.note("alev" + L[0], "Alev testi: " + SP[L[0]].f, "Alev rengi " + L[2] + ".")
        } else say(v, "Belirgin renk yok")
      }
      break
    case "uv":
      v.uv = 12
      say(v, "UV ışık açık", [190, 150, 255])
      break
    case "ortu":
      v.fire = null
      v.flash = 0
      say(v, "Alev söndürüldü")
      break
    case "firca":
      {
        const n = v.name,
          x = v.x,
          on = v.on,
          y = v.y
        const q = mk(v.shape, x, n)
        Object.assign(v, q, { y, on, id: v.id })
        hook(v)
        say(v, "Temizlendi")
      }
      break
  }
  UI.dirty = 1
}
function phCol(p) {
  const S = [
    [230, 40, 50],
    [240, 70, 45],
    [245, 120, 40],
    [250, 165, 40],
    [250, 200, 45],
    [240, 225, 60],
    [190, 215, 70],
    [90, 185, 80],
    [50, 160, 120],
    [40, 130, 160],
    [45, 95, 185],
    [60, 70, 185],
    [80, 50, 170],
    [95, 35, 150],
    [80, 20, 120],
  ]
  p = clamp(p, 0, 14)
  const i = Math.min(13, p | 0)
  return mixc(S[i], S[i + 1], p - i)
}
function pop(v) {
  v.head.H2 = 0
  for (let i = 0; i < 40; i++)
    addP({
      k: "sp",
      x: v.x,
      y: topY(v),
      vx: rnd(-220, 220),
      vy: rnd(-300, 60),
      g: 200,
      r: 2,
      c: [255, 200, 110],
      l: rnd(0.2, 0.6),
    })
  addP({ k: "puf", x: v.x, y: topY(v) - 10, r: 10, gr: 300, c: [255, 190, 90], l: 0.35 })
  say(v, "“Pop!” H₂ gazı")
  v.note("tH2", "2H₂(g) + O₂(g) → 2H₂O(g)", "Yanan çöp yaklaştırılınca kısa bir patlama sesi duyuldu: H₂ testi.")
  SND.pop()
}
function glow(v) {
  for (let i = 0; i < 14; i++)
    addP({ k: "puf", x: v.x + rnd(-8, 8), y: topY(v) - rnd(0, 40), vy: -60, r: 14, c: [255, 170, 60], l: 0.8 })
}
const SND = {
  c: null,
  on: false,
  ctx() {
    if (!this.on) return null
    try {
      return (this.c ??= new (window.AudioContext || window.webkitAudioContext)())
    } catch {
      return null
    }
  },
  noise(d, f, g) {
    const c = this.ctx()
    if (!c) return
    const b = c.createBuffer(1, c.sampleRate * d, c.sampleRate),
      a = b.getChannelData(0)
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length) ** 3
    const s = c.createBufferSource()
    s.buffer = b
    const q = c.createBiquadFilter()
    q.frequency.value = f
    const k = c.createGain()
    k.gain.value = g
    s.connect(q).connect(k).connect(c.destination)
    s.start()
  },
  pop() {
    this.noise(0.25, 900, 0.5)
  },
  ok() {
    const c = this.ctx()
    if (!c) return
    ;[660, 990].forEach((f, i) => {
      const o = c.createOscillator(),
        k = c.createGain()
      o.frequency.value = f
      k.gain.setValueAtTime(0.08, c.currentTime + i * 0.09)
      k.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.09 + 0.25)
      o.connect(k).connect(c.destination)
      o.start(c.currentTime + i * 0.09)
      o.stop(c.currentTime + i * 0.09 + 0.3)
    })
  },
}
function setBur(v, id) {
  const u = new Vessel("beher", 0)
  addChem(u, id, 50)
  v.bur = { chem: id, v: u, used: 0, open: false, rate: 1 }
  v.hist = []
  UI.dirty = 1
}
// ---- simülasyon adımı ----
function sim(dt) {
  for (const v of vs()) {
    let env = {}
    const h = v.on
    if (h && h.on) {
      if (h.id == "bunsen") env = { P: v.s.por && v.w < 1 && v.org()[1] < 1 ? 1600 : 250, Tm: 700 }
      if (h.id == "ispirto") env = { P: 110, Tm: 480 }
      if (h.id == "isitici") {
        env = { P: 170, Tm: 300 }
        v.mag = 1
      }
    } else v.mag = 0
    if (h?.id == "subanyo") env = { bath: 85 }
    if (h?.id == "buzbanyo") env = { bath: 1 }
    if (h?.id == "firin") env = { P: 8000, Tm: 1000 }
    if (v.bur && v.bur.open && v.bur.used < 50) {
      // Otomatik büret, tek karede birden çok zaman adımı işlense de hedefte durur.
      const limit = v.bur.auto?.limit ?? 50
      const d = Math.max(0, Math.min(limit - v.bur.used, v.bur.rate * dt))
      addChem(v, v.bur.chem, d)
      v.bur.used += d
      v.dropT = time
      v.dropC = chemCol(v.bur.chem)
      v.stir = Math.max(v.stir, 0.4)
      if (v.bur.used >= limit) {
        v.bur.open = false
        v.bur.auto = null
        UI.dirty = 1
      }
    }
    if (v.pr.guc && v.w > 5) elect(v, dt)
    v.step(dt, env)
    if (v.grind > 0) v.grind -= dt
    if ((v.hT = (v.hT || 0) + dt) > 0.5) {
      v.hT = 0
      v.hist.push([v.t, v.T, v.pH, v.bur ? v.bur.used : 0, ionS(v)])
      if (v.hist.length > 900) v.hist = v.hist.filter((_, i) => i % 2)
    }
  }
}
function elect(v, dt) {
  const Q = ionS(v)
  if (Q < 0.002) {
    v.I = 0
    return
  }
  const U = v.dcV || 6
  v.I = Math.min(3, Q * U * 1.4)
  let n = ((v.I * dt) / 96485) * 25
  const sp = v.sp
  const cat = [...MET].reverse().find((m) => m[3] > -1 && (sp[m[1]] || 0) / (v.w / 1000) > 0.004)
  if (cat) {
    const x = Math.min(n / cat[2], sp[cat[1]])
    sp[cat[1]] -= x
    sp[cat[0]] = (sp[cat[0]] || 0) + x
    v.dep = (v.dep || 0) + x * 300
    v.depK = cat[0]
    v.note("kat", `Katot: ${SP[cat[1]].f} + ${cat[2]}e⁻ → ${SP[cat[0]].f}`, "Katotta metal birikti (indirgenme).")
  } else {
    v.emit("H2", n / 2)
    v.eH = (v.eH || 0) + n / 2
    v.note("katH", "Katot: 2H₂O(s) + 2e⁻ → H₂(g) + 2OH⁻", "Katotta H₂ gazı çıktı.")
  }
  const c = (k) => (sp[k] || 0) / (v.w / 1000)
  if (c("I") > 0.005) {
    const x = Math.min(n, sp.I)
    sp.I -= x
    sp.I2 = (sp.I2 || 0) + x / 2
    v.note("anI", "Anot: 2I⁻ → I₂ + 2e⁻", "Anotta kahverengi I₂ oluştu.")
  } else if (c("Br") > 0.005) {
    const x = Math.min(n, sp.Br)
    sp.Br -= x
    sp.Br2 = (sp.Br2 || 0) + x / 2
    v.note("anB", "Anot: 2Br⁻ → Br₂ + 2e⁻", "Anotta turuncu Br₂ oluştu.")
  } else if (c("Cl") > 0.3) {
    const x = Math.min(n, sp.Cl)
    sp.Cl -= x
    v.emit("Cl2", x / 2)
    v.note("anC", "Anot: 2Cl⁻ → Cl₂(g) + 2e⁻", "Anotta sarı-yeşil Cl₂ gazı çıktı.")
  } else {
    v.emit("O2", n / 4)
    v.note("anO", "Anot: 2H₂O(s) → O₂(g) + 4H⁺ + 4e⁻", "Anotta O₂ gazı çıktı (yükseltgenme).")
  }
  const s = surf(v),
    y = baseY(v)
  if (Math.random() < 0.7)
    addP({
      k: "",
      x: v.x - 22 + rnd(-5, 5),
      y: y - rnd(14, 60),
      vy: -45,
      r: rnd(1, 2.4),
      c: [255, 255, 255],
      a: 0.8,
      l: 2,
      top: s,
    })
  if (!cat)
    for (let i = 0; i < 2; i++)
      addP({
        k: "",
        x: v.x + 14 + rnd(-5, 5),
        y: y - rnd(14, 60),
        vy: -55,
        r: rnd(1, 2.4),
        c: [255, 255, 255],
        a: 0.8,
        l: 2,
        top: s,
      })
}
function fx(dt) {
  for (const v of vs()) {
    const s = surf(v),
      x = v.x,
      y = baseY(v),
      tp = topY(v),
      g = v.lastG,
      gc = GCOL[g] || [240, 248, 255]
    v.bq = Math.min(60, v.bq || 0)
    const n = Math.min(6, v.bq * 0.4 + (v.bq > 0.3 ? 1 : 0))
    if (v.w > 1 && v.bq > 0.05)
      for (let i = 0; i < n; i++)
        addP({
          k: "",
          x: x + rnd(-1, 1) * v.s.r(0.1) * 0.8,
          y: y - rnd(2, 14),
          vy: -rnd(45, 110),
          r: rnd(1.2, 3.6),
          c: [255, 255, 255],
          a: 0.75,
          l: 4,
          top: s,
          sw: rnd(1, 9),
        })
    if (v.bq > 0.3 && !v.pr.balonl && !v.pr.siringa && !v.lid && time - (v.lastGt || 0) < 0.5 && g != "H2Ob") {
      const vis = ["NO2", "Cl2", "I2", "SO2"].includes(g)
      if (Math.random() < (vis ? 0.9 : 0.35))
        addP({
          k: "puf",
          x: x + rnd(-0.6, 0.6) * v.s.r(1),
          y: tp + rnd(-4, 14),
          vx: rnd(-9, 9),
          vy: g == "CO2" || g == "Cl2" ? -14 : -46,
          r: 13,
          gr: 22,
          c: gc,
          a: vis ? 0.6 : 0.16,
          l: 2.6,
          ly: 1,
        })
    }
    v.bq *= 0.86
    if (v.boil || (v.T > 70 && v.w > 1 && Math.random() < 0.25))
      addP({
        k: "puf",
        x: x + rnd(-0.6, 0.6) * v.s.r(1),
        y: tp,
        vx: rnd(-8, 8),
        vy: -50,
        r: 12,
        gr: 26,
        c: [255, 255, 255],
        a: 0.28,
        l: 2.2,
        ly: 1,
      })
    if (v.boil)
      for (let i = 0; i < 4; i++)
        addP({
          k: "",
          x: x + rnd(-1, 1) * v.s.r(0.1) * 0.85,
          y: y - 4,
          vy: -rnd(70, 150),
          r: rnd(2, 6),
          c: [255, 255, 255],
          a: 0.55,
          l: 3,
          top: s,
          sw: rnd(1, 9),
        })
    if (v.sparkle > 0)
      for (let i = 0; i < 3; i++) {
        addP({
          k: "sp",
          x: x + Math.sin(time * 2.3) * v.s.r(0.3) * 0.6,
          y: s - 3,
          vx: rnd(-130, 130),
          vy: rnd(-190, -20),
          g: 300,
          r: 1.7,
          c: v.sp.Ks > 0 ? [210, 150, 255] : [255, 200, 90],
          l: rnd(0.2, 0.6),
        })
      }
    if (v.flash > 0) {
      v.flash -= dt
      for (let i = 0; i < 5; i++)
        addP({
          k: "sp",
          x,
          y: y - 12,
          vx: rnd(-200, 200),
          vy: rnd(-300, 0),
          g: 200,
          r: 2,
          c: [255, 255, 255],
          l: 0.5,
        })
      addP({
        k: "puf",
        x: x + rnd(-5, 5),
        y: tp,
        vy: -50,
        r: 16,
        gr: 30,
        c: [250, 250, 250],
        a: 0.45,
        l: 2,
        ly: 1,
      })
    }
    if (v.dropT && time - v.dropT < 0.1 && Math.random() < 0.45)
      addP({ k: "", x, y: tp - 18, vy: 120, g: 500, r: 3, c: v.dropC || [230, 245, 255], l: 0.6, fl: s })
    if (v.drip > time && Math.random() < 0.4)
      addP({ k: "", x, y: tp - 4, vy: 90, g: 500, r: 3, c: [225, 245, 255], l: 0.6, fl: s })
  }
}
// ---- tanecik merceği ----
let mic = []
function micro(v) {
  const R = Math.min(112, W * 0.2),
    cx = PX + W - R - 14,
    cy = YT + R + 14
  X.save()
  X.beginPath()
  X.arc(cx, cy, R, 0, 7)
  X.fillStyle = "#07303c"
  X.fill()
  X.clip()
  const c = v.color()
  if (v.w > 1) {
    X.fillStyle = rgb(c.c, 0.28 + c.c[3] * 0.3)
    X.fillRect(cx - R, cy - R, 2 * R, 2 * R)
  }
  const want = []
  if (v.w > 1) {
    const V = v.w / 1000,
      H = 10 ** -v.pH
    let L = []
    for (const k in v.sp) {
      const p = SP[k],
        n = v.sp[k] / V
      if (p.s || n < 2e-4) continue
      const w = WA[k]
      if (w) {
        frac(k, H).forEach((f, i) => {
          if (f * n > 2e-4) {
            const N = {
              Ac: ["CH₃COOH", "CH₃COO⁻"],
              Formate: ["HCOOH", "HCOO⁻"],
              NT: ["NH₄⁺", "NH₃"],
              CT: ["H₂CO₃", "HCO₃⁻", "CO₃²⁻"],
              PT: ["H₃PO₄", "H₂PO₄⁻", "HPO₄²⁻", "PO₄³⁻"],
              Cr6: ["HCrO₄⁻", "CrO₄²⁻"],
              Ox: ["H₂C₂O₄", "HC₂O₄⁻", "C₂O₄²⁻"],
              ClO: ["HClO", "ClO⁻"],
              Cit: ["H₃Sit", "H₂Sit⁻", "HSit²⁻", "Sit³⁻"],
              Asc: ["HAsk", "Ask⁻"],
              Naf: ["2-naftol", "2-naftolat⁻"],
              Bor: ["B(OH)₃", "B(OH)₄⁻"],
            }[k][i]
            L.push([N, f * n, w[0] - i])
          }
        })
      } else L.push([p.f, n, p.z || 0])
    }
    if (H > 2e-4) L.push(["H₃O⁺", H, 1])
    if (1e-14 / H > 2e-4) L.push(["OH⁻", 1e-14 / H, -1])
    const tot = L.reduce((a, b) => a + b[1], 0) || 1
    for (const [l, n, z] of L) {
      const m = Math.max(1, Math.round((17 * n) / tot))
      for (let i = 0; i < m; i++) want.push([l, z])
    }
    for (let i = want.length; i < 34; i++) want.push(["", 9])
  }
  while (mic.length > want.length) mic.pop()
  while (mic.length < want.length) {
    const a = rnd(0, 7),
      r = R * 0.9 * Math.sqrt(Math.random())
    mic.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, vx: rnd(-1, 1), vy: rnd(-1, 1) })
  }
  const sp = (0.5 + (v.T + 20) / 60) * 60 * 0.016
  for (let i = 0; i < mic.length; i++)
    for (let j = i + 1; j < mic.length; j++) {
      const a = mic[i],
        b = mic[j],
        dx = b.x - a.x,
        dy = b.y - a.y,
        d = Math.hypot(dx, dy) || 1,
        s = (want[i][1] != 9 && want[j][1] != 9 ? 27 : 21) - d
      if (s > 0) {
        const k = (s * 0.12) / d
        a.x -= dx * k
        a.y -= dy * k
        b.x += dx * k
        b.y += dy * k
      }
    }
  want.forEach(([l, z], i) => {
    const m = mic[i]
    m.vx += rnd(-0.25, 0.25)
    m.vy += rnd(-0.25, 0.25)
    const q = Math.hypot(m.vx, m.vy) || 1
    m.vx /= q
    m.vy /= q
    m.x += m.vx * sp
    m.y += m.vy * sp
    const d = Math.hypot(m.x, m.y)
    if (d > R - 12) {
      m.vx = -m.x / d
      m.vy = -m.y / d
    }
    const x = cx + m.x,
      y = cy + m.y
    if (z == 9) {
      X.fillStyle = "#e8493c"
      X.beginPath()
      X.arc(x, y, 5, 0, 7)
      X.fill()
      X.fillStyle = "#fff"
      for (const a of [0.6, 2.5]) {
        X.beginPath()
        X.arc(x + Math.cos(a + i) * 5.5, y + Math.sin(a + i) * 5.5, 3, 0, 7)
        X.fill()
      }
    } else {
      const r = 13
      X.fillStyle = z > 0 ? "#ff7a3d" : z < 0 ? "#35b7e8" : "#f6d04d"
      X.beginPath()
      X.arc(x, y, r, 0, 7)
      X.fill()
      X.fillStyle = "rgba(255,255,255,.35)"
      X.beginPath()
      X.arc(x - 4, y - 4, 4, 0, 7)
      X.fill()
      X.fillStyle = "#07303c"
      let f = 11
      X.font = `700 ${f}px sans-serif`
      const w = X.measureText(l).width
      if (w > 26) {
        f = Math.max(6.5, (f * 26) / w)
        X.font = `700 ${f}px sans-serif`
      }
      X.textAlign = "center"
      X.fillText(l, x, y + f * 0.35)
    }
  })
  const S = v.solids()
  const kk = Object.keys(v.sp).filter((k) => SP[k].s && v.sp[k] * SP[k].M > 0.002)
  if (kk.length) {
    const m = SP[kk.sort((a, b) => v.sp[b] * SP[b].M - v.sp[a] * SP[a].M)[0]],
      isM = m.m
    for (let r = 0; r < 3; r++)
      for (let i = -8; i <= 8; i++) {
        const x = cx + i * 17 + (isM && r % 2 ? 8 : 0),
          y = cy + R - 10 - r * 17 + (isM ? 0 : 0) + Math.sin(time * 7 + i * 2 + r) * 0.8 * (1 + v.T / 200)
        X.fillStyle = isM ? rgb(m.s) : (i + r) & 1 ? "#ff7a3d" : "#35b7e8"
        X.beginPath()
        X.arc(x, y, 8, 0, 7)
        X.fill()
        X.fillStyle = "rgba(255,255,255,.3)"
        X.beginPath()
        X.arc(x - 2, y - 3, 2.5, 0, 7)
        X.fill()
      }
  }
  X.restore()
  X.strokeStyle = "#fff"
  X.lineWidth = 5
  X.beginPath()
  X.arc(cx, cy, R, 0, 7)
  X.stroke()
  X.strokeStyle = "rgba(255,255,255,.35)"
  X.lineWidth = 2
  X.beginPath()
  X.moveTo(cx - R * 0.75, cy + R * 0.7)
  X.lineTo(v.x, surf(v))
  X.stroke()
}

// kamera: tezgâhtakilere yaklaşır
function camera(dt) {
  if (mode == "st") {
    Z = 1
    W = W0
    YT = 0
    return
  }
  if (!drag) {
    const L = items.filter((i) => !i.auto)
    let a = 1e9,
      b = -1e9,
      t = BY - 170
    for (const i of L) {
      const r = i.k == "v" ? Math.max(70, i.s.stand || i.s.ring ? 112 : 0, i.bur ? 112 : 0) : i.k == "h" ? 100 : 46
      a = Math.min(a, i.x - r)
      b = Math.max(b, i.x + r)
      if (i.k == "v" && !i.pt) {
        b = Math.max(
          b,
          i.x + i.s.r(1) + (i.pr.termo || i.pr.phm || i.pr.ilet || i.bur ? 150 : i.pr.siringa ? 200 : 60),
        )
        t = Math.min(
          t,
          topY(i) -
            (L.some((q) => q.k == "b")
              ? 165
              : i.sp.C > 0.02 && i.sp.SO4 > 0.01
                ? 190
                : i.bur
                  ? 215
                  : i.pr.guc || i.pr.kopru
                    ? 150
                    : i.pr.balonl
                      ? 185
                      : i.pr.siringa || i.pr.sogut || i.pr.huni
                        ? 100
                        : i.det || i.fire
                          ? 150
                          : 92),
        )
      }
    }
    if (L.length) {
      const z = clamp(Math.min(HH / (HH - t), W0 / (b - a)), 1, 2),
        k = Math.min(1, dt * 5)
      Z += (z - Z) * k
      W = W0 / Z
      if (!upan) PX += ((b - a > W ? a : (a + b) / 2 - W / 2) - PX) * k
    }
  }
  W = W0 / Z
  YT = HH - HH / Z
}

// Ek kimyasallar, kaplar ve araçlar
{
  const A = (id, n, f, t, p, u, h) => (CH[id] = { id, n, f, t, p, u, h: h || "" }),
    a = (id, n, f, M, p, h, u) =>
      A(id, n + " " + String(M).replace(".", ",") + " M", f, "a", { M, p }, u || [5, 20, 50], h),
    x = (id, n, f, sp, h, u, w = 1) => A(id, n, f, "x", { w, sp }, u || [5, 20, 50], h),
    s = (id, n, f, k, u, h, pw) => A(id, n, f, "s", { k, pw }, u || [1, 5, 10], h)
  a("MnSO4a", "Mangan(II) sülfat", "MnSO₄", 0.3, "Mn2:1 SO4:1")
  a("CrCl3a", "Krom(III) klorür", "CrCl₃", 0.1, "Cr3:1 Cl:3", "zararlı")
  a("BiNO3", "Bizmut nitrat", "Bi(NO₃)₃", 0.1, "Bi:1 NO3:5", "aşındırıcı")
  a("AuCl3", "Tetrakloroaurik asit", "H[AuCl₄]", 0.005, "Au:1", "aşındırıcı", [1, 5, 20])
  a("VO2", "Vanadyum(V) çözeltisi (asitli)", "VO₂⁺ / H₂SO₄", 0.05, "V5:1 SO4:14", "zehirli")
  a("NdNO3", "Neodim nitrat", "Nd(NO₃)₃", 0.3, "Nd:1 NO3:3")
  a("PrNO3", "Praseodim nitrat", "Pr(NO₃)₃", 0.3, "Pr:1 NO3:3")
  a("ErNO3", "Erbiyum nitrat", "Er(NO₃)₃", 0.3, "Er:1 NO3:3")
  a("HoNO3", "Holmiyum nitrat", "Ho(NO₃)₃", 0.3, "Ho:1 NO3:3")
  a("LaNO3", "Lantan nitrat", "La(NO₃)₃", 0.3, "La:1 NO3:3")
  a("CeNO3", "Seryum(III) nitrat", "Ce(NO₃)₃", 0.3, "Ce:1 NO3:3")
  a("Hcf", "Potasyum hekzasiyanoferrat(II)", "K₄[Fe(CN)₆]", 0.05, "K:4 Hcf:1")
  a("NH4Cla", "Amonyum klorür", "NH₄Cl", 0.5, "NT:1 Cl:1")
  a("NaAca", "Sodyum asetat", "CH₃COONa", 0.5, "Na:1 Ac:1")
  a("EDTA", "EDTA", "Na₂H₂Y", 0.01, "Na:2 EDT:1", "", [5, 20, 50])
  x("Sert", "Sert su (Ca²⁺ içerir)", "Ca²⁺ / Cl⁻", { Ca: 4e-6, Cl: 8e-6 }, "", [20, 50, 100])
  x("SabC", "Sabun çözeltisi", "RCOONa", { Soap: 2e-5 }, "", [2, 5, 10])
  x("Tamp", "Tampon çözelti, pH 10", "NH₃ / NH₄Cl", { NT: 1.2e-3, Cl: 1.8e-4 }, "tahriş edici", [2, 5, 10])
  x("EBTc", "Eriokrom siyahı T", "indikatör", { EBT: 4e-6 }, "", [1, 2], 0.9)
  x("MBc", "Metilen mavisi", "C₁₆H₁₈ClN₃S", { MB: 6e-6 }, "boyar", [1, 2, 5])
  x("Lumc", "Luminol çözeltisi (bazik)", "C₈H₇N₃O₂", { Lum: 1e-5, Na: 8e-5 }, "tahriş edici")
  x("DNPc", "2,4-DNFH reaktifi", "C₆H₆N₄O₄", { DNP: 2e-5, SO4: 5e-4 }, "aşındırıcı", [2, 5, 10])
  x("Aldc", "Asetaldehit çözeltisi", "CH₃CHO", { Ald: 5e-4 }, "alevlenir", [1, 2, 5])
  x("Fenc", "Fenol çözeltisi", "C₆H₅OH", { Fen: 1e-4 }, "zehirli, aşındırıcı", [2, 5, 10])
  x("Salc", "Salisilik asit çözeltisi", "C₇H₆O₃", { Sal: 1e-5 }, "", [2, 5, 10])
  x("Aspc", "Saf aspirin çözeltisi", "C₉H₈O₄", { Asp: 1e-7 }, "", [2, 5, 10])
  x("Yumak", "Yumurta akı (sulu)", "protein", { Prot: 2e-5 }, "", [5, 20, 50])
  x("Biuc", "Biüret reaktifi", "Cu²⁺-tartarat / NaOH", { CuT: 1.2e-5, Na: 3e-4 }, "aşındırıcı", [2, 5, 10])
  x("Camur", "Bulanık göl suyu", "kil + su", { Kil: 3e-5 }, "", [50, 100])
  x("Boyac", "Boyalı atık su", "organik boya", { Boy: 1.2e-6 }, "", [20, 50, 100])
  x("Tonik", "Tonik suyu (kinin)", "C₂₀H₂₄N₂O₂", { Kin: 1e-6, CT: 3e-5 }, "", [20, 50, 100])
  x("Fluo", "Fluoresein çözeltisi", "C₂₀H₁₂O₅", { Flo: 1e-7, Na: 1e-6 }, "", [5, 20, 50])
  A("AnA", "Asetik anhidrit", "(CH₃CO)₂O", "o", "AnA", [5, 10, 20], "aşındırıcı, alevlenir")
  s("Sals", "Salisilik asit", "C₇H₆O₃", "Sals", [1, 3, 5], "zararlı")
  s("CO2k", "Kuru buz (−78 °C)", "CO₂(k)", "CO2k", [5, 10, 20], "soğuk yanığı yapar")
  s("sMnSO4", "Mangan(II) sülfat", "MnSO₄·H₂O", "s_MnSO4")
  s("sCrCl3", "Krom(III) klorür", "CrCl₃·6H₂O", "s_CrCl3", null, "zararlı")
  s("sAlum", "Şap (potasyum alüminyum sülfat)", "KAl(SO₄)₂·12H₂O", "s_Alum")
  s("sNiSO4", "Nikel(II) sülfat", "NiSO₄·6H₂O", "s_NiSO4", null, "zehirli")
  s("sZnSO4", "Çinko sülfat", "ZnSO₄·7H₂O", "s_ZnSO4")
  s("sFeSO4", "Demir(II) sülfat", "FeSO₄·7H₂O", "s_FeSO4")
  s("sCaNO3", "Kalsiyum nitrat", "Ca(NO₃)₂", "s_CaNO3", null, "oksitleyici")
  s("sKSCN", "Potasyum tiyosiyanat", "KSCN", "s_KSCN")
  const eski = {
      Li: "Li",
      Na: "Na",
      K: "K",
      Ca: "Ca",
      Mg: "Mg",
      Al: "Al",
      Zn: "Zn",
      Fe: "Fe",
      Ni: "Ni",
      Sn: "Sn",
      Pb: "Pb",
      Cu: "Cu",
      Ag: "Ag",
    },
    HZ = {
      Be: "tozu zehirli",
      Rb: "suyla patlayıcı tepkir",
      Cs: "suyla patlayıcı tepkir",
      Sr: "suyla tepkir",
      Ba: "suyla tepkir, tuzları zehirli",
      Cd: "zehirli",
      Hg: "zehirli buhar",
      Tl: "çok zehirli",
      Eu: "havada tutuşabilir",
    }
  for (const s in METD) {
    const m = METD[s]
    if (m.rad) continue
    if (eski[s]) {
      CH[s].met = s
      continue
    }
    A(
      "m" + s,
      m.ad,
      s,
      "m",
      { k: mk_(s) },
      s == "Rb" || s == "Cs" ? [0.1] : ["Sr", "Ba"].includes(s) ? [0.2, 0.5] : [0.5, 1, 3],
      HZ[s],
    )
    CH["m" + s].met = s
  }
  Object.assign(CH, {
    Fe: { ...CH.Fe, n: "Demir (çivi)" },
    Cu: { ...CH.Cu, n: "Bakır (tel)" },
    Mg: { ...CH.Mg, n: "Magnezyum (şerit)" },
    Al: { ...CH.Al, n: "Alüminyum (folyo)" },
    Zn: { ...CH.Zn, n: "Çinko (granül)" },
    Ni: { ...CH.Ni, n: "Nikel (granül)" },
    Pb: { ...CH.Pb, n: "Kurşun (granül)" },
  })
  const cat = (n, L) => CAT.find((c) => c[0] == n)[1].push(...L),
    mm = (f) =>
      Object.keys(METD)
        .filter((s) => !METD[s].rad && f(METD[s].Z, s))
        .map((s) => (eski[s] ? s : "m" + s))
  CAT.splice(
    CAT.findIndex((c) => c[0] == "Metaller"),
    1,
    [
      "Alkali ve toprak alkali metaller (katı)",
      mm((z, s) => ["Li", "Na", "K", "Rb", "Cs", "Be", "Mg", "Ca", "Sr", "Ba"].includes(s)),
    ],
    ["Geçiş metalleri (katı)", mm((z) => (z > 20 && z < 31) || (z > 38 && z < 49) || (z > 71 && z < 81))],
    ["Öteki metaller (katı)", mm((z, s) => ["Al", "Ga", "In", "Sn", "Tl", "Pb", "Bi"].includes(s))],
    ["Lantanitler (katı)", mm((z) => z > 56 && z < 72)],
  )
  cat("Tuz çözeltileri", [
    "MnSO4a",
    "CrCl3a",
    "BiNO3",
    "NdNO3",
    "PrNO3",
    "ErNO3",
    "HoNO3",
    "LaNO3",
    "CeNO3",
    "Hcf",
    "NH4Cla",
    "NaAca",
    "Sert",
  ])
  cat("Yükseltgen ve indirgenler", ["VO2", "AuCl3"])
  cat("Katılar", ["CO2k", "sMnSO4", "sCrCl3", "sAlum", "sNiSO4", "sZnSO4", "sFeSO4", "sCaNO3", "sKSCN"])
  cat("Organik", ["Fenc", "Aldc", "Sals", "Salc", "Aspc", "AnA", "Yumak", "SabC"])
  CAT.splice(CAT.findIndex((c) => c[0] == "İndikatörler") + 1, 0, [
    "Analiz ve test reaktifleri",
    ["EDTA", "Tamp", "EBTc", "Biuc", "DNPc", "Lumc", "MBc", "Fluo", "Tonik", "Camur", "Boyac"],
  ])
}
Object.assign(SH, {
  beher6: {
    n: "Beher 600 mL",
    cap: 600,
    h: 178,
    p: [
      [0, 64],
      [0.05, 70],
      [1, 70],
    ],
    lip: 7,
    gr: 6,
  },
  mezur10: {
    n: "Mezür 25 mL",
    cap: 25,
    h: 150,
    p: [
      [0, 11],
      [0.02, 12],
      [0.96, 12],
      [1, 15],
    ],
    foot: 26,
    gr: 5,
  },
  balon3: {
    n: "Üç boyunlu balon",
    cap: 250,
    h: 158,
    p: [
      [0, 14],
      [0.06, 34],
      [0.18, 52],
      [0.32, 58],
      [0.46, 52],
      [0.6, 30],
      [0.68, 17],
      [1, 17],
    ],
    ring: 1,
    boy: 3,
  },
  schlenk: {
    n: "Schlenk balonu",
    cap: 150,
    h: 170,
    p: [
      [0, 12],
      [0.06, 30],
      [0.18, 45],
      [0.3, 49],
      [0.42, 44],
      [0.56, 24],
      [0.64, 14],
      [1, 14],
    ],
    ring: 1,
    arm: 1,
  },
  viyal: {
    n: "Vidalı viyal",
    cap: 20,
    h: 70,
    p: [
      [0, 17],
      [0.04, 20],
      [0.72, 20],
      [0.8, 14],
      [1, 14],
    ],
  },
  santt: {
    n: "Santrifüj tüpü 50 mL",
    cap: 50,
    h: 150,
    p: [
      [0, 4],
      [0.18, 18],
      [0.96, 19],
      [1, 21],
    ],
    gr: 5,
  },
  kuvet: {
    n: "Kuvars küvet",
    cap: 4,
    h: 80,
    p: [
      [0, 14],
      [0.02, 15],
      [1, 15],
    ],
  },
  buzluk: {
    n: "Dewar kabı",
    cap: 200,
    h: 130,
    p: [
      [0, 40],
      [0.05, 48],
      [1, 50],
    ],
    foamc: 1,
  },
})
for (const k of ["beher6", "mezur10", "balon3", "schlenk", "viyal", "santt", "kuvet", "buzluk"]) {
  const s = SH[k],
    N = 60
  s.r = (y) => {
    const p = s.p
    for (let i = 1; i < p.length; i++)
      if (y <= p[i][0]) {
        const t = (y - p[i - 1][0]) / (p[i][0] - p[i - 1][0])
        return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t
      }
    return p[p.length - 1][1]
  }
  s.cum = [0]
  for (let i = 1; i <= N; i++) s.cum.push(s.cum[i - 1] + s.r((i - 0.5) / N) ** 2)
  s.fmax = 0.93
  const ref = s.cum[Math.round(0.84 * N)]
  s.lev = (ml) => {
    const t = (ml / s.cap) * ref
    if (t <= 0) return 0
    for (let i = 1; i <= N; i++)
      if (s.cum[i] >= t) return Math.min(s.fmax, (i - 1 + (t - s.cum[i - 1]) / (s.cum[i] - s.cum[i - 1])) / N)
    return s.fmax
  }
}
TL.firin = ["Kül fırını (1000 °C)", "h", "Yüksek sıcaklıkta bozundurur", 700]
TL.uv = ["UV lambası (365 nm)", "a", "Floresans ve ışık tepkimeleri için"]
TL.isikk = ["Işığı kapat", "s", "Karanlıkta ışık veren tepkimeler için"]
IC.firin =
  "r 10 14 80 74 #c9d3d8 6|r 22 26 44 44 #2a1a14 4|r 28 32 32 32 #ff6a2b 3|c 78 36 5 #e2362e|r 73 48 10 16 #17323c 2"
IC.uv =
  "r 14 34 72 22 #38505b 6|r 20 56 60 6 #b48cff 2|l 3 #c9a8ff 30 66 24 86|l 3 #c9a8ff 50 66 50 88|l 3 #c9a8ff 70 66 76 86"
IC.isikk = "c 50 42 22 #ffe36b|r 42 62 16 14 #8fa3ad 2|l 6 #e2362e 20 82 80 14"

// Gerçekçi çizim katmanı: bench.js içindeki çizim işlevlerinin yerine geçer
const lerp = (a, b, t) => a + (b - a) * t,
  cnv = (w, h) => {
    const c = document.createElement("canvas")
    c.width = Math.max(1, w | 0)
    c.height = Math.max(1, h | 0)
    return c
  }
for (const k in SH)
  SH[k].el =
    {
      petri: 0.2,
      saat: 0.2,
      krist: 0.15,
      kroze: 0.3,
      kapsul: 0.3,
      havan: 0.32,
      tup: 0.2,
      mezur: 0.2,
      mezur10: 0.22,
      kalori: 0.2,
      buzluk: 0.22,
      kuvet: 0.2,
      viyal: 0.18,
      joje: 0.16,
    }[k] || 0.125
// metal silindir geçişi
const mgr = (c, x0, x1, col, s = 1) => {
  const g = c.createLinearGradient(x0, 0, x1, 0),
    q = (m, a = 0) => rgb(col.map((v) => clamp(v * m + a, 0, 255)))
  ;[
    [0, 0.42],
    [0.12, 0.75],
    [0.26, 1.25, 38],
    [0.34, 1.1, 20],
    [0.55, 0.8],
    [0.78, 0.52],
    [0.9, 0.78],
    [1, 0.45],
  ].forEach(([p, m, a]) => g.addColorStop(p, q(lerp(1, m, s), (a || 0) * s)))
  return g
}
const vgr = (c, y0, y1, ...L) => {
  const g = c.createLinearGradient(0, y0, 0, y1)
  L.forEach((q, i) => g.addColorStop(Array.isArray(q) ? q[0] : i / (L.length - 1), Array.isArray(q) ? q[1] : q))
  return g
}
// pütürlü doku
const GRN = (() => {
  const o = cnv(96, 96),
    c = o.getContext("2d"),
    d = c.createImageData(96, 96)
  for (let i = 0; i < 96 * 96; i++) {
    const n = hf(i % 96, (i / 96) | 0, 3),
      v = n > 0.5 ? 255 : 0
    d.data.set([v, v, v, Math.abs(n - 0.5) * 210], i * 4)
  }
  c.putImageData(d, 0, 0)
  return o
})()
let GP = null
const grain = () => (GP ??= X_.createPattern(GRN, "repeat"))
// ---- metal parçaları: düzensiz çokyüzlü, ışık hesabıyla ----
const ICO = (() => {
  const t = 1.618
  let V = [
      [-1, t, 0],
      [1, t, 0],
      [-1, -t, 0],
      [1, -t, 0],
      [0, -1, t],
      [0, 1, t],
      [0, -1, -t],
      [0, 1, -t],
      [t, 0, -1],
      [t, 0, 1],
      [-t, 0, -1],
      [-t, 0, 1],
    ],
    F = [
      [0, 11, 5],
      [0, 5, 1],
      [0, 1, 7],
      [0, 7, 10],
      [0, 10, 11],
      [1, 5, 9],
      [5, 11, 4],
      [11, 10, 2],
      [10, 7, 6],
      [7, 1, 8],
      [3, 9, 4],
      [3, 4, 2],
      [3, 2, 6],
      [3, 6, 8],
      [3, 8, 9],
      [4, 9, 5],
      [2, 4, 11],
      [6, 2, 10],
      [8, 6, 7],
      [9, 8, 1],
    ]
  const nr = (v) => {
    const l = Math.hypot(...v)
    return v.map((q) => q / l)
  }
  V = V.map(nr)
  const R = [[V, F]]
  for (let k = 0; k < 2; k++) {
    const M = {},
      NV = [...V],
      NF = [],
      mid = (a, b) => {
        const q = a < b ? a + "_" + b : b + "_" + a
        return (M[q] ??= (NV.push(nr(NV[a].map((x, i) => x + NV[b][i]))), NV.length - 1))
      }
    for (const [a, b, c] of F) {
      const x = mid(a, b),
        y = mid(b, c),
        z = mid(c, a)
      NF.push([a, x, z], [b, y, x], [c, z, y], [x, y, z])
    }
    V = NV
    F = NF
    R.push([V, F])
  }
  return R
})()
function nug(c, x, y, r, col, sd, ro = 0.18, lv = 2, sy = 1, gls_ = 1) {
  const [V, F] = ICO[lv],
    P = V.map((v, i) => {
      const n =
        1 +
        (hf(i, sd, 1) - 0.5) * 2 * ro +
        (hf(Math.round(v[0] * 2), Math.round(v[1] * 2) + sd, Math.round(v[2] * 2)) - 0.5) * ro
      const a = sd * 1.7,
        ca = Math.cos(a),
        sa = Math.sin(a),
        X1 = v[0] * ca - v[2] * sa,
        Z1 = v[0] * sa + v[2] * ca
      return [X1 * n, v[1] * n * sy, Z1 * n]
    })
  for (const [a, b, d] of F) {
    const A = P[a],
      B = P[b],
      D = P[d],
      u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]],
      w = [D[0] - A[0], D[1] - A[1], D[2] - A[2]]
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
    const l = Math.hypot(...n) || 1
    n = n.map((q) => q / l)
    const cx = A[0] + B[0] + D[0],
      cy = A[1] + B[1] + D[1],
      cz = A[2] + B[2] + D[2]
    if (n[0] * cx + n[1] * cy + n[2] * cz < 0) n = n.map((q) => -q)
    if (n[2] <= 0.01) continue
    const L = Math.max(0, n[0] * -0.45 + n[1] * -0.7 + n[2] * 0.55),
      h = Math.max(0, n[0] * -0.25 + n[1] * -0.38 + n[2] * 0.89),
      s = Math.pow(h, 16) * gls_,
      e = Math.max(0, 0.5 - n[2]) * 0.35,
      f = 0.3 + 0.78 * L + hf(a, b, sd) * 0.1
    c.fillStyle = c.strokeStyle = rgb(col.map((q) => clamp(q * f + s * 150 + e * 110, 0, 255)))
    c.lineWidth = 0.6
    c.beginPath()
    c.moveTo(x + A[0] * r, y + A[1] * r)
    c.lineTo(x + B[0] * r, y + B[1] * r)
    c.lineTo(x + D[0] * r, y + D[1] * r)
    c.closePath()
    c.fill()
    c.stroke()
  }
}
const shd = (c, x, y, w, h = 0.16) => {
  const g = c.createRadialGradient(0, 0, 0, 0, 0, w)
  g.addColorStop(0, "rgba(59,80,92,.30)")
  g.addColorStop(1, "rgba(6,14,20,0)")
  c.save()
  c.translate(x, y)
  c.scale(1, h)
  c.fillStyle = g
  c.beginPath()
  c.arc(0, 0, w, 0, 7)
  c.fill()
  c.restore()
}
// kapalı ampul ve kavanoz camı
function glassJar(c, x, y, w, h, r) {
  c.fillStyle = "rgba(215,238,246,.16)"
  c.beginPath()
  c.roundRect(x - w, y - h, 2 * w, h, r)
  c.fill()
  const g = c.createLinearGradient(x - w, 0, x + w, 0)
  ;[
    [0, 0.55],
    [0.07, 0.1],
    [0.14, 0.5],
    [0.24, 0.06],
    [0.75, 0.02],
    [0.9, 0.34],
    [0.96, 0.08],
    [1, 0.5],
  ].forEach((q) => g.addColorStop(q[0], `rgba(255,255,255,${q[1]})`))
  c.fillStyle = g
  c.fill()
  c.strokeStyle = "rgba(235,248,252,.75)"
  c.lineWidth = 1.4
  c.stroke()
}
// metal örneği: 100x100 alana (merkez x, taban y) çizer
function metalPic(c, s, x, y, z, o = {}) {
  const m = METD[s],
    col = o.c || m.c,
    f = o.form || m.form
  c.save()
  c.translate(x, y)
  c.scale(z / 100, z / 100)
  if (!o.ns) shd(c, 0, -3, 44, 0.2)
  const sd = m.Z
  if (f == "gra") {
    ;[
      [-24, -14, 15],
      [22, -13, 15],
      [0, -13, 17],
      [-12, -33, 14],
      [12, -32, 15],
    ].forEach((q, i) => nug(c, q[0], q[1], q[2], col, sd + i * 3, 0.12, 2, 0.88))
  } else if (f == "kri") {
    nug(c, -20, -20, 21, col, sd, 0.34, 1, 0.95)
    nug(c, 20, -18, 20, col, sd + 5, 0.36, 1, 0.9)
    nug(c, 1, -37, 22, col, sd + 9, 0.36, 1, 1)
  } else if (f == "kul") {
    const L = 46
    c.lineJoin = "round"
    const pl = (p, k) => {
      c.fillStyle = k
      c.beginPath()
      p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q)))
      c.closePath()
      c.fill()
    }
    let g = c.createLinearGradient(-L, 0, L, 0)
    g.addColorStop(0, rgb(col.map((q) => q * 0.62)))
    g.addColorStop(0.35, rgb(col.map((q) => Math.min(255, q * 1.05))))
    g.addColorStop(1, rgb(col.map((q) => q * 0.5)))
    pl(
      [
        [-L, -2],
        [-L + 9, -30],
        [L - 9, -30],
        [L, -2],
      ],
      g,
    )
    g = c.createLinearGradient(-L, -52, L, -30)
    g.addColorStop(0, rgb(col.map((q) => Math.min(255, q * 1.1 + 30))))
    g.addColorStop(0.45, rgb(col.map((q) => Math.min(255, q * 1.25 + 70))))
    g.addColorStop(1, rgb(col.map((q) => q * 0.86)))
    pl(
      [
        [-L + 9, -30],
        [-L + 20, -50],
        [L - 20, -50],
        [L - 9, -30],
      ],
      g,
    )
    c.fillStyle = rgb(col.map((q) => q * 0.42))
    c.font = '700 15px "Geist Variable",sans-serif'
    c.textAlign = "center"
    c.fillText(s + " 999,9", 0, -10)
    c.fillStyle = "rgba(255,255,255,.35)"
    c.fillRect(-L + 11, -30.5, 2 * L - 22, 1.2)
  } else if (f == "tel") {
    for (let i = 0; i < 9; i++) {
      const yy = -7 - i * 4.6
      c.strokeStyle = mgr(c, -36, 36, col)
      c.lineWidth = 4.4
      c.beginPath()
      c.ellipse(Math.sin(i * 2) * 1.4, yy, 34, 10, 0, 0, 7)
      c.stroke()
      c.strokeStyle = "rgba(20,10,5,.25)"
      c.lineWidth = 0.8
      c.beginPath()
      c.ellipse(Math.sin(i * 2) * 1.4, yy + 2.2, 34, 10, 0, 0.1, 3.05)
      c.stroke()
    }
    c.strokeStyle = mgr(c, 20, 52, col)
    c.lineWidth = 4.2
    c.lineCap = "round"
    c.beginPath()
    c.moveTo(33, -44)
    c.quadraticCurveTo(52, -62, 40, -78)
    c.stroke()
  } else if (f == "ser") {
    for (let k = 0; k < 2; k++) {
      c.beginPath()
      for (let a = 0; a <= 60; a++) {
        const t = (a / 60) * 4.4 * Math.PI,
          r = 8 + t * 2.3
        c[a ? "lineTo" : "moveTo"](Math.cos(t) * r, -34 + Math.sin(t) * r * 0.92)
      }
      c.strokeStyle = k ? "rgba(255,255,255,.75)" : mgr(c, -42, 42, col)
      c.lineWidth = k ? 1.2 : 6
      c.stroke()
    }
    c.save()
    c.beginPath()
    c.rect(-46, -10, 92, 8)
    c.fillStyle = mgr(c, -46, 46, col)
    c.fill()
    c.restore()
  } else if (f == "fol") {
    nug(c, 0, -30, 40, col, sd, 0.2, 2, 0.72, 1.5)
  } else if (f == "lev") {
    c.save()
    c.transform(1, -0.12, 0.22, 1, 0, 0)
    const g = c.createLinearGradient(-38, -60, 38, -4)
    ;[
      [0, 1.18],
      [0.3, 0.92],
      [0.48, 1.32],
      [0.6, 0.98],
      [1, 0.72],
    ].forEach(([p, q]) => g.addColorStop(p, rgb(col.map((v) => Math.min(255, v * q)))))
    c.fillStyle = rgb(col.map((q) => q * 0.5))
    c.fillRect(-34, -60, 72, 58)
    c.fillStyle = g
    c.fillRect(-38, -64, 72, 58)
    c.globalAlpha = 0.16
    c.strokeStyle = "#fff"
    c.lineWidth = 0.5
    for (let i = 0; i < 26; i++) {
      c.beginPath()
      c.moveTo(-38, -63 + i * 2.2)
      c.lineTo(34, -63 + i * 2.2)
      c.stroke()
    }
    c.restore()
  } else if (f == "civ") {
    for (const [a, dx] of [
      [-0.5, -10],
      [0.2, 4],
      [0.75, 12],
    ]) {
      c.save()
      c.translate(dx, -10 - Math.abs(a) * 8)
      c.rotate(1.57 + a * 0.45)
      c.fillStyle = mgr(c, -3.4, 3.4, col)
      c.fillRect(-3.2, -38, 6.4, 72)
      c.beginPath()
      c.moveTo(-3.2, 34)
      c.lineTo(0, 46)
      c.lineTo(3.2, 34)
      c.fill()
      c.fillStyle = mgr(c, -8, 8, col)
      c.beginPath()
      c.roundRect(-8, -42, 16, 5, 1.5)
      c.fill()
      c.restore()
    }
  } else if (f == "dam") {
    for (const [dx, r] of [
      [0, 27],
      [-34, 9],
      [33, 12],
      [18, 5],
    ]) {
      const cy = -r * 0.62
      const g = c.createRadialGradient(dx - r * 0.3, cy - r * 0.35, r * 0.05, dx, cy, r)
      g.addColorStop(0, "#fff")
      g.addColorStop(0.18, "#eef3f6")
      g.addColorStop(0.45, "#8d979f")
      g.addColorStop(0.7, "#4a545c")
      g.addColorStop(0.88, "#aab4bb")
      g.addColorStop(1, "#5d676f")
      c.fillStyle = g
      c.beginPath()
      c.ellipse(dx, cy, r, r * 0.66, 0, 0, 7)
      c.fill()
      c.fillStyle = "rgba(255,255,255,.8)"
      c.beginPath()
      c.ellipse(dx - r * 0.34, cy - r * 0.28, r * 0.26, r * 0.1, -0.4, 0, 7)
      c.fill()
    }
  } else if (f == "toz") {
    c.fillStyle = rgb(col.map((q) => q * 0.8))
    c.beginPath()
    c.moveTo(-42, -2)
    c.quadraticCurveTo(-14, -42, 0, -42)
    c.quadraticCurveTo(14, -42, 42, -2)
    c.quadraticCurveTo(0, 8, -42, -2)
    c.fill()
    for (let i = 0; i < 420; i++) {
      const k = hf(i, 1, sd) * 2 - 1,
        h = (1 - k * k) * 38 * hf(i, 2, sd),
        b = 0.55 + hf(i, 3, sd) * 0.75
      c.fillStyle = rgb(col.map((q) => Math.min(255, q * b)))
      c.fillRect(k * 40, -3 - h, 1.8, 1.8)
    }
  } else if (f == "biz") {
    const step = (x0, y0, s0, n, h0) => {
      for (let i = 0; i < n; i++) {
        const q = s0 * (1 - (i / n) * 0.82),
          hu = (h0 + i * 46) % 360
        const xx = x0,
          yy = y0 - i * s0 * 0.16
        c.fillStyle = `hsl(${hu},62%,62%)`
        c.beginPath()
        c.moveTo(xx, yy - q * 0.5)
        c.lineTo(xx + q, yy)
        c.lineTo(xx, yy + q * 0.5)
        c.lineTo(xx - q, yy)
        c.fill()
        c.fillStyle = `hsl(${(hu + 30) % 360},48%,40%)`
        c.beginPath()
        c.moveTo(xx - q, yy)
        c.lineTo(xx, yy + q * 0.5)
        c.lineTo(xx, yy + q * 0.5 + s0 * 0.16)
        c.lineTo(xx - q, yy + s0 * 0.16)
        c.fill()
        c.fillStyle = `hsl(${(hu + 300) % 360},45%,30%)`
        c.beginPath()
        c.moveTo(xx + q, yy)
        c.lineTo(xx, yy + q * 0.5)
        c.lineTo(xx, yy + q * 0.5 + s0 * 0.16)
        c.lineTo(xx + q, yy + s0 * 0.16)
        c.fill()
      }
    }
    step(-16, -22, 28, 6, 300)
    step(20, -20, 24, 5, 40)
    step(2, -46, 22, 5, 180)
  } else if (f == "yag" || f == "amp") {
    const oil = f == "yag"
    if (oil) {
      c.save()
      c.beginPath()
      c.roundRect(-34, -72, 68, 70, 7)
      c.clip()
      c.fillStyle = "rgba(236,214,120,.34)"
      c.fillRect(-34, -56, 68, 56)
      nug(c, -9, -15, 17, col, sd, 0.13, 1, 0.75, 0.8)
      nug(c, 14, -14, 13, col, sd + 4, 0.14, 1, 0.75, 0.8)
      c.fillStyle = "rgba(255,244,190,.6)"
      c.fillRect(-34, -57, 68, 2)
      c.restore()
      glassJar(c, 0, -2, 34, 72, 7)
      c.fillStyle = mgr(c, -30, 30, [60, 66, 72])
      c.beginPath()
      c.roundRect(-30, -86, 60, 15, 3)
      c.fill()
    } else {
      const liquid = m.mp < 32
      if (liquid) {
        c.fillStyle = mgr(c, -15, 15, col)
        c.beginPath()
        c.roundRect(-15, -32, 30, 28, 9)
        c.fill()
      } else nug(c, 0, -16, 13.5, col, sd, 0.22, 1, 0.95)
      c.fillStyle = "rgba(215,238,246,.14)"
      const pth = () => {
        c.beginPath()
        c.moveTo(-17, -12)
        c.quadraticCurveTo(-17, -2, -7, -2)
        c.lineTo(7, -2)
        c.quadraticCurveTo(17, -2, 17, -12)
        c.lineTo(17, -50)
        c.quadraticCurveTo(16, -60, 5, -66)
        c.lineTo(3, -86)
        c.quadraticCurveTo(0, -92, -3, -86)
        c.lineTo(-5, -66)
        c.quadraticCurveTo(-16, -60, -17, -50)
        c.closePath()
      }
      pth()
      c.fill()
      const g = c.createLinearGradient(-17, 0, 17, 0)
      ;[
        [0, 0.6],
        [0.1, 0.08],
        [0.2, 0.5],
        [0.32, 0.05],
        [0.8, 0.02],
        [0.9, 0.35],
        [1, 0.5],
      ].forEach((q) => g.addColorStop(q[0], `rgba(255,255,255,${q[1]})`))
      c.fillStyle = g
      c.fill()
      c.strokeStyle = "rgba(240,250,253,.8)"
      c.lineWidth = 1.3
      c.stroke()
      if (m.rad) {
        c.save()
        c.translate(29, -26)
        c.fillStyle = "#ffd21a"
        c.beginPath()
        c.moveTo(0, -13)
        c.lineTo(13, 10)
        c.lineTo(-13, 10)
        c.closePath()
        c.fill()
        c.strokeStyle = "#1c1c1c"
        c.lineWidth = 1.6
        c.stroke()
        c.fillStyle = "#1c1c1c"
        c.translate(0, 3)
        c.beginPath()
        c.arc(0, 0, 1.6, 0, 7)
        c.fill()
        for (let i = 0; i < 3; i++) {
          c.beginPath()
          c.arc(0, 0, 7, i * 2.094 - 2.094, i * 2.094 - 1.047)
          c.arc(0, 0, 2.6, i * 2.094 - 1.047, i * 2.094 - 2.094, true)
          c.fill()
        }
        c.restore()
      }
    }
  }
  c.restore()
}
const MSP = {}
function mspr(s, form, col) {
  const k = s + (form || "") + (col ? col.map((q) => q >> 4).join() : "")
  if (MSP[k]) return MSP[k]
  const o = cnv(200, 200),
    c = o.getContext("2d")
  metalPic(c, s, 100, 186, 176, { form, c: col, ns: 1 })
  return (MSP[k] = o)
}
// ---- arka plan: bulanık laboratuvar, parlak tezgâh ----
// ---- cam kap ----
function pathOf(s, x, y, h0 = 0, h1 = 1, inset = 0) {
  const n = 30,
    r0 = Math.max(1, s.r(h0) - inset)
  X.beginPath()
  X.moveTo(x - s.r(h1) + inset, y - h1 * s.h)
  for (let i = n; i >= 0; i--) {
    const t = h0 + ((h1 - h0) * i) / n
    X.lineTo(x - s.r(t) + inset, y - t * s.h)
  }
  X.ellipse(x, y - h0 * s.h, r0, Math.max(1, r0 * s.el), 0, Math.PI, 0, true)
  for (let i = 0; i <= n; i++) {
    const t = h0 + ((h1 - h0) * i) / n
    X.lineTo(x + s.r(t) - inset, y - t * s.h)
  }
  X.closePath()
}
const stripe = (s, x, y, k0, k1, h0, h1, a) => {
  X.beginPath()
  const n = 16
  for (let i = 0; i <= n; i++) {
    const t = h0 + ((h1 - h0) * i) / n
    X[i ? "lineTo" : "moveTo"](x + s.r(t) * k0, y - t * s.h)
  }
  for (let i = n; i >= 0; i--) {
    const t = h0 + ((h1 - h0) * i) / n
    X.lineTo(x + s.r(t) * k1, y - t * s.h)
  }
  X.closePath()
  X.fillStyle = typeof a == "number" ? `rgba(255,255,255,${a})` : a
  X.fill()
}
const cylG = (x, R, c, a) => {
  const g = X.createLinearGradient(x - R, 0, x + R, 0)
  ;[
    [0, 0.5, 0, 0.14],
    [0.06, 0.72, 0, 0.08],
    [0.2, 1, 4, 0],
    [0.36, 1.12, 14, -0.03],
    [0.5, 1.04, 6, 0],
    [0.72, 0.88, 0, 0.03],
    [0.9, 0.7, 0, 0.08],
    [0.96, 0.9, 12, 0.04],
    [1, 0.52, 0, 0.14],
  ].forEach(([p, m, d, q]) =>
    g.addColorStop(
      p,
      rgb(
        c.map((v) => clamp(v * m + d, 0, 255)),
        clamp(a + q, 0, 1),
      ),
    ),
  )
  return g
}
const BUB = (() => {
  const o = cnv(48, 48),
    c = o.getContext("2d"),
    g = c.createRadialGradient(24, 24, 8, 24, 24, 22)
  g.addColorStop(0, "rgba(255,255,255,.10)")
  g.addColorStop(0.75, "rgba(255,255,255,.22)")
  g.addColorStop(0.92, "rgba(255,255,255,.85)")
  g.addColorStop(1, "rgba(200,225,235,0)")
  c.fillStyle = g
  c.beginPath()
  c.arc(24, 24, 23, 0, 7)
  c.fill()
  c.fillStyle = "rgba(255,255,255,.95)"
  c.beginPath()
  c.ellipse(16, 14, 5, 3, -0.7, 0, 7)
  c.fill()
  return o
})()
function drawV(v) {
  const s = v.s,
    x = v.x,
    y = baseY(v),
    t = time,
    e = s.el,
    R1 = s.r(1),
    Rb = s.r(0.02),
    mxR = Math.max(...s.p.map((p) => p[1])),
    glassy = !s.por && !s.foamc
  X.save()
  if (v.tilt) {
    X.translate(x, y - s.h * 0.6)
    X.rotate(v.tilt)
    X.translate(-x, -(y - s.h * 0.6))
  }
  const lv = s.lev(v.vol()),
    C = v.color(),
    S = v.solids(),
    o = v.org()[0]
  if (!v.on && v !== drag?.it && !v.tilt) {
    shd(X, x + 10, v.y + 3, Rb * 1.5 + 16, 0.17)
    shd(X, x + 2, v.y + 3, Rb * 1.08, 0.14)
    if (lv > 0 && glassy && C.c[3] > 0.2) {
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = 0.34
      X.translate(x + Rb * 1.05, v.y + 9)
      X.scale(1, 0.2)
      X.drawImage(puff(C.c.map((q) => q * 0.8)), -Rb * 1.5, -Rb * 1.5, Rb * 3, Rb * 3)
      X.restore()
    }
  }
  if (sel === v && v !== drag?.it) {
    X.strokeStyle = `rgba(23,145,91,.68)`
    X.lineWidth = 3
    X.beginPath()
    X.ellipse(x, v.y + 3, mxR + 15, (mxR + 15) * 0.16 + 3, 0, 0, 7)
    X.stroke()
  }
  if (s.stand || (s.ring && !v.on)) {
    const yy = v.y - s.h - (s.stand || 0) - 34
    X.fillStyle = mgr(X, x - 114, x - 24, [92, 102, 110])
    X.beginPath()
    X.roundRect(x - 114, v.y - 8, 92, 10, 3)
    X.fill()
    X.fillStyle = mgr(X, x - 89, x - 81, [175, 186, 194])
    X.fillRect(x - 89, yy, 8, v.y - 8 - yy)
    const cy = y - s.h * 0.66
    X.fillStyle = vgr(X, cy - 5, cy + 5, "#dfe7eb", "#7b8a94", "#4a565e")
    X.beginPath()
    X.roundRect(x - 94, cy - 5, 94 - s.r(0.66) + 5, 10, 4)
    X.fill()
    X.fillStyle = "#38454d"
    X.beginPath()
    X.roundRect(x - 96, cy - 9, 18, 18, 3)
    X.fill()
    X.fillStyle = "#c8372b"
    X.beginPath()
    X.arc(x - 100, cy, 5, 0, 7)
    X.fill()
  }
  if (s.ring && !v.on) {
    X.fillStyle = vgr(X, v.y - 8, v.y + 4, "#c79a63", "#7c5228")
    X.beginPath()
    X.ellipse(x, v.y - 1, 32, 8, 0, 0, 7)
    X.fill()
  }
  if (s.por || s.foamc) drawPor(v, s, x, y, lv, C, S)
  else {
    // arka cam ve ağız
    pathOf(s, x, y)
    X.fillStyle = "rgba(161,201,219,.15)"
    X.fill()
    X.strokeStyle = "rgba(65,95,111,.76)"
    X.lineWidth = 1.6
    X.beginPath()
    X.ellipse(x, y - s.h, R1, R1 * e, 0, Math.PI, 0)
    X.stroke()
    X.save()
    pathOf(s, x, y, 0, 1, 1.8)
    X.clip()
    if (lv > 0) {
      const lw = o > 0 ? s.lev(v.vol() - o) : lv,
        yt = y - lv * s.h,
        yw = y - lw * s.h,
        rs = s.r(lv) - 2,
        k = 1 + v.stir * 2.5 + (v.boil ? 1.6 : 0),
        c = C.c,
        a = c[3],
        Rm = Math.max(...[0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1].map((q) => s.r(q * lv)))
      const body = (y0, cc, aa) => {
        X.fillStyle = cylG(x, Rm, cc.slice(0, 3), aa)
        X.fillRect(x - Rm - 4, y0, 2 * Rm + 8, y + Rb * e + 6 - y0)
      }
      body(yw, c, a)
      if (C.up) {
        const u = C.up
        X.fillStyle = cylG(x, Rm, u.slice(0, 3), u[3])
        X.fillRect(x - Rm - 4, yt, 2 * Rm + 8, yw - yt)
        X.fillStyle = "rgba(255,255,255,.18)"
        X.beginPath()
        X.ellipse(x, yw, s.r(lw) - 2, s.r(lw) * e, 0, 0, 7)
        X.fill()
        X.strokeStyle = "rgba(255,255,255,.6)"
        X.lineWidth = 1.2
        X.beginPath()
        X.ellipse(x, yw, s.r(lw) - 2, s.r(lw) * e, 0, 0, 3.14)
        X.stroke()
      }
      if (C.low) {
        const ld = Math.max(0.085, s.lev(v.org()[2])),
          yd = y - ld * s.h
        X.fillStyle = cylG(x, Rm, C.low.slice(0, 3), C.low[3])
        X.fillRect(x - Rm - 4, yd, 2 * Rm + 8, y + Rb * e + 6 - yd)
        X.strokeStyle = "rgba(104,86,40,.6)"
        X.lineWidth = 1.2
        X.beginPath()
        X.ellipse(x, yd, s.r(ld) - 2, s.r(ld) * e, 0, 0, 7)
        X.stroke()
      }
      // tabandaki ışık kırılması
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = 0.22
      const gg = X.createRadialGradient(x + Rb * 0.35, y - 4, 2, x + Rb * 0.35, y - 4, Rb * 0.95)
      gg.addColorStop(0, rgb(c.map((q) => Math.min(255, q + 60))))
      gg.addColorStop(1, "rgba(0,0,0,0)")
      X.fillStyle = gg
      X.fillRect(x - Rm, yt, 2 * Rm, y - yt + 12)
      X.restore()
      for (const f of v.fall) {
        f.t += 0.016 * Math.min(3, speed)
        const q = f.t / f.l
        f.y += 0.9 * (1 - q)
        f.x += Math.sin(f.t * 4 + f.p) * 0.5
        X.globalAlpha = 0.6 * (1 - q)
        const r = 7 + q * 40
        X.drawImage(puff(f.c), x + f.x - r, Math.min(y - 4, yt + f.y) - r * 0.8, r * 2, r * 1.8)
        X.globalAlpha = 0.35 * (1 - q)
        X.drawImage(
          puff(f.c),
          x + f.x - r * 0.5 + Math.sin(f.t * 5 + f.p) * 6,
          yt + f.y * 0.4 - r * 0.5,
          r,
          r * 1.6,
        )
      }
      X.globalAlpha = 1
      v.fall = v.fall.filter((f) => f.t < f.l)
      // bulutsu çökelek
      if (v.cloud > 0.03 && S.g > 0.004) {
        const cc = mixc(S.c, [255, 255, 255], 0.1),
          n = 16
        for (let i = 0; i < n; i++) {
          const q = (i * 0.618 + t * (0.012 + 0.09 * v.stir) * (1 + (i % 3)) * 0.5) % 1,
            r = Rm * (0.38 + 0.25 * hf(i, 1, 2)),
            px = Math.sin(i * 5.3 + t * (0.25 + v.stir * 3)) * (Rm - r * 0.6)
          X.globalAlpha = 0.34 * v.cloud * Math.min(1, 0.35 + S.g)
          X.drawImage(puff(cc), x + px - r, yt + q * (y - yt) - r * 0.8, r * 2, r * 1.6)
        }
        X.globalAlpha = 1
        X.fillStyle = rgb(cc, 0.8)
        const m = Math.min(50, 14 + S.g * 20) * v.cloud
        for (let i = 0; i < m; i++) {
          const q = (i * 0.618 + t * (0.03 + 0.1 * v.stir) * (1 + (i % 3))) % 1
          X.fillRect(x + Math.sin(i * 5.3 + t * v.stir * 4) * (Rm - 5), yt + q * (y - yt), 1.7, 1.5)
        }
      }
      if (v.boil) {
        for (let i = 0; i < 14; i++) {
          const q = (t * (0.9 + hf(i, 1, 1)) + i * 0.37) % 1,
            r = 2 + q * 6.5
          X.globalAlpha = 0.8
          X.drawImage(BUB, x + Math.sin(i * 7 + t * 2) * Rb * 0.8 - r, y - q * (y - yt) - r, 2 * r, 2 * r)
        }
        X.globalAlpha = 1
      }
      // yüzey ve menisküs
      const su = C.up || c,
        ry = Math.max(2, rs * e)
      let g = X.createLinearGradient(0, yt - ry, 0, yt + ry)
      g.addColorStop(
        0,
        rgb(
          su.map((q) => Math.min(255, q * 1.05 + 45)),
          Math.min(0.95, su[3] + 0.2),
        ),
      )
      g.addColorStop(
        1,
        rgb(
          su.map((q) => Math.min(255, q * 1.02 + 12)),
          Math.min(0.92, su[3] + 0.08),
        ),
      )
      X.fillStyle = g
      X.beginPath()
      for (let i = 0; i <= 40; i++) {
        const q = (i / 40) * 6.283,
          wv = Math.sin(q * 5 + t * 7) * k * 0.35 * (k > 1.15 ? 1.7 : 0.2)
        X[i ? "lineTo" : "moveTo"](
          x + Math.cos(q) * rs,
          yt + Math.sin(q) * (ry + wv) + (k > 1.15 ? Math.sin(q * 3 + t * 9) * k * 0.5 : 0),
        )
      }
      X.fill()
      X.strokeStyle = "rgba(45,79,100,.58)"
      X.lineWidth = 1.1
      X.beginPath()
      X.ellipse(x, yt, rs, ry, 0, 0, 3.14)
      X.stroke()
      X.strokeStyle = "rgba(255,255,255,.25)"
      X.beginPath()
      X.ellipse(x, yt, rs, ry, 0, 3.14, 6.28)
      X.stroke()
      X.fillStyle = "rgba(255,255,255,.34)"
      X.beginPath()
      X.ellipse(x - rs * 0.42, yt - ry * 0.2, rs * 0.3, ry * 0.32, -0.05, 0, 7)
      X.fill()
      if (v.streamT > t || (v.dropT && t - v.dropT < 0.5))
        for (let i = 0; i < 3; i++) {
          const q = (t * 1.7 + i / 3) % 1
          X.strokeStyle = `rgba(255,255,255,${0.5 * (1 - q)})`
          X.beginPath()
          X.ellipse(x, yt, rs * q * 0.9, ry * q * 0.9, 0, 0, 7)
          X.stroke()
        }
      if (v.stir > 0.1) {
        const d = (y - yt) * 0.35 * v.stir
        X.fillStyle = rgb(
          su.map((q) => q * 0.7),
          0.35,
        )
        X.beginPath()
        X.moveTo(x - rs * 0.42, yt)
        X.quadraticCurveTo(x - 4, yt + d * 0.7, x, yt + d)
        X.quadraticCurveTo(x + 4, yt + d * 0.7, x + rs * 0.42, yt)
        X.fill()
        for (let i = 0; i < 4; i++) {
          X.strokeStyle = `rgba(255,255,255,${0.4 * v.stir})`
          X.lineWidth = 1.4
          X.beginPath()
          X.ellipse(
            x,
            yt,
            rs * (0.85 - i * 0.19),
            ry * (0.85 - i * 0.19),
            0,
            t * 9 + i * 1.5,
            t * 9 + i * 1.5 + 2.4,
          )
          X.stroke()
        }
      }
    }
    // dipteki katı
    if (S.g > 0.004) {
      const w = v.w > 1,
        vis = S.g * (1 - 0.75 * v.cloud * w) * (v.sp.C ? 3 : 1.5),
        hh = clamp(s.lev(Math.max(vis, 0.4)), 0.03, 0.8) * s.h * (v.sp.C > 0.01 && v.sp.SO4 > 0.01 ? 1.7 : 1),
        Rr = s.r(clamp((hh / s.h) * 0.6, 0.03, 1)),
        mnd = w ? 0.22 : 0.6,
        cc = S.c
      const top = (q) => y - hh * (1 - mnd * q * q) - Math.sin(q * 31 + v.ph) * 0.9
      let g = X.createLinearGradient(x - Rr, 0, x + Rr, 0)
      g.addColorStop(0, rgb(cc.map((q) => q * 0.6)))
      g.addColorStop(0.35, rgb(cc.map((q) => Math.min(255, q * 1.04))))
      g.addColorStop(1, rgb(cc.map((q) => q * 0.62)))
      X.fillStyle = g
      X.beginPath()
      X.moveTo(x - Rr - 4, y + 14)
      for (let i = -20; i <= 20; i++) X.lineTo(x + (i / 20) * Rr, top(i / 20))
      X.lineTo(x + Rr + 4, y + 14)
      X.fill()
      X.save()
      X.clip()
      X.globalAlpha = 0.36
      X.fillStyle = grain()
      X.fillRect(x - Rr, y - hh - 6, 2 * Rr, hh + 20)
      X.globalAlpha = 1
      for (let i = 0; i < 90; i++) {
        const k = hf(i, 1, 7) * 2 - 1,
          q = hf(i, 2, 7)
        X.fillStyle = rgb(cc.map((z) => clamp(z * (0.72 + hf(i, 3, 7) * 0.62) + 10, 0, 255)))
        const z = 1.5 + hf(i, 4, 7) * 1.8
        X.fillRect(x + k * Rr, lerp(top(k) + 1, y + 6, q), z, z * 0.8)
      }
      X.restore()
      if (v.crys)
        for (let i = 0; i < 26; i++) {
          const k = ((i * 0.618) % 1) * 2 - 1,
            px = x + k * Rr * 0.92,
            l = 5 + (i % 6) * 3.6,
            a = -1.57 + Math.sin(i * 7) * 0.8,
            py = top(k) + 2,
            wd = 1.6 + (i % 3)
          const tx = px + Math.cos(a) * l,
            ty = py + Math.sin(a) * l,
            nx = -Math.sin(a) * wd,
            ny = Math.cos(a) * wd
          X.fillStyle = rgb(
            cc.map((q) => Math.min(255, q * 1.18 + 34)),
            0.92,
          )
          X.beginPath()
          X.moveTo(px - nx, py - ny)
          X.lineTo(tx - nx * 0.8, ty - ny * 0.8)
          X.lineTo(tx + Math.cos(a) * 3, ty + Math.sin(a) * 3)
          X.lineTo(tx + nx * 0.2, ty + ny * 0.2)
          X.lineTo(px, py)
          X.fill()
          X.fillStyle = rgb(
            cc.map((q) => q * 0.74),
            0.92,
          )
          X.beginPath()
          X.moveTo(px, py)
          X.lineTo(tx + nx * 0.2, ty + ny * 0.2)
          X.lineTo(tx + Math.cos(a) * 3, ty + Math.sin(a) * 3)
          X.lineTo(tx + nx, ty + ny)
          X.lineTo(px + nx, py + ny)
          X.fill()
        }
      if (v.sp.CO2k > 1e-4) {
        for (let i = 0; i < 4; i++)
          nug(
            X,
            x + (i - 1.5) * Rr * 0.4,
            y - 8 - (i % 2) * 7,
            9 * Math.min(1, 0.4 + v.sp.CO2k * 4),
            [240, 246, 250],
            i + 2,
            0.12,
            1,
            0.8,
            0.3,
          )
      }
      if (v.T > 450) {
        X.globalCompositeOperation = "lighter"
        X.fillStyle = `rgba(255,${(60 + (v.T - 450) * 0.15) | 0},10,${Math.min(0.85, (v.T - 450) / 480)})`
        X.fillRect(x - 90, y - hh - 3, 180, hh + 16)
        X.globalCompositeOperation = "source-over"
      }
    }
    drawMet(v, S, s, x, y, lv)
    if (v.mirror > 0.02) {
      X.globalAlpha = v.mirror * 0.96
      const g = X.createLinearGradient(x - mxR, 0, x + mxR, 0)
      ;[
        [0, "#5b646b"],
        [0.12, "#dfe6ea"],
        [0.24, "#ffffff"],
        [0.34, "#9aa5ac"],
        [0.5, "#c9d2d7"],
        [0.62, "#6d777e"],
        [0.8, "#f3f7f9"],
        [0.92, "#8b959c"],
        [1, "#4d565d"],
      ].forEach((q) => g.addColorStop(...q))
      X.fillStyle = g
      X.fillRect(x - 90, y - lv * s.h - 6, 180, lv * s.h + 20)
      X.globalAlpha = 1
    }
    if (v.glow > 0.02) {
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = v.glow
      X.fillStyle = rgb(v.glowC, 0.85)
      X.fillRect(x - 90, y - lv * s.h, 180, lv * s.h + 20)
      X.globalAlpha = 1
      X.globalCompositeOperation = "source-over"
    }
    X.restore()
    foamD(v, s, x, y, lv)
    blackC(v, s, x, y)
    glassD(s, x, y, e, R1, Rb, mxR)
    if (s.gr) {
      X.fillStyle = "rgba(37,66,83,.88)"
      X.font = '600 9px "Geist Variable",sans-serif'
      X.textAlign = "left"
      for (let i = 1; i <= s.gr; i++) {
        const ml = ((s.cap * i) / s.gr) * (s.cap == 250 ? 0.8 : 1),
          h = s.lev(ml)
        if (h > 0.9) break
        const r = s.r(h),
          yy = y - h * s.h + r * e * 0.72
        X.fillRect(x + r * 0.3, yy, r * 0.38, 1.3)
        X.fillRect(
          x + r * 0.3,
          yy - (h - s.lev(ml - (s.cap / s.gr / 2) * (s.cap == 250 ? 0.8 : 1))) * -s.h * 0.0,
          r * 0.2,
          0.01,
        )
        if (s.gr < 8 || i % 2 == 0) X.fillText(ml | 0, x + r * 0.02 - 6, yy + 3, r * 0.35)
      }
      if (s.h > 130 && mxR > 40) {
        X.globalAlpha = 0.75
        X.font = '700 8px "Geist Variable",sans-serif'
        X.fillText("BORO 3.3", x - mxR * 0.62, y - s.h * (v.shape == "erlen" || v.shape == "nuce" ? 0.3 : 0.72))
        X.globalAlpha = 1
      }
    }
    if (s.mark) {
      X.strokeStyle = "#486678"
      X.lineWidth = 1.3
      X.beginPath()
      X.ellipse(x, y - s.mark * s.h, s.r(s.mark), s.r(s.mark) * e, 0, 0, 3.14)
      X.stroke()
    }
  }
  X.restore()
}
// cam yüzeyi: kenar, parlama, ağız
function glassD(s, x, y, e, R1, Rb, mxR) {
  pathOf(s, x, y)
  X.fillStyle = vgr(X, y - s.h, y, "rgba(224,245,251,.07)", "rgba(124,159,175,.08)")
  X.fill()
  X.strokeStyle = "#486675"
  X.lineWidth = 1.8
  X.stroke()
  X.save()
  X.clip()
  hatchGlass(X, s, x, y)
  X.restore()
  stripe(s, x, y, -0.85, -0.72, 0.06, 0.97, 0.52)
  stripe(s, x, y, -0.66, -0.63, 0.12, 0.94, 0.45)
  stripe(s, x, y, 0.64, 0.71, 0.13, 0.85, 0.25)
  X.strokeStyle = "rgba(50,81,95,.58)"
  X.lineWidth = 1.2
  X.beginPath()
  X.ellipse(x, y - 3, Rb * 0.95, Math.max(1, Rb * e), 0, 0, Math.PI)
  X.stroke()
  X.beginPath()
  X.ellipse(x, y - s.h, R1, R1 * e, 0, 0, Math.PI * 2)
  X.fillStyle = "rgba(220,237,244,.48)"
  X.fill()
  X.strokeStyle = "#466577"
  X.lineWidth = 1.65
  X.stroke()
  X.beginPath()
  X.ellipse(x, y - s.h + 2, R1 * 0.93, R1 * e * 0.82, 0, 0, Math.PI)
  X.strokeStyle = "rgba(56,92,113,.48)"
  X.lineWidth = 1
  X.stroke()
  if (s.lip) {
    X.fillStyle = "rgba(236,249,254,.6)"
    X.beginPath()
    X.moveTo(x - R1 + 3, y - s.h + R1 * e * 0.6)
    X.quadraticCurveTo(x - R1 - 6, y - s.h + 1, x - R1 - 6, y - s.h - 3)
    X.quadraticCurveTo(x - R1 - 1, y - s.h - 2, x - R1 + 5, y - s.h - R1 * e * 0.4)
    X.fill()
  }
  if (s.foot) {
    X.fillStyle = "rgba(216,238,246,.5)"
    X.beginPath()
    X.ellipse(x, y + 3, s.foot, s.foot * 0.18, 0, 0, 7)
    X.fill()
    X.strokeStyle = "rgba(58,93,111,.85)"
    X.lineWidth = 1.5
    X.stroke()
  }
  if (s.arm || s.boy) {
    for (const k of s.boy ? [-1, 1] : [1]) {
      X.save()
      X.translate(x + k * (s.boy ? 34 : s.r(0.82)), y - s.h * (s.boy ? 0.62 : 0.82))
      X.rotate(k * (s.boy ? 0.45 : 1.45))
      X.fillStyle = "rgba(205,232,241,.28)"
      X.strokeStyle = "rgba(53,87,106,.85)"
      X.lineWidth = 1.5
      X.beginPath()
      X.roundRect(-8, s.boy ? -38 : -30, 16, s.boy ? 40 : 32, 3)
      X.fill()
      X.stroke()
      X.restore()
    }
  }
}
// porselen ve köpük kaplar: içi üstten görünür
function drawPor(v, s, x, y, lv, C, S) {
  const R = s.r(1),
    ry = R * s.el,
    yt = y - s.h,
    b = s.foamc ? [244, 246, 248] : [246, 244, 238],
    Rb = s.r(0.05)
  X.beginPath()
  X.ellipse(x, yt, R, ry, 0, 0, 7)
  X.fillStyle = vgr(X, yt - ry, yt + ry, rgb(b.map((q) => q * 0.62)), rgb(b.map((q) => q * 0.93)))
  X.fill()
  X.save()
  X.beginPath()
  X.ellipse(x, yt, R - 3, ry - 1.6, 0, 0, 7)
  X.clip()
  const cy = (l) => yt + (1 - l) * ry * 0.95,
    cr = (l) => R * (0.5 + 0.47 * l)
  if (S.g > 0) {
    const l = clamp(s.lev(Math.max(S.g * 1.6, 1.2)), 0.18, 0.9)
    const cc = S.c,
      g = X.createRadialGradient(x - R * 0.2, cy(l) - ry * 0.5, 2, x, cy(l), cr(l))
    g.addColorStop(0, rgb(cc.map((q) => Math.min(255, q * 1.15 + 12))))
    g.addColorStop(1, rgb(cc.map((q) => q * 0.66)))
    X.fillStyle = g
    X.beginPath()
    X.ellipse(x, cy(l), cr(l) * 0.86, ry * (0.4 + 0.5 * l), 0, 0, 7)
    X.fill()
    X.save()
    X.clip()
    X.globalAlpha = 0.4
    X.fillStyle = grain()
    X.fillRect(x - R, yt - ry, 2 * R, 3 * ry)
    X.globalAlpha = 1
    for (let i = 0; i < 70; i++) {
      X.fillStyle = rgb(cc.map((z) => clamp(z * (0.7 + hf(i, 3, 7) * 0.65) + 8, 0, 255)))
      X.fillRect(x + (hf(i, 1, 3) * 2 - 1) * cr(l) * 0.8, cy(l) + (hf(i, 2, 3) * 2 - 1) * ry * 0.6, 2.4, 1.8)
    }
    X.restore()
    if (v.T > 450) {
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = Math.min(1, (v.T - 450) / 400)
      X.drawImage(puff([255, 90, 20]), x - R * 1.2, yt - ry * 2, R * 2.4, ry * 4)
      X.globalAlpha = 1
      X.globalCompositeOperation = "source-over"
    }
  }
  if (lv > 0) {
    const l = clamp(lv, 0.12, 0.95),
      c = C.up || C.c
    X.fillStyle = vgr(
      X,
      cy(l) - ry,
      cy(l) + ry,
      rgb(
        c.map((q) => Math.min(255, q * 1.05 + 36)),
        Math.min(1, c[3] + 0.12),
      ),
      rgb(c, c[3]),
    )
    X.beginPath()
    X.ellipse(x, cy(l), cr(l), ry * (0.45 + 0.5 * l), 0, 0, 7)
    X.fill()
    X.fillStyle = "rgba(255,255,255,.4)"
    X.beginPath()
    X.ellipse(x - R * 0.3, cy(l) - ry * 0.3, R * 0.2, ry * 0.12, 0, 0, 7)
    X.fill()
    if (v.boil)
      for (let i = 0; i < 9; i++) {
        const q = (time * 2 + i * 0.37) % 1,
          r = 3 + q * 5
        X.globalAlpha = 1 - q
        X.drawImage(BUB, x + Math.sin(i * 7) * R * 0.6 - r, cy(l) + Math.cos(i * 5) * ry * 0.4 - r, 2 * r, 2 * r)
      }
    X.globalAlpha = 1
    for (const f of v.fall) f.t += 0.03
    v.fall = v.fall.filter((f) => f.t < f.l)
  }
  S.m.forEach(([k, m], i) => {
    const q = SP[k],
      z = clamp(Math.cbrt(m) * 46, 26, R * 1.5)
    X.drawImage(
      mspr(q.sym, q.form == "yag" || q.form == "amp" ? "gra" : q.form),
      x - z / 2 + (i - (S.m.length - 1) / 2) * 20,
      cy(0.2) - z * 0.82,
      z,
      z,
    )
  })
  X.restore()
  // dış gövde
  const g = X.createLinearGradient(x - R, 0, x + R, 0)
  ;[
    [0, 0.66],
    [0.16, 0.92],
    [0.32, 1.04],
    [0.55, 0.95],
    [0.82, 0.74],
    [1, 0.56],
  ].forEach((q) => g.addColorStop(q[0], rgb(b.map((z) => Math.min(255, z * q[1])))))
  X.fillStyle = g
  X.beginPath()
  X.ellipse(x, yt, R, ry, 0, Math.PI, 0, true)
  const n = 16
  for (let i = n; i >= 0; i--) X.lineTo(x + s.r(i / n), y - (i / n) * s.h)
  X.ellipse(x, y, Rb, Rb * 0.18, 0, 0, Math.PI)
  for (let i = 0; i <= n; i++) X.lineTo(x - s.r(i / n), y - (i / n) * s.h)
  X.closePath()
  X.fill()
  X.fillStyle = "rgba(255,255,255,.55)"
  X.beginPath()
  for (let i = 2; i <= 13; i++) {
    const t = i / 16
    X[i == 2 ? "moveTo" : "lineTo"](x - s.r(t) * 0.62, y - t * s.h + ry * t * 0.7)
  }
  for (let i = 13; i >= 2; i--) {
    const t = i / 16
    X.lineTo(x - s.r(t) * 0.48, y - t * s.h + ry * t * 0.85)
  }
  X.fill()
  X.strokeStyle = "rgba(255,255,255,.95)"
  X.lineWidth = 3
  X.beginPath()
  X.ellipse(x, yt, R - 0.5, ry, 0, 0, 7)
  X.stroke()
  X.strokeStyle = "rgba(120,116,104,.4)"
  X.lineWidth = 1
  X.beginPath()
  X.ellipse(x, yt, R - 2.6, ry - 1.4, 0, 0, 7)
  X.stroke()
  if (s.foamc) {
    X.fillStyle = "rgba(40,70,85,.75)"
    X.font = '700 11px "Geist Variable",sans-serif'
    X.textAlign = "center"
    X.fillText(v.shape == "buzluk" ? "DEWAR" : "KALORİMETRE", x, y - s.h * 0.42)
  }
  foamD(v, s, x, y, Math.max(lv, 0.5))
  if (v.shape == "havan") {
    const a = v.grind > 0 ? Math.sin(time * 14) * 14 : 0
    X.save()
    X.translate(x + 16 + a, yt + 2)
    X.rotate(0.55 + a * 0.01)
    X.fillStyle = mgr(X, -8, 8, [236, 232, 224], 0.6)
    X.beginPath()
    X.roundRect(-6, -74, 12, 76, 6)
    X.fill()
    X.beginPath()
    X.ellipse(0, 2, 11, 9, 0, 0, 7)
    X.fill()
    X.restore()
  }
}
function drawMet(v, S, s, x, y, lv) {
  let mi = 0
  const n = S.m.length
  for (const [k, m] of S.m) {
    const q = SP[k],
      co = v.coat[k],
      cf = co ? Math.min(1, co[1] * 2.5) : 0,
      alk = ["Nas", "Ks", "Lis", "Rbs", "Css"].includes(k) && v.w > 5,
      sz = clamp(Math.cbrt(m) * 17, 6, 34)
    const rb = s.r(0.12),
      px = x + (mi - (n - 1) / 2) * Math.min(24, rb * 0.9)
    mi++
    if (alk) {
      const xx = x + Math.sin(time * 2.3) * s.r(lv) * 0.55,
        yy = y - lv * s.h - 3,
        r = sz * 0.62,
        g = X.createRadialGradient(xx - r * 0.3, yy - r * 0.4, 1, xx, yy, r)
      g.addColorStop(0, "#fff")
      g.addColorStop(0.4, rgb(q.s))
      g.addColorStop(1, rgb(q.s.map((z) => z * 0.4)))
      X.fillStyle = g
      X.beginPath()
      X.arc(xx, yy, r, 0, 7)
      X.fill()
      continue
    }
    const f = q.form == "yag" || q.form == "amp" ? "gra" : q.form,
      thin = f == "tel" || f == "civ" || f == "ser",
      col = cf > 0.05 ? mixc(q.s, SP[co[0]].s, cf * 0.85).map((z) => z | 0) : null
    let z = clamp(Math.cbrt(m) * 40, 22, Math.min(rb * 2.1, 90))
    if (thin && f != "ser") {
      const H = Math.min(s.h * 0.86, lv * s.h + 24, Math.cbrt(m) * 58 + 30),
        w = f == "civ" ? 7 : 4.4,
        c1 = col || q.s
      X.save()
      X.translate(px, y - 2)
      X.rotate(0.06 * (mi % 2 ? 1 : -1))
      X.fillStyle = mgr(X, -w / 2, w / 2, c1)
      if (f == "civ") {
        X.beginPath()
        X.moveTo(-w / 2, -H)
        X.lineTo(w / 2, -H)
        X.lineTo(w / 2, -8)
        X.lineTo(0, 0)
        X.lineTo(-w / 2, -8)
        X.fill()
        X.fillStyle = mgr(X, -8, 8, c1)
        X.beginPath()
        X.roundRect(-8, -H - 5, 16, 5, 2)
        X.fill()
      } else {
        X.strokeStyle = X.fillStyle
        X.lineWidth = w
        X.lineCap = "round"
        X.beginPath()
        X.moveTo(0, -H)
        X.lineTo(0, -16)
        X.quadraticCurveTo(0, -2, 8, -6)
        X.quadraticCurveTo(14, -14, 5, -18)
        X.stroke()
      }
      if (cf > 0.05) dend(co[0], cf, H * Math.min(1, (lv * s.h) / H), w / 2, rb)
      X.restore()
    } else {
      X.drawImage(mspr(q.sym, f, col), px - z / 2, y - z * 0.93 + 4, z, z)
      if (cf > 0.05) {
        X.save()
        X.translate(px, y)
        dend(co[0], cf, z * 0.6, z * 0.3, rb)
        X.restore()
      }
    }
    if ((v.bq || 0) > 0.2 && lv > 0)
      for (let i = 0; i < 2; i++)
        addP({
          k: "",
          x: px + rnd(-sz * 0.6, sz * 0.6),
          y: y - rnd(2, z * 0.7),
          vy: -rnd(30, 70),
          r: rnd(1, 2.6),
          c: [255, 255, 255],
          a: 0.8,
          l: 3,
          top: y - lv * s.h,
          sw: rnd(1, 9),
        })
  }
}
// yüzeyde biriken metal: gümüşte dallı kristal, ötekilerde süngersi tabaka
function dend(k, cf, H, w, rb) {
  const c = SP[k].s,
    ag = k == "Ags"
  for (let i = 0; i < (ag ? 70 : 90) * cf; i++) {
    const a = hf(i, 1, 5),
      sg = i % 2 ? 1 : -1,
      y0 = -a * H - 2
    if (ag) {
      let px = sg * w,
        py = y0,
        an = (sg > 0 ? 0 : 3.14) + (hf(i, 2, 5) - 0.5) * 1.6
      const L = (6 + hf(i, 3, 5) * Math.min(20, rb * 0.45)) * cf
      X.strokeStyle = rgb(c.map((q) => clamp(q * (0.62 + hf(i, 4, 5) * 0.55), 0, 255)))
      X.lineWidth = 1.3
      X.beginPath()
      X.moveTo(px, py)
      for (let j = 0; j < 3; j++) {
        an += (hf(i, j, 6) - 0.5) * 1.1
        px += (Math.cos(an) * L) / 3
        py += (Math.sin(an) * L) / 3
        X.lineTo(px, py)
        if (j) {
          X.moveTo(px, py)
          X.lineTo(px + Math.cos(an + 1) * L * 0.25, py + Math.sin(an + 1) * L * 0.25)
          X.moveTo(px, py)
        }
      }
      X.stroke()
    } else {
      const r = 1.2 + hf(i, 3, 5) * 2.6 * cf
      X.fillStyle = rgb(c.map((q) => clamp(q * (0.5 + hf(i, 4, 5) * 0.75), 0, 255)))
      X.beginPath()
      X.arc(sg * (w * hf(i, 6, 5) + hf(i, 2, 5) * 3.4 * cf), y0, r, 0, 7)
      X.fill()
    }
  }
}
function foamD(v, s, x, y, lv) {
  if (!(v.foam > 0.02)) return
  const top = y - Math.max(lv, 0.05) * s.h,
    fh = v.foam * s.h * (v.det ? 1.4 : 0.25)
  for (let i = 0; i < 110 + v.foam * 200; i++) {
    const q = (i * 0.618) % 1,
      yy = top - q * fh,
      out = yy < y - s.h,
      r = out ? s.r(1) + (y - s.h - yy) * 0.25 : s.r(clamp((y - yy) / s.h, 0, 1)) - 3,
      px = x + Math.sin(i * 5.3 + time * 0.5) * r,
      z = 4 + (i % 5) * 2.1
    X.fillStyle = v.sp.KMnO4 ? "rgba(255,205,240,.55)" : "rgba(248,251,252,.55)"
    X.beginPath()
    X.arc(px, yy, z * 0.9, 0, 7)
    X.fill()
    X.strokeStyle = "rgba(74,116,142,.52)"
    X.lineWidth = 1.3
    X.stroke()
    X.drawImage(BUB, px - z, yy - z, 2 * z, 2 * z)
  }
}
function blackC(v, s, x, y) {
  if (!(v.sp.C > 0.01 && v.sp.SO4 > 0.01)) return
  const h = Math.min(1.5, v.sp.C * 6.2) * s.h,
    r = s.r(0.5) * 0.86
  X.fillStyle = "#1b1719"
  X.beginPath()
  X.moveTo(x - r, y - 2)
  for (let k = 0; k <= 14; k++) {
    const q = k / 14
    X.lineTo(x - r * (1 - 0.25 * q * q) + Math.sin(k * 2.3 + v.ph) * 4, y - h * q)
  }
  X.quadraticCurveTo(x, y - h - 26, x + r * 0.75, y - h)
  for (let k = 14; k >= 0; k--) {
    const q = k / 14
    X.lineTo(x + r * (1 - 0.25 * q * q) + Math.sin(k * 3.1 + v.ph) * 4, y - h * q)
  }
  X.fill()
  for (let i = 0; i < 150; i++) {
    const q = hf(i, 3, 1),
      a = hf(i, 8, 2) * 2 - 1,
      l = 30 + hf(i, 5, 1) * 46 * (1 - Math.abs(a + 0.3))
    X.fillStyle = i % 3 ? `rgb(${l | 0},${(l * 0.92) | 0},${(l * 0.9) | 0})` : "#0a0809"
    X.beginPath()
    X.arc(x + a * r * 0.82, y - 6 - q * (h - 4), 1.6 + (i % 4) * 1.3, 0, 7)
    X.fill()
  }
  if (v.sp.s_Suc > 1e-4 && Math.random() < 0.5)
    addP({
      k: "puf",
      x: x + rnd(-20, 20),
      y: y - h - 10,
      vy: -60,
      r: 16,
      gr: 30,
      c: [245, 245, 245],
      a: 0.4,
      l: 2.4,
      ly: 1,
    })
}
// ---- alev ----
const flameFlat = flame,
  duz =
    (f) =>
    (...a) => {
      const q = flame
      flame = flameFlat
      try {
        return f(...a)
      } finally {
        flame = q
      }
    }
flame = function (c, x, y, h, col, t, blue) {
  const k = 1 + 0.07 * Math.sin(t * 17) + 0.05 * Math.sin(t * 31 + 1)
  h *= k
  const sw = (Math.sin(t * 7) + Math.sin(t * 12.3 + x) * 0.6) * h * 0.035
  c.save()
  c.globalCompositeOperation = "source-over"
  const pet = (w, hh, g) => {
      c.fillStyle = g
      c.beginPath()
      c.moveTo(x - w * 0.45, y + 1)
      c.bezierCurveTo(x - w * 1.35, y - hh * 0.22, x - w * 0.75, y - hh * 0.62, x + sw, y - hh)
      c.bezierCurveTo(x + w * 0.75, y - hh * 0.62, x + w * 1.35, y - hh * 0.22, x + w * 0.45, y + 1)
      c.closePath()
      c.fill()
      c.lineWidth = 1.45
      c.strokeStyle = rgb(
        col.map((q) => q * 0.65),
        0.54,
      )
      c.stroke()
    },
    gr = (hh, ...s) => {
      const g = c.createLinearGradient(0, y, 0, y - hh)
      s.forEach((q) => g.addColorStop(q[0], rgb(q[1], q[2])))
      return g
    },
    w = h * 0.2
  if (blue) {
    const f = col[2] > 200 && col[0] < 110 ? [70, 120, 255] : col
    pet(w * 1.15, h, gr(h, [0, f, 0.55], [0.45, f, 0.6], [0.8, f, 0.3], [1, f, 0]))
    pet(w * 0.85, h * 0.82, gr(h * 0.82, [0, f, 0.4], [0.6, mixc(f, [170, 200, 255], 0.5), 0.45], [1, f, 0]))
    pet(
      w * 0.55,
      h * 0.46,
      gr(h * 0.46, [0, [60, 160, 255], 0.5], [0.75, [150, 225, 255], 0.95], [1, [200, 240, 255], 0.2]),
    )
  } else {
    pet(w * 1.35, h, gr(h, [0, [40, 70, 190], 0.5], [0.22, col, 0.5], [0.65, col, 0.7], [1, col, 0]))
    pet(
      w,
      h * 0.86,
      gr(
        h * 0.86,
        [0, [60, 80, 200], 0.25],
        [0.25, mixc(col, [255, 190, 60], 0.6), 0.8],
        [0.7, mixc(col, [255, 220, 120], 0.75), 0.85],
        [1, col, 0],
      ),
    )
    pet(
      w * 0.55,
      h * 0.6,
      gr(
        h * 0.6,
        [0, [90, 110, 230], 0.35],
        [0.35, [255, 235, 170], 0.85],
        [0.8, [255, 246, 214], 0.9],
        [1, [255, 230, 150], 0],
      ),
    )
  }
  c.restore()
}
icon = duz(icon)
// ---- parçacıklar ----
function drawP(c, ly) {
  for (const p of P) {
    if ((p.ly || 0) != ly) continue
    const f = 1 - p.t / p.l
    if (p.k == "puf") {
      c.globalAlpha = p.a * Math.min(1, p.t * 4) * f
      c.drawImage(puff(p.c), p.x - p.r, p.y - p.r, p.r * 2, p.r * 2)
      c.globalAlpha = 1
    } else if (p.k == "sp") {
      c.globalCompositeOperation = "lighter"
      c.strokeStyle = rgb(p.c, f)
      c.lineWidth = p.r * 1.3
      c.lineCap = "round"
      c.beginPath()
      c.moveTo(p.x, p.y)
      c.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035)
      c.stroke()
      c.strokeStyle = `rgba(255,255,255,${f})`
      c.lineWidth = p.r * 0.5
      c.stroke()
      c.globalCompositeOperation = "source-over"
    } else if (p.k == "tx") {
      c.font = `700 ${p.r}px "Geist Variable",sans-serif`
      c.textAlign = "center"
      c.lineWidth = 5
      c.lineJoin = "round"
      c.strokeStyle = `rgba(7,24,32,${0.8 * Math.min(1, f * 2)})`
      c.strokeText(p.s, p.x, p.y)
      c.fillStyle = rgb(p.c, Math.min(1, f * 2))
      c.fillText(p.s, p.x, p.y)
    } else if (p.top) {
      c.globalAlpha = Math.min(1, p.a * 1.2) * Math.min(1, f * 3)
      const r = p.r * 1.35
      c.drawImage(BUB, p.x - r, p.y - r, 2 * r, 2 * r)
      c.globalAlpha = 1
    } else {
      c.fillStyle = rgb(p.c, Math.min(1, p.a * f * 1.4))
      c.beginPath()
      c.arc(p.x, p.y, Math.max(0.5, p.r), 0, 7)
      c.fill()
      c.fillStyle = `rgba(255,255,255,${0.5 * f})`
      c.beginPath()
      c.arc(p.x - p.r * 0.3, p.y - p.r * 0.35, p.r * 0.3, 0, 7)
      c.fill()
    }
  }
}
function tag(s, x, y, c = "#7ff0c0") {
  const f = Math.max(17, 10.5 / SC)
  X.font = `700 ${f}px "Geist Variable",sans-serif`
  const w = X.measureText(s).width + 18,
    h = f * 1.45,
    y0 = y - 4 - f * 0.7
  X.save()
  X.fillStyle = "rgba(255,255,255,.95)"
  X.beginPath()
  X.roundRect(x - w / 2, y0, w, h, 5)
  X.fill()
  X.strokeStyle = "#91a6ae"
  X.lineWidth = 1.1
  X.stroke()
  X.fillStyle = ink(c)
  X.textAlign = "center"
  X.fillText(s, x, y + 3)
  X.restore()
}
// ---- ısıtıcılar ----
const plate = (x, y, w, h, r, a, b, cc) => {
    X.fillStyle = vgr(X, y, y + h, a, b, cc || b)
    X.beginPath()
    X.roundRect(x, y, w, h, r)
    X.fill()
  },
  lcd = (x, y, w, h, s, c = "#0b2a2a") => {
    X.fillStyle = "#0a1216"
    X.beginPath()
    X.roundRect(x - w / 2 - 2, y - h / 2 - 2, w + 4, h + 4, 4)
    X.fill()
    X.fillStyle = vgr(X, y - h / 2, y + h / 2, "#a9d6c0", "#7fb89f")
    X.beginPath()
    X.roundRect(x - w / 2, y - h / 2, w, h, 2.5)
    X.fill()
    X.fillStyle = c
    X.font = `700 ${h * 0.78}px "Geist Variable",sans-serif`
    X.textAlign = "center"
    X.fillText(s, x, y + h * 0.28)
  }
function drawH(h) {
  const x = h.x,
    t = time,
    y = BY
  shd(X, x + 8, y + 4, 104, 0.13)
  h.front = null
  if (h.id == "bunsen" || h.id == "ispirto") {
    for (const [a, b] of [
      [-60, -46],
      [60, 46],
    ]) {
      X.strokeStyle = mgr(X, x + a - 4, x + a + 4, [96, 106, 114])
      X.lineWidth = 6
      X.lineCap = "round"
      X.beginPath()
      X.moveTo(x + a, y + 2)
      X.lineTo(x + b, y - 113)
      X.stroke()
    }
    X.fillStyle = mgr(X, x - 60, x + 60, [120, 130, 138])
    X.beginPath()
    X.ellipse(x, y - 113, 58, 8, 0, 0, 7)
    X.fill()
    X.fillStyle = "#2a343a"
    X.beginPath()
    X.ellipse(x, y - 114, 49, 5.5, 0, 0, 7)
    X.fill()
    X.save()
    X.beginPath()
    X.ellipse(x, y - 117, 56, 7, 0, 0, 7)
    X.fillStyle = "rgba(190,198,202,.85)"
    X.fill()
    X.clip()
    X.strokeStyle = "rgba(70,80,86,.7)"
    X.lineWidth = 0.8
    for (let i = -60; i < 60; i += 5) {
      X.beginPath()
      X.moveTo(x + i, y - 126)
      X.lineTo(x + i + 6, y - 108)
      X.moveTo(x + i + 6, y - 126)
      X.lineTo(x + i, y - 108)
      X.stroke()
    }
    const gg = X.createRadialGradient(x, y - 117, 2, x, y - 117, 34)
    gg.addColorStop(0, h.on ? "rgba(255,110,30,.95)" : "rgba(244,240,228,.95)")
    gg.addColorStop(0.6, h.on ? "rgba(230,120,60,.6)" : "rgba(240,236,224,.9)")
    gg.addColorStop(1, "rgba(240,236,224,0)")
    X.save()
    X.translate(0, (y - 117) * 0.8)
    X.scale(1, 0.2)
    X.translate(0, 0)
    X.restore()
    X.fillStyle = gg
    X.fillRect(x - 40, y - 125, 80, 16)
    X.restore()
    if (h.id == "bunsen") {
      X.fillStyle = mgr(X, x - 32, x + 32, [86, 98, 106])
      X.beginPath()
      X.ellipse(x, y + 1, 34, 7, 0, 0, 7)
      X.fill()
      X.beginPath()
      X.moveTo(x - 30, y - 2)
      X.quadraticCurveTo(x - 10, y - 8, x - 9, y - 18)
      X.lineTo(x + 9, y - 18)
      X.quadraticCurveTo(x + 10, y - 8, x + 30, y - 2)
      X.fill()
      X.fillStyle = mgr(X, x - 7, x + 7, [214, 170, 86])
      X.fillRect(x - 7, y - 64, 14, 48)
      X.fillStyle = mgr(X, x - 9, x + 9, [180, 140, 66])
      X.fillRect(x - 9, y - 34, 18, 12)
      X.fillStyle = "#1c1710"
      X.beginPath()
      X.arc(x, y - 28, 3.4, 0, 7)
      X.fill()
      X.fillStyle = mgr(X, x - 8.5, x + 8.5, [225, 184, 102])
      X.fillRect(x - 8.5, y - 68, 17, 5)
      X.strokeStyle = "#b1552a"
      X.lineWidth = 7
      X.lineCap = "round"
      X.beginPath()
      X.moveTo(x + 8, y - 10)
      X.quadraticCurveTo(x + 50, y - 12, x + 64, y + 6)
      X.stroke()
      X.strokeStyle = "rgba(255,210,170,.4)"
      X.lineWidth = 2
      X.beginPath()
      X.moveTo(x + 8, y - 12)
      X.quadraticCurveTo(x + 50, y - 14, x + 63, y + 3)
      X.stroke()
      if (h.on) flame(X, x, y - 67, 62, h.fc || [70, 120, 255], t, 1)
    } else {
      X.fillStyle = "rgba(150,205,235,.45)"
      X.beginPath()
      X.ellipse(x, y - 18, 32, 20, 0, 0, 7)
      X.fill()
      X.fillStyle = "rgba(110,170,225,.55)"
      X.beginPath()
      X.ellipse(x, y - 12, 29, 13, 0, 0, 7)
      X.fill()
      X.strokeStyle = "rgba(240,250,255,.8)"
      X.lineWidth = 1.5
      X.beginPath()
      X.ellipse(x, y - 18, 32, 20, 0, 0, 7)
      X.stroke()
      X.fillStyle = "rgba(255,255,255,.45)"
      X.beginPath()
      X.ellipse(x - 15, y - 26, 6, 4, -0.6, 0, 7)
      X.fill()
      X.fillStyle = mgr(X, x - 10, x + 10, [196, 150, 72])
      X.fillRect(x - 10, y - 46, 20, 11)
      X.fillStyle = "#f0e8d6"
      X.fillRect(x - 3, y - 52, 6, 8)
      if (h.on) flame(X, x, y - 50, 58, h.fc || [255, 150, 50], t)
    }
    if (h.on) {
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = 0.24 + 0.04 * Math.sin(t * 20)
      X.drawImage(puff(h.fc || (h.id == "bunsen" ? [90, 130, 255] : [255, 150, 60])), x - 100, y - 170, 200, 200)
      X.restore()
    }
    if (h.fct && t > h.fct) h.fc = null
  } else if (h.id == "isitici") {
    plate(x - 80, y - 38, 160, 40, 7, "#f7fafb", "#cfd9de", "#97a6ae")
    X.fillStyle = "rgba(10,24,32,.4)"
    X.fillRect(x - 70, y - 41, 140, 4)
    X.fillStyle = h.on
      ? vgr(X, y - 52, y - 42, "#ff8a4a", "#a83410")
      : vgr(X, y - 52, y - 42, "#f3f6f7", "#a8b4ba")
    X.beginPath()
    X.ellipse(x, y - 46, 72, 8, 0, 0, 7)
    X.fill()
    X.fillStyle = h.on ? "rgba(255,120,50,.55)" : "#e9eef0"
    X.beginPath()
    X.ellipse(x, y - 49, 70, 7, 0, 0, 7)
    X.fill()
    if (h.on) {
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = 0.5
      X.drawImage(puff([255, 90, 30]), x - 95, y - 96, 190, 80)
      X.restore()
    }
    lcd(x, y - 18, 56, 17, h.on ? "300 °C" : "KAPALI")
    for (const [d, c] of [
      [-54, h.on ? "#ff6a2b" : "#4a565e"],
      [54, "#2f8fd0"],
    ]) {
      X.fillStyle = "#2b383f"
      X.beginPath()
      X.arc(x + d, y - 18, 10, 0, 7)
      X.fill()
      X.fillStyle = mgr(X, x + d - 8, x + d + 8, [150, 162, 170])
      X.beginPath()
      X.arc(x + d, y - 18, 8, 0, 7)
      X.fill()
      X.strokeStyle = c
      X.lineWidth = 2.4
      X.beginPath()
      X.moveTo(x + d, y - 18)
      X.lineTo(x + d + 5, y - 23)
      X.stroke()
    }
  } else if (h.id == "firin") {
    plate(x - 104, y - 176, 208, 178, 10, "#eef2f4", "#c4cfd5", "#8c9aa3")
    X.fillStyle = "#1a0f0b"
    X.beginPath()
    X.roundRect(x - 70, y - 138, 140, 126, 6)
    X.fill()
    const g = X.createRadialGradient(x, y - 60, 8, x, y - 60, 95)
    g.addColorStop(0, "rgba(255,190,90,.95)")
    g.addColorStop(0.5, "rgba(255,100,30,.8)")
    g.addColorStop(1, "rgba(120,24,8,.9)")
    X.fillStyle = g
    X.beginPath()
    X.roundRect(x - 64, y - 132, 128, 114, 4)
    X.fill()
    X.strokeStyle = "rgba(255,220,140,.8)"
    X.lineWidth = 3
    for (let i = 0; i < 5; i++) {
      X.beginPath()
      X.moveTo(x - 60, y - 120 + i * 18)
      X.lineTo(x - 52, y - 120 + i * 18)
      X.moveTo(x + 52, y - 120 + i * 18)
      X.lineTo(x + 60, y - 120 + i * 18)
      X.stroke()
    }
    X.fillStyle = vgr(X, y - 34, y - 18, "#d9c9b4", "#8a745c")
    X.fillRect(x - 64, y - 34, 128, 16)
    lcd(x + 36, y - 157, 74, 20, "1000 °C")
    X.fillStyle = "#38505b"
    X.font = '700 13px "Geist Variable",sans-serif'
    X.textAlign = "left"
    X.fillText("KÜL FIRINI", x - 90, y - 152)
    h.front = () => {
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = 0.3 + 0.04 * Math.sin(t * 9)
      X.drawImage(puff([255, 110, 30]), x - 100, y - 160, 200, 190)
      X.restore()
    }
  } else if (h.id == "subanyo" || h.id == "buzbanyo") {
    // Tüpün banyosu dardır, yan yana duran banyolar birbirine girmez.
    const cold = h.id == "buzbanyo",
      tube = vs().some((v) => v.on == h && v.shape == "tup"),
      b = tube ? 45 : 88
    plate(x - b - 6, y - 8, 2 * b + 12, 12, 4, "#aab7be", "#5f6f78")
    X.fillStyle = "rgba(150,205,228,.16)"
    X.fillRect(x - b, y - 74, 2 * b, 68)
    // Suyun rengi tüpün arkasında kalır, içindeki çökelek seçilir.
    if (tube) {
      X.fillStyle = cylG(x, b, cold ? [170, 220, 242] : [96, 180, 226], 0.4)
      X.fillRect(x - b + 1, y - 64, 2 * b - 2, 58)
    }
    if (!cold)
      for (let i = 0; i < 8; i++) {
        const q = (t * 0.5 + i * 0.37) % 1,
          r = 2 + (i % 3)
        X.globalAlpha = 0.8
        X.drawImage(BUB, x + ((i * 20 - 70) * b) / 88 - r, y - 10 - q * 52 - r, 2 * r, 2 * r)
      }
    X.globalAlpha = 1
    h.front = () => {
      const c = cold ? [170, 220, 242] : [96, 180, 226]
      X.fillStyle = cylG(x, b, c, tube ? 0.05 : cold ? 0.34 : 0.42)
      X.fillRect(x - b + 1, y - 64, 2 * b - 2, 58)
      X.fillStyle = "rgba(235,249,255,.45)"
      X.beginPath()
      X.ellipse(x, y - 64, b - 1, 7, 0, 0, 7)
      X.fill()
      if (cold)
        for (let i = 0; i < 13; i++) {
          const xx = x + ((i * 13 - 78) * (b - 12)) / 78,
            yy = y - 58 + Math.sin(i * 3 + t) * 2 + (i % 3) * 13
          X.save()
          X.translate(xx, yy)
          X.rotate(i * 1.3)
          X.fillStyle = "rgba(236,249,255,.62)"
          X.beginPath()
          X.roundRect(-9, -8, 18, 16, 3)
          X.fill()
          X.fillStyle = "rgba(255,255,255,.75)"
          X.fillRect(-7, -6, 8, 3)
          X.strokeStyle = "rgba(255,255,255,.7)"
          X.lineWidth = 1
          X.strokeRect(-8.5, -7.5, 17, 15)
          X.restore()
        }
      const s = { h: 78, el: 0.08, r: () => b + 1 }
      glassD(s, x, y - 4, 0.08, b + 1, b + 1, b + 1)
      lcd(tube ? x : x + 58, y + 4, 54, 15, cold ? "1 °C" : "85 °C")
    }
  } else if (h.id == "terazi") {
    plate(x - 86, y - 34, 172, 36, 8, "#fbfcfd", "#d5dde1", "#a3b0b7")
    X.strokeStyle = "rgba(200,228,238,.55)"
    X.lineWidth = 1.5
    X.fillStyle = mgr(X, x - 54, x + 54, [196, 206, 212])
    X.beginPath()
    X.ellipse(x, y - 40, 56, 7, 0, 0, 7)
    X.fill()
    X.fillStyle = "rgba(255,255,255,.5)"
    X.beginPath()
    X.ellipse(x, y - 42, 54, 6, 0, 0, 7)
    X.fill()
    X.fillStyle = "#8a979e"
    X.fillRect(x - 8, y - 38, 16, 5)
    const vv = vs().find((v) => v.on == h)
    lcd(x, y - 15, 86, 20, (vv ? vv.mass() : 0).toFixed(2).replace(".", ",") + " g")
  } else if (h.id == "tupluk") {
    X.fillStyle = vgr(X, y - 10, y + 4, "#c99560", "#7a4d24")
    X.beginPath()
    X.roundRect(x - 98, y - 9, 196, 12, 3)
    X.fill()
    X.fillStyle = mgr(X, x - 98, x - 88, [176, 124, 72])
    X.fillRect(x - 98, y - 82, 10, 74)
    X.fillStyle = mgr(X, x + 88, x + 98, [176, 124, 72])
    X.fillRect(x + 88, y - 82, 10, 74)
    h.front = () => {
      X.fillStyle = vgr(X, y - 86, y - 72, "#d8a66f", "#8f5f31")
      X.beginPath()
      X.roundRect(x - 98, y - 86, 196, 14, 3)
      X.fill()
    }
  }
}
// ---- şişeler ----
const HZP = {
  aşındırıcı: 0,
  alevlenir: 1,
  zehirli: 2,
  oksitleyici: 3,
  "tahriş edici": 4,
  zararlı: 4,
  "çevreye zararlı": 5,
}
function ghsK(c, x, y, r, k) {
  c.save()
  c.translate(x, y)
  c.rotate(0.785)
  c.fillStyle = "#fff"
  c.fillRect(-r, -r, 2 * r, 2 * r)
  c.strokeStyle = "#e01f26"
  c.lineWidth = r * 0.28
  c.strokeRect(-r, -r, 2 * r, 2 * r)
  c.restore()
  c.save()
  c.translate(x, y)
  c.scale(r / 10, r / 10)
  c.fillStyle = c.strokeStyle = "#111"
  c.lineWidth = 2
  if (k == 1 || k == 3) {
    c.beginPath()
    c.moveTo(0, -8)
    c.bezierCurveTo(6, -2, 6, 4, 0, 6)
    c.bezierCurveTo(-6, 4, -5, -1, 0, -8)
    c.fill()
    if (k == 3) {
      c.beginPath()
      c.arc(0, 3, 4, 0, 7)
      c.stroke()
    }
  } else if (k == 0) {
    c.fillRect(-6, 4, 12, 2)
    c.fillRect(-7, -5, 6, 2.4)
    c.fillRect(1, -5, 6, 2.4)
    c.fillRect(-4, -1, 1.6, 3)
    c.fillRect(3, -1, 1.6, 3)
  } else if (k == 2) {
    c.beginPath()
    c.arc(0, -2, 4.6, 0, 7)
    c.fill()
    c.fillRect(-2.4, 1, 4.8, 3)
    c.beginPath()
    c.moveTo(-6, 6)
    c.lineTo(6, 3)
    c.moveTo(-6, 3)
    c.lineTo(6, 6)
    c.stroke()
  } else {
    c.fillRect(-1.5, -7, 3, 8.5)
    c.fillRect(-1.5, 3.4, 3, 3)
  }
  c.restore()
}
let acik_ = 0
bottle = function (c, id, x, y, s) {
  const q = CH[id],
    col = chemCol(id)
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.lineJoin = "round"
  if (q.t == "g") {
    const cc = {
      CO2: [96, 108, 116],
      O2: [238, 240, 242],
      N2: [40, 44, 48],
      H2: [196, 40, 34],
      NH3g: [222, 180, 40],
    }[id] || [90, 100, 110]
    c.fillStyle = mgr(c, -21, 21, cc, 0.85)
    c.beginPath()
    c.moveTo(-21, 0)
    c.lineTo(-21, -70)
    c.quadraticCurveTo(-21, -90, -7, -92)
    c.lineTo(7, -92)
    c.quadraticCurveTo(21, -90, 21, -70)
    c.lineTo(21, 0)
    c.closePath()
    c.fill()
    c.fillStyle = mgr(c, -8, 8, [206, 166, 84])
    c.fillRect(-6, -104, 12, 13)
    c.fillStyle = mgr(c, -13, 13, [70, 80, 88])
    c.beginPath()
    c.roundRect(-13, -110, 26, 7, 3)
    c.fill()
    c.fillStyle = "#fff"
    c.fillRect(-18, -60, 36, 24)
    c.fillStyle = "#07222c"
    c.font = '700 15px "Geist Variable",sans-serif'
    c.textAlign = "center"
    c.fillText(q.f, 0, -43, 34)
    c.restore()
    return
  }
  if (q.t == "m") {
    metalPic(c, q.met || "Fe", 0, -4, 86)
    c.fillStyle = "#fff"
    c.beginPath()
    c.roundRect(-19, -11, 38, 17, 3)
    c.fill()
    c.strokeStyle = "#b9c6cc"
    c.lineWidth = 1
    c.stroke()
    c.fillStyle = "#07222c"
    c.font = '700 13px "Geist Variable",sans-serif'
    c.textAlign = "center"
    c.fillText(q.f, 0, 2.5)
    c.restore()
    return
  }
  const solid = q.t == "s",
    ind = q.t == "i",
    amb = ["AgNO3", "KIa", "I2w", "Br2w", "Cl2w", "KMnO4a", "H2O2", "HNO3c", "Lumc", "I2k", "sKI"].includes(id),
    plas = ["NaOH", "KOH", "NaClO", "H2O", "Det", "sNaOH", "sKOH"].includes(id),
    w = ind ? 17 : 30,
    h = ind ? 46 : 62,
    nk = ind ? 6 : solid ? 21 : 11,
    sh = ind ? 8 : 12,
    tp = -h - sh
  const pth = () => {
    c.beginPath()
    c.moveTo(-w, -5)
    c.quadraticCurveTo(-w, 0, -w + 5, 0)
    c.lineTo(w - 5, 0)
    c.quadraticCurveTo(w, 0, w, -5)
    c.lineTo(w, -h + 3)
    c.quadraticCurveTo(w, -h - sh * 0.6, nk, tp)
    c.lineTo(nk, tp - 6)
    c.lineTo(-nk, tp - 6)
    c.lineTo(-nk, tp)
    c.quadraticCurveTo(-w, -h - sh * 0.6, -w, -h + 3)
    c.closePath()
  }
  pth()
  c.fillStyle = amb ? "rgba(120,58,14,.82)" : plas ? "rgba(244,247,248,.95)" : "rgba(214,236,244,.32)"
  c.fill()
  c.save()
  c.clip()
  if (!plas) {
    const lt = -h * 0.86
    c.globalAlpha = amb ? 0.4 : 1
    const cc = col.slice(0, 3),
      al = solid ? 1 : Math.max(0.42, col[3])
    const g = c.createLinearGradient(-w, 0, w, 0)
    ;[
      [0, 0.62],
      [0.25, 1.04],
      [0.55, 1],
      [1, 0.6],
    ].forEach((p) =>
      g.addColorStop(
        p[0],
        rgb(
          cc.map((v) => Math.min(255, v * p[1])),
          al,
        ),
      ),
    )
    c.fillStyle = g
    c.fillRect(-w, lt, 2 * w, -lt)
    if (solid) {
      for (let i = 0; i < 170; i++) {
        c.fillStyle = rgb(cc.map((v) => clamp(v * (0.7 + hf(i, 2, 3) * 0.6) + 6, 0, 255)))
        c.fillRect((hf(i, 1, 3) * 2 - 1) * w, lt + hf(i, 4, 3) * -lt, 2.1, 1.8)
      }
    }
    c.fillStyle = "rgba(255,255,255,.4)"
    c.fillRect(-w, lt - 1, 2 * w, 1.6)
    c.globalAlpha = 1
  }
  const g = c.createLinearGradient(-w, 0, w, 0)
  ;(plas
    ? [
        [0, 0.0],
        [0.2, 0.0],
        [1, 0.0],
      ]
    : [
        [0, 0.5],
        [0.07, 0.06],
        [0.13, 0.55],
        [0.23, 0.08],
        [0.75, 0.02],
        [0.9, 0.3],
        [1, 0.45],
      ]
  ).forEach((p) => g.addColorStop(p[0], `rgba(255,255,255,${p[1] * (amb ? 0.6 : 1)})`))
  c.fillStyle = g
  c.fillRect(-w, tp - 8, 2 * w, h + sh + 8)
  if (plas) {
    const g2 = c.createLinearGradient(-w, 0, w, 0)
    g2.addColorStop(0, "rgba(90,110,120,.45)")
    g2.addColorStop(0.3, "rgba(255,255,255,0)")
    g2.addColorStop(1, "rgba(90,110,120,.5)")
    c.fillStyle = g2
    c.fillRect(-w, tp - 8, 2 * w, h + sh + 8)
  }
  c.restore()
  pth()
  c.strokeStyle = amb ? "rgba(60,24,4,.8)" : "rgba(53,87,106,.85)"
  c.lineWidth = 1.3
  c.stroke()
  const cap =
    q.t == "o"
      ? [196, 52, 40]
      : q.t == "a"
        ? [28, 92, 140]
        : solid
          ? [40, 44, 50]
          : ind
            ? [30, 34, 40]
            : [236, 240, 242]
  if (acik_) {
  } else if (ind) {
    c.fillStyle = mgr(c, -6, 6, [178, 58, 44], 0.7)
    c.beginPath()
    c.ellipse(0, tp - 20, 6, 10, 0, 0, 7)
    c.fill()
    c.fillStyle = mgr(c, -8, 8, cap, 0.8)
    c.fillRect(-8, tp - 12, 16, 8)
  } else {
    const cw = nk + 4
    c.fillStyle = mgr(c, -cw, cw, cap, 0.75)
    c.beginPath()
    c.roundRect(-cw, tp - 17, 2 * cw, 14, 3)
    c.fill()
    c.strokeStyle = "rgba(0,0,0,.22)"
    c.lineWidth = 0.8
    for (let i = -cw + 3; i < cw; i += 3) {
      c.beginPath()
      c.moveTo(i, tp - 15)
      c.lineTo(i, tp - 5)
      c.stroke()
    }
  }
  const ly = ind ? -h * 0.74 : -h * 0.8,
    lh = ind ? h * 0.5 : h * 0.6
  c.fillStyle = "#fdfdfb"
  c.fillRect(-w + 1.5, ly, 2 * w - 3, lh)
  c.fillStyle = rgb(cap)
  c.fillRect(-w + 1.5, ly, 2 * w - 3, ind ? 2.4 : 3.4)
  const lg = c.createLinearGradient(-w, 0, w, 0)
  lg.addColorStop(0, "rgba(20,40,50,.32)")
  lg.addColorStop(0.28, "rgba(255,255,255,0)")
  lg.addColorStop(1, "rgba(20,40,50,.34)")
  c.fillStyle = "#07222c"
  let f = 13.5
  c.textAlign = "center"
  c.font = `700 ${f}px "Geist Variable",sans-serif`
  const tw = c.measureText(q.f).width
  if (tw > 2 * w - 7) {
    f = Math.max(7, (f * (2 * w - 7)) / tw)
    c.font = `700 ${f}px "Geist Variable",sans-serif`
  }
  c.fillText(q.f, 0, ly + lh * (ind ? 0.72 : 0.46), 2 * w - 5)
  if (!ind) {
    const M = q.t == "a" ? String(q.p.M).replace(".", ",") + " M" : ""
    c.font = '600 8.5px "Geist Variable",sans-serif'
    const hz = HZP[(q.h || "").split(",")[0].trim()]
    if (hz != null) {
      ghsK(c, M ? 14 : 0, ly + lh * 0.77, 5, hz)
      if (M) c.fillText(M, -9, ly + lh * 0.86)
    } else if (M) c.fillText(M, 0, ly + lh * 0.84)
  }
  c.fillStyle = lg
  c.fillRect(-w + 1.5, ly, 2 * w - 3, lh)
  c.restore()
}
function drawB(b) {
  const x = b.x,
    y = b.y
  X.save()
  if (b.tilt) {
    X.translate(x, y - 50)
    X.rotate(b.tilt)
    X.translate(-x, -y + 50)
  } else shd(X, x + 6, y + 3, 46, 0.16)
  acik_ = Math.abs(b.tilt || 0) > 0.35
  bottle(X, b.id, x, y, 1)
  acik_ = 0
  X.restore()
}
// ---- sahne ----
let KAL = 0,
  fO = 16,
  fN = 0
const kalite = (ms) => {
  fO += (ms - fO) * 0.06
  if (++fN > 70 && fO > 30 && KAL < 2) {
    KAL++
    fN = 0
    fO = 16
    if (KAL == 2) size()
  }
}
let dark_ = 0
const NMS = (v) => {
  if (v.name && v !== drag?.it) {
    const y = BY + 30
    X.beginPath()
    X.arc(v.x, y, 12, 0, 7)
    X.fillStyle = sel === v ? "#d9f7e6" : "#fff"
    X.fill()
    X.strokeStyle = sel === v ? "#228454" : "#879ba6"
    X.lineWidth = 1.3
    X.stroke()
    X.fillStyle = "#203e4e"
    X.font = '650 14px "Geist Variable",sans-serif'
    X.textAlign = "center"
    X.fillText(v.name, v.x, y + 5)
  }
}
const strm = (x, y0, y1, c, w) => {
  const h = y1 - y0
  if (h <= 0) return
  const g = X.createLinearGradient(x - w, 0, x + w, 0),
    a = Math.max(0.5, c[3] ?? 0.8)
  g.addColorStop(
    0,
    rgb(
      c.map((q) => q * 0.7),
      a,
    ),
  )
  g.addColorStop(
    0.35,
    rgb(
      c.map((q) => Math.min(255, q + 70)),
      a,
    ),
  )
  g.addColorStop(
    1,
    rgb(
      c.map((q) => q * 0.75),
      a,
    ),
  )
  X.fillStyle = g
  X.beginPath()
  for (let i = 0; i <= 12; i++) {
    const q = i / 12,
      ww = w * (1.15 - 0.45 * q) * (1 + 0.13 * Math.sin(q * 9 - time * 22))
    X[i ? "lineTo" : "moveTo"](x - ww / 2 + Math.sin(q * 5 - time * 9) * 0.8, y0 + h * q)
  }
  for (let i = 12; i >= 0; i--) {
    const q = i / 12,
      ww = w * (1.15 - 0.45 * q) * (1 + 0.13 * Math.sin(q * 9 - time * 22))
    X.lineTo(x + ww / 2 + Math.sin(q * 5 - time * 9) * 0.8, y0 + h * q)
  }
  X.fill()
}
function drawBench(dt) {
  X.save()
  X.translate(-PX, 0)
  for (const h of items) if (h.k == "h") drawH(h)
  const L = vs().sort((a, b) => (a === drag?.it) - (b === drag?.it))
  for (const v of L) {
    drawV(v)
    if (v.streamT > time) strm(v.x, topY(v) - (v.pr.huni ? 80 : 36), v.s.por ? topY(v) + 4 : surf(v), v.streamC, 6)
    drawPr(v)
    if (v.rod > time) {
      const a = Math.sin(time * 11) * v.s.r(0.5) * 0.45,
        xx = v.x + 22 + a * 0.3,
        y0 = topY(v) - 62,
        x1 = v.x + a,
        y1 = baseY(v) - 10
      X.strokeStyle = "rgba(18,44,54,.3)"
      X.lineWidth = 7.5
      X.lineCap = "round"
      X.beginPath()
      X.moveTo(xx, y0)
      X.lineTo(x1, y1)
      X.stroke()
      X.strokeStyle = "rgba(214,240,248,.72)"
      X.lineWidth = 5.5
      X.stroke()
      X.strokeStyle = "rgba(255,255,255,.95)"
      X.lineWidth = 1.6
      X.beginPath()
      X.moveTo(xx - 1.4, y0)
      X.lineTo(x1 - 1.4, y1)
      X.stroke()
    }
    if (v.paper && v.paper.t > time) {
      const px = v.x - v.s.r(1) - 36
      X.fillStyle = "rgba(8,20,26,.25)"
      X.fillRect(px + 2, topY(v) - 20, 14, 56)
      X.fillStyle = "#f6f1e2"
      X.fillRect(px, topY(v) - 22, 14, 56)
      X.fillStyle = rgb(v.paper.c)
      X.fillRect(px, topY(v) + 2, 14, 32)
    }
    if (v.fire) {
      const c = { MeOH: [80, 130, 255], EtOH: [110, 140, 255], Hex: [255, 160, 40], Hexe: [255, 140, 30] }[
          v.fire
        ] || [255, 160, 50],
        w = v.s.r(1),
        bl = v.fire == "MeOH"
      for (let i = -2; i < 3; i++)
        flame(
          X,
          v.x + i * w * 0.3,
          topY(v) + (v.s.por ? 0 : 6),
          (v.fire == "Hex" || v.fire == "Hexe" ? 88 : 66) - i * i * 8,
          c,
          time + i * 3.7,
          bl,
        )
      if (v.fire == "EtOH") flame(X, v.x + 4, topY(v) - 12, 46, [255, 150, 60], time * 1.1)
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = 0.4
      X.drawImage(puff(c), v.x - 130, topY(v) - 150, 260, 240)
      X.restore()
      if ((v.fire == "Hex" || v.fire == "Hexe") && Math.random() < 0.35)
        addP({
          k: "puf",
          x: v.x + rnd(-10, 10),
          y: topY(v) - 70,
          vy: -70,
          r: 9,
          gr: 26,
          c: [30, 28, 28],
          a: 0.4,
          l: 2,
          ly: 1,
        })
    }
    if (v.uv > 0) {
      const ty = topY(v) - 54
      X.fillStyle = vgr(X, ty - 14, ty + 6, "#4a5a63", "#1a262d")
      X.beginPath()
      X.roundRect(v.x - 58, ty - 14, 116, 20, 5)
      X.fill()
      X.fillStyle = "#b48cff"
      X.fillRect(v.x - 50, ty + 4, 100, 3)
      X.save()
      X.globalCompositeOperation = "lighter"
      X.fillStyle = vgr(X, ty + 6, v.y, "rgba(130,80,255,.42)", "rgba(110,60,255,.04)")
      X.beginPath()
      X.moveTo(v.x - 50, ty + 7)
      X.lineTo(v.x + 50, ty + 7)
      X.lineTo(v.x + 80, v.y)
      X.lineTo(v.x - 80, v.y)
      X.fill()
      X.restore()
    }
    if (v.flash > 0) {
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = Math.min(1, v.flash)
      X.drawImage(puff([255, 255, 255]), v.x - 330, baseY(v) - 350, 660, 660)
      X.drawImage(puff([255, 255, 255]), v.x - 60, baseY(v) - 90, 120, 120)
      X.restore()
    }
    if (v.sp.CO2k > 1e-3 && v.w > 1 && Math.random() < 0.8) {
      const r1 = v.s.r(1)
      for (const k of [-1, 1])
        addP({
          k: "puf",
          x: v.x + rnd(-0.8, 0.8) * r1,
          y: topY(v) + rnd(-6, 6),
          vx: k * rnd(14, 40),
          vy: rnd(6, 40),
          g: 26,
          r: 13,
          gr: 20,
          c: [244, 248, 250],
          a: 0.42,
          l: 2.8,
          ly: 1,
        })
    }
  }
  for (const h of items) if (h.k == "h" && h.front) h.front()
  drawP(X, 0)
  X.restore()
  X.save()
  X.translate(-PX, 0)
  for (const v of vs()) NMS(v)
  for (const b of items) if (b.k == "b") drawB(b)
  for (const i of items) if (i.k == "t") icon(X, i.id, i.x - 46, i.y - 92, 92)
  drawP(X, 1)
  dark_ += ((safe.isikk ? 1 : 0) - dark_) * Math.min(1, dt * 4)
  if (dark_ > 0.02) {
    X.fillStyle = `rgba(2,6,12,${0.86 * dark_})`
    X.fillRect(PX - 60, 0, W + 120, HH)
  }
  for (const v of vs())
    if (v.glow > 0.03) {
      const yy = baseY(v) - v.s.lev(v.vol()) * v.s.h * 0.5,
        r = v.s.h * 1.5
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = v.glow * (0.45 + 0.5 * dark_)
      X.drawImage(puff(v.glowC), v.x - r, yy - r, 2 * r, 2 * r)
      if (dark_ > 0.3) {
        pathOf(v.s, v.x, baseY(v), 0, v.s.lev(v.vol()), 2)
        X.globalAlpha = v.glow * 0.9
        X.fillStyle = rgb(v.glowC)
        X.fill()
        X.fillStyle = "rgba(255,255,255,.35)"
        X.fill()
      }
      X.restore()
    }
  X.restore()
  X.save()
  X.translate(-PX, 0)
  if (microOn && sel && items.includes(sel)) micro(sel)
  X.restore()
  if (safe.ceker) {
    X.fillStyle = "rgba(200,235,245,.05)"
    X.fillRect(0, YT, W, BY - 30 - YT)
    X.fillStyle = vgr(X, YT, YT + 16, "#dfe7eb", "#7a8991")
    X.fillRect(0, YT, W, 14)
    X.fillStyle = "rgba(255,255,255,.18)"
    X.beginPath()
    X.moveTo(W * 0.08, YT + 14)
    X.lineTo(W * 0.2, YT + 14)
    X.lineTo(W * 0.08, BY - 30)
    X.lineTo(-W * 0.04, BY - 30)
    X.fill()
    X.strokeStyle = "rgba(255,255,255,.3)"
    X.lineWidth = 2
    for (let i = 0; i < 6; i++) {
      const x = ((i + 0.5) * W) / 6,
        q = (time * 60 + i * 30) % 60
      X.beginPath()
      X.moveTo(x - 6, YT + 58 - q * 0.5)
      X.lineTo(x, YT + 48 - q * 0.5)
      X.lineTo(x + 6, YT + 58 - q * 0.5)
      X.stroke()
    }
  }
}
// ---- sürekli sesler: dökme, kaynama, bek, köpürme ----
const AMB = {
  n: null,
  go() {
    const c = SND.on && SND.c
    if (!c) return
    if (!this.n) {
      const L = c.sampleRate * 2,
        b = c.createBuffer(1, L, c.sampleRate),
        a = b.getChannelData(0)
      for (let i = 0; i < L; i++) a[i] = Math.random() * 2 - 1
      this.n = {}
      for (const [k, t, f, q] of [
        ["dok", "bandpass", 900, 2.2],
        ["kay", "lowpass", 260, 1],
        ["bek", "bandpass", 1500, 0.5],
        ["fis", "highpass", 4200, 0.6],
      ]) {
        const s = c.createBufferSource(),
          fl = c.createBiquadFilter(),
          g = c.createGain()
        s.buffer = b
        s.loop = true
        fl.type = t
        fl.frequency.value = f
        fl.Q.value = q
        g.gain.value = 0
        s.connect(fl).connect(g).connect(c.destination)
        s.start()
        this.n[k] = [g, fl]
      }
    }
    const V = mode == "bench" ? vs() : [],
      T = {
        dok: V.some((v) => v.streamT > time) ? 0.22 : 0,
        kay: V.some((v) => v.boil) ? 0.38 : 0,
        bek: items.some((i) => i.k == "h" && i.on && i.id == "bunsen") || V.some((v) => v.fire) ? 0.035 : 0,
        fis: Math.min(0.07, V.reduce((a, v) => a + (v.bq || 0), 0) * 0.006),
      }
    for (const k in T) {
      const [g, f] = this.n[k]
      g.gain.setTargetAtTime(SND.on ? T[k] : 0, c.currentTime, 0.08)
      if (k == "dok") f.frequency.setTargetAtTime(700 + Math.random() * 900, c.currentTime, 0.04)
      if (k == "kay") f.frequency.setTargetAtTime(180 + Math.random() * 220, c.currentTime, 0.05)
    }
  },
}

// Deney istasyonları: her biri {n,g,ui,init,draw,info,tap}
const ST = {}
const N1 = (x, d = 1) => (x == null || isNaN(x) ? "—" : (+x).toFixed(d).replace(".", ","))
const cxx = () => W / 2
function txt(s, x, y, z = 16, c = "#fff", al = "center", w = 600, maxWidth = W) {
  if (z >= 12) z = Math.max(z, 9.5 / SC)
  X.font = `${w} ${z}px "Geist Variable",sans-serif`
  X.textAlign = al
  X.save()
  X.fillStyle = ink(c)
  X.strokeStyle = "rgba(255,255,255,.93)"
  X.lineJoin = "round"
  X.lineWidth = Math.max(2.5, z * 0.19)
  X.strokeText(s, x, y, maxWidth)
  X.fillText(s, x, y, maxWidth)
  X.restore()
}
function box(x, y, w, h, r, c, st, lw) {
  X.beginPath()
  X.roundRect(x, y, w, h, r)
  if (c) {
    X.fillStyle = c
    X.fill()
  }
  if (st === GL && w > 14 && h > 14) {
    const g = X.createLinearGradient(x, 0, x + w, 0)
    ;[
      [0, 0.32],
      [0.035, 0.06],
      [0.09, 0.34],
      [0.17, 0.05],
      [0.8, 0.01],
      [0.91, 0.2],
      [0.96, 0.05],
      [1, 0.32],
    ].forEach((q) => g.addColorStop(q[0], `rgba(235,249,255,${q[1]})`))
    X.fillStyle = g
    X.fill()
    X.strokeStyle = "rgba(74,109,127,.15)"
    X.lineWidth = (lw || 2) + 2
    X.stroke()
  }
  if (st) {
    X.strokeStyle = st
    X.lineWidth = lw || 2
    X.stroke()
  }
}
const BLS = {}
const ball = (x, y, r, c) => {
  const k = typeof c == "string" ? c : rgb(c.map((q, i) => (i < 3 ? (q >> 3) << 3 : q)))
  let o = BLS[k]
  if (!o) {
    o = BLS[k] = cnv(64, 64)
    const g = o.getContext("2d")
    g.fillStyle = k
    g.beginPath()
    g.arc(32, 32, 30, 0, 7)
    g.fill()
    g.strokeStyle = "rgba(33,54,64,.65)"
    g.lineWidth = 2
    g.stroke()
    g.globalCompositeOperation = "source-atop"
    let q = g.createRadialGradient(26, 24, 4, 32, 32, 31)
    q.addColorStop(0, "rgba(255,255,255,.18)")
    q.addColorStop(0.45, "rgba(0,0,0,0)")
    q.addColorStop(1, "rgba(0,10,20,.30)")
    g.fillStyle = q
    g.fillRect(0, 0, 64, 64)
    q = g.createRadialGradient(22, 19, 0, 22, 19, 12)
    q.addColorStop(0, "rgba(255,255,255,.95)")
    q.addColorStop(1, "rgba(255,255,255,0)")
    g.fillStyle = q
    g.fillRect(0, 0, 64, 64)
  }
  const z = (r * 64) / 60
  X.drawImage(o, x - z, y - z, 2 * z, 2 * z)
}
const GL = "#587785",
  liq = (x, y, w, h, c) => {
    const e = Math.max(2, Math.min(9, w * 0.06))
    X.fillStyle = cylG(x + w / 2, w / 2, c.slice(0, 3), c[3] ?? 0.8)
    X.fillRect(x, y, w, h)
    X.fillStyle = rgb(
      c.slice(0, 3).map((q) => Math.min(255, q * 1.05 + 44)),
      Math.min(0.95, (c[3] ?? 0.8) + 0.12),
    )
    X.beginPath()
    X.ellipse(x + w / 2, y, w / 2, e, 0, 0, 7)
    X.fill()
    X.strokeStyle = "rgba(50,83,104,.55)"
    X.lineWidth = 1.1
    X.beginPath()
    X.ellipse(x + w / 2, y, w / 2, e, 0, 0, 3.14)
    X.stroke()
  }
const line = (a, c, w) => {
  X.strokeStyle = c
  X.lineWidth = w
  X.lineCap = "round"
  X.lineJoin = "round"
  X.beginPath()
  a.forEach((p, i) => (i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])))
  X.stroke()
}
function plot(x, y, w, h, pts, o = {}) {
  box(x, y, w, h, 8, "#f7fafb", "#b4c4cb", 1.2)
  const X0 = o.x0 ?? 0,
    X1 = o.x1 ?? 1,
    Y0 = o.y0 ?? 0,
    Y1 = o.y1 ?? 1,
    mx = (v) => x + 34 + ((w - 46) * (v - X0)) / (X1 - X0),
    my = (v) => y + h - 24 - ((h - 40) * (v - Y0)) / (Y1 - Y0)
  line(
    [
      [x + 34, y + 12],
      [x + 34, y + h - 24],
      [x + w - 10, y + h - 24],
    ],
    "#496779",
    1.5,
  )
  txt(o.xl || "", x + w / 2, y + h - 7, 12, "#cfeaf4")
  X.save()
  X.translate(x + 13, y + h / 2)
  X.rotate(-1.57)
  txt(o.yl || "", 0, 0, 12, "#cfeaf4")
  X.restore()
  txt(N1(Y1, o.d ?? 0), x + 30, y + 18, 11, "#cfeaf4", "right")
  txt(N1(X1, o.dx ?? 0), x + w - 10, y + h - 10, 11, "#cfeaf4", "right")
  X.save()
  X.beginPath()
  X.rect(x + 34, y + 8, w - 40, h - 32)
  X.clip()
  for (const s of Array.isArray(pts[0]?.[0]) ? pts.map((p, i) => [p, (o.cs || [])[i]]) : [[pts, o.c]])
    if (s[0].length)
      line(
        s[0].map((p) => [mx(p[0]), my(p[1])]),
        s[1] || "#ae542d",
        2.6,
      )
  if (o.dot) {
    ball(mx(o.dot[0]), my(o.dot[1]), 6, "#ff6a2b")
  }
  X.restore()
}
const anti = (A, B, C) => (T) => 10 ** (A - B / (C + T)),
  PV = {
    su: anti(8.07131, 1730.63, 233.426),
    etanol: anti(8.20417, 1642.89, 230.3),
    aseton: anti(7.02447, 1161, 224),
    dietileter: anti(6.92032, 1064.07, 228.8),
  }
ST.gaz = {
  n: "Gaz yasaları pistonu",
  g: "10",
  ui: [
    [
      "c",
      "m",
      "Piston",
      [
        ["p", "Serbest (P sabit)"],
        ["v", "Kilitli (V sabit)"],
      ],
    ],
    ["s", "T", "Sıcaklık", 100, 600, 5, "K"],
    ["s", "n", "Gaz miktarı", 0.2, 2, 0.1, "mol"],
    ["s", "P", "Dış basınç", 0.5, 4, 0.1, "atm"],
  ],
  init: () => ({ m: "p", T: 300, n: 1, P: 1, V: 24.6, q: [], pts: [] }),
  draw(s, dt, c) {
    const R = 0.08206
    if (s.m == "p") s.V = (s.n * R * s.T) / s.P
    s.Pi = (s.n * R * s.T) / s.V
    const maxV = Math.max(100, Math.ceil(s.V / 50) * 50)
    const maxP = Math.max(6, Math.ceil(s.Pi))
    const x = c - 120,
      w = 240,
      h = Math.max(20, (s.V * 370) / maxV),
      y = BY - 30
    box(x - 12, y - 392, w + 24, 402, 10, "rgba(225,247,255,.12)", GL, 4)
    X.fillStyle = "rgba(120,210,240,.18)"
    X.fillRect(x - 8, y - h, w + 16, h)
    const m = Math.round(s.n * 34)
    while (s.q.length < m) s.q.push({ x: rnd(8, w - 8), y: rnd(6, h), a: rnd(0, 6.28) })
    s.q.length = m
    const v = Math.sqrt(s.T / 300) * 230
    for (const p of s.q) {
      p.x += Math.cos(p.a) * v * dt
      p.y += Math.sin(p.a) * v * dt
      if (p.x < 8 || p.x > w - 8) {
        p.a = Math.PI - p.a
        p.x = clamp(p.x, 8, w - 8)
        if (Math.random() < 0.3)
          addP({ k: "", x: x + (p.x < 20 ? -6 : w + 6), y: y - p.y, r: 9, a: 0.5, c: [255, 220, 120], l: 0.2 })
      }
      if (p.y < 8 || p.y > h - 9) {
        p.a = -p.a
        p.y = clamp(p.y, 8, Math.max(8, h - 9))
      }
      ball(x + p.x, y - p.y, 6.5, mixc([60, 150, 255], [255, 80, 40], clamp((s.T - 100) / 500, 0, 1)))
    }
    box(x - 9, y - h - 22, w + 18, 22, 4, "#9fb0b9")
    X.fillStyle = "#c9d4da"
    X.fillRect(c - 8, y - 430, 16, 430 - h - 22 + 8)
    box(c - 70, y - 444, 140, 16, 5, "#5b6b75")
    if (s.m == "p")
      for (let i = 0; i < Math.round(s.P * 2); i++)
        box(c - 34, y - 462 - i * 17, 68, 16, 4, i % 2 ? "#d99a3a" : "#f2b632")
    else for (const k of [-1, 1]) box(c + k * 138 - 12, y - h - 26, 24, 30, 4, "#ff6a2b")
    const hot = clamp((s.T - 300) / 300, -1, 1)
    if (hot > 0.03) for (const k of [-60, 0, 60]) flame(X, c + k, BY + 8, 34 * hot + 12, [255, 140, 40], time + k)
    tag("P = " + N1(s.Pi, 2) + " atm", c - W * 0.31, 300, "#ffd24a")
    tag("V = " + N1(s.V) + " L", c - W * 0.31, 332)
    tag("T = " + s.T + " K", c - W * 0.31, 364, "#ff9d7a")
    tag("n = " + N1(s.n) + " mol", c - W * 0.31, 396, "#9fd8ff")
    const L = []
    for (let V = 0.25; V <= maxV; V += 0.25) L.push([V, (s.n * R * s.T) / V])
    plot(c + W * 0.24 - 20, 250, Math.min(210, W * 0.26 + 14), 190, L, {
      x1: maxV,
      y1: maxP,
      xl: "V (L)",
      yl: "P (atm)",
      dot: [s.V, s.Pi],
    })
  },
  info: (s) => [
    ["Hacim", N1(s.V, 2) + " L"],
    ["İç basınç", N1(s.Pi, 2) + " atm"],
    ["Basınç × hacim / (n × T)", N1((s.Pi * s.V) / s.n / s.T, 4) + " L·atm/(mol·K)"],
    [
      "Yorum",
      s.m == "p"
        ? "Basınç sabitken hacim, sıcaklık ve mol sayısıyla doğru orantılı artar."
        : "Hacim sabitken basınç, sıcaklık ve mol sayısıyla doğru orantılı artar.",
    ],
  ],
}
ST.difuz = {
  n: "Gazların yayılması: NH₃ ve HX",
  g: "10",
  ui: [
    [
      "c",
      "a",
      "Sol pamuk",
      [
        ["17", "NH₃ (17 g/mol)"],
        ["31", "CH₃NH₂ (31 g/mol)"],
      ],
    ],
    [
      "c",
      "b",
      "Sağ pamuk",
      [
        ["36.5", "HCl (36,5 g/mol)"],
        ["81", "HBr (81 g/mol)"],
      ],
    ],
    ["b", "go", "Tıpaları tak ve başlat"],
  ],
  init: () => ({ a: "17", b: "36.5", t: -1 }),
  act: (s) => {
    s.t = 0
    s.ring = 0
  },
  ch: (s) => {
    s.t = -1
  },
  draw(s, dt, c) {
    const w = Math.min(560, W - 60),
      x = c - w / 2,
      y = 360,
      L = 1 / Math.sqrt(+s.a),
      R = 1 / Math.sqrt(+s.b),
      f = L / (L + R)
    if (s.t >= 0) s.t += dt * 0.09 * speed
    const p = Math.min(1, Math.max(0, s.t))
    for (const k of [0.12, 0.88]) {
      X.fillStyle = "#7d8c95"
      X.fillRect(x + w * k - 4, y + 20, 8, BY - y - 20)
      box(x + w * k - 40, BY - 8, 80, 8, 3, "#7d8c95")
    }
    box(x, y - 34, w, 68, 34, "rgba(225,247,255,.14)")
    X.save()
    X.beginPath()
    X.roundRect(x, y - 34, w, 68, 30)
    X.clip()
    for (let i = 0; i < 110; i++) {
      const q = (i * 0.618) % 1
      for (const [side, rt, cl] of [
        [0, f, "#5fb8ff"],
        [1, 1 - f, "#ff8a3d"],
      ]) {
        const d = q * p * rt * w * 0.98 + Math.sin(time * 2 + i) * 5
        ball(side ? x + w - 14 - d : x + 14 + d, y + Math.sin(i * 5.1 + time * 1.5) * 26, 4.5, cl)
      }
    }
    if (p >= 0.97) {
      s.ring = Math.min(1, (s.ring || 0) + dt * 0.5)
      for (let i = 0; i < 70; i++) {
        const a = i * 2.4
        X.globalAlpha = 0.5 * s.ring
        X.drawImage(
          puff([255, 255, 255]),
          x + w * f + Math.sin(a) * 13 - 14,
          y + Math.cos(a * 1.7) * 30 - 14,
          28,
          28,
        )
      }
      X.globalAlpha = 1
    }
    X.restore()
    box(x, y - 34, w, 68, 34, null, GL, 3)
    ball(x + 14, y, 20, "#f5f7f2")
    ball(x + w - 14, y, 20, "#f5f7f2")
    for (let i = 0; i <= 10; i++) {
      X.fillStyle = "#fff"
      X.fillRect(x + (w * i) / 10, y + 40, 2, i % 5 ? 7 : 13)
      txt(i * 10, x + (w * i) / 10, y + 68, 13)
    }
    txt(s.a == "17" ? "NH₃" : "CH₃NH₂", x + 20, y - 48, 20, "#9fd8ff")
    txt(s.b == "81" ? "HBr" : "HCl", x + w - 20, y - 48, 20, "#ffb98a")
    if (s.ring > 0.3) {
      tag("Beyaz halka: " + N1(f * 100, 0) + ". cm", x + w * f, y - 60, "#ffd24a")
      s.pos = f
    }
  },
  info: (s) => [
    ["Hız oranı (sol / sağ)", N1(Math.sqrt(+s.b / +s.a), 2)],
    ["Graham yasası", "Yayılma hızı, mol kütlesinin kareköküyle ters orantılıdır. Hafif gaz daha uzağa gider."],
  ],
}
ST.efuz = {
  n: "Efüzyon: gözenekten kaçan gazlar",
  g: "10",
  ui: [
    [
      "c",
      "a",
      "Balon 1",
      [
        ["4", "He"],
        ["2", "H₂"],
        ["28", "N₂"],
      ],
    ],
    [
      "c",
      "b",
      "Balon 2",
      [
        ["44", "CO₂"],
        ["32", "O₂"],
        ["64", "SO₂"],
      ],
    ],
    ["b", "go", "Süreyi başlat"],
  ],
  init: () => ({ a: "4", b: "44", t: -1 }),
  act: (s) => (s.t = 0),
  ch: (s) => (s.t = -1),
  draw(s, dt, c) {
    if (s.t >= 0) s.t += dt * speed
    const t = Math.max(0, s.t)
    ;[
      [-1, s.a, [255, 95, 143], ST.efuz.ui[0][3]],
      [1, s.b, [80, 180, 240], ST.efuz.ui[1][3]],
    ].forEach(([k, M, cl, L], i) => {
      const f = Math.exp((-t * 0.09) / Math.sqrt(+M))
      s["f" + i] = f
      const r = 46 + 74 * Math.cbrt(f),
        x = c + k * Math.min(150, W * 0.23),
        y = 330
      line(
        [
          [x, y + r],
          [x + 6 * k, y + r + 60],
          [x, BY - 10],
        ],
        "#fff",
        2,
      )
      X.fillStyle = rgb(cl, 0.85)
      X.beginPath()
      X.ellipse(x, y, r * 0.92, r, 0, 0, 7)
      X.fill()
      X.fillStyle = "rgba(255,255,255,.45)"
      X.beginPath()
      X.ellipse(x - r * 0.35, y - r * 0.42, r * 0.14, r * 0.26, 0.5, 0, 7)
      X.fill()
      const n = L.find((q) => q[0] == M)[1]
      txt(n, x, y + 9, 30)
      tag("%" + N1(f * 100, 0) + " kaldı", x, y - r - 22)
      if (s.t >= 0 && f > 0.05 && Math.random() < (4 / Math.sqrt(+M)) * 0.35)
        addP({
          k: "",
          x: x + k * r * 0.9,
          y: y + rnd(-20, 20),
          vx: k * rnd(40, 90),
          vy: rnd(-30, 30),
          r: 3.5,
          c: cl,
          l: 1.2,
        })
    })
  },
  info: (s) => [
    ["Kaçış hızı oranı", N1(Math.sqrt(+s.b / +s.a), 2)],
    ["Sonuç", "Mol kütlesi küçük olan gaz daha hızlı kaçar, balonu önce söner."],
  ],
}
ST.buhar = {
  n: "Buhar basıncı ve cıvalı manometre",
  g: "9",
  ui: [["s", "T", "Sıcaklık", 0, 80, 1, "°C"]],
  init: () => ({ T: 25 }),
  draw(s, dt, c) {
    const L = [
      ["su", "Su", [90, 190, 240, 0.7]],
      ["etanol", "Etanol", [250, 215, 120, 0.7]],
      ["aseton", "Aseton", [250, 150, 120, 0.7]],
      ["dietileter", "Dietil eter", [200, 160, 250, 0.7]],
    ]
    L.forEach(([k, n, cl], i) => {
      const x = c + (i - 1.5) * Math.min(140, W * 0.235) - 24,
        p = PV[k](s.T),
        y = BY - 10
      box(x - 36, y - 104, 72, 104, 16, "rgba(225,247,255,.12)")
      liq(x - 33, y - 44, 66, 42, cl)
      const nn = Math.min(26, p / 28 + 1)
      for (let j = 0; j < nn; j++)
        ball(
          x + Math.sin(j * 4.1 + time * (1 + (j % 3) * 0.4)) * 28,
          y - 52 - ((j * 0.618 + time * 0.15 * (1 + (j % 2))) % 1) * 44,
          3.4,
          cl,
        )
      box(x - 36, y - 104, 72, 104, 16, null, GL, 2.4)
      X.fillStyle = "#5b4a42"
      X.fillRect(x - 14, y - 118, 28, 18)
      const h = clamp((p / 760) * 150, 0, 250),
        X1 = x + 38,
        X2 = x + 66,
        yb = y - 150
      const tube = [
        [x, y - 112],
        [x, y - 330],
        [X1, y - 330],
        [X1, yb],
        [(X1 + X2) / 2, yb + 16],
        [X2, yb],
        [X2, y - 372],
      ]
      line(tube, GL, 14)
      line(tube, "#dcecf2", 10)
      line(tube, "rgba(255,255,255,.85)", 4)
      line(
        [
          [X1, yb - 40 + Math.min(40, h / 2)],
          [X1, yb],
          [(X1 + X2) / 2, yb + 16],
          [X2, yb],
          [X2, yb - 40 - h / 2],
        ],
        "#637582",
        8,
      )
      tag(N1(p, 0) + " mmHg", x + 14, y - 392, "#ffd24a")
      txt(n, x, BY + 24, 16, "#07303c")
    })
  },
  info: (s) => [
    ["Su", N1(PV.su(s.T), 0) + " mmHg"],
    ["Etanol", N1(PV.etanol(s.T), 0) + " mmHg"],
    ["Aseton", N1(PV.aseton(s.T), 0) + " mmHg"],
    ["Yorum", "Moleküller arası etkileşim zayıfladıkça ve sıcaklık arttıkça buhar basıncı yükselir."],
  ],
}
ST.kayna = {
  n: "Dış basınç ve kaynama",
  g: "9",
  ui: [
    ["s", "P", "Fanus içi basınç", 20, 1500, 10, "mmHg"],
    ["s", "T", "Su sıcaklığı", 10, 120, 1, "°C"],
  ],
  init: () => ({ P: 760, T: 60 }),
  draw(s, dt, c) {
    const y = BY - 34,
      pv = PV.su(s.T),
      b = pv >= s.P
    s.b = b
    s.Tb = 1730.63 / (8.07131 - Math.log10(s.P)) - 233.426
    box(c - 150, y, 300, 18, 5, "#5b6b75")
    X.fillStyle = "rgba(225,247,255,.10)"
    X.beginPath()
    X.moveTo(c - 130, y)
    X.lineTo(c - 130, y - 230)
    X.bezierCurveTo(c - 130, y - 370, c + 130, y - 370, c + 130, y - 230)
    X.lineTo(c + 130, y)
    X.fill()
    X.strokeStyle = GL
    X.lineWidth = 4
    X.stroke()
    liq(c - 54, y - 96, 108, 94, [110, 200, 240, 0.75])
    if (b)
      for (let i = 0; i < 34; i++) {
        const q = (i * 0.618 + time * (0.6 + (i % 3) * 0.2)) % 1
        X.fillStyle = "rgba(255,255,255,.75)"
        X.beginPath()
        X.arc(c + Math.sin(i * 7 + time * 3) * 46, y - 6 - q * 88, 2 + q * 6, 0, 7)
        X.fill()
      }
    if (b && Math.random() < 0.5)
      addP({
        k: "puf",
        x: c + rnd(-40, 40),
        y: y - 104,
        vy: -50,
        r: 14,
        gr: 28,
        c: [255, 255, 255],
        a: 0.35,
        l: 2,
      })
    box(c - 56, y - 128, 112, 128, 8, null, GL, 2.6)
    X.fillStyle = "#fff"
    X.fillRect(c + 18, y - 190, 8, 160)
    X.fillStyle = "#e2362e"
    X.fillRect(c + 20, y - 40 - s.T * 1.1, 4, s.T * 1.1)
    const n = Math.round(s.P / 22)
    for (let i = 0; i < n; i++)
      ball(
        c + Math.sin(i * 3.3 + time * (0.8 + (i % 4) * 0.3)) * 118,
        y - 150 - ((i * 0.618 + Math.sin(time * 0.7 + i) * 0.04) % 1) * 150,
        4,
        "#cfe6ff",
      )
    X.strokeStyle = "#d98a4a"
    X.lineWidth = 9
    X.beginPath()
    X.moveTo(c + 140, y + 8)
    X.quadraticCurveTo(c + 200, y + 10, c + 206, y - 30)
    X.stroke()
    X.save()
    X.translate(c + 206, y - 78)
    ball(0, 0, 44, "#e8edf0")
    const a = -2.4 + (4.8 * s.P) / 1500
    line(
      [
        [0, 0],
        [Math.cos(a - 1.57) * 32, Math.sin(a - 1.57) * 32],
      ],
      "#e2362e",
      4,
    )
    X.restore()
    txt("basınç", c + 206, y - 22, 14)
    tag(N1(s.P, 0) + " mmHg", c + 206, y - 136, "#ffd24a")
    tag(N1(s.T, 0) + " °C", c - 80, y - 200, "#ff9d7a")
    tag(b ? "SU KAYNIYOR" : "kaynamıyor", c, y - 300, b ? "#ff9d7a" : "#9fd8ff")
  },
  info: (s) => [
    ["Bu basınçta kaynama noktası", N1(s.Tb) + " °C"],
    ["Suyun buhar basıncı", N1(PV.su(s.T), 0) + " mmHg"],
    ["Kural", "Buhar basıncı dış basınca eşit olduğunda sıvı kaynar."],
  ],
}
const VIS = [
  ["Su", 1, 1900, [100, 195, 240, 0.7]],
  ["Etanol", 1.1, 2100, [245, 220, 140, 0.6]],
  ["1-Propanol", 1.95, 2600, [250, 180, 150, 0.6]],
  ["Etilen glikol", 16, 3800, [150, 220, 160, 0.7]],
  ["Gliserin", 950, 7000, [240, 205, 120, 0.8]],
]
ST.visk = {
  n: "Viskozite yarışı",
  g: "9",
  ui: [
    ["s", "T", "Sıcaklık", 10, 80, 1, "°C"],
    ["b", "go", "Bilyeleri bırak"],
  ],
  init: () => ({ T: 25, t: -1, r: [] }),
  act: (s) => {
    s.t = 0
    s.r = []
  },
  draw(s, dt, c) {
    if (s.t >= 0) s.t += dt
    VIS.forEach(([n, e, B, cl], i) => {
      const x = c + (i - 2) * Math.min(120, W * 0.19),
        y = BY - 6,
        h = 330,
        et = e * Math.exp(B * (1 / (s.T + 273) - 1 / 298))
      const v = 310 / (1 + et * 0.055) ** 0.62,
        q = s.t >= 0 ? clamp(s.t * v, 0, h - 22) : 0
      if (s.t >= 0 && q >= h - 22) s.r[i] ??= s.t
      box(x - 24, y - h - 30, 48, h + 30, 6, "rgba(225,247,255,.10)")
      liq(x - 21, y - h, 42, h - 3, cl)
      for (let k = 1; k < 10; k++) {
        X.fillStyle = "rgba(255,255,255,.7)"
        X.fillRect(x + 8, y - (k * h) / 10, 12, 1.4)
      }
      box(x - 24, y - h - 30, 48, h + 30, 6, null, GL, 2.4)
      if (s.t >= 0 && q < h - 22)
        for (let k = 0; k < 4; k++) {
          X.strokeStyle = `rgba(255,255,255,${0.4 - k * 0.09})`
          X.beginPath()
          X.arc(x, y - h + q - 6 - k * 13, 8 + k * 2, 3.6, 5.8)
          X.stroke()
        }
      ball(x, s.t < 0 ? y - h - 46 : y - h + q + 8, 10, "#7a8791")
      txt(n, x, BY + 24, W < 560 ? 11 : 14, "#07303c")
      if (s.r[i]) tag(N1(s.r[i], 1) + " s", x, y - h - 50, "#ffd24a")
      else txt(N1(et, et > 10 ? 0 : 1) + " cP", x, y - h - 68, 13, "#cfeaf4")
    })
  },
  info: (s) => [
    ["En akmaz", "Gliserin (3 tane –OH grubu, güçlü hidrojen bağları)"],
    ["Sıcaklık etkisi", "Sıcaklık arttıkça moleküller arası çekim yenilir ve viskozite düşer."],
  ],
}
ST.yuzey = {
  n: "Yüzey gerilimi: paranın üstünde kaç damla?",
  g: "9",
  ui: [
    [
      "c",
      "l",
      "Sıvı",
      [
        ["72", "Su"],
        ["58", "Sıcak su (80 °C)"],
        ["30", "Deterjanlı su"],
        ["22", "Etanol"],
        ["76", "Tuzlu su"],
      ],
    ],
    ["b", "go", "1 damla ekle"],
    ["b", "go5", "5 damla ekle"],
    ["b", "re", "Kurula"],
  ],
  init: () => ({ l: "72", n: 0, sp: 0, rec: {} }),
  ch: (s) => {
    s.n = 0
    s.sp = 0
  },
  act(s, b) {
    if (b == "re") {
      s.n = 0
      s.sp = 0
      return
    }
    for (let i = 0; i < (b == "go5" ? 5 : 1); i++) {
      if (s.sp) return
      s.n++
      addP({
        k: "",
        x: cxx() + rnd(-12, 12),
        y: 210 + i * -20,
        vy: 120,
        g: 600,
        r: 6,
        c: [120, 205, 245],
        l: 1,
        fl: 430,
      })
      if (s.n > +s.l * 0.42) {
        s.sp = 1
        s.rec[s.l] = s.n - 1
        SND.noise(0.2, 1500, 0.15)
      }
    }
  },
  draw(s, dt, c) {
    const y = 450
    s.d = (s.d || 0) + (s.n - (s.d || 0)) * Math.min(1, dt * 3)
    box(c - 170, y + 26, 340, 14, 4, "#c9b48f")
    X.fillStyle = "#b9874a"
    X.beginPath()
    X.ellipse(c, y + 18, 130, 17, 0, 0, 7)
    X.fill()
    X.fillStyle = "#8d6231"
    X.fillRect(c - 130, y + 4, 260, 14)
    let g = X.createRadialGradient(c - 40, y, 10, c, y + 4, 140)
    g.addColorStop(0, "#ffe9b0")
    g.addColorStop(1, "#d6a457")
    X.fillStyle = g
    X.beginPath()
    X.ellipse(c, y + 4, 130, 17, 0, 0, 7)
    X.fill()
    txt("1", c, y + 10, 18, "#8d6231")
    if (s.sp) {
      X.fillStyle = "rgba(120,205,245,.7)"
      X.beginPath()
      X.ellipse(c, y + 34, 210, 14, 0, 0, 7)
      X.fill()
      X.beginPath()
      X.ellipse(c, y + 3, 128, 15, 0, 0, 7)
      X.fill()
      tag("Taştı! En çok " + (s.n - 1) + " damla", c, y - 90, "#ff9d7a")
    } else if (s.d > 0.2) {
      const f = clamp(s.d / (+s.l * 0.42), 0, 1),
        hh = f * +s.l * 0.95,
        w = 40 + 90 * Math.min(1, f * 2)
      g = X.createLinearGradient(0, y - hh, 0, y + 10)
      g.addColorStop(0, "rgba(190,235,255,.85)")
      g.addColorStop(1, "rgba(80,175,230,.85)")
      X.fillStyle = g
      X.beginPath()
      X.moveTo(c - w, y + 4)
      X.bezierCurveTo(c - w - 12 * f, y - hh * 1.15, c + w + 12 * f, y - hh * 1.15, c + w, y + 4)
      X.quadraticCurveTo(c, y + 20, c - w, y + 4)
      X.fill()
      X.fillStyle = "rgba(255,255,255,.7)"
      X.beginPath()
      X.ellipse(c - w * 0.42, y - hh * 0.55, w * 0.16, hh * 0.12 + 1, -0.4, 0, 7)
      X.fill()
    }
    icon(X, "damlalik", c - 60, 110, 120)
    tag(s.n + " damla", c + 130, 190, "#ffd24a")
  },
  info: (s) => [
    ["Yüzey gerilimi (yaklaşık)", s.l + " mN/m"],
    ...Object.entries(s.rec).map(([k, v]) => [ST.yuzey.ui[0][3].find((q) => q[0] == k)[1], v + " damla"]),
  ],
}
ST.kilcal = {
  n: "Kılcallık: adezyon ve kohezyon",
  g: "9",
  ui: [
    [
      "c",
      "l",
      "Sıvı",
      [
        ["1", "Su"],
        [".42", "Etanol"],
        ["-.9", "Cıva"],
      ],
    ],
  ],
  init: () => ({ l: "1", h: 0 }),
  ch: (s) => (s.h = 0),
  draw(s, dt, c) {
    const y = BY - 8,
      k = +s.l,
      cl = k < 0 ? [185, 193, 200, 1] : k < 1 ? [245, 220, 140, 0.8] : [95, 190, 240, 0.8]
    s.h += (1 - s.h) * dt * 1.4
    box(c - 190, y - 120, 380, 120, 10, "rgba(225,247,255,.12)")
    liq(c - 186, y - 86, 372, 83, cl)
    ;[5, 8, 13, 22].forEach((r, i) => {
      const x = c - 130 + i * 88,
        h = clamp(((k * 1100) / r) * s.h, -70, 270),
        t = y - 86 - h
      X.fillStyle = "rgba(8,60,75,.55)"
      X.fillRect(x - r, y - 400, 2 * r, 380)
      X.fillStyle = rgb(cl, cl[3])
      X.beginPath()
      X.moveTo(x - r, y - 20)
      X.lineTo(x - r, t - (k > 0 ? r * 0.6 : 0))
      X.quadraticCurveTo(x, t + (k > 0 ? r * 0.7 : -r * 0.8), x + r, t - (k > 0 ? r * 0.6 : 0))
      X.lineTo(x + r, y - 20)
      X.fill()
      line(
        [
          [x - r - 1.5, y - 400],
          [x - r - 1.5, y - 20],
        ],
        GL,
        2.4,
      )
      line(
        [
          [x + r + 1.5, y - 400],
          [x + r + 1.5, y - 20],
        ],
        GL,
        2.4,
      )
      txt("r=" + N1(r / 20, 2) + " mm", x, y - 412, 13)
    })
    box(c - 190, y - 120, 380, 120, 10, null, GL, 3)
  },
  info: (s) =>
    +s.l < 0
      ? [["Cıva", "Kohezyon > adezyon: yüzey dışbükey, sıvı kılcalda alçalır."]]
      : [["Bu sıvı", "Adezyon > kohezyon: yüzey içbükey, dar boruda daha çok yükselir."]],
}
ST.kroma = {
  n: "Kâğıt kromatografisi",
  g: "10",
  ui: [
    [
      "c",
      "l",
      "Numune",
      [
        ["s", "Siyah mürekkep"],
        ["y", "Ispanak özütü"],
        ["m", "Mor mürekkep"],
      ],
    ],
    ["b", "go", "Kâğıdı çözücüye daldır"],
  ],
  init: () => ({ l: "s", t: -1 }),
  ch: (s) => (s.t = -1),
  act: (s) => (s.t = 0),
  draw(s, dt, c) {
    if (s.t >= 0) s.t = Math.min(1, s.t + dt * 0.07 * speed)
    const y = BY - 8,
      q = Math.max(0, s.t),
      fr = q * 300,
      D = {
        s: [
          [0.28, [250, 200, 30]],
          [0.55, [230, 40, 110]],
          [0.82, [30, 140, 220]],
        ],
        y: [
          [0.18, [90, 150, 60]],
          [0.32, [40, 120, 60]],
          [0.62, [230, 190, 40]],
          [0.93, [245, 140, 30]],
        ],
        m: [
          [0.45, [225, 40, 120]],
          [0.8, [50, 110, 220]],
        ],
      }[s.l]
    box(c - 110, y - 390, 220, 390, 12, "rgba(225,247,255,.10)")
    liq(c - 106, y - 42, 212, 39, [190, 225, 240, 0.6])
    X.fillStyle = "#fffdf4"
    X.fillRect(c - 52, y - 370, 104, 350)
    X.fillStyle = "rgba(120,190,225,.28)"
    X.fillRect(c - 52, y - 60 - fr, 104, fr + 40)
    line(
      [
        [c - 52, y - 60],
        [c + 52, y - 60],
      ],
      "#9aa7ae",
      1.4,
    )
    for (const [r, cl] of D) {
      const d = fr * r
      X.globalAlpha = 0.85
      const R = 16 + d * 0.05
      X.drawImage(puff(cl), c - R * 1.6, y - 60 - d - R, R * 3.2, R * 2)
      X.drawImage(puff(cl), c - R * 1.3, y - 60 - d - R * 0.7, R * 2.6, R * 1.4)
      X.globalAlpha = 1
      if (q > 0.95) txt("Rf " + N1(r, 2), c + 62, y - 56 - d, 14, "#fff", "left")
    }
    box(c - 110, y - 390, 220, 390, 12, null, GL, 3)
    box(c - 120, y - 402, 240, 14, 4, "#9fb0b9")
    if (q > 0) txt("çözücü sınırı", c - 60, y - 58 - fr, 13, "#fff", "right")
  },
  info: (s) => [
    ["Rf", "Maddenin aldığı yol / çözücünün aldığı yol"],
    ["Neden ayrılır?", "Bileşenlerin kâğıda ve çözücüye ilgisi farklıdır."],
  ],
}
ST.polar = {
  n: "Yüklü çubuk ve sıvı akışı",
  g: "9",
  ui: [
    [
      "c",
      "l",
      "Sıvı",
      [
        ["1", "Su (polar)"],
        [".55", "Etanol (polar)"],
        ["0", "Hekzan (apolar)"],
        ["0.0", "CCl₄ (apolar)"],
      ],
    ],
    [
      "c",
      "r",
      "Çubuk",
      [
        ["1", "Yaklaştır"],
        ["0", "Uzaklaştır"],
      ],
    ],
  ],
  init: () => ({ l: "1", r: "0", b: 0 }),
  draw(s, dt, c) {
    s.b += (+s.r * +s.l - s.b) * dt * 3
    line(
      [
        [c - 30, 110],
        [c - 30, BY - 6],
      ],
      "#7d8c95",
      9,
    )
    box(c - 14, 100, 28, 130, 5, "rgba(225,247,255,.15)", GL, 2.4)
    liq(c - 12, 130, 24, 98, [100, 195, 240, 0.7])
    X.lineCap = "round"
    for (let i = 0; i < 4; i++) {
      X.strokeStyle = `rgba(120,210,245,${0.35 + 0.15 * i})`
      X.lineWidth = 12 - i * 3
      X.beginPath()
      X.moveTo(c, 232)
      X.quadraticCurveTo(c + s.b * 20, 330, c + s.b * 92 + Math.sin(time * 20 + i) * 0.8, BY - 60)
      X.stroke()
    }
    liq(c - 90, BY - 40, 260, 36, [100, 195, 240, 0.7])
    box(c - 94, BY - 74, 268, 72, 8, null, GL, 2.6)
    const rx = c + (+s.r ? 64 : 210)
    X.save()
    X.translate(rx, 300)
    X.rotate(0.18)
    box(-10, -90, 20, 170, 10, "#ff5f8f")
    X.restore()
    for (let i = 0; i < 6; i++) txt("−", rx + 2 - i * 4.6 + 10, 235 + i * 26, 22, "#fff")
    if (+s.l > 0)
      for (let i = 0; i < 6; i++) {
        const q = (i / 6 + time * 0.35) % 1,
          yy = 240 + q * 230,
          px = c + s.b * 92 * q * q,
          a = +s.r ? 0 : i * 1.7 + time
        ball(px, yy, 8, "#e8493c")
        ball(px + Math.cos(a - 0.75) * 10, yy + Math.sin(a - 0.75) * 10, 5, "#fff")
        ball(px + Math.cos(a + 0.75) * 10, yy + Math.sin(a + 0.75) * 10, 5, "#fff")
      }
  },
  info: (s) => [
    [
      "Sonuç",
      +s.l > 0
        ? "Polar moleküller yüke göre yönelir, akış çubuğa doğru bükülür."
        : "Apolar moleküllerde kalıcı dipol yoktur, akış bükülmez.",
    ],
  ],
}
const SPC = {
  H: [
    ["H₂", [255, 90, 130]],
    [410, 434, 486, 656],
  ],
  He: [
    ["He", [255, 200, 140]],
    [447, 471, 492, 502, 588, 668],
  ],
  Ne: [
    ["Ne", [255, 80, 40]],
    [540, 585, 594, 603, 614, 622, 633, 640, 651, 660, 693],
  ],
  Na: [
    ["Na", [255, 200, 30]],
    [589, 590],
  ],
  Hg: [
    ["Hg", [150, 200, 255]],
    [405, 436, 546, 577, 579],
  ],
  Li: [
    ["Li", [230, 30, 60]],
    [460, 610, 671],
  ],
  K: [
    ["K", [185, 115, 245]],
    [404, 694, 691],
  ],
  Ca: [
    ["Ca", [255, 110, 40]],
    [423, 559, 616, 620, 645],
  ],
  Sr: [
    ["Sr", [255, 40, 30]],
    [461, 606, 640, 662, 688],
  ],
  Ba: [
    ["Ba", [150, 230, 60]],
    [455, 493, 514, 524, 554, 614],
  ],
  Cu: [
    ["Cu", [40, 220, 140]],
    [465, 511, 515, 522, 578],
  ],
}
function wl(l) {
  let r = 0,
    g = 0,
    b = 0
  if (l < 440) {
    r = (440 - l) / 60
    b = 1
  } else if (l < 490) {
    g = (l - 440) / 50
    b = 1
  } else if (l < 510) {
    g = 1
    b = (510 - l) / 20
  } else if (l < 580) {
    r = (l - 510) / 70
    g = 1
  } else if (l < 645) {
    r = 1
    g = (645 - l) / 65
  } else r = 1
  const f = l < 420 ? 0.4 + (0.6 * (l - 380)) / 40 : l > 680 ? 0.4 + (0.6 * (750 - l)) / 70 : 1
  return [r * 255 * f, g * 255 * f, b * 255 * f]
}
function specBar(x, y, w, h, L) {
  box(x - 6, y - 6, w + 12, h + 10, 5, "#243343")
  for (const l of L) {
    const px = x + ((l - 390) / 320) * w,
      c = wl(l)
    X.globalAlpha = 0.6
    X.drawImage(puff(c.map((q) => Math.min(255, q + 20))), px - 14, y, 28, h)
    X.globalAlpha = 1
    X.fillStyle = rgb(c)
    X.fillRect(px - 1.8, y, 3.6, h)
  }
  for (let l = 400; l <= 700; l += 50) txt(l, x + ((l - 390) / 320) * w, y + h + 19, 12, "#cfeaf4")
}
ST.alev = {
  n: "Alev testi ve emisyon çizgileri",
  g: "9",
  ui: [
    [
      "c",
      "l",
      "Tuz",
      ["Li", "Na", "K", "Ca", "Sr", "Ba", "Cu"].map((k) => [
        k,
        k + (k == "Cu" ? "SO₄" : k == "Li" || k == "Na" || k == "K" ? "Cl" : "Cl₂"),
      ]),
    ],
  ],
  init: () => ({ l: "Na", h: 0, seen: {} }),
  ch: (s) => (s.h = 0),
  draw(s, dt, c) {
    s.h = Math.min(1, s.h + dt * 1.5)
    s.seen[s.l] = 1
    const cl = mixc([70, 130, 255], SPC[s.l][0][1], s.h),
      x = c - 60,
      y = BY
    box(x - 34, y - 12, 68, 12, 4, "#55656e")
    box(x - 9, y - 120, 18, 110, 2, "#d9b04f")
    X.globalAlpha = 0.25
    X.drawImage(puff(cl), x - 210, y - 420, 420, 400)
    X.globalAlpha = 1
    flame(X, x, y - 118, 240, cl, time)
    flame(X, x, y - 118, 120, mixc(cl, [255, 255, 255], 0.45), time + 2, s.h < 0.3)
    line(
      [
        [c + 150, y - 150],
        [c + 40, y - 176],
      ],
      "#cfeaf4",
      9,
    )
    line(
      [
        [c + 40, y - 176],
        [x + 8, y - 190],
      ],
      "#778",
      3,
    )
    specBar(c - W * 0.4, 60, W * 0.8, 54, SPC[s.l][1])
  },
  info: (s) => [
    [
      "Renk",
      {
        Li: "kızıl",
        Na: "parlak sarı",
        K: "menekşe",
        Ca: "kiremit kırmızısı",
        Sr: "koyu kırmızı",
        Ba: "sarı-yeşil",
        Cu: "yeşil-mavi",
      }[s.l],
    ],
    ["Denenen tuz", Object.keys(s.seen).length + " / 7"],
    ["Neden?", "Isıyla uyarılan elektron alt enerji düzeyine dönerken belirli dalga boyunda ışık yayar."],
  ],
}
ST.spek = {
  n: "Atom spektrumu ve Bohr geçişleri",
  g: "9",
  ui: [
    [
      "c",
      "g",
      "Gaz tüpü",
      [
        ["H", "Hidrojen"],
        ["He", "Helyum"],
        ["Ne", "Neon"],
        ["Na", "Sodyum"],
        ["Hg", "Cıva"],
      ],
    ],
    [
      "c",
      "n",
      "H geçişi",
      [
        ["3", "3 → 2"],
        ["4", "4 → 2"],
        ["5", "5 → 2"],
        ["6", "6 → 2"],
      ],
    ],
    ["b", "go", "Elektronu uyar"],
  ],
  init: () => ({ g: "H", n: "3", t: 2, cnt: 0 }),
  act: (s) => {
    s.t = 0
    s.cnt++
  },
  draw(s, dt, c) {
    s.t += dt
    const cl = SPC[s.g][0][1],
      x = c - W * 0.34
    X.globalAlpha = 0.5 + 0.08 * Math.sin(time * 30)
    X.drawImage(puff(cl), x - 90, 170, 180, 300)
    X.globalAlpha = 1
    box(x - 11, 210, 22, 220, 11, rgb(mixc(cl, [255, 255, 255], 0.35)))
    box(x - 24, 184, 48, 30, 6, "#38505b")
    box(x - 24, 426, 48, 30, 6, "#38505b")
    txt(SPC[s.g][0][0] + " tüpü", x, 480, 17)
    specBar(c - W * 0.4, 50, W * 0.8, 58, SPC[s.g][1])
    const bx = c + W * 0.12,
      by = 345,
      n = +s.n,
      l = 1 / (1.0968e-2 * (1 / 4 - 1 / n / n)),
      lc = wl(l)
    ball(bx, by, 13, "#ff6a2b")
    txt("+", bx, by + 6, 18)
    for (let i = 1; i <= 6; i++) {
      X.strokeStyle = "rgba(50,83,104,.35)"
      X.lineWidth = 1.4
      X.beginPath()
      X.arc(bx, by, 18 + i * 21, 0, 7)
      X.stroke()
      txt("n=" + i, bx, by - 20 - i * 21, 11, "#cfeaf4")
    }
    const ph = s.t,
      lev = ph < 0.7 ? 2 + ((n - 2) * ph) / 0.7 : ph < 1.5 ? n : Math.max(2, n - ((n - 2) * (ph - 1.5)) / 0.35),
      a = time * 2.2,
      ex = bx + Math.cos(a) * (18 + lev * 21),
      ey = by + Math.sin(a) * (18 + lev * 21)
    if (ph > 1.55 && ph < 1.62 && !s.em) {
      s.em = 1
      s.wx = ex
      s.wy = ey
    }
    if (ph < 1) s.em = 0
    ball(ex, ey, 8, "#57e0ff")
    if (s.em && ph < 4) {
      const L = []
      for (let i = 0; i < 60; i++) L.push([s.wx + (ph - 1.6) * 150 + i * 1.5, s.wy + Math.sin(i * 0.5) * 9])
      line(L, rgb(lc), 3.5)
    }
    tag(N1(l, 0) + " nm", bx, by + 178, rgb(mixc(lc, [255, 255, 255], 0.25)))
  },
  info: (s) => [
    ["Işıma", "H atomunda " + s.n + " → 2 geçişi görünür bölgede bir çizgi verir (Balmer serisi)."],
    ["Çizgi spektrumu", "Her elementin çizgileri kendine özgüdür: elektron enerjileri kuantumludur."],
  ],
}
const EL =
  "H Hidrojen 1 37 1312 2.2|He Helyum 18 31 2372 0|Li Lityum 1 152 520 0.98|Be Berilyum 2 112 899 1.57|B Bor 13 85 801 2.04|C Karbon 14 77 1086 2.55|N Azot 15 75 1402 3.04|O Oksijen 16 73 1314 3.44|F Flor 17 72 1681 3.98|Ne Neon 18 70 2081 0|Na Sodyum 1 186 496 0.93|Mg Magnezyum 2 160 738 1.31|Al Alüminyum 13 143 578 1.61|Si Silisyum 14 118 787 1.9|P Fosfor 15 110 1012 2.19|S Kükürt 16 103 1000 2.58|Cl Klor 17 99 1251 3.16|Ar Argon 18 98 1521 0|K Potasyum 1 227 419 0.82|Ca Kalsiyum 2 197 590 1|Sc Skandiyum 3 162 633 1.36|Ti Titanyum 4 147 659 1.54|V Vanadyum 5 134 651 1.63|Cr Krom 6 128 653 1.66|Mn Mangan 7 127 717 1.55|Fe Demir 8 126 763 1.83|Co Kobalt 9 125 760 1.88|Ni Nikel 10 124 737 1.91|Cu Bakır 11 128 746 1.9|Zn Çinko 12 134 906 1.65|Ga Galyum 13 135 579 1.81|Ge Germanyum 14 122 762 2.01|As Arsenik 15 120 947 2.18|Se Selenyum 16 119 941 2.55|Br Brom 17 114 1140 2.96|Kr Kripton 18 112 1351 0"
    .split("|")
    .map((s, i) => {
      const a = s.split(" ")
      return {
        Z: i + 1,
        s: a[0],
        n: a[1],
        g: +a[2],
        r: +a[3],
        ie: +a[4],
        en: +a[5],
        p: i < 2 ? 1 : i < 10 ? 2 : i < 18 ? 3 : 4,
      }
    })
const econf = (Z) => {
    const o = [
      ["1s", 2],
      ["2s", 2],
      ["2p", 6],
      ["3s", 2],
      ["3p", 6],
      ["4s", 2],
      ["3d", 10],
      ["4p", 6],
    ]
    let z = Z,
      L = []
    for (const [k, m] of o) {
      if (z <= 0) break
      const n = Math.min(m, z)
      L.push([k, n])
      z -= n
    }
    if (Z == 24 || Z == 29) {
      L.find((q) => q[0] == "4s")[1] = 1
      L.find((q) => q[0] == "3d")[1]++
    }
    return L
  },
  sup = (n) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d])
ST.ptab = {
  n: "Periyodik tablo ve elektron dizilimi",
  g: "9",
  ui: [
    [
      "c",
      "m",
      "Renklendirme",
      [
        ["r", "Atom yarıçapı"],
        ["ie", "İyonlaşma enerjisi"],
        ["en", "Elektronegatiflik"],
      ],
    ],
  ],
  init: () => ({ m: "r", z: 11, seen: {} }),
  tap(s, x, y) {
    for (const e of EL) {
      const b = s.box?.[e.Z]
      if (b && x > b[0] && x < b[0] + b[2] && y > b[1] && y < b[1] + b[2]) {
        s.z = e.Z
        s.seen[e.Z] = 1
      }
    }
  },
  draw(s, dt, c) {
    const w = Math.min(46, (W - 24) / 18),
      x0 = c - w * 9,
      y0 = 44
    s.box = {}
    const mx = { r: 227, ie: 2372, en: 3.98 }[s.m],
      mn = { r: 31, ie: 419, en: 0.8 }[s.m]
    for (const e of EL) {
      const x = x0 + (e.g - 1) * w,
        y = y0 + (e.p - 1) * w * 1.02,
        v = e[s.m],
        f = v ? clamp((v - mn) / (mx - mn), 0, 1) : 0
      s.box[e.Z] = [x, y, w]
      box(
        x + 1,
        y + 1,
        w - 2,
        w - 2,
        4,
        v ? rgb(mixc([255, 244, 205], [240, 70, 40], f)) : "#9fb0b9",
        e.Z == s.z ? "#244c5a" : "#93a7ad",
        e.Z == s.z ? 3 : 1,
      )
      txt(e.s, x + w / 2, y + w * 0.66, w * 0.42, f > 0.7 ? "#fff" : "#07303c", "center", 700)
    }
    const e = EL[s.z - 1],
      cy = 410,
      cx = c - Math.min(150, W * 0.24),
      C = econf(s.z),
      sh = [0, 0, 0, 0]
    C.forEach(([k, n]) => (sh[+k[0] - 1] += n))
    ball(cx, cy, 17, "#ff6a2b")
    txt(s.z + "+", cx, cy + 5, 14)
    sh.forEach((n, i) => {
      if (!n) return
      const R = 36 + i * 27
      X.strokeStyle = "rgba(50,83,104,.4)"
      X.lineWidth = 1.5
      X.beginPath()
      X.arc(cx, cy, R, 0, 7)
      X.stroke()
      for (let j = 0; j < n; j++) {
        const a = (j / n) * 6.283 + time * (1 - 0.18 * i) * (i % 2 ? -1 : 1)
        ball(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 5.5, "#57e0ff")
      }
    })
    const rx = c + 30
    txt(e.n + " (" + e.s + ")", rx, 308, 30, "#fff", "left", 700)
    txt(C.map(([k, n]) => k + sup(n)).join(" "), rx, 344, W < 600 ? 17 : 21, "#ffd24a", "left")
    ;[
      ["Yarıçap", e.r + " pm", e.r / 227],
      ["İyonlaşma", e.ie + " kJ/mol", e.ie / 2372],
      ["Elektroneg.", e.en ? N1(e.en, 2) : "—", e.en / 4],
    ].forEach(([a, b, f], i) => {
      txt(a + ": " + b, rx, 382 + i * 46, 16, "#fff", "left")
      box(rx, 389 + i * 46, Math.min(230, W * 0.38), 9, 4, "rgba(255,255,255,.2)")
      box(rx, 389 + i * 46, Math.min(230, W * 0.38) * f + 1, 9, 4, ["#ff8a3d", "#ff5f8f", "#57e0ff"][i])
    })
  },
  info: (s) => {
    const e = EL[s.z - 1],
      C = econf(s.z)
    return [
      ["Yer", e.p + ". periyot, " + e.g + ". grup"],
      ["Orbital sayısı", C.length + " alt kabuk dolu ya da dolmakta"],
      ["İpucu", "Başka bir elementi seçmek için tabloda üstüne dokun."],
    ]
  },
}
ST.alkali = {
  n: "Alkali metaller suda",
  g: "9",
  ui: [
    [
      "c",
      "m",
      "Metal",
      [
        ["Li", "Lityum"],
        ["Na", "Sodyum"],
        ["K", "Potasyum"],
      ],
    ],
    ["b", "go", "Metali suya bırak"],
  ],
  init: () => ({ m: "Li", t: -1, ph: 0, seen: {} }),
  ch: (s) => {
    s.t = -1
    s.ph = 0
  },
  act: (s) => {
    s.t = 0
    s.ph = 0
    s.seen[s.m] = 1
  },
  draw(s, dt, c) {
    const y = BY - 8,
      D = { Li: [9, [255, 255, 255], 1], Na: [5.5, [255, 200, 60], 2], K: [3.4, [200, 130, 255], 3] }[s.m]
    box(c - 230, y - 130, 460, 130, 10, "rgba(225,247,255,.12)")
    liq(c - 226, y - 92, 452, 89, mixc([140, 215, 240], [250, 60, 150], s.ph).concat(0.55 + 0.2 * s.ph))
    if (s.t >= 0) {
      s.t += dt
      const q = s.t / D[0]
      s.ph = Math.min(1, q * 0.8)
      if (q < 1) {
        const px = c + Math.sin(s.t * D[2] * 1.1) * 170 * (0.4 + 0.6 * Math.min(1, s.t)),
          r = 15 * (1 - q * 0.8) * (D[2] > 2 ? 0.9 : 1)
        ball(px, y - 98, r, D[2] > 1 ? "#dfe4e6" : "#c2c6c4")
        for (let i = 0; i < D[2] * 2; i++)
          addP({
            k: "",
            x: px + rnd(-12, 12),
            y: y - 94,
            vy: rnd(-60, -10),
            vx: rnd(-40, 40),
            r: rnd(1, 3),
            c: [255, 255, 255],
            a: 0.8,
            l: 0.5,
          })
        if (D[2] > 1)
          for (let i = 0; i < D[2]; i++)
            addP({
              k: "sp",
              x: px,
              y: y - 104,
              vx: (rnd(-150, 150) * D[2]) / 2,
              vy: rnd(-230, -40),
              g: 330,
              r: 1.8,
              c: D[1],
              l: 0.6,
            })
        if (D[2] == 3) flame(X, px, y - 106, 60, [200, 120, 255], time)
        addP({ k: "puf", x: px, y: y - 90, vy: 14, r: 16, gr: 26, c: [255, 60, 150], a: 0.35, l: 1.5 })
      } else if (!s.b && D[2] > 1) {
        s.b = 1
        for (let i = 0; i < 40; i++)
          addP({ k: "sp", x: c, y: y - 100, vx: rnd(-260, 260), vy: rnd(-330, -60), g: 380, r: 2, c: D[1], l: 1 })
        SND.pop()
      }
    } else s.b = 0
    box(c - 230, y - 130, 460, 130, 10, null, GL, 3)
    if (s.t < 0) {
      X.save()
      X.translate(c + 4, y - 230)
      icon(X, "masa", -50, -90, 110)
      X.restore()
      ball(c + 4, y - 216, 15, "#cfd6d8")
    }
    tag(
      s.ph > 0.5 ? "pH ≈ 13, fenolftalein pembe" : "su + fenolftalein",
      c,
      y - 160,
      s.ph > 0.5 ? "#ff9fc6" : "#9fd8ff",
    )
  },
  info: (s) => [
    ["Tepkime", `2${s.m}(k) + 2H₂O(s) → 2${s.m}OH(suda) + H₂(g)`],
    ["Eğilim", "Grupta aşağı inildikçe iyonlaşma enerjisi azalır, tepkime şiddetlenir: Li < Na < K."],
    ["Güvenlik", "Gerçekte yalnız öğretmen, koruyucu ekranla ve pirinç tanesi kadar metalle yapar."],
  ],
}
ST.bag = {
  n: "Bağ oluşumu: elektron ne yapıyor?",
  g: "9",
  ui: [
    [
      "c",
      "m",
      "Tür",
      [
        ["NaCl", "NaCl (iyonik)"],
        ["MgO", "MgO (iyonik)"],
        ["Cl2", "Cl₂ (apolar kovalent)"],
        ["HCl", "HCl (polar kovalent)"],
        ["Met", "Metalik bağ"],
      ],
    ],
    ["s", "q", "Atomları yaklaştır", 0, 100, 1, "%"],
  ],
  init: () => ({ m: "NaCl", q: 0, s: 0 }),
  ch: (s, k) => {
    if (k == "m") s.q = s.s = 0
  },
  draw(s, dt, c) {
    s.s += (s.q / 100 - s.s) * Math.min(1, dt * 3)
    const q = s.s,
      cy = 300
    const atom = (x, sym, sh, cl, ion, cr) => {
      X.globalAlpha = 0.3
      X.drawImage(puff(cl), x - 130 * cr, cy - 130 * cr, 260 * cr, 260 * cr)
      X.globalAlpha = 1
      ball(x, cy, 26, cl)
      txt(sym + (ion || ""), x, cy + 7, 20, "#fff", "center", 700)
      sh.forEach((n, i) => {
        const R = (46 + i * 30) * cr
        X.strokeStyle = "rgba(50,83,104,.35)"
        X.lineWidth = 1.5
        X.beginPath()
        X.arc(x, cy, R, 0, 7)
        X.stroke()
        for (let j = 0; j < n; j++) {
          const a = (j / n) * 6.283 + time * 0.6 * (i % 2 ? 1 : -1)
          ball(x + Math.cos(a) * R, cy + Math.sin(a) * R, 6, "#57e0ff")
        }
      })
    }
    if (s.m == "Met") {
      for (let r = 0; r < 4; r++)
        for (let i = 0; i < 7; i++) {
          ball(
            c + (i - 3) * 76 + (r % 2 ? 18 : -18) + Math.sin(time * 5 + i + r) * 1.5,
            150 + r * 88,
            27,
            "#e0a24a",
          )
          txt("+", c + (i - 3) * 76 + (r % 2 ? 18 : -18), 158 + r * 88, 24)
        }
      for (let i = 0; i < 44; i++)
        ball(
          c + Math.sin(i * 3.1 + time * (0.7 + (i % 3) * 0.2)) * 270 + q * 30 * Math.sin(time * 2),
          130 + ((i * 0.618 + time * 0.07 * (1 + (i % 4)) * (0.3 + q * 3)) % 1) * 310,
          6,
          "#57e0ff",
        )
      txt(
        "Elektron denizi: serbest elektronlar metal katyonlarını bir arada tutar",
        c,
        520,
        W < 600 ? 14 : 17,
        "#ffd24a",
      )
      return
    }
    const io = s.m == "NaCl" || s.m == "MgO",
      d = Math.min(200, W * 0.31) * (1 - q * (io ? 0.36 : 0.58))
    if (io) {
      const n = s.m == "MgO" ? 2 : 1,
        tr = ss(q, 0.35, 0.8),
        A =
          s.m == "NaCl"
            ? ["Na", [2, 8, 1 - (tr > 0 ? 1 : 0)], [245, 170, 50], "⁺"]
            : ["Mg", [2, 8, 2 - (tr > 0 ? 2 : 0)], [120, 190, 90], "²⁺"],
        B =
          s.m == "NaCl"
            ? ["Cl", [2, 8, 7 + (tr >= 1 ? 1 : 0)], [80, 200, 90], "⁻"]
            : ["O", [2, 6 + (tr >= 1 ? 2 : 0)], [235, 70, 60], "²⁻"]
      atom(
        c - d,
        A[0],
        A[1].filter((z) => z > 0),
        A[2],
        tr >= 1 ? A[3] : "",
        1 - 0.18 * tr,
      )
      atom(c + d, B[0], B[1], B[2], tr >= 1 ? B[3] : "", 1 + 0.08 * tr)
      if (tr > 0 && tr < 1)
        for (let i = 0; i < n; i++) {
          const x = c - d + 106 + (2 * d - 212) * tr,
            y = cy - 70 * Math.sin(tr * 3.14) - i * 26
          X.globalAlpha = 0.6
          X.drawImage(puff([90, 225, 255]), x - 26, y - 26, 52, 52)
          X.globalAlpha = 1
          ball(x, y, 8, "#fff")
        }
      tag(
        tr >= 1 ? "Zıt yüklü iyonlar birbirini çekiyor" : tr > 0 ? "Elektron aktarılıyor" : "Nötr atomlar",
        c,
        500,
        "#ffd24a",
      )
    } else {
      const f = ss(q, 0.5, 1)
      const P = s.m == "HCl"
      atom(
        c - d,
        P ? "H" : "Cl",
        P ? [1] : [2, 8, 6],
        P ? [240, 240, 250] : [80, 200, 90],
        P && f > 0.9 ? "δ⁺" : "",
        P ? 1.3 : 1,
      )
      atom(c + d, "Cl", [2, 8, P ? (7 - f) | 0 : 6], [80, 200, 90], P && f > 0.9 ? "δ⁻" : "", 1)
      X.globalAlpha = f * 0.75
      X.drawImage(puff([90, 225, 255]), c + (P ? 14 : 0) - 60, cy - 60, 120, 120)
      X.globalAlpha = 1
      for (const k of [-1, 1])
        ball(
          c +
            (P ? 16 * f + (k < 0 ? -d * (1 - f) * 0.6 : d * (1 - f) * 0.3) : k * d * (1 - f) * 0.4) +
            Math.sin(time * 4 + k) * 5 * f,
          cy + k * 11,
          8,
          "#fff",
        )
      tag(
        f > 0.9
          ? P
            ? "Elektron çifti Cl’ye daha yakın: polar bağ"
            : "Elektron çifti eşit paylaşılıyor: apolar bağ"
          : "Atomlar yaklaşıyor",
        c,
        500,
        "#ffd24a",
      )
    }
  },
  info: (s) => [
    [
      "Özet",
      {
        NaCl: "Na 1 elektron verir, Cl 1 elektron alır.",
        MgO: "Mg 2 elektron verir, O 2 elektron alır.",
        Cl2: "İki Cl atomu birer elektronunu ortak kullanır.",
        HCl: "Ortaklaşma eşit değildir, dipol oluşur.",
        Met: "Değerlik elektronları serbestçe dolaşır; metal bu yüzden iletken ve işlenebilirdir.",
      }[s.m],
    ],
  ],
}
const ss = (x, a, b) => {
  x = clamp((x - a) / (b - a), 0, 1)
  return x
}
ST.isin = {
  n: "Isınma eğrisi: kristal ve amorf katı",
  g: "9",
  ui: [
    [
      "c",
      "m",
      "Madde",
      [
        ["buz", "Buz (kristal)"],
        ["naf", "Naftalin (kristal)"],
        ["cam", "Mum (amorf)"],
      ],
    ],
    ["b", "go", "Isıtmayı başlat"],
  ],
  init: () => ({ m: "buz", Q: 0, on: 0, L: [] }),
  ch: (s) => {
    s.Q = 0
    s.on = 0
    s.L = []
  },
  act: (s) => {
    s.Q = 0
    s.on = 1
    s.L = []
  },
  draw(s, dt, c) {
    const D = { buz: [-20, 0, 100, 1, 2.4, 3], naf: [20, 80, 218, 1.4, 2, 2.4], cam: [20, 0, 0, 0, 0, 0] }[s.m]
    if (s.on && s.Q < 12) s.Q += dt * 0.55 * speed
    let T,
      f = 0,
      g = 0
    const q = s.Q
    if (s.m == "cam") {
      T = 20 + q * 8
      f = ss(T, 38, 75)
    } else {
      const [a, m, b, k1, k2, k3] = D
      if (q < k1) T = a + ((m - a) * q) / k1
      else if (q < k1 + k2) {
        T = m
        f = (q - k1) / k2
      } else if (q < k1 + k2 + k3) {
        f = 1
        T = m + ((b - m) * (q - k1 - k2)) / k3
      } else {
        f = 1
        T = b
        g = Math.min(1, (q - k1 - k2 - k3) / 4)
      }
    }
    s.T = T
    s.f = f
    s.g = g
    if (s.on && (!s.L.length || q - s.L[s.L.length - 1][0] > 0.05)) s.L.push([q, T])
    const x = c - W * 0.27,
      y = BY - 60,
      R = Math.min(120, W * 0.2)
    box(x - R, y - 210, 2 * R, 210, 10, "rgba(225,247,255,.12)", GL, 3)
    X.save()
    X.beginPath()
    X.rect(x - R, y - 330, 2 * R, 330)
    X.clip()
    for (let i = 0; i < 42; i++) {
      const gx = ((i % 7) - 3) * R * 0.27,
        gy = ((i / 7) | 0) * 30 + 16,
        r = i * 1.7
      let px = gx + Math.sin(time * 9 + r) * (1 + clamp((T + 20) / 40, 0, 3)),
        py = y - gy + Math.cos(time * 8 + r) * (1 + clamp((T + 20) / 40, 0, 3))
      if (s.m == "cam") {
        px += Math.sin(i * 5.3) * 9
        py += Math.cos(i * 3.7) * 9
      }
      const ml = f > i / 42
      if (ml) {
        px = x - 0 + Math.sin(i * 5.3 + time * 0.6) * R * 0.85 - x
        py = y - 10 - ((i * 0.618 + 0.05 * Math.sin(time + i)) % 1) * 110
      }
      if (g > i / 42) {
        px = Math.sin(i * 2 + time * 1.3) * R * 0.9
        py = y - ((i * 0.37 + time * 0.5) % 1) * 320
      }
      ball(
        x + px,
        py,
        s.m == "cam" ? 9 : 10.5,
        s.m == "buz"
          ? ml
            ? "#4fb4ee"
            : "#bfe8ff"
          : s.m == "naf"
            ? ml
              ? "#f1c78a"
              : "#fff4e0"
            : ml
              ? "#ffcf70"
              : "#ffe9b8",
      )
    }
    X.restore()
    if (s.on && q < 12) flame(X, x, BY + 4, 54, [90, 150, 255], time, 1)
    plot(c - 6, 150, W * 0.49, 300, s.L.length ? s.L : [[0, D[0]]], {
      x1: 12,
      y0: -20,
      y1: s.m == "naf" ? 240 : 120,
      xl: "verilen ısı →",
      yl: "sıcaklık (°C)",
      dot: [q, T],
    })
    tag(N1(T) + " °C", x, y - 232, "#ff9d7a")
  },
  info: (s) => [
    [
      "Hâl",
      s.g > 0
        ? "sıvı + gaz"
        : s.f >= 1
          ? "sıvı"
          : s.f > 0
            ? s.m == "cam"
              ? "yumuşuyor"
              : "katı + sıvı (sıcaklık sabit)"
            : "katı",
    ],
    [
      "Fark",
      "Kristal katı belirli sıcaklıkta erir (yatay çizgi). Amorf katı belirli bir erime noktası olmadan yumuşar.",
    ],
  ],
}
ST.kolig = {
  n: "Çözeltilerde kaynama ve donma",
  g: "10",
  ui: [
    [
      "c",
      "l",
      "Çözünen",
      [
        ["1", "Şeker (i = 1)"],
        ["2", "NaCl (i = 2)"],
        ["3", "CaCl₂ (i = 3)"],
      ],
    ],
    ["s", "m", "Molalite", 0, 4, 0.1, "mol/kg"],
    ["s", "T", "Banyo sıcaklığı", -25, 110, 0.5, "°C"],
  ],
  init: () => ({ l: "2", m: 1, T: 20 }),
  draw(s, dt, c) {
    const db = 0.512 * s.m * s.l,
      df = 1.86 * s.m * s.l
    s.db = db
    s.df = df
    ;[
      [-1, "Saf su", 100, 0],
      [1, "Çözelti", 100 + db, -df],
    ].forEach(([k, n, b, f]) => {
      const x = c + k * Math.min(150, W * 0.23),
        y = BY - 20
      box(x - 80, y - 220, 160, 220, 14, "rgba(225,247,255,.10)")
      const ice = s.T <= f,
        bo = s.T >= b
      liq(
        x - 76,
        y - 150,
        152,
        146,
        ice ? [215, 240, 252, 0.95] : k > 0 ? [120, 205, 215, 0.75] : [110, 200, 240, 0.7],
      )
      if (ice)
        for (let i = 0; i < 16; i++) {
          X.strokeStyle = "rgba(50,83,104,.9)"
          X.lineWidth = 1.6
          const a = i * 2.4,
            px = x + Math.sin(i * 5) * 62,
            py = y - 14 - ((i * 0.618) % 1) * 124
          for (let j = 0; j < 3; j++) {
            const q = a + j * 1.047
            X.beginPath()
            X.moveTo(px - Math.cos(q) * 10, py - Math.sin(q) * 10)
            X.lineTo(px + Math.cos(q) * 10, py + Math.sin(q) * 10)
            X.stroke()
          }
        }
      if (bo)
        for (let i = 0; i < 30; i++) {
          const q = (i * 0.618 + time * 0.8) % 1
          X.fillStyle = "rgba(255,255,255,.7)"
          X.beginPath()
          X.arc(x + Math.sin(i * 7 + time * 2) * 68, y - 6 - q * 142, 2 + q * 6, 0, 7)
          X.fill()
        }
      if (k > 0 && !ice)
        for (let i = 0; i < s.m * s.l * 5; i++)
          ball(
            x + Math.sin(i * 2.7 + time * 0.7) * 66,
            y - 10 - ((i * 0.618 + Math.sin(time * 0.4 + i) * 0.05 + 1) % 1) * 132,
            5,
            i % 2 ? "#ff8a3d" : "#ffd24a",
          )
      box(x - 80, y - 220, 160, 220, 14, null, GL, 3)
      tag(ice ? "DONDU" : bo ? "KAYNIYOR" : "sıvı", x, y - 246, ice ? "#bfe8ff" : bo ? "#ff9d7a" : "#7ff0c0")
      txt(n, x, y - 278, 22)
      txt("kn: " + N1(b, 2) + " °C", x, y - 306, 16, "#ffb98a")
      txt("dn: " + N1(f, 2) + " °C", x, y - 328, 16, "#bfe8ff")
    })
    tag(N1(s.T) + " °C", c, 130, "#ffd24a")
  },
  info: (s) => [
    ["ΔTk = Kk·m·i", N1(s.db, 2) + " °C yükselme"],
    ["ΔTd = Kd·m·i", N1(s.df, 2) + " °C alçalma"],
    ["Günlük hayat", "Yollara tuz dökülmesi, antifriz kullanılması."],
  ],
}
ST.no2 = {
  n: "2NO₂ ⇌ N₂O₄ dengesi",
  g: "11",
  ui: [
    ["s", "T", "Sıcaklık", 0, 100, 1, "°C"],
    ["s", "V", "Şırınga hacmi", 20, 100, 1, "mL"],
  ],
  init: () => ({ T: 25, V: 60, x: 0.3, q: [] }),
  draw(s, dt, c) {
    const n = 0.0024,
      V = s.V / 1000,
      K = 0.0059 * Math.exp((-57200 / 8.314) * (1 / (s.T + 273) - 1 / 298)),
      a = (4 * n) / V,
      al = (-K + Math.sqrt(K * K + 4 * a * K)) / (2 * a)
    s.K = K
    s.V2 ??= s.V
    s.V2 += (s.V - s.V2) * Math.min(1, dt * 9)
    s.x += (clamp(al, 0, 1) - s.x) * Math.min(1, dt * 0.5 * speed)
    const C = (2 * n * s.x) / (s.V2 / 1000)
    s.C = C
    const w = Math.min(330, W * 0.55),
      x = c - w / 2,
      y = 300,
      L = (w * s.V2) / 100,
      al2 = 1 - Math.exp(-C * 62)
    box(x, y - 62, w, 124, 10, "rgba(225,247,255,.10)")
    X.fillStyle = rgb([176, 62, 14], al2)
    X.fillRect(x + 3, y - 59, L, 118)
    const N = 30
    while (s.q.length < N) s.q.push({ x: Math.random(), y: rnd(-48, 48), a: rnd(0, 6.3) })
    s.q.forEach((p, i) => {
      p.x += Math.cos(p.a) * dt * (0.3 + s.T / 200)
      p.y += Math.sin(p.a) * dt * 70
      if (p.x < 0.04 || p.x > 0.96) ((p.a = Math.PI - p.a), (p.x = clamp(p.x, 0.04, 0.96)))
      if (Math.abs(p.y) > 48) ((p.a = -p.a), (p.y = clamp(p.y, -48, 48)))
      const px = x + 3 + p.x * L,
        py = y + p.y
      if (i / N < s.x) {
        for (const k of [-9, 9]) {
          ball(px + k, py, 6, "#8c2f12")
          ball(px + k, py - 7, 4, "#ff8a70")
        }
      } else {
        ball(px - 5, py, 6, "#dfe9ee")
        ball(px + 5, py, 6, "#dfe9ee")
      }
    })
    box(x, y - 62, w, 124, 10, null, GL, 3.5)
    X.fillStyle = "#8fa3ad"
    X.fillRect(x + 4 + L, y - 59, 12, 118)
    X.fillRect(x + 16 + L, y - 8, w - L + 70, 16)
    box(x + w + 76 - 0 * L + 0, y - 40, 14, 80, 4, "#5b6b75")
    if (s.T > 40)
      for (let i = 0; i < 4; i++) flame(X, x + w * (0.2 + i * 0.2), y + 118, s.T * 0.4, [255, 140, 40], time + i)
    if (s.T < 12)
      for (let i = 0; i < 9; i++)
        box(x + (i * w) / 9, y + 74 + Math.sin(i * 3) * 5, 26, 26, 4, "rgba(220,245,255,.85)")
    tag("NO₂ (kahverengi): %" + N1(s.x * 100, 0), c - W * 0.2, 170, "#ffb07a")
    tag("N₂O₄ (renksiz): %" + N1(100 - s.x * 100, 0), c + W * 0.2, 170, "#cfe6ff")
    tag(s.T + " °C   " + N1(s.V2, 0) + " mL", c, 470, "#ffd24a")
  },
  info: (s) => [
    ["Kd (N₂O₄ ⇌ 2NO₂)", (s.K || 0).toExponential(2).replace(".", ",")],
    ["Sıcaklık", "NO₂ oluşumu endotermiktir: ısıtınca renk koyulaşır."],
    ["Basınç", "Sıkıştırınca renk önce derişimden koyulaşır, sonra denge az mollü N₂O₄ yönüne kayar."],
  ],
}
const FU = {
  fin: ["Fındık", 26.5, 1, [150, 90, 45]],
  cev: ["Ceviz", 27.5, 1, [190, 140, 85]],
  bad: ["Badem", 24.5, 1, [185, 115, 60]],
  sek: ["Şeker", 16.5, 1, [250, 250, 250]],
  met: ["Metanol", 22.7, 0],
  eta: ["Etanol", 29.7, 0],
  pro: ["1-Propanol", 33.6, 0],
  pr2: ["2-Propanol", 33.4, 0],
  but: ["1-Bütanol", 36.1, 0],
  bu2: ["2-Bütanol", 35.9, 0],
  pen: ["1-Pentanol", 37.7, 0],
  pe2: ["2-Pentanol", 37.5, 0],
}
ST.yakma = {
  n: "Yanma ısısı ölçümü",
  g: "11",
  ui: [
    ["c", "l", "Yakıt", Object.entries(FU).map(([k, v]) => [k, v[0]])],
    ["s", "m", "Yakıt kütlesi", 0.2, 1, 0.1, "g"],
    ["b", "go", "Yak"],
  ],
  init: () => ({ l: "fin", m: 0.5, t: -1, T: 22, rec: {} }),
  ch: (s) => {
    s.t = -1
    s.T = 22
  },
  act: (s) => {
    s.t = 0
    s.T = 22
  },
  draw(s, dt, c) {
    const F = FU[s.l],
      e = 0.62,
      dT = (F[1] * s.m * e) / (0.1 * 4.18)
    if (s.t >= 0 && s.t < 1) {
      s.t = Math.min(1, s.t + dt * 0.14 * speed)
      s.T = 22 + dT * s.t
      if (s.t >= 1) s.rec[s.l] = [F[0], (dT * 0.418) / s.m / e]
    }
    const x = c - W * 0.14,
      y = BY
    line(
      [
        [x - 120, y - 4],
        [x - 120, y - 420],
      ],
      "#7d8c95",
      8,
    )
    box(x - 150, y - 10, 90, 10, 3, "#7d8c95")
    line(
      [
        [x - 120, y - 300],
        [x - 40, y - 300],
      ],
      "#7d8c95",
      6,
    )
    box(x - 46, y - 360, 92, 140, 8, "rgba(225,247,255,.12)")
    liq(x - 43, y - 320, 86, 97, [110, 200, 240, 0.7])
    if (s.t >= 0 && s.t < 1)
      for (let i = 0; i < 10; i++) {
        const q = (i * 0.618 + time * 0.5) % 1
        ball(x + Math.sin(i * 7) * 34, y - 226 - q * 88, 2, "#fff")
      }
    box(x - 46, y - 360, 92, 140, 8, null, GL, 3)
    X.fillStyle = "#fff"
    X.fillRect(x + 16, y - 420, 8, 180)
    X.fillStyle = "#e2362e"
    X.fillRect(x + 18, y - 250 - (s.T - 10) * 1.4, 4, (s.T - 10) * 1.4 + 8)
    const b = s.t >= 0 && s.t < 1
    if (F[2]) {
      line(
        [
          [x, y],
          [x, y - 96],
        ],
        "#8494a0",
        4,
      )
      box(x - 24, y - 8, 48, 8, 3, "#5b6b75")
      const r = (1 - 0.75 * Math.max(0, s.t)) * 18
      ball(x, y - 108, r, mixc(F[3], [25, 20, 18], clamp(s.t * 2, 0, 1)))
      if (b) flame(X, x, y - 112, 100, [255, 160, 45], time)
    } else {
      X.fillStyle = "rgba(160,215,240,.7)"
      X.beginPath()
      X.ellipse(x, y - 38, 46, 36, 0, 0, 7)
      X.fill()
      box(x - 10, y - 88, 20, 18, 2, "#b88a3a")
      if (b) flame(X, x, y - 88, 110, [255, 170, 60], time, s.l == "met" || s.l == "eta")
    }
    if (b && Math.random() < 0.2)
      addP({ k: "puf", x, y: y - 180, vy: -40, r: 14, gr: 20, c: [120, 120, 120], a: 0.2, l: 2 })
    tag("100 mL su: " + N1(s.T) + " °C", x, y - 446, "#ff9d7a")
    const R = Object.values(s.rec)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
    txt("Ölçülen enerji (kJ/g)", c + W * 0.12, 160, 17, "#fff", "left")
    R.forEach(([n, v], i) => {
      box(c + W * 0.12, 178 + i * 38, (W * 0.34 * v) / 40, 24, 4, "#ff8a3d")
      txt(n + "  " + N1(v / 0.1 / 10, 1), c + W * 0.12 + 8, 196 + i * 38, 15, "#fff", "left")
    })
  },
  info: (s) => [
    [
      "Hesap",
      "Q = m·c·ΔT = 100 g × 4,18 J/(g·°C) × " + N1(s.T - 22) + " °C = " + N1((s.T - 22) * 0.418, 2) + " kJ",
    ],
    ["Not", "Isının yaklaşık %38’i havaya kaçar; grafik bu kayba göre düzeltilmiştir."],
  ],
}
ST.bioh = {
  n: "Atıktan yeşil hidrojen",
  g: "11",
  ui: [
    [
      "c",
      "l",
      "Atık",
      [
        ["1", "Meyve kabuğu"],
        [".75", "Ekmek artığı"],
        [".35", "Sebze sapı"],
        [".05", "Kâğıt"],
      ],
    ],
    ["s", "T", "Sıcaklık", 10, 70, 1, "°C"],
    [
      "c",
      "d",
      "Ortam",
      [
        ["1", "Karanlık, havasız"],
        [".12", "Işıklı, havalı"],
      ],
    ],
    ["b", "go", "72 saat beklet"],
  ],
  init: () => ({ l: "1", T: 35, d: "1", t: -1, v: 0, best: 0 }),
  ch: (s) => {
    s.t = -1
    s.v = 0
  },
  act: (s) => {
    s.t = 0
    s.v = 0
  },
  draw(s, dt, c) {
    const r = 180 * s.l * s.d * Math.exp(-(((s.T - 36) / 11) ** 2))
    if (s.t >= 0 && s.t < 1) {
      s.t = Math.min(1, s.t + dt * 0.12 * speed)
      s.v = r / (1 + Math.exp(-(s.t - 0.45) * 12))
      s.best = Math.max(s.best, s.v)
    }
    const x = c - 120,
      y = BY
    box(x - 70, y - 190, 140, 190, 20, "rgba(225,247,255,.12)")
    liq(x - 66, y - 140, 132, 136, s.d == "1" ? [120, 95, 55, 0.9] : [150, 140, 80, 0.85])
    for (let i = 0; i < 22; i++) {
      const a = i * 2.4
      box(
        x + Math.sin(a) * 54 - 6,
        y - 16 - ((i * 0.618 + Math.sin(time * 0.3 + i) * 0.03) % 1) * 110,
        13,
        9,
        3,
        ["#f29b38", "#d8482f", "#7fae3c"][i % 3],
      )
    }
    if (s.t >= 0 && s.t < 1)
      for (let i = 0; i < r / 7; i++) {
        const q = (i * 0.618 + time * 0.6) % 1
        X.fillStyle = "rgba(255,255,255,.7)"
        X.beginPath()
        X.arc(x + Math.sin(i * 9) * 58, y - 8 - q * 130, 3, 0, 7)
        X.fill()
      }
    box(x - 70, y - 190, 140, 190, 20, null, GL, 3)
    X.strokeStyle = "#d98a4a"
    X.lineWidth = 7
    X.beginPath()
    X.moveTo(x, y - 186)
    X.bezierCurveTo(x, y - 300, x + 170, y - 300, c + 130, y - 30)
    X.stroke()
    liq(c + 60, y - 50, 170, 46, [110, 200, 240, 0.7])
    box(c + 96, y - 300, 60, 276, 10, "rgba(225,247,255,.12)")
    liq(c + 99, y - 296 + s.v * 1.3, 54, 268 - s.v * 1.3, [110, 200, 240, 0.7])
    box(c + 96, y - 300, 60, 276, 10, null, GL, 2.6)
    tag(N1(s.v, 0) + " mL H₂", c + 126, y - 324, "#ffd24a")
    if (s.d == "1") {
      X.fillStyle = "rgba(3,20,26,.35)"
      X.fillRect(x - 90, y - 210, 180, 210)
    }
    tag(N1(Math.max(0, s.t) * 72, 0) + ". saat", x, y - 222)
  },
  info: (s) => [
    ["En yüksek verim", N1(s.best, 0) + " mL"],
    ["İpucu", "Bakteriler havasız ortamda, 35 °C dolayında ve şekerli atıkta daha çok H₂ üretir."],
  ],
}
ST.mplas = {
  n: "Mikroplastikleri yoğunlukla ayırma",
  g: "11",
  ui: [
    ["s", "s", "Çözünen tuz (NaCl)", 0, 35, 1, "g/100 mL"],
    ["b", "go", "Karıştır ve beklet"],
  ],
  init: () => ({ s: 0, t: 1 }),
  act: (s) => (s.t = 0),
  draw(s, dt, c) {
    s.t = Math.min(1, s.t + dt * 0.2)
    const d = 1 + s.s * 0.0066
    s.d = d
    const y = BY - 8,
      L = [
        ["PP", 0.91, "#57e0ff"],
        ["PE", 0.95, "#ffffff"],
        ["PS", 1.05, "#ffd24a"],
        ["PA (naylon)", 1.14, "#ff8a3d"],
        ["PVC", 1.38, "#ff5f8f"],
        ["PET", 1.38, "#b48cff"],
        ["Kum", 2.6, "#b08a58"],
      ]
    box(c - 150, y - 330, 300, 330, 12, "rgba(225,247,255,.10)")
    liq(c - 146, y - 280, 292, 276, [80, 170, 210, 0.6])
    let fl = 0
    L.forEach(([n, r, cl], i) => {
      const up = r < d
      fl += up && r < 2
      for (let j = 0; j < 9; j++) {
        const h = ((i * 9 + j) * 0.618) % 1,
          tgt = up ? 268 - h * 16 : 6 + h * 14,
          cur = 140 + Math.sin(j * 3 + i + time * 3) * 120,
          py = y - (cur + (tgt - cur) * Math.min(1, s.t * (1 + h) * 1.1)),
          px = c + Math.sin((i * 9 + j) * 2.4) * 134
        X.fillStyle = cl
        X.save()
        X.translate(px, py)
        X.rotate(j + time * (1 - s.t))
        X.fillRect(-5, -3.5, 10, 7)
        X.restore()
      }
      txt((up ? "▲ " : "▼ ") + n + "  " + N1(r, 2), c + 166, y - 300 + i * 34, 16, cl, "left")
    })
    s.fl = fl
    box(c - 150, y - 330, 300, 330, 12, null, GL, 3)
    tag("Çözelti yoğunluğu " + N1(d, 2) + " g/mL", c, y - 352, "#ffd24a")
  },
  info: (s) => [
    ["Yüzen tür", s.fl + " plastik türü"],
    ["İlke", "Çözeltiden daha az yoğun olan plastik yüzer; tuz ekledikçe daha çok tür yüzeye çıkar."],
  ],
}
const GM = [
  ["Mg", -2.37, 2, [200, 206, 212]],
  ["Al", -1.66, 3, [190, 198, 206]],
  ["Zn", -0.76, 2, [150, 160, 172]],
  ["Fe", -0.44, 2, [98, 100, 106]],
  ["Ni", -0.25, 2, [165, 165, 155], [110, 200, 120]],
  ["Sn", -0.14, 2, [195, 198, 200]],
  ["Pb", -0.13, 2, [88, 92, 104]],
  ["Cu", 0.34, 2, [200, 104, 52], [50, 130, 220]],
  ["Ag", 0.8, 1, [225, 230, 238]],
]
ST.galvan = {
  n: "Galvanik hücre",
  g: "12",
  ui: [
    ["c", "a", "Sol elektrot", GM.map((m) => [m[0], m[0]])],
    ["c", "b", "Sağ elektrot", GM.map((m) => [m[0], m[0]])],
    ["s", "ca", "Sol derişim (log)", -4, 0, 0.5, ""],
    ["s", "cb", "Sağ derişim (log)", -4, 0, 0.5, ""],
    ["s", "T", "Sıcaklık", 5, 80, 1, "°C"],
    [
      "c",
      "k",
      "Tuz köprüsü",
      [
        ["1", "Takılı"],
        ["0", "Çıkar"],
      ],
    ],
  ],
  init: () => ({ a: "Zn", b: "Cu", ca: 0, cb: 0, T: 25, k: "1", w: 0 }),
  ch: (s) => (s.w = 0),
  draw(s, dt, c) {
    const A = GM.find((m) => m[0] == s.a),
      B = GM.find((m) => m[0] == s.b),
      R = 0.0001984 * (s.T + 273),
      Ea = A[1] + (R / A[2]) * s.ca,
      Eb = B[1] + (R / B[2]) * s.cb,
      E = s.k == "1" ? Math.abs(Ea - Eb) : 0,
      left = Ea < Eb
    s.E = E
    s.an = left ? s.a : s.b
    s.kt = left ? s.b : s.a
    if (E > 0.01) s.w = Math.min(1, s.w + dt * 0.03 * speed)
    const D = Math.min(160, W * 0.26),
      y = BY
    ;[
      [-1, A, s.ca, left],
      [1, B, s.cb, !left],
    ].forEach(([k, M, lc, an]) => {
      const x = c + k * D
      box(x - 76, y - 180, 152, 180, 12, "rgba(225,247,255,.12)")
      const ic = M[4] || [170, 215, 235],
        f = 0.25 + 0.6 * (1 + lc / 4)
      liq(x - 72, y - 136, 144, 132, [...ic, M[4] ? f : 0.55])
      const th = an ? 20 - 9 * s.w : 20 + 12 * s.w * (E > 0.01)
      const g = X.createLinearGradient(x - 14, 0, x + 14, 0)
      g.addColorStop(0, rgb(M[3].map((q) => q * 0.7)))
      g.addColorStop(0.4, rgb(M[3].map((q) => Math.min(255, q * 1.2 + 15))))
      g.addColorStop(1, rgb(M[3].map((q) => q * 0.75)))
      X.fillStyle = g
      X.fillRect(x - th / 2 - k * 14, y - 230, th, 200)
      if (E > 0.01 && s.k == "1")
        for (let i = 0; i < 8; i++) {
          const q = (i * 0.37 + time * 0.4) % 1,
            px = x - k * 14 + (an ? -k * 1 : k * -1) * (an ? q : 1 - q) * -46 * k * k
          ball(
            x - k * 14 + (an ? 1 : -1) * (k > 0 ? -1 : 1) * 0 + (k > 0 ? -1 : 1) * ((an ? q : 1 - q) * 44 + 10),
            y - 40 - ((i * 0.618) % 1) * 86,
            6.5,
            rgb(M[4] || M[3]),
          )
        }
      box(x - 76, y - 180, 152, 180, 12, null, GL, 3)
      txt(
        M[0] + " | " + M[0] + (M[2] == 1 ? "⁺" : M[2] == 2 ? "²⁺" : "³⁺"),
        x,
        y + 26,
        17,
        "#07303c",
        "center",
        700,
      )
      txt(N1(10 ** lc, 10 ** lc < 0.01 ? 4 : 2) + " M", x + k * 30, y - 10, 13, "#07303c")
      tag(E > 0.01 ? (an ? "ANOT (−)" : "KATOT (+)") : "—", x - k * 8, y - 252, an ? "#9fd8ff" : "#ffb98a")
    })
    if (s.k == "1") {
      line(
        [
          [c - D + 48, y - 60],
          [c - D + 48, y - 210],
          [c + D - 48, y - 210],
          [c + D - 48, y - 60],
        ],
        "#f2e3c0",
        24,
      )
      if (E > 0.01)
        for (let i = 0; i < 8; i++) {
          const q = (i / 8 + time * 0.12) % 1,
            px = c - D + 48 + (2 * D - 96) * (i % 2 ? q : 1 - q)
          const pos = (i % 2 == 1) == left
          ball(px, y - 210, 8, pos ? "#ff7a3d" : "#35b7e8")
          txt(pos ? "K⁺" : "NO₃⁻", px, y - 207, 8, "#07303c")
        }
    }
    const yt = y - 300
    line(
      [
        [c - D + 14, y - 230],
        [c - D + 14, yt - 30],
        [c - 46, yt - 30],
      ],
      "#e2362e",
      4,
    )
    line(
      [
        [c + D - 14, y - 230],
        [c + D - 14, yt - 30],
        [c + 46, yt - 30],
      ],
      "#22282c",
      4,
    )
    box(c - 52, yt - 72, 104, 82, 12, "#ffd24a")
    tag(N1(E, 2) + " V", c, yt - 32)
    if (E > 0.01) {
      for (let i = 0; i < 7; i++) {
        const q = (i / 7 + time * 0.22) % 1,
          f = left ? q : 1 - q,
          L = 2 * D - 28,
          px = c - D + 14 + L * f
        if (Math.abs(px - c) < 50) continue
        ball(px, yt - 30, 9, "#57e0ff")
        txt("e⁻", px, yt - 26, 11, "#07303c", "center", 700)
      }
      const b = Math.min(1, E / 1.5)
      X.globalAlpha = b
      X.drawImage(puff([255, 230, 110]), c - 60, yt - 170, 120, 120)
      X.globalAlpha = 1
      ball(c, yt - 106, 16, rgb(mixc([110, 105, 85], [255, 248, 180], b)))
    }
  },
  info(s) {
    const note = ["Nernst", "Derişim ve sıcaklık değişince pil gerilimi değişir."]
    if (s.k !== "1") return [["Devre", "Tuz köprüsü çıkarıldı. Sürekli akım yok."], note]
    if (!(s.E > 0.01)) return [["Devre", "Bu gerilimde simülasyonda net madde aktarımı yok."], note]
    const ion = (metal) => metal + ["", "⁺", "²⁺", "³⁺"][GM.find((m) => m[0] === metal)[2]]
    return [
      ["Hücre şeması", `${s.an} | ${ion(s.an)} ‖ ${ion(s.kt)} | ${s.kt}`],
      ["Anot", s.an + " yükseltgenir, elektrodun kütlesi azalır."],
      ["Katot", ion(s.kt) + " indirgenir, elektrodun kütlesi artar."],
      note,
    ]
  },
}
ST.hofman = {
  n: "Elektroliz: su ve ergimiş tuz",
  g: "12",
  ui: [
    [
      "c",
      "m",
      "Elektrolit",
      [
        ["su", "Su + Na₂SO₄"],
        ["nacl", "Ergimiş NaCl"],
        ["pbbr", "Ergimiş PbBr₂"],
      ],
    ],
    ["s", "U", "Gerilim", 0, 12, 0.5, "V"],
    ["b", "re", "Tüpleri doldur"],
  ],
  init: () => ({ m: "su", U: 6, h: 0 }),
  ch: (s, k) => {
    if (k == "m") s.h = 0
  },
  act: (s) => (s.h = 0),
  draw(s, dt, c) {
    const th = { su: 1.8, nacl: 4, pbbr: 2 }[s.m],
      I = Math.max(0, s.U - th) * 0.12
    s.I = I
    const y = BY
    box(c - 60, 60, 120, 40, 6, "#38505b")
    tag(N1(s.U) + " V   " + N1(I, 2) + " A", c, 82)
    if (s.m == "su") {
      s.h = Math.min(100, s.h + I * dt * 6 * speed)
      ;[
        [-1, "H₂", s.h, "KATOT (−)", "#1c1f22"],
        [1, "O₂", s.h / 2, "ANOT (+)", "#e2362e"],
      ].forEach(([k, g, h, n, cl]) => {
        const x = c + k * 70
        box(x - 22, 150, 44, 310, 8, "rgba(225,247,255,.12)")
        liq(x - 19, 154 + h * 2, 38, 304 - h * 2, [110, 200, 240, 0.7])
        if (I > 0)
          for (let i = 0; i < (k < 0 ? 16 : 8); i++) {
            const q = (i * 0.618 + time * 0.55) % 1
            X.fillStyle = "rgba(255,255,255,.85)"
            X.beginPath()
            X.arc(x + Math.sin(i * 9) * 13, 440 - q * (280 - h * 2), 2.6, 0, 7)
            X.fill()
          }
        X.fillStyle = "#50585e"
        X.fillRect(x - 4, 400, 8, 70)
        box(x - 22, 150, 44, 310, 8, null, GL, 2.6)
        txt(g + "  " + N1(h, 0) + " mL", x + k * 34, 180, 19, "#fff", k < 0 ? "right" : "left", 700)
        txt(n, x + k * 34, 440, 15, k < 0 ? "#9fd8ff" : "#ffb98a", k < 0 ? "right" : "left")
        line(
          [
            [x, 470],
            [x, 500],
            [x + k * 60, 500],
            [x + k * 60, 110],
            [c + k * 30, 96],
          ],
          cl,
          3,
        )
      })
      X.fillStyle = "rgba(110,200,240,.7)"
      X.fillRect(c - 50, 440, 100, 18)
      box(c - 16, 170, 32, 290, 8, "rgba(110,200,240,.35)", GL, 2)
    } else {
      s.h = Math.min(100, s.h + I * dt * 4 * speed)
      const na = s.m == "nacl"
      box(c - 170, 280, 340, 240, 20, "#7b5b48")
      X.save()
      X.beginPath()
      X.roundRect(c - 155, 292, 310, 214, 14)
      X.clip()
      let g = X.createLinearGradient(0, 300, 0, 510)
      g.addColorStop(0, na ? "#ffb066" : "#e39a4c")
      g.addColorStop(1, na ? "#ff7a30" : "#c96a28")
      X.fillStyle = g
      X.fillRect(c - 160, 310, 320, 210)
      // Her formül birimi NaCl için iki, PbBr₂ için üç iyon içerir.
      const ionsPerUnit = na ? 2 : 3
      const units = na ? 11 : 7
      for (let i = 0; i < units * ionsPerUnit; i++) {
        const neg = i % ionsPerUnit !== 0,
          q = I > 0 ? (i * 0.137 + time * 0.16) % 1 : 0.5,
          px = c + (neg ? 1 : -1) * (-110 + q * 200) * 1 + (I > 0 ? 0 : Math.sin(i * 3 + time) * 90),
          py = 330 + ((i * 0.618) % 1) * 160
        ball(px, py, 12, neg ? "#35b7e8" : "#ff5f3d")
        txt(neg ? (na ? "Cl⁻" : "Br⁻") : na ? "Na⁺" : "Pb²⁺", px, py + 4, 10, "#07303c", "center", 700)
      }
      X.fillStyle = na ? "#e3e7e8" : "#7b8290"
      X.beginPath()
      X.ellipse(c - 100, na ? 316 : 500, 50 * Math.min(1, s.h / 40), na ? 8 : 14 * Math.min(1, s.h / 60), 0, 0, 7)
      X.fill()
      X.restore()
      for (const k of [-1, 1]) {
        X.fillStyle = "#2c3136"
        X.fillRect(c + k * 100 - 8, 200, 16, 250)
        line(
          [
            [c + k * 100, 200],
            [c + k * 100, 80],
            [c + k * 62, 80],
          ],
          k < 0 ? "#1c1f22" : "#e2362e",
          4,
        )
        txt(k < 0 ? "KATOT (−)" : "ANOT (+)", c + k * 120, 190, 16, k < 0 ? "#9fd8ff" : "#ffb98a")
      }
      if (I > 0 && Math.random() < 0.6)
        addP({
          k: "puf",
          x: c + 100 + rnd(-14, 14),
          y: 300,
          vy: -50,
          r: 14,
          gr: 20,
          c: na ? [190, 215, 70] : [190, 80, 30],
          a: 0.5,
          l: 2,
        })
      if (I > 0) {
        txt(na ? "Na(s) toplanıyor" : "Pb(s) toplanıyor", c - 120, 548, 16, "#07303c")
        txt(na ? "Cl₂(g) çıkıyor" : "Br₂(g) çıkıyor", c + 120, 548, 16, "#07303c")
      } else txt("Elektroliz yok", c, 548, 16, "#07303c")
    }
  },
  info: (s) =>
    s.m == "su"
      ? [
          ["Hacim oranı H₂ : O₂", s.h > 1 ? "2 : 1" : "—"],
          ["Katot", "4H₂O + 4e⁻ → 2H₂ + 4OH⁻"],
          ["Anot", "2H₂O → O₂ + 4H⁺ + 4e⁻"],
        ]
      : [
          ["Katot", s.m == "nacl" ? "Na⁺ + e⁻ → Na" : "Pb²⁺ + 2e⁻ → Pb"],
          ["Anot", s.m == "nacl" ? "2Cl⁻ → Cl₂ + 2e⁻" : "2Br⁻ → Br₂ + 2e⁻"],
        ],
}
ST.kapla = {
  n: "Elektrolizle bakır kaplama",
  g: "12",
  ui: [
    [
      "c",
      "m",
      "Kaplama metali",
      [
        ["Cu", "Bakır"],
        ["Ag", "Gümüş"],
        ["Ni", "Nikel"],
      ],
    ],
    ["s", "I", "Akım", 0, 3, 0.1, "A"],
    ["s", "d", "Süre", 1, 60, 1, "dk"],
    ["b", "go", "Akımı ver"],
  ],
  init: () => ({ m: "Cu", I: 1, d: 20, t: -1, g: 0 }),
  ch: (s, k) => {
    if (k == "m") {
      s.t = -1
      s.g = 0
    }
  },
  act: (s) => {
    s.t = 0
    s.g = 0
  },
  draw(s, dt, c) {
    const D = {
        Cu: [63.5, 2, [205, 108, 55], [50, 130, 220, 0.65]],
        Ag: [107.9, 1, [230, 235, 242], [210, 230, 240, 0.5]],
        Ni: [58.7, 2, [175, 175, 160], [90, 190, 110, 0.6]],
      }[s.m],
      tot = (D[0] * s.I * s.d * 60) / (D[1] * 96485)
    s.tot = tot
    if (s.t >= 0 && s.t < 1) {
      s.t = Math.min(1, s.t + dt * 0.15 * speed)
      s.g = tot * s.t
    }
    const y = BY - 6
    box(c - 180, y - 250, 360, 250, 14, "rgba(225,247,255,.10)")
    liq(c - 176, y - 205, 352, 201, D[3])
    const k = clamp(s.g / 0.35, 0, 1),
      col = rgb(mixc([120, 126, 132], D[2], k))
    const er = 1 - clamp(s.g * 0.25, 0, 0.5)
    X.fillStyle = rgb(D[2])
    X.fillRect(c - 120 - 13 * er, y - 290, 26 * er, 240)
    X.save()
    X.translate(c + 110, y - 130)
    X.strokeStyle = col
    X.lineWidth = 15 + k * 4
    X.beginPath()
    X.arc(0, -50, 28, 0, 7)
    X.stroke()
    X.fillStyle = col
    X.fillRect(-8 - k * 2, -24, 16 + k * 4, 110)
    X.fillRect(6, 50, 24 + k * 2, 12)
    X.fillRect(6, 70, 18 + k * 2, 12)
    X.restore()
    line(
      [
        [c + 110, y - 216],
        [c + 110, y - 330],
        [c + 46, y - 352],
      ],
      "#1c1f22",
      3.5,
    )
    line(
      [
        [c - 120, y - 290],
        [c - 120, y - 330],
        [c - 46, y - 352],
      ],
      "#e2362e",
      3.5,
    )
    box(c - 54, y - 386, 108, 54, 8, "#38505b")
    tag(N1(s.t >= 0 && s.t < 1 ? s.I : 0) + " A", c, y - 356)
    if (s.t >= 0 && s.t < 1 && s.I > 0)
      for (let i = 0; i < 14; i++) {
        const q = (i / 14 + time * 0.2) % 1
        ball(c - 100 + q * 180, y - 40 - ((i * 0.618) % 1) * 140, 7, rgb(D[2]))
      }
    box(c - 180, y - 250, 360, 250, 14, null, GL, 3)
    txt("ANOT (+) " + s.m, c - 120, y - 302, 15, "#ffb98a")
    txt("KATOT (−) demir anahtar", c + 116, y - 226, 15, "#9fd8ff")
    tag("Biriken: " + N1(s.g, 3) + " g", c, y - 20, "#ffd24a")
  },
  info: (s) => [
    ["Faraday", "m = M·I·t / (n·F) = " + N1(s.tot, 3) + " g"],
    ["Yorum", "Biriken kütle akımla ve süreyle doğru orantılıdır."],
  ],
}
ST.koroz = {
  n: "Demirin paslanması",
  g: "12",
  ui: [["s", "d", "Geçen süre", 0, 14, 1, "gün"]],
  init: () => ({ d: 0, s: 0 }),
  draw(s, dt, c) {
    s.s += (s.d - s.s) * Math.min(1, dt * 2)
    const L = [
      ["Kuru hava", 0, 0],
      ["Kaynatılmış su, yağ", 0.03, 1],
      ["Su + hava", 0.6, 2],
      ["Tuzlu su + hava", 1, 3],
      ["Zn sarılı, tuzlu su", 0.04, 4],
      ["Cu sarılı, tuzlu su", 1.3, 5],
    ]
    const y = BY - 4
    L.forEach(([n, k, t], i) => {
      const x = c + (i - 2.5) * Math.min(105, W * 0.158),
        r = clamp((k * s.s) / 9, 0, 1)
      box(x - 28, y - 300, 56, 300, 26, "rgba(225,247,255,.10)")
      if (t > 0) liq(x - 25, y - 150, 50, 146, mixc([140, 210, 235], [190, 110, 45], r * 0.55).concat(0.6))
      if (t == 1) liq(x - 25, y - 172, 50, 22, [240, 205, 80, 0.8])
      if (t == 0)
        for (let j = 0; j < 8; j++) ball(x - 16 + (j % 4) * 11, y - 14 - ((j / 4) | 0) * 10, 6, "#e8f3f8")
      X.fillStyle = rgb(mixc([140, 146, 152], [165, 75, 25], r))
      X.fillRect(x - 5, y - 240, 10, 205)
      X.fillRect(x - 13, y - 246, 26, 8)
      X.beginPath()
      X.moveTo(x - 5, y - 36)
      X.lineTo(x + 5, y - 36)
      X.lineTo(x, y - 20)
      X.fill()
      for (let j = 0; j < r * 60; j++) {
        X.fillStyle = j % 2 ? "#b5561c" : "#8a3b12"
        X.beginPath()
        X.arc(x + Math.sin(j * 7) * 8, y - 30 - ((j * 0.618) % 1) * (t > 1 ? 170 : 120), 2.4 + r * 1.6, 0, 7)
        X.fill()
      }
      if (t == 4 || t == 5)
        for (let j = 0; j < 5; j++) {
          X.strokeStyle = t == 4 ? `rgba(170,182,195,${1 - 0.05 * s.s})` : "#c8683a"
          X.lineWidth = 6
          X.beginPath()
          X.ellipse(x, y - 70 - j * 15, 10, 4, 0.2, 0, 7)
          X.stroke()
        }
      for (let j = 0; j < r * 18; j++) ball(x - 20 + ((j * 0.618) % 1) * 40, y - 8 - (j % 3) * 4, 3, "#a24a18")
      box(x - 28, y - 300, 56, 300, 26, null, GL, 2.4)
      const w = n.split(", ")
      w.forEach((q, j) => txt(q, x, y - 330 + j * 15 - (w.length > 1 ? 8 : 0), W < 700 ? 11.9 : 13))
      tag("%" + N1(r * 100, 0), x, y - 258, r > 0.3 ? "#ffb07a" : "#7ff0c0")
    })
    tag(N1(s.s, 0) + ". gün", c, 150, "#ffd24a")
  },
  info: (s) => [
    ["Koşullar", "Paslanma için hem su hem oksijen gerekir; tuz hızlandırır."],
    ["Katodik koruma", "Zn demirden aktiftir, kurban anot olur. Cu ise paslanmayı hızlandırır."],
    ["Tepkime", "4Fe + 3O₂ + 2nH₂O → 2Fe₂O₃·nH₂O"],
  ],
}
// ---- 3B molekül ----
const ATC = {
  H: [245, 248, 250, 0.55],
  C: [70, 78, 84, 0.85],
  O: [232, 60, 50, 0.8],
  N: [60, 100, 235, 0.8],
  F: [120, 220, 120, 0.72],
  Cl: [70, 200, 80, 0.95],
  Br: [165, 70, 40, 1.05],
  S: [250, 205, 50, 1],
  P: [255, 140, 40, 1],
  B: [255, 170, 150, 0.8],
  e: [190, 150, 255, 0.6],
  Be: [140, 220, 120, 0.9],
  Na: [170, 110, 235, 0.9],
}
const VAL = { C: 4, N: 3, O: 2, F: 1, Cl: 1, Br: 1, H: 1, S: 2, P: 3, B: 3, Be: 2 }
function molB(sm, pl, cis) {
  const A = [],
    B = [],
    st = [],
    ring = {}
  let prev = -1,
    o = 1
  for (let i = 0; i < sm.length; i++) {
    const ch = sm[i]
    if (ch == "(") {
      st.push(prev)
    } else if (ch == ")") {
      prev = st.pop()
    } else if (ch == "=") o = 2
    else if (ch == "#") o = 3
    else if (/\d/.test(ch)) {
      if (ring[ch] != null) {
        B.push([ring[ch], prev, o])
        delete ring[ch]
      } else ring[ch] = prev
      o = 1
    } else {
      let e = ch
      if (/[a-z]/.test(sm[i + 1] || "")) e += sm[++i]
      A.push({ e })
      const k = A.length - 1
      if (prev >= 0) B.push([prev, k, o])
      prev = k
      o = 1
    }
  }
  const nH = A.length
  for (let i = 0; i < nH; i++) {
    const v = B.reduce((a, b) => a + (b[0] == i || b[1] == i ? b[2] : 0), 0)
    A[i].v = v
    for (let k = v; k < (VAL[A[i].e] || 0); k++) {
      A.push({ e: "H", h: i })
      B.push([i, A.length - 1, 1])
    }
  }
  const deg = (i) => B.filter((b) => b[0] == i || b[1] == i).length
  for (let i = 0; i < nH; i++) {
    const lp = { O: 2, N: 1, S: 2 }[A[i].e] || 0,
      vb = B.reduce((a, b) => a + (b[0] == i || b[1] == i ? b[2] : 0), 0)
    if (lp && deg(i) >= 2 && vb <= VAL[A[i].e])
      for (let k = 0; k < lp; k++) {
        A.push({ e: "e" })
        B.push([i, A.length - 1, 0])
      }
  }
  A.forEach((a, i) => {
    a.x = i < nH ? i * 1.25 : rnd(-0.6, 0.6) + A[a.h ?? B.find((b) => b[1] == i)[0]].x
    a.y =
      i < nH
        ? (i % 2 ? 0.7 : -0.7) * (cis && i >= 3 ? -1 : 1)
        : rnd(-1, 1) + A[a.h ?? B.find((b) => b[1] == i)[0]].y
    a.z = rnd(-0.5, 0.5)
  })
  if (cis) {
    A[0].x = -0.7
    A[0].y = 1.2
    A[1].x = 0
    A[1].y = 0
    A[2].x = 1.34
    A[2].y = 0
    A[3].x = 2
    A[3].y = 1.2
  }
  if (sm == "C1=CC=CC=C1" || sm == "C1CCCCC1")
    for (let i = 0; i < 6; i++) {
      A[i].x = Math.cos(i * 1.047) * 1.5
      A[i].y = Math.sin(i * 1.047) * 1.5
      A[i].z = pl ? 0 : i % 2 ? 0.35 : -0.35
    }
  const len = (b) =>
    b[2] == 0
      ? 0.85
      : A[b[1]].e == "H" || A[b[0]].e == "H"
        ? 1.09
        : { 1: 1.5, 2: 1.33, 3: 1.2 }[b[2]] * (/Cl|Br|S|P/.test(A[b[0]].e + A[b[1]].e) ? 1.18 : 1)
  const nb = A.map((_, i) => B.filter((b) => b[0] == i || b[1] == i).map((b) => (b[0] == i ? b[1] : b[0])))
  for (let it = 0; it < 900; it++) {
    const F = A.map(() => [0, 0, 0]),
      pu = (i, j, k) => {
        const a = A[i],
          b = A[j],
          dx = b.x - a.x,
          dy = b.y - a.y,
          dz = b.z - a.z,
          d = Math.hypot(dx, dy, dz) || 0.01,
          f = k(d) / d
        F[i][0] += f * dx
        F[i][1] += f * dy
        F[i][2] += f * dz
        F[j][0] -= f * dx
        F[j][1] -= f * dy
        F[j][2] -= f * dz
      }
    for (const b of B) pu(b[0], b[1], (d) => (d - len(b)) * 0.32)
    for (let i = 0; i < A.length; i++)
      for (let m = 0; m < nb[i].length; m++)
        for (let n = m + 1; n < nb[i].length; n++)
          pu(
            nb[i][m],
            nb[i][n],
            (d) => (-0.13 / (d * d)) * (A[nb[i][m]].e == "e" || A[nb[i][n]].e == "e" ? 1.35 * 0.45 : 1),
          )
    for (let i = 0; i < A.length; i++)
      for (let j = i + 1; j < A.length; j++) pu(i, j, (d) => (d < 4 ? -0.012 / (d * d) : 0))
    A.forEach((a, i) => {
      const s = it < 600 ? 1 : 0.5
      a.x += clamp(F[i][0] * s, -0.2, 0.2)
      a.y += clamp(F[i][1] * s, -0.2, 0.2)
      a.z += clamp(F[i][2] * s, -0.2, 0.2)
      if (
        pl &&
        (pl === 1 || pl.includes(i) || (a.h != null && pl.includes(a.h) && A[a.h].e == "C" && nb[a.h].length <= 3))
      )
        a.z *= 0.7
    })
  }
  const m = [0, 0, 0],
    R = A.filter((a) => a.e != "e")
  R.forEach((a) => {
    m[0] += a.x / R.length
    m[1] += a.y / R.length
    m[2] += a.z / R.length
  })
  A.forEach((a) => {
    a.x -= m[0]
    a.y -= m[1]
    a.z -= m[2]
  })
  const mx = Math.max(1.2, ...A.map((a) => Math.hypot(a.x, a.y, a.z)))
  let sg = 0,
    pi = 0
  B.forEach((b) => {
    if (b[2]) {
      sg++
      pi += b[2] - 1
    }
  })
  return { A, B, mx, sg, pi }
}
function lat(t) {
  const A = [],
    B = []
  if (t == "NaCl") {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        for (let k = 0; k < 4; k++)
          A.push({ e: (i + j + k) % 2 ? "Cl" : "Na", x: (i - 1.5) * 1.5, y: (j - 1.5) * 1.5, z: (k - 1.5) * 1.5 })
  } else if (t == "elmas") {
    const s = 1.78
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 2; j++)
        for (let k = 0; k < 2; k++)
          for (const p of [
            [0, 0, 0],
            [0.5, 0.5, 0],
            [0.5, 0, 0.5],
            [0, 0.5, 0.5],
            [0.25, 0.25, 0.25],
            [0.75, 0.75, 0.25],
            [0.75, 0.25, 0.75],
            [0.25, 0.75, 0.75],
          ])
            A.push({
              e: "C",
              x: (i + p[0] - 1) * s * 1.0 * 2 - 0,
              y: (j + p[1] - 1) * s * 2,
              z: (k + p[2] - 1) * s * 2,
            })
  } else
    for (let l = 0; l < 3; l++)
      for (let i = -2; i < 3; i++)
        for (let j = -2; j < 3; j++)
          for (const q of [0, 1])
            A.push({
              e: "C",
              x: i * 2.13 + (j % 2 ? 1.23 * 0.87 : 0) + (l % 2 ? 0.7 : 0),
              y: (l - 1) * 2.7,
              z: j * 1.85 + (q ? 1.23 * 0.5 * 2 : 0) * 1 - 0.6,
            })
  const d0 = { NaCl: 1.6, elmas: 1.6, grafit: 1.6 }[t]
  A.forEach((a, i) =>
    A.forEach((b, j) => {
      if (j > i && Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < d0) B.push([i, j, 1])
    }),
  )
  return { A, B, mx: Math.max(...A.map((a) => Math.hypot(a.x, a.y, a.z))) * 0.85, lat: 1 }
}
const MOL = {
  BeH2: ["BeH₂", "Be", 1, "doğrusal, 180°", "sp"],
  BF3: ["BF₃", "B(F)(F)F", 1, "üçgen düzlem, 120°", "sp²"],
  CH4: ["CH₄ (metan)", "C", 0, "düzgün dörtyüzlü, 109,5°", "sp³"],
  NH3: ["NH₃ (amonyak)", "N", 0, "üçgen piramit, 107°", "sp³"],
  H2O: ["H₂O (su)", "O", 0, "açısal, 104,5°", "sp³"],
  CO2: ["CO₂", "O=C=O", 1, "doğrusal, 180°", "sp"],
  HCN: ["HCN", "C#N", 1, "doğrusal, 180°", "sp"],
  CHCl3: ["CHCl₃ (kloroform)", "C(Cl)(Cl)Cl", 0, "dörtyüzlü", "sp³"],
  etan: ["C₂H₆ etan", "CC", 0, "alkan", "sp³"],
  eten: ["C₂H₄ eten", "C=C", 1, "alken", "sp²"],
  etin: ["C₂H₂ etin", "C#C", 1, "alkin", "sp"],
  propan: ["C₃H₈ propan", "CCC", 0, "alkan", "sp³"],
  propen: ["C₃H₆ propen", "CC=C", [0, 1, 2], "alken", "sp², sp³"],
  butan: ["C₄H₁₀ bütan", "CCCC", 0, "düz zincirli alkan", "sp³"],
  izob: ["C₄H₁₀ 2-metilpropan", "CC(C)C", 0, "bütanın zincir-dallanma izomeri", "sp³"],
  trans: ["trans-2-büten", "CC=CC", [0, 1, 2, 3], "geometrik izomer", "sp², sp³"],
  cis: ["cis-2-büten", "CC=CC", [0, 1, 2, 3], "geometrik izomer", "sp², sp³", 1],
  heks: ["C₆H₁₂ siklohekzan", "C1CCCCC1", 0, "halkalı alkan", "sp³"],
  benz: ["C₆H₆ benzen", "C1=CC=CC=C1", 1, "aromatik hidrokarbon", "sp²"],
  metol: ["CH₃OH metanol", "CO", 0, "alkol", "sp³"],
  etol: ["C₂H₅OH etanol", "CCO", 0, "alkol", "sp³"],
  eter: ["CH₃OCH₃ dimetil eter", "COC", 0, "eter; etanolün fonksiyonel grup izomeri", "sp³"],
  etnal: ["CH₃CHO etanal", "CC=O", [0, 1, 2], "aldehit", "sp², sp³"],
  aset: ["CH₃COCH₃ propanon", "CC(=O)C", [0, 1, 2, 3], "keton", "sp², sp³"],
  asit: ["CH₃COOH etanoik asit", "CC(=O)O", [0, 1, 2, 3], "karboksilik asit", "sp², sp³"],
  ester: ["CH₃COOCH₃ metil etanoat", "CC(=O)OC", [0, 1, 2, 3, 4], "ester", "sp², sp³"],
  amin: ["CH₃NH₂ metilamin", "CN", 0, "amin", "sp³"],
  amid: ["CH₃CONH₂ etanamit", "CC(=O)N", [0, 1, 2, 3], "amit", "sp², sp³"],
  NaCl: ["NaCl kristali", 0, 0, "iyonik kristal", "—"],
  elmas: ["Elmas", 0, 0, "kovalent (ağ örgülü) kristal", "sp³"],
  grafit: ["Grafit", 0, 0, "katmanlı ağ örgülü kristal", "sp²"],
}
const MC = {}
ST.mol = {
  n: "3B molekül ve kristal görüntüleyici",
  g: "12",
  ui: [
    ["c", "m", "Yapı", Object.entries(MOL).map(([k, v]) => [k, v[0]])],
    [
      "c",
      "lp",
      "Ortaklanmamış çiftler",
      [
        ["1", "Göster"],
        ["0", "Gizle"],
      ],
    ],
  ],
  init: () => ({ m: "H2O", lp: "1", a: 0.4, b: 0.3, seen: {} }),
  drag(s, dx, dy) {
    s.a += dx * 0.01
    s.b = clamp(s.b + dy * 0.01, -1.5, 1.5)
    s.hold = 2
  },
  draw(s, dt, c) {
    s.seen[s.m] = 1
    if (s.hold > 0) s.hold -= dt
    else s.a += dt * 0.45
    const D = MOL[s.m],
      M = (MC[s.m] ??= D[1] ? molB(D[1], D[2], D[5]) : lat(s.m)),
      cy = 300,
      k = (Math.min(W * 0.4, 210) / M.mx) * 0.86,
      ca = Math.cos(s.a),
      sa = Math.sin(s.a),
      cb = Math.cos(s.b),
      sb = Math.sin(s.b)
    const Q = M.A.map((a, i) => {
      const x = a.x * ca + a.z * sa,
        z = -a.x * sa + a.z * ca,
        y = a.y * cb - z * sb,
        z2 = a.y * sb + z * cb,
        p = 1 / (1 - z2 * 0.045)
      return { i, e: a.e, x: c + x * k * p, y: cy + y * k * p, z: z2, p }
    })
    const L = [
      ...Q.map((q) => ({ z: q.z, q })),
      ...M.B.map((b) => ({ z: (Q[b[0]].z + Q[b[1]].z) / 2 - 0.05, b })),
    ].sort((a, b) => a.z - b.z)
    X.globalAlpha = 0.5
    X.drawImage(puff([170, 240, 255]), c - 280, cy - 280, 560, 560)
    X.globalAlpha = 1
    for (const o of L) {
      if (o.b) {
        const [a, b, n] = o.b
        if (!n) continue
        const A = Q[a],
          B = Q[b],
          dx = B.x - A.x,
          dy = B.y - A.y,
          d = Math.hypot(dx, dy) || 1,
          nx = -dy / d,
          ny = dx / d
        for (let j = 0; j < n; j++) {
          const f = (j - (n - 1) / 2) * k * 0.19
          for (const [w, cl] of [
            [M.lat ? 4 : k * 0.13, "#5f7480"],
            [M.lat ? 1.5 : k * 0.05, "#cfe0e8"],
          ])
            line(
              [
                [A.x + nx * f, A.y + ny * f],
                [B.x + nx * f, B.y + ny * f],
              ],
              cl,
              w,
            )
        }
      } else {
        const q = o.q,
          C = ATC[q.e]
        if (q.e == "e") {
          if (s.lp == "0") continue
          X.globalAlpha = 0.55
          X.drawImage(puff(C), q.x - k * 0.6, q.y - k * 0.6, k * 1.2, k * 1.2)
          X.globalAlpha = 1
          ball(q.x - 5, q.y, 4, "#fff")
          ball(q.x + 5, q.y, 4, "#fff")
          continue
        }
        const r = k * C[3] * (M.lat ? 0.42 : 0.44) * q.p,
          g = X.createRadialGradient(q.x - r * 0.35, q.y - r * 0.4, r * 0.08, q.x, q.y, r)
        g.addColorStop(0, rgb(C.slice(0, 3).map((z) => Math.min(255, z + 110))))
        g.addColorStop(0.45, rgb(C))
        g.addColorStop(1, rgb(C.slice(0, 3).map((z) => z * 0.5)))
        X.fillStyle = g
        X.beginPath()
        X.arc(q.x, q.y, r, 0, 7)
        X.fill()
        if (r > 15)
          txt(q.e, q.x, q.y + r * 0.24, r * 0.72, q.e == "H" || q.e == "S" ? "#07303c" : "#fff", "center", 700)
      }
    }
    txt(D[0], c, 70, 30, "#fff", "center", 700)
    txt(D[3], c, 100, 18, "#ffd24a")
    txt("Döndürmek için sürükle", c, BY - 44, 14, "#cfeaf4")
  },
  info: (s) => {
    const D = MOL[s.m],
      M = MC[s.m]
    return [
      ["Hibritleşme", D[4]],
      ...(M && !M.lat
        ? [
            ["σ bağı", M.sg],
            ["π bağı", M.pi],
          ]
        : []),
      ["İncelenen yapı", Object.keys(s.seen).length + " / " + Object.keys(MOL).length],
    ]
  },
}
ST.biyop = {
  n: "Nişastadan biyoplastik",
  g: "12",
  ui: [
    ["s", "g", "Gliserin", 0, 10, 0.5, "mL"],
    ["s", "a", "Sirke", 0, 10, 0.5, "mL"],
    ["b", "go", "Pişir ve kurut"],
    ["b", "cek", "Çekme testi"],
    ["b", "top", "30 gün toprağa göm"],
  ],
  init: () => ({ g: 3, a: 5, st: 0, p: 0 }),
  ch: (s) => {
    s.st = 0
    s.p = 0
  },
  act(s, b) {
    if (b == "go") {
      s.st = 1
      s.p = 0
    } else if (s.st >= 2) {
      s.st = b == "cek" ? 3 : 4
      s.p = 0
    } else UI.toast("Önce karışımı pişir ve kurut.")
  },
  draw(s, dt, c) {
    s.p = Math.min(1, s.p + dt * 0.28 * speed)
    const y = BY,
      fl = clamp(s.g / 6, 0, 1),
      ok = clamp(s.a / 4, 0, 1)
    s.fl = fl
    if (s.st <= 1) {
      const q = s.st ? s.p : 0
      box(c - 90, y - 46, 180, 46, 8, "#dfe7eb")
      box(c - 80, y - 54, 160, 9, 3, s.st ? "#e2502e" : "#38505b")
      box(c - 70, y - 190, 140, 134, 10, "rgba(225,247,255,.12)")
      liq(c - 66, y - 150, 132, 92, mixc([250, 250, 250], [225, 235, 210], q).concat(0.75 + 0.2 * (1 - q)))
      for (let i = 0; i < 16; i++) {
        const a = time * 3 + i
        X.fillStyle = "rgba(255,255,255,.7)"
        X.beginPath()
        X.arc(c + Math.sin(a + i) * 50 * 1, y - 70 - ((i * 0.618) % 1) * 70, 3 + q * 3, 0, 7)
        X.fill()
      }
      line(
        [
          [c + 40 + Math.sin(time * 3) * 24, y - 250],
          [c + Math.sin(time * 3) * 40, y - 66],
        ],
        "#d9a864",
        9,
      )
      box(c - 70, y - 190, 140, 134, 10, null, GL, 3)
      tag(
        s.st ? (q < 1 ? "Koyulaşıyor, jelleşiyor…" : "Hazır") : "nişasta + su + gliserin + sirke",
        c,
        y - 280,
        "#ffd24a",
      )
      if (q >= 1) {
        s.st = 2
        s.p = 0
      }
    } else if (s.st < 4) {
      const pull = s.st == 3 ? s.p : 0,
        mx = 20 + fl * 160,
        ex = Math.min(mx, pull * 200),
        br = s.st == 3 && pull * 200 > mx + 2 && true
      s.br = br
      s.ex = ex
      const w = 130 + ex,
        h = 90 * (130 / w) ** 0.5
      for (const k of [-1, 1]) box(c + k * (w / 2 + 16) - 16, 300 - 60, 32, 120, 6, "#5b6b75")
      X.fillStyle = `rgba(235,225,170,${0.55 + 0.35 * (1 - ok)})`
      if (!br) {
        X.beginPath()
        X.moveTo(c - w / 2, 300 - 45)
        X.quadraticCurveTo(c, 300 - h / 2, c + w / 2, 300 - 45)
        X.lineTo(c + w / 2, 345)
        X.quadraticCurveTo(c, 300 + h / 2, c - w / 2, 345)
        X.fill()
      } else
        for (const k of [-1, 1]) {
          X.beginPath()
          X.moveTo(c + (k * w) / 2, 255)
          X.lineTo(c + k * 14, 270)
          X.lineTo(c + k * 24, 290)
          X.lineTo(c + k * 10, 310)
          X.lineTo(c + k * 22, 330)
          X.lineTo(c + (k * w) / 2, 345)
          X.fill()
        }
      tag(
        s.st == 2 ? "Film kurudu. Test et!" : br ? "Koptu: uzama %" + N1(ex / 1.3, 0) : "Geriliyor…",
        c,
        200,
        "#ffd24a",
      )
    } else {
      const q = s.p
      X.fillStyle = "#7a5230"
      X.fillRect(c - W * 0.4, 330, W * 0.8, BY - 330)
      for (let i = 0; i < 90; i++)
        ball(
          c - W * 0.4 + ((i * 0.618) % 1) * W * 0.8,
          340 + ((i * 0.755) % 1) * (BY - 350),
          3 + (i % 4),
          i % 2 ? "#5f3f24" : "#93683f",
        )
      X.fillStyle = "#63a040"
      for (let i = 0; i < 30; i++) X.fillRect(c - W * 0.4 + (i * W * 0.8) / 30, 318, 4, 14)
      for (let i = 0; i < 24; i++)
        if (i / 24 > q) box(c - 150 + (i % 6) * 26, 400 + ((i / 6) | 0) * 18, 26, 18, 3, "rgba(240,232,185,.95)")
      box(c + 40, 400, 130, 72, 3, "rgba(190,225,245,.95)", "#fff", 2)
      txt("PE poşet", c + 105, 440, 16, "#07303c")
      txt("biyoplastik", c - 72, 390, 16)
      tag(N1(q * 30, 0) + ". gün", c, 280, "#ffd24a")
    }
  },
  info: (s) => [
    ["Esneklik", s.g < 1.5 ? "kırılgan (gliserin az)" : s.g > 7 ? "çok yumuşak (gliserin çok)" : "esnek"],
    ["Sirkenin görevi", "Asit, dallı amilopektini parçalar; film daha düzgün olur."],
    ["Sonuç", "Nişasta filmi toprakta parçalanır, polietilen kalır."],
  ],
}
const DY = {
  bog: ["Böğürtlen", 0.0125, [110, 25, 75]],
  nar: ["Nar suyu", 0.009, [190, 20, 50]],
  isp: ["Ispanak", 0.0045, [60, 130, 45]],
  zer: ["Zerdeçal", 0.004, [240, 180, 20]],
  pan: ["Kırmızı pancar", 0.0065, [165, 15, 80]],
}
ST.dssc = {
  n: "Boyaya duyarlı güneş pili",
  g: "12",
  ui: [
    ["c", "l", "Doğal boya", Object.entries(DY).map(([k, v]) => [k, v[0]])],
    ["s", "P", "Işık şiddeti", 0, 1000, 50, "W/m²"],
    [
      "c",
      "np",
      "Ag nanoparçacık",
      [
        ["0", "Yok"],
        ["1", "Ekle"],
      ],
    ],
  ],
  init: () => ({ l: "bog", P: 700, np: "0", rec: {} }),
  draw(s, dt, c) {
    const D = DY[s.l],
      ef = D[1] * (s.np == "1" ? 1.28 : 1),
      U = s.P ? 0.34 + 0.05 * Math.log10(s.P / 50 + 1) * 1.4 + ef * 4 : 0,
      Pw = ef * s.P * 0.0004 * 1000
    s.ef = ef
    s.U = U
    if (s.P) s.rec[s.l + s.np] = [D[0] + (s.np == "1" ? " + Ag" : ""), ef]
    const x = c - W * 0.33,
      w = W * 0.44
    X.globalAlpha = s.P / 1000
    X.drawImage(puff([255, 235, 130]), x - 60, -40, 260, 260)
    X.globalAlpha = 1
    ball(x + 60, 70, 30, "#ffd24a")
    for (let i = 0; i < 8; i++) {
      const q = (i / 8 + time * 0.6) % 1
      if (s.P > i * 120) {
        const px = x + 30 + (i * w) / 9
        line(
          [
            [px, 120 + q * 110],
            [px + 4, 130 + q * 110],
          ],
          "#ffe58a",
          4,
        )
      }
    }
    const LY = [
      ["cam", "#bfe8f5", 0.5, 16],
      ["iletken kaplama (FTO)", "#8fc7d8", 0.8, 10],
      ["TiO₂ + boya", "#f5f2ea", 1, 66],
      ["elektrolit (I⁻ / I₃⁻)", "#e8a53a", 0.75, 50],
      ["grafit katot", "#33383c", 1, 14],
      ["cam", "#bfe8f5", 0.5, 16],
    ]
    let y = 250
    LY.forEach(([n, cl, a, h], i) => {
      X.globalAlpha = a
      X.fillStyle = cl
      X.fillRect(x, y, w, h)
      X.globalAlpha = 1
      if (i == 2)
        for (let j = 0; j < 60; j++) {
          const px = x + 8 + ((j * 0.618) % 1) * (w - 16),
            py = y + 8 + ((j * 0.755) % 1) * 50
          ball(px, py, 8, "#fbfaf5")
          ball(px + 6, py - 5, 4, rgb(D[2]))
          if (s.np == "1" && j % 6 == 0) ball(px - 7, py + 4, 3.5, "#cfd8df")
        }
      txt(n, x + w + 10, y + h / 2 + 5, W < 600 ? 12 : 14, "#fff", "left")
      y += h
    })
    if (s.P) {
      for (let i = 0; i < 6; i++) {
        const q = (i / 6 + time * 0.25) % 1,
          L = [
            [x + w * 0.5, 300],
            [x - 20, 262],
            [x - 20, 460],
            [x + 20, 418],
          ]
        const k = (q * 3) | 0,
          f = q * 3 - k
        ball(L[k][0] + (L[k + 1][0] - L[k][0]) * f, L[k][1] + (L[k + 1][1] - L[k][1]) * f, 7, "#57e0ff")
      }
    }
    line(
      [
        [x, 262],
        [x - 26, 262],
        [x - 26, 500],
        [x + w * 0.3, 500],
      ],
      "#e2362e",
      3,
    )
    line(
      [
        [x, 416],
        [x - 14, 416],
        [x - 14, 480],
        [x + w * 0.3, 480],
      ],
      "#22282c",
      3,
    )
    box(x + w * 0.3, 466, 96, 50, 8, "#ffd24a")
    tag(N1(U, 2) + " V", x + w * 0.3 + 48, 493)
    const R = Object.values(s.rec)
    R.slice(-7).forEach(([n, v], i) => {
      box(c + W * 0.2, 470 - i * 0 + i * 0, 0, 0, 0)
    })
    R.slice(-6).forEach(([n, v], i) => {
      const by = 70 + i * 30
      box(c + W * 0.02, by, (W * 0.42 * v) / 0.017, 22, 4, "#ff8a3d")
      txt(n + " %" + N1(v * 100, 2), c + W * 0.02 + 6, by + 16, 14, "#fff", "left")
    })
  },
  info: (s) => [
    ["Verim (örnek değer)", "%" + N1(s.ef * 100, 2)],
    ["Çalışma ilkesi", "Boya ışığı soğurur, elektronu TiO₂’ye verir; elektrolit boyayı yeniler."],
    ["Karşılaştır", "Farklı boyaları ve ışık şiddetlerini dene."],
  ],
}
ST.grafen = {
  n: "Kurşun kalemden grafen",
  g: "12",
  ui: [
    ["b", "go", "Bandı yapıştır ve soy"],
    ["b", "re", "Yeni grafit parçası"],
  ],
  init: () => ({ n: 256, k: 0, a: 1 }),
  act(s, b) {
    if (b == "re") {
      s.n = 256
      s.k = 0
      return
    }
    if (s.n > 1) {
      s.n = Math.ceil(s.n / 2)
      s.k++
      s.a = 0
    }
  },
  draw(s, dt, c) {
    s.a = Math.min(1, s.a + dt * 1.2)
    const L = Math.min(9, Math.ceil(Math.log2(s.n)) + 1),
      bx = c,
      by = 390,
      ly = (y, al, off = 0) => {
        X.globalAlpha = al
        for (let r = 0; r < 4; r++)
          for (let i = 0; i < 9; i++) {
            const h = 20,
              x = bx + (i - 4) * h * 1.74 + (r % 2 ? h * 0.87 : 0) + off,
              yy = y + (r - 1.5) * 13
            const P = []
            for (let k = 0; k < 7; k++)
              P.push([x + Math.cos(k * 1.047 + 0.52) * h, yy + Math.sin(k * 1.047 + 0.52) * h * 0.42])
            line(P, s.n <= 2 ? "#7ff0c0" : "#1d2326", 2.4)
            P.slice(0, 3).forEach((p) => ball(p[0], p[1], 3.8, s.n <= 2 ? "#bff8df" : "#3a444a"))
          }
        X.globalAlpha = 1
      }
    for (let i = 0; i < L; i++) ly(by - i * 17, s.n <= 1 ? 1 : 0.9)
    if (s.a < 1) {
      const u = s.a * 170
      for (let i = 0; i < Math.max(1, L); i++) ly(by - L * 17 - u - i * 12, 1 - s.a, s.a * 60)
      X.save()
      X.translate(bx + s.a * 60, by - L * 17 - u - L * 12 - 22)
      X.rotate(-s.a * 0.25)
      box(-170, -9, 340, 18, 4, "rgba(255,225,150,.8)")
      X.restore()
    }
    tag(s.n == 1 ? "Tek katman: GRAFEN" : "≈ " + s.n + " katman", c, 130, s.n == 1 ? "#7ff0c0" : "#ffd24a")
    txt(s.k + " soyma", c, 165, 17)
  },
  info: (s) => [
    ["Kalınlık", "≈ " + N1(s.n * 0.335, 2) + " nm"],
    [
      "Yapı",
      "Her C atomu sp² hibritleşmesiyle 3 atoma bağlıdır. Katmanlar arasında zayıf etkileşim vardır, bu yüzden grafit kolay soyulur.",
    ],
  ],
}
const HZ = [
  ["Aşındırıcı", "p", [["deri ve metali aşındırır"]]],
  ["Alevlenir"],
  ["Zehirli"],
  ["Oksitleyici"],
  ["Çevreye zararlı"],
  ["Patlayıcı"],
  ["Basınçlı gaz"],
  ["Sağlığa zararlı"],
]
function ghs(i, x, y, s) {
  X.save()
  X.translate(x, y)
  X.rotate(0.785)
  box(-s, -s, 2 * s, 2 * s, 4, "#fff", "#e2262e", s * 0.14)
  X.restore()
  X.save()
  X.translate(x, y)
  X.scale(s / 40, s / 40)
  const K = "#15191b"
  if (i == 0) {
    line(
      [
        [-26, -14],
        [-10, -20],
      ],
      K,
      8,
    )
    line(
      [
        [26, -14],
        [10, -20],
      ],
      K,
      8,
    )
    X.fillStyle = K
    for (const [a, b] of [
      [-6, -8],
      [-9, 2],
      [8, -8],
      [10, 2],
    ]) {
      X.beginPath()
      X.arc(a, b, 3, 0, 7)
      X.fill()
    }
    X.fillRect(-28, 12, 24, 7)
    line(
      [
        [4, 16],
        [28, 16],
      ],
      K,
      7,
    )
    ball(16, 10, 1, K)
  }
  if (i == 1 || i == 3) {
    X.save()
    if (i == 3) {
      X.translate(0, -15)
      X.scale(0.8, 0.68)
    }
    X.fillStyle = K
    X.fill(
      new Path2D(
        "M-4 22 C-27 18 -24 -4 -13 -13 Q-13 -5 -8 -4 C-2 -12 -10 -21 0 -32 C1 -21 14 -18 10 -4 Q16 -7 15 -14 C28 1 20 19 5 22 C14 12 4 8 1 0 Q-1 9 -7 10 Q-10 16 -4 22",
      ),
    )
    X.restore()
    if (i == 1) X.fillRect(-22, 25, 44, 4)
  }
  if (i == 2) {
    X.fillStyle = K
    X.beginPath()
    X.arc(0, -8, 15, 0, 7)
    X.fill()
    X.fillRect(-8, 3, 16, 9)
    line(
      [
        [-20, 16],
        [20, 28],
      ],
      K,
      6,
    )
    line(
      [
        [20, 16],
        [-20, 28],
      ],
      K,
      6,
    )
    X.fillStyle = "#fff"
    X.beginPath()
    X.arc(-6, -8, 4, 0, 7)
    X.arc(6, -8, 4, 0, 7)
    X.fill()
  }
  if (i == 3) {
    X.strokeStyle = K
    X.lineWidth = 7
    X.beginPath()
    X.arc(0, 14, 12, 0, 7)
    X.stroke()
    X.fillStyle = K
    X.fillRect(-19, 28, 38, 4)
  }
  if (i == 4) {
    line(
      [
        [-22, 22],
        [24, 22],
      ],
      K,
      5,
    )
    line(
      [
        [-10, 22],
        [-10, -20],
      ],
      K,
      5,
    )
    line(
      [
        [-10, -4],
        [-22, -16],
      ],
      K,
      4,
    )
    line(
      [
        [-10, 0],
        [2, -14],
      ],
      K,
      4,
    )
    X.fillStyle = K
    X.beginPath()
    X.ellipse(12, 12, 12, 6, -0.3, 0, 7)
    X.fill()
  }
  if (i == 5) {
    X.fillStyle = K
    X.beginPath()
    X.arc(0, 8, 13, 0, 7)
    X.fill()
    for (let a = 0; a < 9; a++)
      line(
        [
          [Math.cos(a * 0.7) * 18, 8 + Math.sin(a * 0.7) * 18],
          [Math.cos(a * 0.7) * 28, 8 + Math.sin(a * 0.7) * 28],
        ],
        K,
        4,
      )
  }
  if (i == 6) {
    X.save()
    X.rotate(-0.6)
    box(-24, -9, 42, 18, 8, K)
    X.fillStyle = K
    X.fillRect(18, -4, 10, 8)
    X.restore()
  }
  if (i == 7) {
    X.fillStyle = K
    X.beginPath()
    X.arc(0, -18, 9, 0, 7)
    X.fill()
    X.beginPath()
    X.moveTo(-18, 28)
    X.quadraticCurveTo(-18, -8, 0, -8)
    X.quadraticCurveTo(18, -8, 18, 28)
    X.fill()
    X.fillStyle = "#fff"
    X.beginPath()
    X.moveTo(0, -2)
    X.lineTo(5, 8)
    X.lineTo(14, 10)
    X.lineTo(6, 15)
    X.lineTo(8, 25)
    X.lineTo(0, 18)
    X.lineTo(-8, 25)
    X.lineTo(-6, 15)
    X.lineTo(-14, 10)
    X.lineTo(-5, 8)
    X.fill()
  }
  X.restore()
}
ST.guv = {
  n: "Güvenlik işaretlerini tanı",
  g: "9",
  ui: [["b", "re", "Yeniden karıştır"]],
  init: () => ({ o: [0, 1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - 0.5), q: 0, ok: 0, m: "" }),
  act: (s) => Object.assign(s, ST.guv.init()),
  tap(s, x, y) {
    if (s.q > 7) return
    s.o.forEach((i, j) => {
      const b = s.b?.[j]
      if (b && Math.hypot(x - b[0], y - b[1]) < b[2] && !s.d?.[i]) {
        if (i == s.q) {
          s.ok++
          ;(s.d ??= {})[i] = 1
          s.q++
          s.m = "Doğru!"
          SND.ok()
        } else s.m = "Bu işaret: " + HZ[i][0] + ". Yeniden dene."
      }
    })
  },
  draw(s, dt, c) {
    s.b = []
    const w = Math.min(130, W / 4.4)
    txt(
      s.q > 7 ? "Tüm işaretleri tanıdın!" : "“" + HZ[s.q][0] + "” işareti hangisi?",
      c,
      80,
      W < 600 ? 26 : 32,
      "#fff",
      "center",
      700,
    )
    txt(s.m, c, 120, 19, s.m[0] == "D" ? "#7ff0c0" : "#ffb98a")
    s.o.forEach((i, j) => {
      const x = c + ((j % 4) - 1.5) * w,
        y = 230 + ((j / 4) | 0) * (w + 40)
      s.b.push([x, y, w * 0.5])
      X.globalAlpha = s.d?.[i] ? 0.35 : 1
      ghs(i, x, y, w * 0.29)
      X.globalAlpha = 1
      if (s.d?.[i]) txt(HZ[i][0], x, y + w * 0.6, 15, "#7ff0c0")
    })
  },
  info: (s) => [["Tanınan", (s.ok || 0) + " / 8"]],
}

// Yeni istasyonlar 1: okul deneyleri
const c9 = "#cfe6f0",
  YEL = "#ffd24a"
const metin = (s, x, y, w, z = 15, c = "#e8f4f8", al = "left") => {
  X.font = `600 ${Math.max(z, 9.5 / SC)}px "Geist Variable",sans-serif`
  const L = []
  let q = ""
  for (const k of String(s).split(" ")) {
    const t = q ? q + " " + k : k
    if (X.measureText(t).width > w && q) {
      L.push(q)
      q = k
    } else q = t
  }
  L.push(q)
  L.forEach((l, i) => txt(l, x, y + i * Math.max(z, 9.5 / SC) * 1.28, z, c, al))
  return y + L.length * Math.max(z, 9.5 / SC) * 1.28
}
// gerçekçi cam kap: şekil, taban, doluluk 0..1, renk [r,g,b,a]
function kap(sh, x, y, f, col, k = 1, ic) {
  const s = SH[sh],
    mx = Math.max(...s.p.map((p) => p[1])),
    Rb = s.r(0.02)
  X.save()
  X.translate(x, y)
  X.scale(k, k)
  shd(X, 6, 3, Rb * 1.5 + 14, 0.16)
  pathOf(s, 0, 0)
  X.fillStyle = "rgba(161,201,219,.15)"
  X.fill()
  X.save()
  pathOf(s, 0, 0, 0, 1, 1.8)
  X.clip()
  if (f > 0) {
    const yt = -f * s.h,
      rs = s.r(f) - 2
    X.fillStyle = cylG(0, mx, col.slice(0, 3), col[3] ?? 0.8)
    X.fillRect(-mx - 4, yt, 2 * mx + 8, -yt + 20)
    X.fillStyle = rgb(
      col.map((q) => Math.min(255, q * 1.05 + 36)),
      Math.min(0.95, (col[3] ?? 0.8) + 0.12),
    )
    X.beginPath()
    X.ellipse(0, yt, rs, Math.max(2, rs * s.el), 0, 0, 7)
    X.fill()
    X.strokeStyle = "rgba(50,83,104,.55)"
    X.lineWidth = 1.1
    X.beginPath()
    X.ellipse(0, yt, rs, Math.max(2, rs * s.el), 0, 0, 3.14)
    X.stroke()
  }
  ic?.(s)
  X.restore()
  glassD(s, 0, 0, s.el, s.r(1), Rb, mx)
  X.restore()
}
const cihaz = (x, y, w, h, ad, cl = "#2f6f8f") => {
  shd(X, x + w / 2, y + h + 2, w * 0.62, 0.09)
  plate(x, y, w, h, 12, "#fafcfd", "#d9e1e5", "#aab6bd")
  X.fillStyle = cl
  X.beginPath()
  X.roundRect(x, y, w, Math.min(24, h * 0.2), [12, 12, 0, 0])
  X.fill()
  txt(ad, x + w / 2, y + Math.min(24, h * 0.2) * 0.74, 14, "#fff", "center", 700)
  X.strokeStyle = "rgba(60,80,90,.35)"
  X.lineWidth = 1
  X.beginPath()
  X.roundRect(x, y, w, h, 12)
  X.stroke()
  for (const [a, b] of [
    [x + 9, y + h - 9],
    [x + w - 9, y + h - 9],
  ]) {
    X.fillStyle = "#8c9aa2"
    X.beginPath()
    X.arc(a, b, 3, 0, 7)
    X.fill()
  }
}
const ekran = (x, y, w, h) => {
  X.fillStyle = "#b4c4cb"
  X.beginPath()
  X.roundRect(x - 6, y - 6, w + 12, h + 12, 7)
  X.fill()
  X.fillStyle = "#f6fafb"
  X.fillRect(x, y, w, h)
}
// spektrum ekranı: f(u) 0..1 aralığında değer verir
function grafik(x, y, w, h, f, o = {}) {
  ekran(x, y, w, h)
  const l = x + 30,
    r = x + w - 10,
    t = y + (o.b ? 26 : 12),
    b = y + h - 37
  X.strokeStyle = "rgba(58,98,125,.16)"
  X.lineWidth = 1
  for (let i = 0; i <= 10; i++) {
    X.beginPath()
    X.moveTo(l + ((r - l) * i) / 10, t)
    X.lineTo(l + ((r - l) * i) / 10, b)
    X.stroke()
  }
  for (let i = 0; i <= 4; i++) {
    X.beginPath()
    X.moveTo(l, t + ((b - t) * i) / 4)
    X.lineTo(r, t + ((b - t) * i) / 4)
    X.stroke()
  }
  if (o.b) txt(o.b, x + w / 2, y + 18, 14, "#dff3f8", "center", 600, w - 12)
  for (const q of o.x || []) txt(q[1], l + (r - l) * q[0], b + 14, 11, c9)
  txt(o.xl || "", x + w / 2, y + h - 3, 11.5, c9)
  X.save()
  X.translate(x + 13, (t + b) / 2)
  X.rotate(-1.57)
  txt(o.yl || "", 0, 0, 11.5, c9)
  X.restore()
  X.save()
  X.beginPath()
  X.rect(l, t - 3, r - l, b - t + 6)
  X.clip()
  const n = o.n || 500,
    e = o.son ?? 1
  X.strokeStyle = ink(o.c || "#7ff0c0")
  X.lineWidth = 2
  X.lineJoin = "round"
  X.beginPath()
  for (let i = 0; i <= n; i++) {
    const u = i / n
    if (u > e) break
    const v = f(u)
    X[i ? "lineTo" : "moveTo"](l + (r - l) * u, b - (b - t) * v)
  }
  X.stroke()
  X.restore()
  return { px: (u) => l + (r - l) * u, py: (v) => b - (b - t) * v, l, r, t, b }
}
const gau = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s))
// ---- metal koleksiyonu ----
const PTX = {}
{
  const put = (L, r, c0) =>
    L.split(" ").forEach((s, i) => {
      if (s != ".") PTX[s] = [r, c0 + i]
    })
  put("Li Be", 1, 0)
  put("Na Mg", 2, 0)
  put("Al", 2, 12)
  put("K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga", 3, 0)
  put("Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn", 4, 0)
  put("Cs Ba", 5, 0)
  put("Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po", 5, 3)
  put("Ra", 6, 1)
  put("La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu", 7, 2)
  put("Ac Th Pa U Np Pu Am Cm Bk Cf Es", 8, 2)
}
const mtest = (s, t) => {
  const m = METD[s]
  if (m.rad) return "Radyoaktif: ampul açılmaz, yalnız dışarıdan incelenir."
  if (t == "mik")
    return ["Fe", "Co", "Ni"].includes(s)
      ? "Mıknatıs çekti: ferromanyetik metal."
      : s == "Gd"
        ? "Oda sıcaklığında çok zayıf çekildi; 20 °C altında ferromanyetiktir."
        : "Mıknatıs belirgin biçimde çekmedi."
  if (t == "su")
    return m.kw > 4e-3
      ? "Suya değer değmez patlamayla tepkidi (benzetim)."
      : m.kw > 1.2e-3
        ? "Suyla şiddetli tepkidi: H₂ ve baz oluştu."
        : m.kw
          ? "Suyla tepkidi: H₂ kabarcıkları ve baz oluştu."
          : ["Mg", "La", "Ce"].includes(s)
            ? "Soğuk suyla çok yavaş, sıcak suyla daha hızlı tepkir."
            : "Suda görünür bir değişim yok."
  if (t == "asit")
    return m.kw
      ? "Asitle, sudakinden de şiddetli tepkir; bu yüzden yapılmaz."
      : s == "Al"
        ? "Oksit tabakası çözününce H₂ çıkışı hızlandı."
        : m.ka > 2e-4
          ? "Seyreltik HCl içinde hızla H₂ çıkardı."
          : m.ka
            ? "Seyreltik HCl içinde yavaşça H₂ çıkardı."
            : m.E > 0
              ? "Tepkimedi: hidrojenden pasif metal."
              : "Tepkimedi: yüzeyindeki oksit tabakası metali korudu."
  if (t == "cek")
    return m.form == "dam"
      ? "Sıvı metal damlacıklara ayrıldı."
      : ["Mn", "Cr", "Bi", "Be", "Os", "Ru", "Ir", "W"].includes(s)
        ? "Kırılgan davrandı: çatladı."
        : "Yassılaştı ama kırılmadı: dövülebilir."
  return m.mp < 37
    ? m.mp < 0
      ? "Oda sıcaklığında zaten sıvı."
      : "Avuç sıcaklığında eridi!"
    : `${N1(m.mp, 0)} °C’ta erir. Bek alevi ${m.mp < 900 ? "eritmeye yeter." : "eritmeye yetmez."}`
}
ST.metal = {
  n: "Metal koleksiyonu: 74 metalin katı hâli",
  g: "9",
  ui: [
    [
      "c",
      "t",
      "Test",
      [
        ["", "İncele"],
        ["mik", "Mıknatıs"],
        ["su", "Suya at"],
        ["asit", "Seyreltik HCl"],
        ["cek", "Çekiç"],
        ["isi", "Isıt"],
      ],
    ],
  ],
  init: () => ({ s: "Au", t: "", a: 0, seen: {}, ts: {} }),
  ch: (s) => {
    s.a = 0
    if (s.t) s.ts[s.s + s.t] = 1
  },
  geo() {
    const w = Math.min(46, (W - 24) / 18)
    return [W / 2 - w * 9, 34, w, 25]
  },
  tap(s, x, y) {
    const [x0, y0, w, h] = this.geo(),
      c = Math.floor((x - x0) / w),
      r = Math.floor((y - y0) / h)
    for (const k in PTX)
      if (PTX[k][0] - 1 == r && PTX[k][1] == c) {
        s.s = k
        s.a = 0
        s.seen[k] = 1
        if (s.t) s.ts[k + s.t] = 1
      }
  },
  draw(s, dt, c) {
    s.a += dt
    s.seen[s.s] = 1
    const [x0, y0, w, h] = this.geo()
    for (const k in PTX) {
      const [r, q] = PTX[k],
        m = METD[k],
        x = x0 + q * w,
        y = y0 + (r - 1) * h
      X.fillStyle =
        k == s.s
          ? YEL
          : rgb(
              m.c.map((v) => v * (s.seen[k] ? 1 : 0.8)),
              0.95,
            )
      X.beginPath()
      X.roundRect(x + 1, y + 1, w - 2, h - 2, 3)
      X.fill()
      txt(k, x + w / 2, y + h * 0.7, 13, "#07222c", "center", 700, w - 4)
    }
    const m = METD[s.s],
      Y = BY - 6,
      sx = c - W * 0.24,
      z = 230
    X.fillStyle = vgr(X, Y - 16, Y + 18, "#2c3b44", "#131d23")
    X.beginPath()
    X.ellipse(sx, Y, 110, 17, 0, 0, 7)
    X.fill()
    X.fillStyle = "rgba(255,255,255,.12)"
    X.beginPath()
    X.ellipse(sx, Y - 4, 104, 13, 0, 0, 7)
    X.fill()
    let dx = 0,
      dy = 0,
      q = 1
    if (s.t == "cek" && s.a < 0.5) dy = 0
    const eri = s.t == "isi" && m.mp < 37
    if ((s.t == "su" || s.t == "asit") && !m.rad) {
      kap("beher", sx, Y, 0.62, s.t == "su" ? [176, 224, 246, 0.4] : [200, 232, 240, 0.42], 1.15, () => {
        const im = mspr(s.s, ["yag", "amp"].includes(m.form) ? "gra" : m.form)
        const fl = m.d < 1
        X.drawImage(im, -34 + (fl ? Math.sin(time * 2.4) * 18 : 0), fl ? -104 : -60, 68, 68)
      })
      const kz = (m.kw ? m.kw * 900 : 0) + (s.t == "asit" ? m.ka * 2600 : 0)
      if (kz > 0) {
        if (Math.random() < Math.min(1, kz))
          for (let i = 0; i < Math.min(6, 1 + kz * 2); i++)
            addP({
              k: "",
              x: sx + rnd(-34, 34),
              y: Y - rnd(8, 46),
              vy: -rnd(50, 110),
              r: rnd(1.2, 3.4),
              c: [255, 255, 255],
              a: 0.8,
              l: 2.4,
              top: Y - 100,
              sw: rnd(1, 9),
            })
        if (m.kw > 1.2e-3 && s.t == "su" && s.a < 6)
          for (let i = 0; i < 4; i++)
            addP({
              k: "sp",
              x: sx,
              y: Y - 104,
              vx: rnd(-190, 190),
              vy: rnd(-260, -40),
              g: 320,
              r: 1.8,
              c: s.s == "K" || s.s == "Rb" || s.s == "Cs" ? [205, 150, 255] : [255, 200, 90],
              l: rnd(0.3, 0.7),
            })
      }
    } else {
      if (s.t == "cek" && !m.rad) {
        q = s.a > 0.45 ? 0.82 : 1
        const an = s.a < 0.45 ? -1.1 + s.a * 2.6 : 0
        X.save()
        X.translate(sx + 120, Y - 150)
        X.rotate(an)
        X.fillStyle = mgr(X, -60, 60, [170, 120, 70])
        X.fillRect(-20, -6, 130, 13)
        X.fillStyle = vgr(X, -26, 30, "#dfe7eb", "#59666e")
        X.beginPath()
        X.roundRect(-58, -26, 42, 58, 5)
        X.fill()
        X.restore()
      }
      X.save()
      X.translate(sx + dx, Y - 2)
      if (s.t == "cek" && s.a > 0.45 && !m.rad) X.scale(1.14, q)
      X.drawImage(mspr(s.s, eri ? "dam" : undefined), -z / 2, -z * 0.93, z, z)
      X.restore()
      if (s.t == "mik") {
        const near_ = ["Fe", "Co", "Ni"].includes(s.s),
          mx = sx + Math.max(near_ ? 92 : 118, 210 - s.a * 110)
        X.fillStyle = vgr(X, Y - 110, Y - 30, "#e8483a", "#9d1d14")
        X.beginPath()
        X.roundRect(mx, Y - 104, 70, 26, 5)
        X.fill()
        X.beginPath()
        X.roundRect(mx, Y - 54, 70, 26, 5)
        X.fill()
        X.beginPath()
        X.roundRect(mx + 56, Y - 104, 26, 76, 8)
        X.fill()
        X.fillStyle = vgr(X, Y - 104, Y - 28, "#f4f7f8", "#9aa7ae")
        X.fillRect(mx, Y - 104, 20, 26)
        X.fillRect(mx, Y - 54, 20, 26)
      }
      if (s.t == "isi") flame(X, sx, Y + 12, 70, [90, 130, 255], time, 1)
    }
    const ix = c - W * 0.02
    let y = y0 + 8 * h + 30
    y = Math.max(y, 268)
    txt(m.ad + " (" + s.s + ")", ix, y, 26, "#fff", "left", 700)
    txt(`Atom no ${m.Z}   ·   ${N1(m.d, m.d < 10 ? 2 : 1)} g/cm³`, ix, y + 27, 16, c9, "left")
    txt(`Erime ${N1(m.mp, 0)} °C   ·   Kaynama ${N1(m.bp, 0)} °C`, ix, y + 48, 16, c9, "left", 600, W * 0.49)
    y = metin(m.t, ix, y + 76, W * 0.48, 16)
    if (s.t) metin(mtest(s.s, s.t), ix, y + 12, W * 0.48, 17, YEL)
    if (m.rad) tag("Radyoaktif örnek", sx, Y - 228, "#ffd21a")
  },
  info: (s) => {
    const m = METD[s.s]
    return [
      ["Metal", m.ad],
      ["Yoğunluk", N1(m.d, 2) + " g/cm³"],
      ["Standart indirgenme gerilimi", N1(m.E, 2) + " V"],
      ["İncelenen metal", Object.keys(s.seen).length + " / " + Object.keys(METD).length],
    ]
  },
}
// ---- Rutherford ----
ST.ruth = {
  n: "Rutherford altın levha deneyi",
  g: "9",
  ui: [
    [
      "c",
      "m",
      "Atom modeli",
      [
        ["r", "Çekirdekli (Rutherford)"],
        ["t", "Üzümlü kek (Thomson)"],
      ],
    ],
    [
      "c",
      "f",
      "Levha",
      [
        ["79", "Altın (Z=79)"],
        ["47", "Gümüş (Z=47)"],
        ["13", "Alüminyum (Z=13)"],
      ],
    ],
  ],
  init: () => ({ m: "r", f: "79", n: 0, big: 0, q: [], mk: [], acc: 0 }),
  ch: (s) => {
    s.n = s.big = 0
    s.mk = []
    s.q = []
  },
  draw(s, dt, c) {
    const x = c - 20,
      y = 330,
      R = 175
    s.acc += dt * 70
    while (s.acc > 1) {
      s.acc--
      const Z = +s.f
      let a = (Math.random() - 0.5) * 0.05
      if (s.m == "r") {
        const u = Math.random()
        if (u < (0.13 * Z) / 79) a = (Math.random() < 0.5 ? -1 : 1) * (0.12 + 0.5 * Math.random() ** 2)
        if (u < (0.012 * Z) / 79) a = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.random() * 1.9)
      }
      s.q.push({ t: 0, a, y: rnd(-6, 6) })
    }
    shd(X, x, BY + 6, 230, 0.09)
    X.fillStyle = vgr(X, BY - 20, BY, "#a9b6bd", "#56656e")
    X.beginPath()
    X.roundRect(x - 150, BY - 18, 300, 18, 6)
    X.fill()
    X.fillStyle = mgr(X, x - 7, x + 7, [150, 162, 170])
    X.fillRect(x - 7, y + 60, 14, BY - y - 76)
    X.strokeStyle = "#5d6d76"
    X.lineWidth = 16
    X.beginPath()
    X.arc(x, y, R, -2.8, 2.8)
    X.stroke()
    X.strokeStyle = "#dfe8c8"
    X.lineWidth = 7
    X.beginPath()
    X.arc(x, y, R - 6, -2.8, 2.8)
    X.stroke()
    const col = METD[{ 79: "Au", 47: "Ag", 13: "Al" }[s.f]].c
    X.fillStyle = vgr(X, y - 60, y + 60, rgb(col.map((q) => Math.min(255, q + 40))), rgb(col.map((q) => q * 0.6)))
    X.fillRect(x - 3, y - 60, 6, 120)
    plate(x - R - 120, y - 34, 96, 68, 8, "#7c8a93", "#4d5b64", "#2b363d")
    X.fillStyle = "#ffd21a"
    X.beginPath()
    X.arc(x - R - 88, y, 9, 0, 7)
    X.fill()
    txt("α kaynağı", x - R - 72, y + 54, 14)
    X.fillStyle = "#1a2329"
    X.fillRect(x - R - 28, y - 5, 12, 10)
    for (const p of s.q) {
      p.t += dt * 3.4
      let px, py
      if (p.t < 1) {
        px = lerp(x - R - 20, x, p.t)
        py = y + p.y
      } else {
        const d = (p.t - 1) * (R - 6)
        px = x + Math.cos(p.a) * d
        py = y + p.y + Math.sin(p.a) * d
        if (d >= R - 8) {
          p.e = 1
          s.n++
          if (Math.abs(p.a) > 1) s.big++
          if (s.mk.length > 260) s.mk.shift()
          s.mk.push([px, py, time])
        }
      }
      X.fillStyle = Math.abs(p.a) > 0.6 && p.t > 1 ? "#ff6a4a" : "#ffe27a"
      X.beginPath()
      X.arc(px, py, 2.6, 0, 7)
      X.fill()
    }
    s.q = s.q.filter((p) => !p.e)
    for (const [a, b, t] of s.mk) {
      X.globalAlpha = Math.max(0.15, 1 - (time - t) / 6)
      X.drawImage(puff([140, 255, 140]), a - 8, b - 8, 16, 16)
    }
    X.globalAlpha = 1
    // büyütme
    const zx = c + W * 0.36,
      zy = 150,
      zr = Math.min(96, W * 0.14)
    X.save()
    X.beginPath()
    X.arc(zx, zy, zr, 0, 7)
    X.fillStyle = "#0b1d26"
    X.fill()
    X.clip()
    if (s.m == "t") {
      X.fillStyle = "rgba(255,150,110,.5)"
      X.beginPath()
      X.arc(zx, zy, zr * 0.8, 0, 7)
      X.fill()
      for (let i = 0; i < 16; i++)
        ball(
          zx + Math.cos(i * 2.4) * zr * 0.7 * Math.sqrt(i / 16),
          zy + Math.sin(i * 2.4) * zr * 0.7 * Math.sqrt(i / 16),
          4,
          "#4fb4ff",
        )
    } else {
      ball(zx, zy, 7, "#ff5a3a")
      for (let i = 0; i < 9; i++)
        ball(
          zx + Math.cos(time * 0.8 + i * 0.7) * zr * (0.5 + 0.18 * (i % 3)),
          zy + Math.sin(time * 0.8 + i * 0.7) * zr * (0.4 + 0.18 * (i % 3)),
          3,
          "#4fb4ff",
        )
    }
    for (let i = -3; i <= 3; i++) {
      const b = i * zr * 0.22 + 3
      X.strokeStyle = "#ffe27a"
      X.lineWidth = 1.8
      X.beginPath()
      X.moveTo(zx - zr, zy + b)
      if (s.m == "t") X.lineTo(zx + zr, zy + b)
      else {
        const d = Math.abs(b) < 6 ? -2.6 : Math.sign(b) * Math.min(1, 14 / Math.abs(b))
        X.quadraticCurveTo(zx - 10, zy + b, zx + Math.cos(d) * zr * 1.2, zy + b + Math.sin(d) * zr * 1.2)
      }
      X.stroke()
    }
    X.restore()
    X.strokeStyle = "#587684"
    X.lineWidth = 3
    X.beginPath()
    X.arc(zx, zy, zr, 0, 7)
    X.stroke()
    txt("atom, büyütülmüş", zx, zy + zr + 20, 14)
    tag(s.n + " parçacık", c - W * 0.3, 90, YEL)
    tag(s.big + " geri sapma", c - W * 0.3, 124, "#ff9d7a")
  },
  info: (s) => [
    ["Geniş açılı sapma oranı", "%" + N1(s.n ? (s.big / s.n) * 100 : 0, 2)],
    [
      "Yorum",
      s.m == "r"
        ? "(Geri sapma, görülebilsin diye gerçekte olduğundan sık gösterilir; altında yaklaşık 8000’de 1’dir.) Çoğu geçti, pek azı geri döndü: kütle ve pozitif yük çok küçük bir çekirdekte toplanmış."
        : "Yük yayılmış olsaydı hiçbir alfa taneciği geri dönmezdi. Deney bunu çürüttü.",
    ],
  ],
}
// ---- katot ışınları ----
ST.katot = {
  n: "Katot ışınları tüpü (Thomson)",
  g: "9",
  ui: [
    ["s", "U", "Levha gerilimi", -300, 300, 10, "V"],
    ["s", "B", "Manyetik alan", -3, 3, 0.1, "mT"],
    [
      "c",
      "g",
      "Katot metali",
      [
        ["Al", "Al"],
        ["Fe", "Fe"],
        ["Pt", "Pt"],
      ],
    ],
  ],
  init: () => ({ U: 0, B: 0, g: "Al" }),
  draw(s, dt, c) {
    const x = c - 270 * Math.min(1, W / 700),
      k = Math.min(1, W / 700),
      y = 310
    X.save()
    X.translate(c, y)
    X.scale(k, k)
    shd(X, 0, BY - y + 4, 300, 0.07)
    for (const q of [-170, 150]) {
      X.fillStyle = mgr(X, q - 9, q + 9, [120, 86, 54])
      X.fillRect(q - 9, 30, 18, BY - y - 34)
      X.fillStyle = "#4a3420"
      X.fillRect(q - 44, BY - y - 10, 88, 12)
    }
    const P = () => {
      X.beginPath()
      X.moveTo(-270, -34)
      X.lineTo(60, -34)
      X.bezierCurveTo(130, -34, 170, -120, 250, -120)
      X.quadraticCurveTo(290, 0, 250, 120)
      X.bezierCurveTo(170, 120, 130, 34, 60, 34)
      X.lineTo(-270, 34)
      X.quadraticCurveTo(-296, 0, -270, -34)
      X.closePath()
    }
    P()
    X.fillStyle = "rgba(150,205,220,.16)"
    X.fill()
    const f = (s.U / 300) * 0.62 + (s.B / 3) * -0.62
    X.save()
    P()
    X.clip()
    X.globalCompositeOperation = "lighter"
    for (const [w, a] of [
      [16, 0.12],
      [7, 0.3],
      [2.4, 0.95],
    ]) {
      X.strokeStyle = `rgba(110,255,170,${a})`
      X.lineWidth = w
      X.beginPath()
      X.moveTo(-240, 0)
      X.lineTo(-60, 0)
      const Y1 = -f * 30
      X.quadraticCurveTo(0, 0, 60, Y1)
      const sl = -f * 0.62
      X.lineTo(262, Y1 + sl * 200)
      X.stroke()
    }
    const yy = -f * 30 - f * 0.62 * 200
    X.globalAlpha = 0.9
    X.drawImage(puff([140, 255, 170]), 230, yy - 40, 70, 80)
    X.restore()
    X.fillStyle = mgr(X, -262, -244, METD[s.g].c)
    X.fillRect(-256, -18, 10, 36)
    X.fillStyle = "#c79a4a"
    X.fillRect(-190, -26, 9, 20)
    X.fillRect(-190, 6, 9, 20)
    X.fillRect(-130, -26, 9, 20)
    X.fillRect(-130, 6, 9, 20)
    X.fillStyle = vgr(X, -34, -26, "#f3c9a4", "#a55a2a")
    X.fillRect(-60, -30, 130, 6)
    X.fillRect(-60, 24, 130, 6)
    txt(s.U > 0 ? "+" : s.U < 0 ? "−" : "0", 5, -44, 20, YEL)
    txt(s.U > 0 ? "−" : s.U < 0 ? "+" : "0", 5, 58, 20, YEL)
    if (Math.abs(s.B) > 0.05) {
      X.strokeStyle = "rgba(120,190,255,.75)"
      X.lineWidth = 5
      X.beginPath()
      X.arc(0, 0, 52, 0, 7)
      X.stroke()
      for (let i = 0; i < 9; i++) {
        const a = -24 + (i % 3) * 24,
          b = -18 + ((i / 3) | 0) * 18
        X.strokeStyle = "#9fd0ff"
        X.lineWidth = 1.6
        X.beginPath()
        if (s.B > 0) {
          X.moveTo(a - 4, b - 4)
          X.lineTo(a + 4, b + 4)
          X.moveTo(a + 4, b - 4)
          X.lineTo(a - 4, b + 4)
        } else X.arc(a, b, 2.6, 0, 7)
        X.stroke()
      }
    }
    P()
    X.strokeStyle = GL
    X.lineWidth = 2.4
    X.stroke()
    X.fillStyle = "rgba(255,255,255,.22)"
    X.beginPath()
    X.ellipse(-90, -25, 150, 4, 0, 0, 7)
    X.fill()
    txt("katot (−)", -250, -46, 14)
    txt("anot (+)", -158, -46, 14)
    txt("ekran", 262, 142, 14)
    X.restore()
    s.f = f
    tag(Math.abs(f) < 0.03 ? "Işın sapmıyor" : f > 0 ? "Işın yukarı saptı" : "Işın aşağı saptı", c, 120, "#9ff5c0")
    plate(c - 150, BY - 60, 300, 56, 8, "#51626c", "#24323a", "#131d22")
    lcd(c - 70, BY - 32, 110, 24, s.U + " V")
    lcd(c + 70, BY - 32, 110, 24, N1(s.B) + " mT")
  },
  info: (s) => [
    ["Işının yükü", "Pozitif levhaya doğru saptığı için negatiftir."],
    [
      "Katot değişince",
      "Al, Fe ya da Pt fark etmez: aynı tanecik çıkar. Demek ki elektron bütün atomlarda vardır.",
    ],
    ["e/m", "1,76 × 10¹¹ C/kg"],
  ],
}
// ---- Millikan ----
ST.milli = {
  n: "Millikan yağ damlası deneyi",
  g: "9",
  ui: [
    ["s", "V", "Gerilim", 0, 900, 5, "V"],
    ["b", "yeni", "Yeni damla püskürt"],
    ["b", "kay", "Asılı kaldıysa kaydet"],
  ],
  init: () => ({ V: 0, q: 3, m: 1, y: 0.3, rec: [] }),
  act(s, b) {
    if (b == "yeni") {
      s.q = 1 + ((Math.random() * 6) | 0)
      s.m = 0.8 + Math.random() * 0.9
      s.y = 0.25
    } else {
      const V0 = this.V0(s)
      if (Math.abs(s.V - V0) <= Math.max(8, V0 * 0.025)) {
        s.rec.push(s.q)
        UI.toast("Kaydedildi: q = " + N1(s.q * 1.602, 2) + " × 10⁻¹⁹ C")
        SND.ok()
      } else UI.toast("Damla hâlâ hareket ediyor. Gerilimi ince ayarla.")
    }
  },
  V0: (s) => (640 * s.m) / s.q / 1.02,
  draw(s, dt, c) {
    const V0 = ST.milli.V0(s),
      a = 1 - s.V / V0
    s.y = clamp(s.y + a * dt * 0.16, 0.04, 0.94)
    const y0 = 150,
      H = 260
    shd(X, c - 60, BY + 4, 220, 0.09)
    X.fillStyle = mgr(X, c - 190, c + 70, [178, 188, 195])
    X.beginPath()
    X.roundRect(c - 190, y0 - 26, 260, 26, 6)
    X.fill()
    X.beginPath()
    X.roundRect(c - 190, y0 + H, 260, 26, 6)
    X.fill()
    txt("+ " + N1(s.V, 0) + " V", c - 60, y0 - 9, 16, "#7a1c12", "center", 700)
    txt("−", c - 60, y0 + H + 19, 20, "#10384a", "center", 700)
    X.fillStyle = "rgba(190,225,240,.10)"
    X.fillRect(c - 184, y0, 248, H)
    for (let i = 0; i < Math.round(s.V / 60); i++) {
      X.strokeStyle = "rgba(255,210,74,.28)"
      X.lineWidth = 1.4
      const x = c - 176 + i * 17
      X.beginPath()
      X.moveTo(x, y0 + 4)
      X.lineTo(x, y0 + H - 4)
      X.stroke()
    }
    const y = y0 + s.y * H
    for (let i = 0; i < 16; i++)
      ball(
        c - 60 + Math.sin(i * 4.7 + time * 0.2) * 104,
        y0 + ((i * 0.618 + time * 0.05 * (1 + (i % 3))) % 1) * H,
        2,
        "rgba(255,238,170,.55)",
      )
    X.save()
    X.globalCompositeOperation = "lighter"
    X.drawImage(puff([255, 220, 120]), c - 82, y - 22, 44, 44)
    X.restore()
    ball(c - 60, y, 7, "#ffe08a")
    for (let i = 0; i < s.q; i++) txt("−", c - 60 + (i - (s.q - 1) / 2) * 7, y - 13, 14, "#7fd0ff")
    plate(c + 82, y0 + 80, 120, 54, 10, "#4a5a63", "#1a262d")
    X.fillStyle = "#0c1418"
    X.beginPath()
    X.arc(c + 92, y0 + 107, 16, 0, 7)
    X.fill()
    txt("mikroskop", c + 142, y0 + 154, 14)
    line(
      [
        [c - 60, y],
        [c - 60, y + a * 46],
      ],
      Math.abs(a) < 0.02 ? "#7ff0c0" : "#ff9d7a",
      3,
    )
    tag(
      Math.abs(a) < 0.025 ? "Damla asılı: qE = mg" : a > 0 ? "Damla düşüyor" : "Damla yükseliyor",
      c - 60,
      y0 - 56,
      Math.abs(a) < 0.025 ? "#7ff0c0" : "#ffb98a",
    )
    s.rec.slice(-9).forEach((q, i) => {
      const x = c + W * 0.24 + 20
      X.fillStyle = YEL
      X.fillRect(x + i * 15, 330 - q * 18, 11, q * 18)
    })
    for (let i = 1; i < 7; i++) txt(i + "e", c + W * 0.24 + 4, 334 - i * 18 + 4, 11, c9)
    if (s.rec.length) txt("ölçülen yükler", c + W * 0.24 + 70, 352, 13)
  },
  info: (s) => [
    ["Damlanın ağırlığı", N1(s.m * 1.0, 2) + " × 10⁻¹⁴ N"],
    ["Denge gerilimi", s.rec.length ? "kaydedildi" : "damlayı durdurarak bul"],
    ["Ölçülen yükler", s.rec.map((q) => N1(q * 1.602, 2)).join(" · ") || "—"],
    ["Kural", "Bütün yükler 1,602 × 10⁻¹⁹ C’un tam katıdır."],
  ],
}
// ---- kütle spektrometresi ----
const MSD = {
  Ne: [
    "Neon",
    [
      [20, 90.5],
      [21, 0.3],
      [22, 9.2],
    ],
    [255, 110, 70],
  ],
  Mg: [
    "Magnezyum",
    [
      [24, 79],
      [25, 10],
      [26, 11],
    ],
    [200, 215, 225],
  ],
  Cl: [
    "Klor",
    [
      [35, 75.8],
      [37, 24.2],
    ],
    [180, 230, 90],
  ],
  Cu: [
    "Bakır",
    [
      [63, 69.2],
      [65, 30.8],
    ],
    [235, 130, 70],
  ],
  Br: [
    "Brom",
    [
      [79, 50.7],
      [81, 49.3],
    ],
    [230, 110, 50],
  ],
  Pb: [
    "Kurşun",
    [
      [204, 1.4],
      [206, 24.1],
      [207, 22.1],
      [208, 52.4],
    ],
    [150, 160, 180],
  ],
}
ST.kutle = {
  n: "Kütle spektrometresi: izotoplar",
  g: "9",
  ui: [
    ["c", "e", "Örnek", Object.entries(MSD).map(([k, v]) => [k, v[0]])],
    ["s", "B", "Mıknatıs ayarı", 0, 100, 1, "%"],
  ],
  init: () => ({ e: "Cl", B: 20, seen: {}, rec: {} }),
  ch: (s) => {
    s.rec = {}
  },
  draw(s, dt, c) {
    const [, L, col] = MSD[s.e],
      m0 = L[0][0],
      m1 = L[L.length - 1][0],
      f = (m) => 0.14 + (0.72 * (m - m0 + (m1 - m0) * 0.1)) / ((m1 - m0) * 1.2 || 1)
    s.seen[s.e] = 1
    const x = c - W * 0.3,
      y = 430,
      R = 150
    cihaz(x - 80, y - 46, 110, 84, "İYON KAYNAĞI", "#7a3f8f")
    X.save()
    X.globalCompositeOperation = "lighter"
    X.drawImage(puff(col), x - 66, y - 26, 80, 60)
    X.restore()
    for (const [i, g] of [
      [0, "#c79a4a"],
      [1, "#9fb0b9"],
      [2, "#c79a4a"],
    ]) {
      X.fillStyle = g
      X.fillRect(x + 42 + i * 16, y - 26, 6, 20)
      X.fillRect(x + 42 + i * 16, y + 6, 6, 20)
    }
    txt("hızlandırma", x + 60, y + 50, 13)
    const X0 = x + 95
    X.fillStyle = "rgba(196,60,48,.32)"
    X.beginPath()
    X.arc(X0 + 30, y - R, R + 44, 1.57, -0.05, true)
    X.lineTo(X0 + 30 + R - 46, y - R)
    X.arc(X0 + 30, y - R, R - 46, 0, 1.57)
    X.closePath()
    X.fill()
    X.strokeStyle = "rgba(255,150,130,.8)"
    X.lineWidth = 2
    X.stroke()
    txt("MIKNATIS", X0 + 72, y - R + 38, 14, "#ffc9bf")
    const det = [X0 + 30 + R, y - R - 30]
    L.forEach(([m, a]) => {
      const d = (f(m) * 100 - s.B) * 1.5,
        rr = R + clamp(d, -90, 90)
      if (Math.abs(d) < 3.5) s.rec[m] = 1
      X.save()
      X.globalCompositeOperation = "lighter"
      X.strokeStyle = rgb(col, 0.25 + (0.55 * a) / 100)
      X.lineWidth = 1.5 + a / 14
      X.beginPath()
      X.moveTo(x + 30, y)
      X.lineTo(X0 + 30, y)
      X.arc(X0 + 30, y - rr, rr, 1.57, 0, true)
      X.stroke()
      X.restore()
      for (let i = 0; i < 4; i++) {
        const q = (time * 0.5 + i / 4 + m * 0.13) % 1
        if (q < 0.35) ball(lerp(x + 30, X0 + 30, q / 0.35), y, 3, rgb(col))
        else {
          const an = 1.57 - ((q - 0.35) / 0.65) * 1.57
          ball(X0 + 30 + Math.cos(an) * rr, y - rr + Math.sin(an) * rr, 3, rgb(col))
        }
      }
    })
    X.fillStyle = "#1b272e"
    X.fillRect(det[0] - 60, det[1] + 22, 50, 8)
    X.fillRect(det[0] + 10, det[1] + 22, 50, 8)
    plate(det[0] - 26, det[1] - 16, 52, 34, 6, "#7ff0c0", "#1f8a68")
    txt("dedektör", det[0], det[1] - 24, 13)
    const gx = c + W * 0.12,
      gw = W * 0.36,
      mm = m1 - m0 || 1,
      g = grafik(
        gx,
        300,
        gw,
        210,
        (u) => {
          const m = m0 - 1 + u * (mm + 2)
          let v = 0
          for (const [a, b] of L)
            if (s.rec[a]) v += (b / Math.max(...L.map((q) => q[1]))) * 0.9 * gau(m, a, 0.05 * mm + 0.04)
          return v
        },
        { xl: "m/z", yl: "bolluk", x: L.map((q) => [(q[0] - m0 + 1) / (mm + 2), q[0]]) },
      )
    for (const [a, b] of L)
      if (s.rec[a] && b > 5)
        txt(
          "%" + N1(b),
          g.px((a - m0 + 1) / (mm + 2)),
          Math.max(g.t + 14, g.py((b / Math.max(...L.map((q) => q[1]))) * 0.9) - 5),
          13,
          YEL,
        )
    txt("İyonu dedektöre düşürmek için mıknatısı ayarla", c, 76, 16, YEL)
  },
  info: (s) => {
    const L = MSD[s.e][1],
      T = L.reduce((a, q) => a + q[1], 0)
    return [
      [
        "Bulunan izotop",
        L.filter((q) => s.rec[q[0]])
          .map((q) => q[0])
          .join(", ") || "henüz yok",
      ],
      [
        "Ortalama atom kütlesi",
        L.every((q) => s.rec[q[0]])
          ? N1(L.reduce((a, q) => a + q[0] * q[1], 0) / T, 2) + " (izotop kütle numaralarıyla)"
          : "bütün izotopları bul",
      ],
    ]
  },
}
// ---- çekiç: tuz ve metal ----
ST.cekic = {
  n: "Çekiç testi: iyonik kristal ve metal",
  g: "9",
  ui: [
    [
      "c",
      "m",
      "Örnek",
      [
        ["t", "Kaya tuzu (NaCl)"],
        ["b", "Bakır (Cu)"],
      ],
    ],
    ["b", "v", "Çekici vur"],
  ],
  init: () => ({ m: "t", a: -1, done: {} }),
  ch: (s) => (s.a = -1),
  act: (s) => {
    s.a = 0
    s.done[s.m] = 1
    setTimeout(() => SND.noise(0.2, s.m == "t" ? 2600 : 700, 0.4), 380)
  },
  draw(s, dt, c) {
    if (s.a >= 0) s.a += dt
    const h = clamp((s.a - 0.4) * 1.4, 0, 1),
      x = c - W * 0.24,
      y = BY - 14,
      salt = s.m == "t"
    X.fillStyle = vgr(X, y - 6, y + 16, "#6a7780", "#2f3a41")
    X.beginPath()
    X.roundRect(x - 130, y - 4, 260, 20, 5)
    X.fill()
    if (salt) {
      for (const k of [-1, 1]) {
        X.save()
        X.translate(x + k * (34 + h * 36), y - 4)
        X.rotate(k * h * 0.34)
        const g = X.createLinearGradient(-34, -96, 34, 0)
        g.addColorStop(0, "rgba(255,255,255,.95)")
        g.addColorStop(0.5, "rgba(214,232,240,.72)")
        g.addColorStop(1, "rgba(160,190,205,.85)")
        X.fillStyle = g
        X.fillRect(-34, -94, 68, 94)
        X.fillStyle = "rgba(255,255,255,.8)"
        X.beginPath()
        X.moveTo(-34, -94)
        X.lineTo(-20, -110)
        X.lineTo(48, -110)
        X.lineTo(34, -94)
        X.fill()
        X.fillStyle = "rgba(140,172,188,.75)"
        X.beginPath()
        X.moveTo(34, -94)
        X.lineTo(48, -110)
        X.lineTo(48, -16)
        X.lineTo(34, 0)
        X.fill()
        X.restore()
      }
      if (h > 0 && h < 0.9)
        for (let i = 0; i < 2; i++)
          addP({
            k: "",
            x: x + rnd(-20, 20),
            y: y - 80,
            vx: rnd(-160, 160),
            vy: rnd(-160, 0),
            g: 500,
            r: rnd(1, 4),
            c: [235, 245, 250],
            l: 0.9,
            fl: y - 4,
          })
    } else {
      X.save()
      X.translate(x, y - 2)
      X.scale(1 + h * 0.55, 1 - h * 0.55)
      X.drawImage(mspr("Cu", "kul"), -90, -168, 180, 180)
      X.restore()
    }
    X.save()
    X.translate(x + 150, y - 190)
    X.rotate(s.a < 0 ? -0.9 : s.a < 0.4 ? -0.9 + s.a * 2.6 : Math.min(0, 0.14 - (s.a - 0.4) * 0.5))
    X.fillStyle = mgr(X, -60, 60, [170, 118, 66])
    X.beginPath()
    X.roundRect(-40, -8, 170, 16, 6)
    X.fill()
    X.fillStyle = vgr(X, -40, 50, "#eef3f5", "#59666e")
    X.beginPath()
    X.roundRect(-86, -40, 58, 86, 6)
    X.fill()
    X.restore()
    const zx = c + W * 0.22,
      zy = 300,
      z = Math.min(30, W * 0.036)
    X.save()
    X.beginPath()
    X.arc(zx, zy, z * 5.3, 0, 7)
    X.fillStyle = "#0b1d26"
    X.fill()
    X.clip()
    const sh = salt ? Math.min(1, h * 2) * 2 * z : h * 2 * z,
      cr = salt ? Math.max(0, h - 0.5) * 2 * z * 2.6 : 0
    for (let r = -4; r < 4; r++)
      for (let q = -6; q < 6; q++) {
        const up = r < 0
        const xx = zx + q * 2 * z + z + (up ? sh : 0) + (!salt && r % 2 ? z : 0),
          yy = zy + r * 2 * z * (salt ? 1 : 0.87) + z + (up ? -cr / 2 : cr / 2)
        const neg = ((q + r) & 1) == 0
        if (salt)
          (ball(xx, yy, neg ? z * 0.95 : z * 0.68, neg ? "#5fcf6a" : "#a779f0"),
            txt(neg ? "−" : "+", xx, yy + 5, 16, "#07222c"))
        else (ball(xx, yy, z * 0.86, "#dd8a4e"), txt("+", xx, yy + 5, 15, "#fff"))
      }
    if (!salt)
      for (let i = 0; i < 34; i++)
        ball(
          zx + Math.sin(i * 3.1 + time * (1.1 + (i % 4) * 0.3)) * z * 5,
          zy + Math.cos(i * 2.3 + time * (1 + (i % 5) * 0.25)) * z * 5,
          3,
          "#7fd8ff",
        )
    X.restore()
    X.strokeStyle = "#587684"
    X.lineWidth = 4
    X.beginPath()
    X.arc(zx, zy, z * 5.3, 0, 7)
    X.stroke()
    tag(
      s.a < 0.5
        ? salt
          ? "Kaya tuzu"
          : "Bakır"
        : salt
          ? "Aynı yükler karşılaştı, itti ve kırıldı"
          : "Katman kaydı, elektron denizi bağı korudu",
      c,
      96,
      s.a < 0.5 ? YEL : "#7ff0c0",
    )
  },
  info: (s) => [
    ["İyonik kristal", "Katman kayınca aynı yüklü iyonlar yan yana gelir, birbirini iter: kırılgandır."],
    ["Metal", "Serbest elektronlar kayan katmanları bir arada tutar: dövülebilir."],
  ],
}
// ---- amonyak fıskiyesi ----
ST.fiskiye = {
  n: "Amonyak fıskiyesi",
  g: "9",
  ui: [
    [
      "c",
      "g",
      "Balondaki gaz",
      [
        ["NH3", "NH₃ (amonyak)"],
        ["HCl", "HCl"],
        ["O2", "O₂"],
      ],
    ],
    ["b", "go", "Damlalıktan su ver"],
  ],
  init: () => ({ g: "NH3", t: -1, l: 0, seen: {} }),
  ch: (s) => {
    s.t = -1
    s.l = 0
  },
  act: (s) => {
    s.t = 0
    s.l = 0
  },
  draw(s, dt, c) {
    const on = s.t >= 0 && s.g != "O2"
    if (s.t >= 0) s.t += dt
    if (on) s.l = Math.min(0.86, s.l + dt * 0.055 * speed * (s.l < 0.8 ? 1 : 0.2))
    if (s.l > 0.5) s.seen[s.g] = 1
    if (s.t > 1 && s.g == "O2") s.seen.O2 = 1
    const cy = 190,
      R = 108,
      bs = BY - 4,
      pink = s.g == "NH3" ? [240, 70, 150, 0.82] : [240, 70, 60, 0.8],
      cl = [196, 226, 238, 0.42]
    X.fillStyle = mgr(X, c + 148, c + 158, [170, 182, 190])
    X.fillRect(c + 148, 40, 10, bs - 44)
    X.fillStyle = "#5f6f78"
    X.beginPath()
    X.roundRect(c + 60, bs - 8, 140, 12, 4)
    X.fill()
    X.fillStyle = vgr(X, cy + R + 14, cy + R + 26, "#dfe7eb", "#56646d")
    X.fillRect(c + 18, cy + R + 14, 136, 11)
    kap("beher6", c, bs, 0.62 - 0.3 * s.l, s.g == "O2" ? cl : [205, 225, 235, 0.45], 1.05)
    // ters balon
    const P = () => {
      X.beginPath()
      X.arc(c, cy, R, 2.0, 1.14 + 6.283 - 6.283, false)
      X.lineTo(c + 17, cy + R + 42)
      X.lineTo(c - 17, cy + R + 42)
      X.closePath()
    }
    P()
    X.fillStyle = "rgba(200,228,238,.12)"
    X.fill()
    X.save()
    P()
    X.clip()
    if (s.l > 0) {
      const yy = cy + R + 40 - s.l * (2 * R + 40)
      X.fillStyle = cylG(c, R, pink.slice(0, 3), pink[3])
      X.fillRect(c - R, yy, 2 * R, 400)
      X.fillStyle = rgb(
        pink.map((q) => q + 40),
        0.7,
      )
      const rr = Math.sqrt(Math.max(0, R * R - (yy - cy) ** 2)) || 17
      X.beginPath()
      X.ellipse(c, yy, rr, rr * 0.12, 0, 0, 7)
      X.fill()
    }
    if (on && s.l < 0.84)
      for (let i = 0; i < 5; i++)
        addP({
          k: "",
          x: c,
          y: cy - 20,
          vx: rnd(-70, 70),
          vy: -rnd(60, 190),
          g: 420,
          r: rnd(1.5, 3.6),
          c: pink.slice(0, 3),
          l: rnd(0.5, 1),
          ly: 1,
          fl: cy + R - 8,
        })
    X.restore()
    P()
    X.strokeStyle = "rgba(74,109,127,.15)"
    X.lineWidth = 3.4
    X.stroke()
    X.strokeStyle = "rgba(235,249,254,.85)"
    X.lineWidth = 1.6
    X.stroke()
    X.fillStyle = "rgba(255,255,255,.34)"
    X.beginPath()
    X.ellipse(c - 50, cy - 46, 13, 34, 0.7, 0, 7)
    X.fill()
    X.fillStyle = "#7a4b2a"
    X.beginPath()
    X.moveTo(c - 20, cy + R + 26)
    X.lineTo(c + 20, cy + R + 26)
    X.lineTo(c + 16, cy + R + 50)
    X.lineTo(c - 16, cy + R + 50)
    X.fill()
    line(
      [
        [c, cy - 18],
        [c, bs - 40],
      ],
      "rgba(225,245,251,.75)",
      7,
    )
    line(
      [
        [c, on ? cy - 18 : bs - 90],
        [c, bs - 40],
      ],
      on ? rgb([215, 232, 240], 0.9) : "rgba(205,225,235,.7)",
      4,
    )
    tag(
      s.t < 0
        ? "Balon kuru " + { NH3: "NH₃", HCl: "HCl", O2: "O₂" }[s.g] + " gazıyla dolu"
        : s.g == "O2"
          ? "O₂ suda çok az çözünür: fıskiye olmaz"
          : s.l < 0.84
            ? "Gaz suda çözündü, basınç düştü, su yukarı fışkırdı!"
            : "Fıskiye tamamlandı",
      c,
      34,
      YEL,
    )
    txt(s.g == "HCl" ? "suda metil kırmızısı" : "suda fenolftalein", c - 150, bs - 60, 14)
  },
  info: (s) => [
    [
      "25 °C’ta 1 L suda çözünen gaz",
      { NH3: "yaklaşık 700 L", HCl: "yaklaşık 450 L", O2: "yaklaşık 0,03 L" }[s.g],
    ],
    [
      "Neden?",
      s.g == "O2"
        ? "Apolar O₂ ile su arasında yalnız zayıf etkileşimler vardır."
        : "Polar molekül suyla güçlü etkileşir ve iyonlaşır, bu yüzden çok çözünür.",
    ],
  ],
}
// ---- yoğunluk kulesi ----
const YGL = [
    ["Bal", 1.42, [214, 140, 30, 0.92]],
    ["Mısır şurubu", 1.33, [150, 60, 40, 0.8]],
    ["Bulaşık deterjanı", 1.06, [40, 150, 90, 0.8]],
    ["Su (mavi boyalı)", 1.0, [40, 120, 220, 0.7]],
    ["Zeytinyağı", 0.92, [222, 196, 60, 0.8]],
    ["Alkol (kırmızı boyalı)", 0.79, [220, 60, 70, 0.7]],
  ],
  YGN = {
    civ: ["Demir cıvata", 7.8],
    uzum: ["Üzüm", 1.08],
    plas: ["Plastik kapak", 0.95],
    mantar: ["Mantar", 0.24],
    mum: ["Mum", 0.9],
  }
ST.yogun = {
  n: "Yoğunluk kulesi",
  g: "9",
  ui: [
    ["b", "dok", "Sıradaki sıvıyı dök"],
    ["c", "o", "Cisim bırak", Object.entries(YGN).map(([k, v]) => [k, v[0]])],
    ["b", "bas", "Baştan başla"],
  ],
  init: () => ({ n: 0, o: "", y: 0, ob: {} }),
  act(s, b) {
    if (b == "bas") {
      s.n = 0
      s.o = ""
      s.ob = {}
    } else if (s.n < 6) s.n++
    s.fl = 0
  },
  ch: (s) => {
    s.y = 0
    if (s.n == 6) s.ob[s.o] = 1
  },
  draw(s, dt, c) {
    s.fl = Math.min(1, (s.fl ?? 1) + dt * 0.8)
    const x = c - 70,
      y = BY - 4,
      h = 56,
      w = 64
    shd(X, x, y + 4, 110, 0.14)
    X.fillStyle = "rgba(200,228,238,.12)"
    X.fillRect(x - w, y - 390, 2 * w, 390)
    for (let i = 0; i < s.n; i++) {
      const f = i == s.n - 1 ? s.fl : 1,
        yy = y - i * h - h * f
      X.fillStyle = cylG(x, w, YGL[i][2].slice(0, 3), YGL[i][2][3])
      X.fillRect(x - w + 2, yy, 2 * w - 4, h * f + (i ? 0 : 4))
      X.fillStyle = "rgba(255,255,255,.3)"
      X.beginPath()
      X.ellipse(x, yy, w - 2, 7, 0, 0, 7)
      X.fill()
    }
    for (let i = 0; i < s.n; i++) {
      txt(YGL[i][0], x + w + 16, y - i * h - h * 0.55, 16, "#fff", "left")
      txt(N1(YGL[i][1], 2) + " g/mL", x + w + 16, y - i * h - h * 0.18, 14, c9, "left")
    }
    if (s.n && s.fl < 1) strm(x, 60, y - (s.n - 1 + s.fl) * h, YGL[s.n - 1][2], 7)
    if (s.o) {
      const d = YGN[s.o][1]
      let k = 0
      while (k < s.n && YGL[k][1] > d) k++
      const ty = k == 0 ? y - 10 : y - k * h
      s.y += (1 - s.y) * Math.min(1, dt * 1.4)
      const yy = lerp(90, ty, s.y)
      if (s.o == "civ") X.drawImage(mspr("Fe"), x - 26, yy - 46, 52, 52)
      else if (s.o == "uzum") ball(x, yy - 8, 15, "#6b2a7a")
      else if (s.o == "mantar") {
        X.fillStyle = mgr(X, x - 16, x + 16, [196, 150, 98])
        X.fillRect(x - 16, yy - 24, 32, 24)
      } else if (s.o == "mum") {
        X.fillStyle = mgr(X, x - 11, x + 11, [250, 244, 226], 0.5)
        X.fillRect(x - 11, yy - 26, 22, 28)
      } else {
        X.fillStyle = mgr(X, x - 20, x + 20, [60, 120, 210], 0.7)
        X.beginPath()
        X.roundRect(x - 20, yy - 12, 40, 13, 4)
        X.fill()
      }
    }
    const S = { h: 390, el: 0.11, r: () => w, foot: 88 }
    glassD(S, x, y, 0.11, w, w, w)
  },
  info: (s) => [
    ["Dökülen sıvı", s.n + " / 6"],
    ["Kural", "Yoğunluğu büyük olan altta kalır. Cisim, kendinden daha yoğun ilk sıvının üstünde durur."],
  ],
}
// ---- ozmoz ----
ST.ozmoz = {
  n: "Ozmoz ve ters ozmoz",
  g: "10",
  ui: [
    ["s", "a", "Sol: tuz derişimi", 0, 1, 0.05, "M"],
    ["s", "b", "Sağ: tuz derişimi", 0, 1, 0.05, "M"],
    ["s", "P", "Sol pistona basınç", 0, 60, 1, "atm"],
  ],
  init: () => ({ a: 0.5, b: 0, P: 0, d: 0, seen: 0 }),
  draw(s, dt, c) {
    const pi = 2 * 0.08206 * 298 * (s.a - s.b),
      net = pi - s.P
    s.net = net
    s.d += (clamp(net / 24, -1, 1) * 82 - s.d) * Math.min(1, dt * 0.6)
    const y = BY - 10,
      w = 74,
      gx = 150,
      H = 210
    shd(X, c, y + 6, 260, 0.08)
    const L = c - gx,
      R = c + gx,
      yl = y - H - s.d,
      yr = y - H + s.d
    const pth = () => {
      X.beginPath()
      X.moveTo(L - w, y - 400)
      X.lineTo(L - w, y - 40)
      X.quadraticCurveTo(L - w, y, L - w + 40, y)
      X.lineTo(R + w - 40, y)
      X.quadraticCurveTo(R + w, y, R + w, y - 40)
      X.lineTo(R + w, y - 400)
      X.lineTo(R - w, y - 400)
      X.lineTo(R - w, y - 124)
      X.quadraticCurveTo(R - w, y - 108, R - w - 16, y - 108)
      X.lineTo(L + w + 16, y - 108)
      X.quadraticCurveTo(L + w, y - 108, L + w, y - 124)
      X.lineTo(L + w, y - 400)
      X.closePath()
    }
    pth()
    X.fillStyle = "rgba(161,201,219,.15)"
    X.fill()
    X.save()
    pth()
    X.clip()
    X.fillStyle = cylG(L, w * 1.6, [90, 170, 225], 0.4 + 0.3 * s.a)
    X.fillRect(L - w, yl, c - L + w, 500)
    X.fillStyle = cylG(R, w * 1.6, [90, 170, 225], 0.4 + 0.3 * s.b)
    X.fillRect(c, yr, 500, 500)
    X.fillStyle = "rgba(230,248,255,.6)"
    for (const [q, z] of [
      [L, yl],
      [R, yr],
    ]) {
      X.beginPath()
      X.ellipse(q, z, w, 8, 0, 0, 7)
      X.fill()
    }
    const dot = (n, x0, x1, z, k) => {
      for (let i = 0; i < n; i++) {
        const u = hf(i, k, 1),
          v = (hf(i, k, 2) + time * 0.03 * (1 + (i % 3))) % 1
        ball(lerp(x0, x1, u) + Math.sin(time + i) * 6, lerp(z + 12, y - 10, v), 7, i % 2 ? "#a779f0" : "#5fcf6a")
      }
    }
    dot(Math.round(s.a * 26), L - w + 12, c - 16, Math.max(yl, y - 240), 3)
    dot(Math.round(s.b * 26), c + 16, R + w - 12, Math.max(yr, y - 240), 5)
    for (let i = 0; i < 26; i++) {
      const dir = Math.sign(net) || 0,
        q = (i * 0.618 + time * 0.35 * clamp(Math.abs(net) / 12, 0.15, 1)) % 1,
        xx = dir >= 0 ? c + 90 - 180 * q : c - 90 + 180 * q
      X.fillStyle = "rgba(225,248,255,.95)"
      X.beginPath()
      X.arc(Math.abs(net) < 0.6 ? c + Math.sin(i * 3 + time * 2) * 70 : xx, y - 16 - (i % 7) * 13, 3.2, 0, 7)
      X.fill()
    }
    X.restore()
    X.strokeStyle = "#ffce7a"
    X.lineWidth = 4
    X.setLineDash([7, 5])
    X.beginPath()
    X.moveTo(c, y - 108)
    X.lineTo(c, y)
    X.stroke()
    X.setLineDash([])
    pth()
    X.strokeStyle = "rgba(74,109,127,.15)"
    X.lineWidth = 3.6
    X.stroke()
    X.strokeStyle = "rgba(235,249,254,.85)"
    X.lineWidth = 1.6
    X.stroke()
    if (s.P > 0) {
      X.fillStyle = mgr(X, L - w, L + w, [150, 162, 170])
      X.fillRect(L - w + 3, yl - 18, 2 * w - 6, 16)
      X.fillRect(L - 7, yl - 130, 14, 112)
      tag(s.P + " atm", L, yl - 140, "#ff9d7a")
    }
    txt("yarı geçirgen zar", c, y + 24, 14, "#07303c")
    tag(
      Math.abs(net) < 1
        ? "Denge: net su akışı yok"
        : net > 0
          ? "Ozmoz: su derişik tarafa geçiyor"
          : "Ters ozmoz: tatlı su sağa geçiyor",
      c,
      84,
      Math.abs(net) < 1 ? "#7ff0c0" : YEL,
    )
    if (net < -1) s.seen = 1
  },
  info: (s) => [
    ["Ozmotik basınç farkı", N1(2 * 0.08206 * 298 * (s.a - s.b)) + " atm"],
    ["Formül", "π = i · M · R · T"],
    ["Ters ozmoz", "Uygulanan basınç ozmotik basıncı aşarsa su tuzlu taraftan tatlı tarafa geçer."],
  ],
}
// ---- kimyasal bahçe ----
const BHC = {
  Fe3: ["FeCl₃", [200, 120, 30]],
  Cu: ["CuSO₄", [40, 120, 235]],
  Co: ["CoCl₂", [150, 40, 140]],
  Ni: ["NiSO₄", [60, 190, 100]],
  Mn: ["MnCl₂", [240, 190, 200]],
  Ca: ["CaCl₂", [245, 245, 245]],
}
ST.bahce = {
  n: "Kimyasal bahçe",
  g: "10",
  ui: [
    ["c", "k", "Kristal seç", Object.entries(BHC).map(([k, v]) => [k, v[0]])],
    ["b", "at", "Kristali bırak"],
    ["b", "tem", "Kabı yenile"],
  ],
  init: () => ({ k: "Cu", L: [] }),
  act(s, b) {
    if (b == "tem") {
      s.L = []
      return
    }
    if (s.L.length < 14) s.L.push({ k: s.k, x: rnd(-0.86, 0.86), t: 0, sd: Math.random() * 99, h: rnd(150, 285) })
  },
  draw(s, dt, c) {
    const y = BY - 6,
      w = Math.min(250, W * 0.36),
      H = 350
    shd(X, c, y + 6, w * 1.25, 0.08)
    X.fillStyle = "rgba(205,232,240,.13)"
    X.fillRect(c - w, y - H, 2 * w, H)
    X.fillStyle = cylG(c, w, [190, 222, 232], 0.32)
    X.fillRect(c - w + 3, y - H + 36, 2 * w - 6, H - 36)
    X.fillStyle = "rgba(235,249,254,.5)"
    X.beginPath()
    X.ellipse(c, y - H + 36, w - 3, 9, 0, 0, 7)
    X.fill()
    for (const q of s.L) {
      q.t += dt * speed
      const col = BHC[q.k][1],
        x = c + q.x * (w - 24),
        f = clamp(q.t / 3, 0, 1)
      const y1 = lerp(y - H + 36, y - 8, Math.min(1, q.t * 1.4))
      for (let i = 0; i < 5; i++) nug(X, x + (i - 2) * 7, y1 - 3, 5, col, i + 3, 0.3, 0, 1, 0.6)
      if (q.t < 0.7) continue
      const gr = clamp((q.t - 0.8) / 14, 0, 1)
      for (let b = 0; b < 4; b++) {
        let xx = x + (b - 1.5) * 8,
          yy = y - 8,
          an = -1.57 + (hf(b, q.sd, 1) - 0.5) * 0.35
        const N = Math.floor(((gr * (26 + b * 5) * q.h) / 285) * 1.2)
        for (let i = 0; i < N && yy > y - H + 48; i++) {
          an += (hf(i, q.sd + b, 2) - 0.5) * 0.42 - (an + 1.57) * 0.12
          const st = 8.2,
            nx = xx + Math.cos(an) * st,
            ny = yy + Math.sin(an) * st,
            r = 5.2 - i * 0.07 + hf(i, b, 3) * 1.6
          const g = X.createRadialGradient(xx - r * 0.4, yy, 0, xx, yy, r)
          g.addColorStop(
            0,
            rgb(
              col.map((v) => Math.min(255, v + 75)),
              0.95,
            ),
          )
          g.addColorStop(
            1,
            rgb(
              col.map((v) => v * 0.62),
              0.92,
            ),
          )
          X.fillStyle = g
          X.beginPath()
          X.arc(xx, yy, Math.max(2, r), 0, 7)
          X.fill()
          xx = nx
          yy = ny
        }
        if (gr < 1 && N > 1 && Math.random() < 0.05)
          addP({ k: "", x: xx, y: yy, vy: -40, r: 2, c: [255, 255, 255], a: 0.8, l: 2, top: y - H + 36 })
      }
    }
    const S = { h: H, el: 0.045, r: () => w, lip: 0 }
    glassD(S, c, y, 0.045, w, w, w)
    if (!s.L.length) tag("Su camı çözeltisi: Na₂SiO₃", c, 150, YEL)
  },
  info: (s) => [
    ["Büyüyen kristal", s.L.length + ""],
    [
      "Nasıl oluşur?",
      "Metal iyonu silikatla yarı geçirgen bir zar yapar. Ozmozla içeri su girer, zar patlar ve yukarı doğru yeni zar oluşur.",
    ],
  ],
}
// ---- salınımlı tepkime ----
ST.salinim = {
  n: "Briggs–Rauscher salınımı",
  g: "11",
  ui: [
    ["s", "T", "Sıcaklık", 10, 45, 1, "°C"],
    ["b", "go", "Üç çözeltiyi karıştır"],
  ],
  init: () => ({ T: 25, t: -1, L: [], n: 0, ph: 0 }),
  act: (s) => {
    s.t = 0
    s.L = []
    s.n = 0
    s.ph = 0
  },
  draw(s, dt, c) {
    let col = [214, 232, 240, 0.35],
      b = 0,
      am = 0
    if (s.t >= 0) {
      s.t += dt * speed
      s.ph += (dt * speed) / (15 * 2 ** ((25 - s.T) / 10))
      const p = s.ph % 1
      if (Math.floor(s.ph) > s.n) s.n = Math.floor(s.ph)
      const sm = (a, b, x) => {
        x = clamp((x - a) / (b - a), 0, 1)
        return x * x * (3 - 2 * x)
      }
      am = sm(0.3, 0.62, p) * (1 - sm(0.62, 0.66, p))
      b = sm(0.62, 0.66, p) * (1 - sm(0.9, 1, p))
      col = [214, 232, 240, 0.35]
        .map((q, i) => lerp(q, [232, 160, 30, 0.75][i], am))
        .map((q, i) => lerp(q, [12, 18, 66, 0.96][i], b))
      if (!s.L.length || s.t - s.L[s.L.length - 1][0] > 0.3) s.L.push([s.t, b])
      if (s.L.length > 300) s.L.shift()
    }
    const x = c - W * 0.2,
      y = BY - 52
    plate(x - 90, BY - 46, 180, 48, 8, "#f7fafb", "#cfd9de", "#97a6ae")
    lcd(x, BY - 20, 80, 20, s.T + " °C")
    kap("beher6", x, y, 0.6, col, 1.35, (s) => {
      X.save()
      X.rotate(0)
      X.fillStyle = "#f4f6f7"
      X.beginPath()
      const a = time * 14
      X.ellipse(0, -6, 22 * Math.abs(Math.cos(a)) + 6, 4, 0, 0, 7)
      X.fill()
      X.restore()
    })
    if (s.t >= 0)
      tag(
        b > 0.5 ? "I₂ + I⁻ + nişasta: koyu mavi" : am > 0.4 ? "I₂ birikiyor: kehribar" : "I⁻ baskın: renksiz",
        x,
        120,
        b > 0.5 ? "#9fc4ff" : am > 0.4 ? "#ffcf6a" : "#fff",
      )
    const t0 = s.L[0]?.[0] || 0
    plot(c + W * 0.06, 220, W * 0.4, 230, s.L.length ? s.L.map((q) => [q[0] - t0, q[1]]) : [[0, 0]], {
      x1: Math.max(60, (s.L[s.L.length - 1]?.[0] || 0) - t0),
      y1: 1.1,
      xl: "süre (s)",
      yl: "mavi renk",
    })
  },
  info: (s) => [
    ["Tamamlanan döngü", s.n + ""],
    ["Bir döngü", N1(15 * 2 ** ((25 - s.T) / 10)) + " s"],
    [
      "Neden salınır?",
      "I₂ üreten ve tüketen iki tepkime sırayla baskın çıkar. Sonunda madde tükenince salınım durur.",
    ],
  ],
}
// ---- bomba kalorimetre ----
const BMB = {
  benz: ["Benzoik asit (ayar maddesi)", 26.4],
  sek: ["Sakkaroz", 16.5],
  yag: ["Zeytinyağı", 39.5],
  fis: ["Yer fıstığı", 25],
  kom: ["Taş kömürü", 29],
  etn: ["Etanol", 29.7],
}
ST.bomba = {
  n: "Bomba kalorimetresi",
  g: "11",
  ui: [
    ["c", "m", "Örnek (1 g)", Object.entries(BMB).map(([k, v]) => [k, v[0]])],
    ["b", "go", "Ateşle"],
  ],
  init: () => ({ m: "benz", t: -1, T: 22, L: [], rec: {} }),
  ch: (s) => {
    s.t = -1
    s.T = 22
    s.L = []
  },
  act: (s) => {
    s.t = 0
    s.T = 22
    s.L = []
    setTimeout(() => SND.noise(0.35, 240, 0.6), 300)
  },
  draw(s, dt, c) {
    const Q = BMB[s.m][1],
      dT = Q / 10.2
    if (s.t >= 0) {
      s.t += dt * speed
      s.T = 22 + dT * (1 - Math.exp(-Math.max(0, s.t - 1) * 0.32))
      s.L.push([s.t, s.T])
      if (s.t > 18) s.rec[s.m] = dT
    }
    const x = c - W * 0.21,
      y = BY - 6
    shd(X, x, y + 6, 170, 0.1)
    X.fillStyle = mgr(X, x - 140, x + 140, [92, 108, 118])
    X.beginPath()
    X.roundRect(x - 140, y - 330, 280, 332, 16)
    X.fill()
    X.fillStyle = "rgba(12,26,33,.6)"
    X.beginPath()
    X.roundRect(x - 122, y - 312, 244, 298, 10)
    X.fill()
    X.fillStyle = cylG(x, 118, mixc([90, 170, 220], [240, 130, 90], clamp((s.T - 22) / 5, 0, 1) * 0.6), 0.7)
    X.fillRect(x - 120, y - 276, 240, 262)
    X.fillStyle = "rgba(235,249,254,.45)"
    X.beginPath()
    X.ellipse(x, y - 276, 119, 8, 0, 0, 7)
    X.fill()
    X.fillStyle = mgr(X, x - 62, x + 62, [176, 186, 192])
    X.beginPath()
    X.roundRect(x - 62, y - 196, 124, 166, 14)
    X.fill()
    X.beginPath()
    X.roundRect(x - 70, y - 212, 140, 26, 6)
    X.fill()
    X.fillStyle = "#10181c"
    X.beginPath()
    X.roundRect(x - 46, y - 176, 92, 130, 8)
    X.fill()
    line(
      [
        [x - 20, y - 212],
        [x - 20, y - 96],
        [x - 4, y - 82],
      ],
      "#d59a52",
      3,
    )
    line(
      [
        [x + 20, y - 212],
        [x + 20, y - 96],
        [x + 4, y - 82],
      ],
      "#d59a52",
      3,
    )
    X.fillStyle = mgr(X, x - 24, x + 24, [205, 212, 216])
    X.beginPath()
    X.ellipse(x, y - 66, 26, 8, 0, 0, 7)
    X.fill()
    if (s.t > 0.3 && s.t < 4) {
      flame(X, x, y - 66, 84, [255, 190, 90], time)
      X.save()
      X.globalCompositeOperation = "lighter"
      X.drawImage(puff([255, 190, 90]), x - 80, y - 190, 160, 170)
      X.restore()
    } else if (s.t < 0) {
      nug(
        X,
        x,
        y - 76,
        11,
        {
          benz: [250, 250, 250],
          sek: [248, 246, 240],
          yag: [226, 190, 60],
          fis: [196, 140, 80],
          kom: [36, 36, 40],
          etn: [190, 215, 235],
        }[s.m],
        3,
        0.2,
        1,
        0.8,
        0.4,
      )
    }
    line(
      [
        [x + 96, y - 376],
        [x + 96, y - 130],
      ],
      "rgba(230,246,252,.9)",
      7,
    )
    line(
      [
        [x + 96, y - 130 - (s.T - 20) * 22],
        [x + 96, y - 130],
      ],
      "#e2362e",
      3,
    )
    line(
      [
        [x - 94, y - 370],
        [x - 94, y - 60],
      ],
      "#aab7be",
      5,
    )
    X.fillStyle = "#aab7be"
    X.fillRect(x - 94 - 16 * Math.abs(Math.cos(time * 6)), y - 70, 32 * Math.abs(Math.cos(time * 6)), 9)
    txt("O₂, 30 atm", x, y - 154, 13, c9)
    lcd(x, y - 352, 110, 24, N1(s.T, 2) + " °C")
    plot(c + W * 0.1, 170, W * 0.37, 220, s.L.length ? s.L : [[0, 22]], {
      x1: 20,
      y0: 21,
      y1: 27,
      xl: "süre",
      yl: "°C",
    })
    Object.entries(s.rec).forEach(([k, v], i) => {
      txt(BMB[k][0].split(" (")[0], c + W * 0.1, 418 + i * 22, 14, "#fff", "left")
      txt(N1(v * 10.2, 1) + " kJ/g", c + W * 0.47, 418 + i * 22, 14, YEL, "right")
    })
  },
  info: (s) => [
    ["Isı sığası (düzenek)", "10,2 kJ/°C"],
    ["ΔT", N1(s.T - 22, 2) + " °C"],
    ["Açığa çıkan ısı", N1((s.T - 22) * 10.2) + " kJ/g"],
    ["İlke", "q = C · ΔT. Hacim sabit olduğundan ölçülen ısı ΔU’ya eşittir."],
  ],
}
// ---- Maxwell–Boltzmann ----
ST.maxw = {
  n: "Etkin çarpışma ve aktiflenme enerjisi",
  g: "11",
  ui: [
    ["s", "T", "Sıcaklık", 250, 700, 10, "K"],
    ["s", "Ea", "Aktiflenme enerjisi", 10, 60, 1, "kJ/mol"],
    [
      "c",
      "k",
      "Katalizör",
      [
        ["", "Yok"],
        ["1", "Var (Ea %40 azalır)"],
      ],
    ],
  ],
  init: () => ({ T: 300, Ea: 30, k: "", q: [], r: 0, ev: 0 }),
  draw(s, dt, c) {
    const E = s.Ea * (s.k ? 0.6 : 1),
      f = Math.exp((-E * 1000) / 8.314 / s.T)
    s.f = f
    const mx = 80,
      md = (e, T) => {
        const b = (8.314 * T) / 1000
        return 2 * Math.sqrt(e / Math.PI) * b ** -1.5 * Math.exp(-e / b)
      },
      gx = c - W * 0.46,
      gw = W * 0.5,
      pk = md((8.314 * 250) / 2000, 250)
    const g = grafik(gx, 130, gw, 300, (u) => (md(u * mx, s.T) / pk) * 0.95, {
      xl: "kinetik enerji (kJ/mol)",
      yl: "molekül sayısı",
      b: "Maxwell–Boltzmann dağılımı",
      x: [
        [0, "0"],
        [0.25, "20"],
        [0.5, "40"],
        [0.75, "60"],
        [1, "80"],
      ],
    })
    X.save()
    X.beginPath()
    X.moveTo(g.px(E / mx), g.b)
    for (let u = E / mx; u <= 1; u += 0.01) X.lineTo(g.px(u), g.py((md(u * mx, s.T) / pk) * 0.95))
    X.lineTo(g.r, g.b)
    X.fillStyle = "rgba(255,106,43,.75)"
    X.fill()
    X.restore()
    line(
      [
        [g.px(E / mx), g.t],
        [g.px(E / mx), g.b],
      ],
      "#ff9d7a",
      2,
    )
    txt("Ea", g.px(E / mx) + 4, g.t + 14, 15, "#ffb98a", "left")
    const bx = c + W * 0.08,
      by = 130,
      bw = W * 0.38,
      bh = 300
    box(bx, by, bw, bh, 10, "rgba(161,201,219,.15)", GL, 3)
    while (s.q.length < 34)
      s.q.push({ x: rnd(12, bw - 12), y: rnd(12, bh - 12), a: rnd(0, 6.28), k: s.q.length % 2, fl: 0 })
    const v = Math.sqrt(s.T / 300) * 120
    for (const p of s.q) {
      p.x += Math.cos(p.a) * v * dt
      p.y += Math.sin(p.a) * v * dt
      if (p.x < 10 || p.x > bw - 10) {
        p.a = Math.PI - p.a
        p.x = clamp(p.x, 10, bw - 10)
      }
      if (p.y < 10 || p.y > bh - 10) {
        p.a = -p.a
        p.y = clamp(p.y, 10, bh - 10)
      }
      p.fl = Math.max(0, p.fl - dt * 1.6)
    }
    for (let i = 0; i < 34; i++)
      for (let j = i + 1; j < 34; j++) {
        const a = s.q[i],
          b = s.q[j]
        if (a.k != b.k && Math.hypot(a.x - b.x, a.y - b.y) < 18 && !a.fl && !b.fl) {
          const o = Math.random() < Math.min(1, Math.sqrt(f) * 2.4)
          a.a = rnd(0, 6.28)
          b.a = a.a + 3.14
          if (o) {
            a.fl = b.fl = 1
            s.ev++
          } else a.fl = b.fl = 0.12
        }
      }
    for (const p of s.q) {
      if (p.fl > 0.2) {
        X.save()
        X.globalCompositeOperation = "lighter"
        X.globalAlpha = p.fl
        X.drawImage(puff([255, 200, 90]), bx + p.x - 26, by + p.y - 26, 52, 52)
        X.restore()
      }
      ball(bx + p.x, by + p.y, 8, p.k ? "#ff7a5a" : "#5fb8ff")
    }
    tag(
      "Ea’yı aşan molekül: %" + (f * 100 < 0.01 ? (f * 100).toExponential(1).replace(".", ",") : N1(f * 100, 2)),
      c,
      96,
      YEL,
    )
    tag("etkin çarpışma: " + s.ev, bx + bw / 2, by + bh + 34, "#ffb98a")
  },
  info: (s) => [
    ["Ea’yı aşan kesir", "%" + (s.f * 100).toExponential(2).replace(".", ",")],
    ["Sıcaklık", "Eğriyi sağa yayar; Ea’yı aşan molekül oranı artar."],
    ["Katalizör", "Eğriyi değiştirmez, eşiği (Ea) düşürür."],
  ],
}
// ---- Haber ----
ST.haber = {
  n: "Haber süreci: amonyak üretimi",
  g: "11",
  ui: [
    ["s", "T", "Sıcaklık", 250, 650, 10, "°C"],
    ["s", "P", "Basınç", 1, 400, 1, "atm"],
    [
      "c",
      "k",
      "Demir katalizör",
      [
        ["1", "Var"],
        ["", "Yok"],
      ],
    ],
  ],
  init: () => ({ T: 450, P: 200, k: "1", y: 0, seen: {} }),
  draw(s, dt, c) {
    const T = s.T + 273,
      lk = -2.691122 * Math.log10(T) - 5.519265e-5 * T + 1.848863e-7 * T * T + 2001.6 / T + 2.6899,
      K = 10 ** lk,
      q = 0.3248 * K * s.P,
      x = (2 * q + 1 - Math.sqrt(4 * q + 1)) / (2 * q),
      rate = (s.k ? 1 : 0.002) * Math.exp(-9500 * (1 / T - 1 / 723)) * Math.sqrt(s.P / 200)
    s.x = x
    s.rate = rate
    s.y += (x - s.y) * Math.min(1, dt * (0.3 + rate))
    s.pr = x * Math.min(1, rate * 1.2)
    const y = BY - 8,
      rx = c - W * 0.16
    shd(X, rx, y + 6, 130, 0.12)
    X.fillStyle = mgr(X, rx - 80, rx + 80, [122, 136, 145])
    X.beginPath()
    X.roundRect(rx - 80, y - 400, 160, 402, 70)
    X.fill()
    X.fillStyle = "#0f1a20"
    X.beginPath()
    X.roundRect(rx - 48, y - 340, 96, 270, 20)
    X.fill()
    for (let k = 0; k < 3; k++) {
      const yy = y - 280 + k * 76
      X.fillStyle = "#39454c"
      X.fillRect(rx - 48, yy, 96, 34)
      if (s.k) for (let i = 0; i < 24; i++) ball(rx - 42 + (i % 8) * 12, yy + 7 + ((i / 8) | 0) * 10, 5, "#7b6a60")
    }
    for (let i = 0; i < 34; i++) {
      const u = (i * 0.618 + time * 0.16) % 1,
        px = rx + Math.sin(i * 5.1 + time * 2) * 38,
        py = y - 336 + u * 262,
        nh = u > 0.3 && hf(i, 1, 1) < s.y * u
      if (nh) {
        ball(px, py, 6, "#4f8df5")
        for (const a of [0.5, 2.1, 3.7])
          ball(px + Math.cos(a + time) * 7, py + Math.sin(a + time) * 7, 3.2, "#fff")
      } else if (i % 4 == 0) {
        ball(px - 4, py, 5.5, "#4f8df5")
        ball(px + 4, py, 5.5, "#4f8df5")
      } else {
        ball(px - 3, py, 3.2, "#fff")
        ball(px + 3, py, 3.2, "#fff")
      }
    }
    line(
      [
        [rx - 200, y - 330],
        [rx - 80, y - 330],
      ],
      "#9fb0b9",
      14,
    )
    txt("N₂ + 3H₂", rx - 150, y - 346, 16)
    line(
      [
        [rx, y],
        [rx, y - 30],
      ],
      "#9fb0b9",
      14,
    )
    line(
      [
        [rx + 76, y - 60],
        [rx + 150, y - 60],
      ],
      "#9fb0b9",
      14,
    )
    kap("beher", rx + 206, y, clamp(s.pr * 1.6, 0.04, 0.86), [180, 215, 240, 0.7], 0.9)
    txt("NH₃(s)", rx + 206, y - 150, 15)
    tag(N1(s.P, 0) + " atm", rx, y - 414, YEL)
    tag(s.T + " °C", rx, y - 26, "#ff9d7a")
    const gx = c + W * 0.2,
      gw = W * 0.28
    plot(
      gx,
      110,
      gw,
      190,
      Array.from({ length: 40 }, (_, i) => {
        const t = 523 + i * 10,
          k = 10 ** (-2.691122 * Math.log10(t) - 5.519265e-5 * t + 1.848863e-7 * t * t + 2001.6 / t + 2.6899),
          z = 0.3248 * k * s.P
        return [t - 273, ((2 * z + 1 - Math.sqrt(4 * z + 1)) / (2 * z)) * 100]
      }),
      { x0: 250, x1: 650, y1: 100, xl: "°C", yl: "% NH₃", dot: [s.T, x * 100] },
    )
    if (s.pr > 0.18) s.seen.iyi = 1
  },
  info: (s) => [
    ["Dengede NH₃", "%" + N1(s.x * 100)],
    ["Bağıl hız", N1(s.rate, s.rate < 0.1 ? 4 : 2)],
    ["Üretim puanı", N1(s.pr * 100) + " / 100"],
    [
      "Uzlaşma",
      "Düşük sıcaklık verimi artırır ama tepkimeyi yavaşlatır. Sanayide 400–500 °C, 150–250 atm ve Fe katalizör seçilir.",
    ],
  ],
}
// ---- naylon ----
ST.naylon = {
  n: "Naylon 6,10 ipi çekme",
  g: "12",
  ui: [
    ["s", "v", "Çekme hızı", 0, 20, 1, "cm/s"],
    ["b", "yen", "Yeni çözelti koy"],
  ],
  init: () => ({ v: 0, L: 0, a: 0, k: 0 }),
  act: (s) => {
    s.L = 0
    s.k = 0
    s.v = 0
  },
  draw(s, dt, c) {
    const y = BY - 4,
      x = c - 90
    if (s.v > 16 && !s.k && s.L > 10) {
      s.k = 1
      UI.toast("İp koptu: çok hızlı çektin. Yavaşla.")
    }
    if (s.v < 9) s.k = 0
    const v = s.k || s.L >= 600 ? 0 : s.v
    s.L = Math.min(600, s.L + v * dt * speed)
    s.a += v * dt * speed * 0.5
    const left = 1 - s.L / 900
    kap("beher", x, y, 0.66 * left, [190, 225, 235, 0.5], 1.35, (q) => {
      const m = -0.36 * left * q.h
      X.fillStyle = cylG(0, 54, [235, 190, 120], 0.5)
      X.fillRect(-56, -0.66 * left * q.h, 112, 0.3 * left * q.h)
      X.fillStyle = "rgba(255,255,255,.85)"
      X.beginPath()
      X.ellipse(0, m, 52, 6, 0, 0, 7)
      X.fill()
      if (!s.k && s.v > 0) {
        X.strokeStyle = "rgba(94,131,149,.80)"
        X.lineWidth = 7
        X.beginPath()
        X.moveTo(0, m)
        X.lineTo(0, -300)
        X.stroke()
      }
    })
    const labelX = x - 86
    const lower = y - 0.18 * left * 190
    const upper = Math.min(y - 0.55 * left * 190, lower - 34)
    txt("sebakoil klorür / hekzan", labelX, upper, 14, "#fff", "right", 600, labelX - 10)
    txt("hekzametilendiamin / su", labelX, lower, 14, "#fff", "right", 600, labelX - 10)
    const rx = c + 150,
      ry = 210,
      R = 40 + s.L * 0.04
    if (!s.k && s.v > 0) {
      X.strokeStyle = "#718e9c"
      X.lineWidth = 5.5
      X.lineCap = "round"
      X.beginPath()
      X.moveTo(x, y - 0.36 * left * 142 * 1.35)
      X.lineTo(x + Math.sin(time * 6) * 1.2, 170)
      X.quadraticCurveTo(x + 4, 130, x + 50, 132)
      X.lineTo(rx, ry - R)
      X.stroke()
    }
    X.fillStyle = mgr(X, x - 10, x + 30, [150, 162, 170])
    X.beginPath()
    X.arc(x + 14, 142, 11, 0, 7)
    X.fill()
    shd(X, rx, BY + 4, 110, 0.13)
    X.fillStyle = mgr(X, rx - 8, rx + 8, [150, 162, 170])
    X.fillRect(rx - 8, ry, 16, BY - ry - 8)
    X.fillStyle = "#5f6f78"
    X.beginPath()
    X.roundRect(rx - 70, BY - 12, 140, 14, 5)
    X.fill()
    X.save()
    X.translate(rx, ry)
    X.rotate(s.a)
    X.fillStyle = "#f5f5ef"
    X.beginPath()
    X.arc(0, 0, R, 0, 7)
    X.fill()
    for (let r = 34; r < R; r += 3) {
      X.strokeStyle = "rgba(120,130,130,.4)"
      X.lineWidth = 1
      X.beginPath()
      X.arc(0, 0, r, 0, 7)
      X.stroke()
    }
    X.fillStyle = "#b0703a"
    X.beginPath()
    X.arc(0, 0, 32, 0, 7)
    X.fill()
    X.strokeStyle = "#6d4320"
    X.lineWidth = 7
    for (let i = 0; i < 3; i++) {
      X.rotate(1.047)
      X.beginPath()
      X.moveTo(-30, 0)
      X.lineTo(30, 0)
      X.stroke()
    }
    X.restore()
    tag(N1(s.L / 100, 1) + " m ip", rx, ry - R - 22, YEL)
    tag(
      s.k ? "İp koptu" : s.v ? "Arayüzeyde polimer oluşuyor" : "Çekme hızını artır",
      x,
      96,
      s.k ? "#ff9d7a" : "#7ff0c0",
    )
  },
  info: (s) => [
    ["Tepkime", "n H₂N(CH₂)₆NH₂ + n ClCO(CH₂)₈COCl → naylon 6,10 + HCl"],
    ["Tür", "Kondenzasyon polimerleşmesi: her bağ oluşurken HCl ayrılır."],
  ],
}
// ---- hidrojen yakıt hücresi ----
ST.yakit = {
  n: "Hidrojen yakıt hücresi",
  g: "12",
  ui: [
    ["s", "i", "Çekilen akım", 0, 1.4, 0.05, "A/cm²"],
    ["s", "h", "H₂ akışı", 0, 100, 5, "%"],
  ],
  init: () => ({ i: 0.4, h: 80, seen: {} }),
  draw(s, dt, c) {
    const lim = (1.5 * s.h) / 100,
      I = Math.min(s.i, lim * 0.98),
      V =
        s.h < 5
          ? 0
          : Math.max(
              0,
              1.0 - 0.06 * Math.log(1 + I * 60) - 0.18 * I + 0.05 * Math.log(Math.max(0.001, 1 - I / lim)),
            )
    s.V = V
    s.Pw = V * I
    const y = 440,
      h = 280,
      x = c - W * 0.12
    shd(X, x, BY + 4, 220, 0.08)
    plate(x - 190, y + 16, 380, BY - y - 14, 8, "#51626c", "#1d2930")
    X.fillStyle = vgr(X, y - h, y, "#5a6a74", "#2c3a42")
    X.fillRect(x - 170, y - h, 64, h + 20)
    X.fillRect(x + 106, y - h, 64, h + 20)
    X.fillStyle = "#23282c"
    X.fillRect(x - 106, y - h, 56, h + 20)
    X.fillRect(x + 50, y - h, 56, h + 20)
    X.globalAlpha = 0.5
    X.fillStyle = grain()
    X.fillRect(x - 106, y - h, 56, h + 20)
    X.fillRect(x + 50, y - h, 56, h + 20)
    X.globalAlpha = 1
    X.fillStyle = "rgba(246,214,130,.85)"
    X.fillRect(x - 50, y - h, 100, h + 20)
    txt("zar", x, y - h + 22, 15, "#3a2a08")
    txt("anot", x - 78, y - h - 10, 16)
    txt("katot", x + 78, y - h - 10, 16)
    const k = I * 1.2 + 0.05
    for (let i = 0; i < 9; i++) {
      const q = (time * k * 0.6 + i / 9) % 1,
        yy = y - h + 30 + ((i * 67) % 230)
      if (s.h > 5) {
        const px = x - 168 + q * 62
        ball(px, yy, 4, "#fff")
        ball(px + 6, yy, 4, "#fff")
        const p2 = (time * k * 0.6 + i / 9 + 0.5) % 1
        ball(x - 50 + p2 * 100, yy + 12, 4.5, "#ff7a5a")
        txt("+", x - 50 + p2 * 100, yy + 16, 10, "#fff")
      }
      const o = (time * k * 0.4 + i / 9) % 1
      ball(x + 168 - o * 62, yy, 6, "#e8493c")
      ball(x + 177 - o * 62, yy, 6, "#e8493c")
      if (I > 0.02) addPw(i, x, y, h, k)
    }
    line(
      [
        [x - 138, y - h],
        [x - 138, y - h - 76],
        [x - 40, y - h - 76],
      ],
      "#d98a4a",
      5,
    )
    line(
      [
        [x + 138, y - h],
        [x + 138, y - h - 76],
        [x + 40, y - h - 76],
      ],
      "#d98a4a",
      5,
    )
    const L = clamp(s.Pw / 0.5, 0, 1)
    X.save()
    X.globalCompositeOperation = "lighter"
    X.globalAlpha = L
    X.drawImage(puff([255, 225, 120]), x - 80, y - h - 156, 160, 160)
    X.restore()
    X.fillStyle = rgb(mixc([120, 110, 80], [255, 246, 190], L))
    X.beginPath()
    X.arc(x, y - h - 82, 25, 0, 7)
    X.fill()
    X.strokeStyle = "rgba(50,83,104,.7)"
    X.lineWidth = 2
    X.stroke()
    X.fillStyle = mgr(X, x - 10, x + 10, [170, 180, 186])
    X.fillRect(x - 10, y - h - 62, 20, 18)
    if (I > 0.02)
      for (let i = 0; i < 8; i++) {
        const q = (time * k * 0.4 + i / 8) % 1,
          p = [
            [x - 138, y - h],
            [x - 138, y - h - 76],
            [x + 138, y - h - 76],
            [x + 138, y - h],
          ],
          d = q * 428,
          pt_ =
            d < 76
              ? [x - 138, y - h - d]
              : d < 352
                ? [x - 138 + d - 76, y - h - 76]
                : [x + 138, y - h - 76 + d - 352]
        ball(pt_[0], pt_[1], 5, "#57e0ff")
      }
    txt("H₂ →", x - 206, y - 120, 17, "#fff")
    txt("← O₂", x + 206, y - 120, 17, "#ffc9bf")
    txt("H₂O ↓", x + 206, y - 14, 16, "#9fd8ff")
    lcd(x - 80, y + 58, 110, 26, N1(V, 2) + " V")
    lcd(x + 80, y + 58, 110, 26, N1(s.Pw, 2) + " W/cm²")
    s.seen[Math.round(s.i * 4)] = 1
    const g = []
    for (let j = 0; j <= 60; j++) {
      const a = (lim * j) / 61
      g.push([
        a,
        Math.max(0, 1.0 - 0.06 * Math.log(1 + a * 60) - 0.18 * a + 0.05 * Math.log(Math.max(0.001, 1 - a / lim))),
      ])
    }
    plot(c + W * 0.24, 150, W * 0.24, 210, [g, g.map((q) => [q[0], q[0] * q[1]])], {
      x1: 1.5,
      y1: 1.1,
      xl: "A/cm²",
      yl: "V, W",
      cs: ["#7fd8ff", YEL],
      d: 1,
      dx: 1,
      dot: [I, V],
    })
  },
  info: (s) => [
    ["Anot", "2H₂ → 4H⁺ + 4e⁻"],
    ["Katot", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"],
    ["Gerilim", N1(s.V, 2) + " V"],
    ["Güç", N1(s.Pw, 2) + " W/cm²"],
    ["Verim (1,48 V’a göre)", "%" + N1((s.V / 1.48) * 100, 0)],
  ],
}
const addPw = (i, x, y) => {
  if (Math.random() < 0.004)
    addP({ k: "", x: x + 130 + rnd(-14, 14), y: y - 10, vy: 60, g: 160, r: 3.4, c: [130, 205, 245], l: 1.1 })
}
// ---- lityum iyon ----
ST.liion = {
  n: "Lityum iyon pil: şarj ve deşarj",
  g: "12",
  ui: [
    [
      "c",
      "m",
      "Durum",
      [
        ["d", "Deşarj (kullanım)"],
        ["s", "Şarj"],
        ["", "Beklet"],
      ],
    ],
  ],
  init: () => ({ m: "", q: 0.6, seen: {}, io: [] }),
  draw(s, dt, c) {
    const r = (s.m == "d" ? -1 : s.m == "s" ? 1 : 0) * 0.045 * speed
    const q0 = s.q
    s.q = clamp(s.q + r * dt, 0, 1)
    if (s.m == "d" && s.q < 0.25) s.seen.d = 1
    if (s.m == "s" && s.q > 0.8) s.seen.s = 1
    const mv = q0 != s.q
    const y = 470,
      h = 300,
      w = Math.min(270, W * 0.36),
      x0 = c - w,
      x1 = c + w
    plate(x0 - 26, y - h - 14, 2 * w + 52, h + 34, 14, "#5d6d77", "#1f2b32")
    X.fillStyle = "#0d181e"
    X.fillRect(x0 - 12, y - h, 2 * w + 24, h + 6)
    X.fillStyle = "rgba(120,190,235,.24)"
    X.fillRect(x0 + 130, y - h, 2 * w - 260, h + 6)
    X.fillStyle = mgr(X, x0 - 14, x0 - 2, [205, 110, 60])
    X.fillRect(x0 - 14, y - h - 40, 12, h + 46)
    X.fillStyle = mgr(X, x1 + 2, x1 + 14, [200, 206, 212])
    X.fillRect(x1 + 2, y - h - 40, 12, h + 46)
    for (let i = 0; i < 8; i++) {
      const yy = y - h + 24 + i * 36
      X.strokeStyle = "#8b9aa3"
      X.lineWidth = 3
      X.beginPath()
      for (let k = 0; k <= 8; k++) X[k ? "lineTo" : "moveTo"](x0 + 4 + k * 15, yy + (k % 2 ? 4 : -4))
      X.stroke()
      X.fillStyle = "rgba(90,120,220,.8)"
      for (let k = 0; k < 4; k++) {
        X.save()
        X.translate(x1 - 108 + k * 30, yy)
        X.rotate(0.785)
        X.fillRect(-9, -9, 18, 18)
        X.restore()
      }
    }
    const N = 28,
      nl = Math.round(s.q * N)
    for (let i = 0; i < N; i++) {
      const an = i < nl,
        yy = y - h + 42 + (i % 7) * 36,
        k = (i / 7) | 0
      ball(an ? x0 + 18 + k * 30 : x1 - 94 + k * 30, yy, 6.5, "#c27bff")
    }
    if (mv)
      for (let i = 0; i < 5; i++) {
        const u = (time * 0.35 + i / 5) % 1,
          p = s.m == "d" ? u : 1 - u
        ball(lerp(x0 + 130, x1 - 130, p), y - h + 50 + i * 50, 6.5, "#c27bff")
        txt("Li⁺", lerp(x0 + 130, x1 - 130, p), y - h + 40 + i * 50, 12)
      }
    X.strokeStyle = "rgba(50,83,104,.65)"
    X.lineWidth = 4
    X.setLineDash([5, 7])
    X.beginPath()
    X.moveTo(c, y - h)
    X.lineTo(c, y + 4)
    X.stroke()
    X.setLineDash([])
    line(
      [
        [x0 - 8, y - h - 40],
        [x0 - 8, y - h - 78],
        [c - 46, y - h - 78],
      ],
      "#d98a4a",
      4,
    )
    line(
      [
        [x1 + 8, y - h - 40],
        [x1 + 8, y - h - 78],
        [c + 46, y - h - 78],
      ],
      "#d98a4a",
      4,
    )
    plate(c - 46, y - h - 106, 92, 54, 8, "#22303a", "#0c151a")
    txt(s.m == "s" ? "ŞARJ" : s.m == "d" ? "TELEFON" : "KAPALI", c, y - h - 73, 15, s.m ? YEL : "#9fb0b9")
    if (mv)
      for (let i = 0; i < 8; i++) {
        const u = (time * 0.4 + i / 8) % 1,
          p = s.m == "d" ? u : 1 - u,
          d = lerp(x0 - 8, x1 + 8, p)
        ball(d, y - h - 78, 4.5, "#57e0ff")
      }
    txt("grafit (anot)", x0 + 60, y + 42, 15)
    txt("ayırıcı", c, y + 42, 14)
    txt("LiCoO₂ (katot)", x1 - 60, y + 42, 15)
    const V = 3 + 1.2 * s.q ** 0.35
    s.V = s.q < 0.01 ? 2.8 : V
    tag("%" + N1(s.q * 100, 0) + "   " + N1(s.V, 2) + " V", c, y - h + 24, s.q < 0.2 ? "#ff9d7a" : "#7ff0c0")
  },
  info: (s) => [
    ["Doluluk", "%" + N1(s.q * 100, 0)],
    ["Gerilim", N1(s.V, 2) + " V"],
    ["Deşarjda anot", "LiC₆ → C₆ + Li⁺ + e⁻"],
    ["Deşarjda katot", "CoO₂ + Li⁺ + e⁻ → LiCoO₂"],
  ],
}

// Yeni istasyonlar 2: ileri laboratuvar cihazları
const ILERI = "İleri laboratuvar"
// ---- UV-görünür spektrofotometre ----
const UVS = {
  mno: [
    "KMnO₄",
    [
      [525, 24, 1],
      [545, 20, 0.95],
      [310, 28, 0.8],
      [350, 30, 0.45],
    ],
    2400,
    [150, 30, 150],
    "mmol/L",
    0.5,
  ],
  cu: ["[Cu(NH₃)₄]²⁺", [[610, 70, 1]], 55, [40, 70, 220], "mmol/L", 20],
  fe: [
    "Fe(II)-fenantrolin",
    [
      [510, 38, 1],
      [450, 45, 0.65],
    ],
    11100,
    [220, 70, 30],
    "mmol/L",
    0.1,
  ],
  mb: [
    "Metilen mavisi",
    [
      [664, 17, 1],
      [612, 26, 0.55],
      [292, 14, 0.5],
    ],
    74000,
    [20, 90, 210],
    "mmol/L",
    0.015,
  ],
  kl: [
    "Klorofil a",
    [
      [430, 14, 1],
      [662, 9, 0.78],
      [410, 16, 0.6],
      [615, 14, 0.16],
    ],
    111000,
    [60, 140, 50],
    "mmol/L",
    0.01,
  ],
}
const uvE = (k, l) => (UVS[k][2] * UVS[k][1].reduce((a, [m, s, h]) => a + h * gau(l, m, s), 0)) / 1.02,
  nmC = (l) => {
    if (l < 380) return [120, 70, 200]
    const S = [
      [380, 120, 40, 190],
      [440, 60, 70, 255],
      [490, 0, 200, 255],
      [520, 40, 230, 90],
      [575, 240, 230, 40],
      [610, 255, 140, 30],
      [660, 240, 40, 30],
      [780, 150, 20, 20],
    ]
    let i = 0
    while (i < S.length - 2 && l > S[i + 1][0]) i++
    const t = clamp((l - S[i][0]) / (S[i + 1][0] - S[i][0]), 0, 1)
    return [1, 2, 3].map((j) => lerp(S[i][j], S[i + 1][j], t))
  }
ST.uvvis = {
  n: "UV-görünür spektrofotometre",
  g: "13",
  ui: [
    ["c", "m", "Örnek", Object.entries(UVS).map(([k, v]) => [k, v[0]])],
    ["s", "f", "Derişim (en çoğun yüzdesi)", 0, 100, 5, "%"],
    ["s", "l", "Dalga boyu", 300, 750, 5, "nm"],
    [
      "c",
      "b",
      "Küvet",
      [
        ["1", "1 cm"],
        [".5", "0,5 cm"],
      ],
    ],
    ["b", "ek", "Ölç ve doğruya ekle"],
    ["b", "bil", "Bilinmeyeni ölç"],
  ],
  init: () => ({ m: "mno", f: 50, l: 525, b: "1", P: [], bi: 0, u: 0.2 + Math.random() * 0.6 }),
  ch(s, k) {
    if (k != "b" || 1) {
      s.P = []
      s.bi = 0
    }
  },
  act(s, b) {
    const cm = UVS[s.m][5]
    if (b == "ek") {
      s.P = s.P.filter((p) => p[0] != (s.f / 100) * cm)
      s.P.push([(s.f / 100) * cm, s.A])
      SND.ok()
    } else {
      if (s.P.length < 3) return UI.toast("Önce en az 3 derişimle doğru çiz.")
      s.bi = ((uvE(s.m, s.l) * s.u * cm) / 1000) * s.b
    }
  },
  draw(s, dt, c) {
    const U = UVS[s.m],
      C = ((s.f / 100) * U[5]) / 1000,
      A = uvE(s.m, s.l) * C * +s.b
    s.A = A
    const T = 10 ** -A,
      y = BY - 4,
      x = c - W * 0.47,
      w = W * 0.46
    cihaz(x, y - 190, w, 190, "SPEKTROFOTOMETRE")
    X.fillStyle = "#10191e"
    X.beginPath()
    X.roundRect(x + 14, y - 154, w - 28, 92, 6)
    X.fill()
    const by = y - 104,
      cx = x + w * 0.55,
      k = nmC(s.l)
    X.fillStyle = "#ffe9a8"
    X.beginPath()
    X.arc(x + 34, by, 11, 0, 7)
    X.fill()
    X.save()
    X.globalCompositeOperation = "lighter"
    X.drawImage(puff([255, 230, 150]), x + 4, by - 30, 60, 60)
    X.restore()
    X.save()
    X.translate(x + w * 0.28, by)
    X.beginPath()
    X.moveTo(0, -17)
    X.lineTo(17, 14)
    X.lineTo(-17, 14)
    X.closePath()
    X.fillStyle = "rgba(200,232,242,.55)"
    X.fill()
    X.strokeStyle = "#587684"
    X.lineWidth = 1.4
    X.stroke()
    X.restore()
    X.save()
    X.globalCompositeOperation = "lighter"
    X.fillStyle = "rgba(255,240,200,.7)"
    X.fillRect(x + 44, by - 3, w * 0.28 - 54, 6)
    X.fillStyle = rgb(k, 0.9)
    X.fillRect(x + w * 0.28 + 12, by - 4, cx - x - w * 0.28 - 26, 8)
    const bw = +s.b == 1 ? 26 : 13
    const g = X.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0)
    g.addColorStop(0, rgb(k, 0.9))
    g.addColorStop(1, rgb(k, 0.9 * T))
    X.fillStyle = g
    X.fillRect(cx - bw / 2, by - 4, bw, 8)
    X.fillStyle = rgb(k, 0.9 * T)
    X.fillRect(cx + bw / 2, by - 4, x + w - 52 - cx - bw / 2, 8)
    X.restore()
    X.fillStyle = rgb(U[3], 0.12 + 0.8 * Math.min(1, s.f / 70))
    X.fillRect(cx - bw / 2, by - 26, bw, 58)
    X.strokeStyle = "rgba(240,250,254,.9)"
    X.lineWidth = 1.8
    X.strokeRect(cx - bw / 2, by - 36, bw, 68)
    X.fillStyle = vgr(X, by - 16, by + 16, "#8a98a1", "#3f4c54")
    X.fillRect(x + w - 52, by - 16, 24, 32)
    for (const [t, q] of [
      ["lamba", 34],
      ["prizma", w * 0.28],
      ["küvet", w * 0.55],
      ["dedektör", w - 40],
    ])
      txt(t, x + q, y - 66, 11.5, c9)
    lcd(x + w * 0.28, y - 34, w * 0.36, 26, "A = " + N1(A, 3))
    lcd(x + w * 0.72, y - 34, w * 0.36, 26, "%T = " + N1(T * 100))
    const g1 = grafik(
      c + W * 0.02,
      64,
      W * 0.46,
      206,
      (u) => clamp((uvE(s.m, 300 + 450 * u) * C * +s.b) / 1.6, 0, 1.02),
      {
        b: "Soğurma spektrumu",
        xl: "dalga boyu (nm)",
        yl: "soğurbanlık",
        x: [
          [0, "300"],
          [0.333, "450"],
          [0.667, "600"],
          [1, "750"],
        ],
        c: rgb(U[3].map((q) => Math.min(255, q + 90))),
      },
    )
    for (let i = 0; i < 60; i++) {
      X.fillStyle = rgb(nmC(300 + i * 7.5))
      X.fillRect(g1.l + ((g1.r - g1.l) * i) / 60, g1.b - 4, (g1.r - g1.l) / 60 + 1, 4)
    }
    const u = (s.l - 300) / 450
    line(
      [
        [g1.px(u), g1.t],
        [g1.px(u), g1.b],
      ],
      YEL,
      1.6,
    )
    ball(g1.px(u), g1.py(clamp(A / 1.6, 0, 1.02)), 5, YEL)
    const mxA = 1.6,
      g2 = grafik(
        c + W * 0.02,
        300,
        W * 0.46,
        212,
        (u) => (s.P.length > 1 ? clamp((((uvE(s.m, s.l) * u * U[5]) / 1000) * +s.b) / mxA, 0, 1.05) : -1),
        {
          b: "Kalibrasyon doğrusu (Beer–Lambert)",
          xl: "derişim (" + U[4] + ")",
          yl: "soğurbanlık",
          x: [
            [0, "0"],
            [0.5, N1(U[5] / 2, 3)],
            [1, N1(U[5], 3)],
          ],
          c: "#7fd8ff",
        },
      )
    for (const p of s.P) ball(g2.px(p[0] / U[5]), g2.py(clamp(p[1] / mxA, 0, 1.05)), 5.5, "#ff9d7a")
    if (s.bi) {
      const yy = g2.py(s.bi / mxA),
        xx = g2.px(s.u)
      line(
        [
          [g2.l, yy],
          [xx, yy],
          [xx, g2.b],
        ],
        YEL,
        2,
      )
      txt("bilinmeyen: " + N1(s.u * U[5], 3) + " " + U[4], g2.r - 8, g2.b - 12, 14, YEL, "right")
    }
  },
  info: (s) => [
    ["Beer–Lambert yasası", "A = ε · b · c"],
    ["ε (bu dalga boyunda)", N1(uvE(s.m, s.l), 0) + " L/(mol·cm)"],
    ["Doğrudaki nokta", s.P.length + ""],
    ["İpucu", "En duyarlı ölçüm için soğurmanın en yüksek olduğu dalga boyunu seç."],
  ],
}
// ---- gaz kromatografisi ----
const GCM = [
  ["Metanol", 65, 1.1],
  ["Etanol", 78, 1.5],
  ["1-Propanol", 97, 1.3],
  ["1-Bütanol", 118, 1],
]
ST.gc = {
  n: "Gaz kromatografisi (GC)",
  g: "13",
  ui: [
    ["s", "T", "Kolon sıcaklığı", 60, 160, 5, "°C"],
    ["s", "F", "Taşıyıcı gaz (He)", 0.5, 3, 0.1, "mL/dk"],
    [
      "c",
      "m",
      "Örnek",
      [
        ["k", "Dört alkol karışımı"],
        ["e", "Saf etanol"],
        ["b", "Kolonya örneği"],
      ],
    ],
    ["b", "go", "Örneği enjekte et"],
  ],
  init: () => ({ T: 90, F: 1.2, m: "k", t: -1, seen: {} }),
  ch: (s) => (s.t = -1),
  act: (s) => (s.t = 0),
  tr: (s, i) => ((1 + 0.55 * Math.exp((GCM[i][1] - s.T) / 24) * 2) / (s.F / 1.2)) * 1.1,
  draw(s, dt, c) {
    if (s.t >= 0) s.t = Math.min(20, s.t + dt * speed * 1.2)
    const A = { k: [1, 1, 1, 1], e: [0, 1.4, 0, 0], b: [0.04, 1.5, 0.1, 0] }[s.m],
      R = GCM.map((_, i) => ST.gc.tr(s, i)),
      y = BY - 4,
      x = c - W * 0.47,
      w = W * 0.42
    if (s.t > R[3] && s.m == "k") s.seen.k = 1
    if (s.t > R[2] && s.m == "b") s.seen.b = 1
    cihaz(x, y - 330, w, 330, "GAZ KROMATOGRAFI", "#7a3f8f")
    X.fillStyle = "#131c21"
    X.beginPath()
    X.roundRect(x + 20, y - 290, w - 40, 220, 8)
    X.fill()
    const cx = x + w / 2,
      cy = y - 180
    X.save()
    X.globalCompositeOperation = "lighter"
    X.globalAlpha = clamp((s.T - 60) / 140, 0.08, 0.7)
    X.drawImage(puff([255, 110, 40]), cx - 130, cy - 120, 260, 240)
    X.restore()
    const N = 7,
      pos = (f) => {
        const a = f * N * 6.283
        return [cx + Math.cos(a) * 78, cy - 66 + f * 132 + Math.sin(a) * 22]
      }
    for (let i = 0; i < N * 40; i++) {
      const a = pos(i / (N * 40)),
        b = pos((i + 1) / (N * 40))
      X.strokeStyle = Math.sin((i / 40) * 6.283) > 0 ? "#d59a4a" : "#7c5626"
      X.lineWidth = 4
      X.beginPath()
      X.moveTo(...a)
      X.lineTo(...b)
      X.stroke()
    }
    const cl = ["#7fd8ff", "#ffd24a", "#ff7aa8", "#8ff0a0"]
    if (s.t >= 0)
      GCM.forEach((g, i) => {
        if (!A[i]) return
        const f = s.t / R[i]
        if (f <= 1)
          for (let k = -5; k <= 5; k++) {
            const q = clamp(f + k * 0.0045 * (1 + f * 2), 0, 1),
              p = pos(q)
            ball(p[0], p[1], 3.6, cl[i])
          }
      })
    X.fillStyle = mgr(X, x + 34, x + 48, [200, 208, 214])
    X.fillRect(x + 34, y - 358, 14, 72)
    if (s.t < 0 || s.t < 0.4) {
      X.fillStyle = "rgba(225,245,252,.85)"
      X.fillRect(x + 36, y - 430 + (s.t >= 0 ? 20 : 0), 10, 54)
      X.fillStyle = "#38505b"
      X.fillRect(x + 38, y - 446 + (s.t >= 0 ? 20 : 0), 6, 18)
    }
    txt("enjektör", x + 92, y - 338, 13, "#fff")
    txt("dedektör", x + w - 52, y - 338, 13, "#fff")
    lcd(x + w * 0.3, y - 34, w * 0.34, 26, s.T + " °C")
    lcd(x + w * 0.7, y - 34, w * 0.34, 26, N1(s.F) + " mL/dk")
    const mt = Math.max(6, Math.min(20, R[3] * 1.18)),
      g = grafik(
        c + W * 0.0,
        130,
        W * 0.48,
        320,
        (u) => {
          const t = u * mt
          let v = 0.02
          GCM.forEach((q, i) => {
            const sg = 0.05 + R[i] * 0.018
            v += ((A[i] * 0.11) / sg) * q[2] * 0.55 * gau(t, R[i], sg)
          })
          return Math.min(1.02, v)
        },
        {
          b: "Kromatogram",
          xl: "alıkonma süresi (dk)",
          yl: "sinyal",
          son: s.t < 0 ? 0 : s.t / mt,
          x: [0, 0.25, 0.5, 0.75, 1].map((q) => [q, N1(q * mt)]),
        },
      )
    GCM.forEach((q, i) => {
      if (A[i] && s.t > R[i]) {
        const sg = 0.05 + R[i] * 0.018,
          v = Math.min(0.96, ((A[i] * 0.11) / sg) * q[2] * 0.55 + 0.02)
        txt(
          q[0],
          clamp(g.px(R[i] / mt), g.l + 24, g.r - 24),
          Math.max(g.t + 12, g.py(v) - 8 - (i % 2) * 14),
          13,
          cl[i],
        )
      }
    })
  },
  info: (s) => [
    ...GCM.map((q, i) => [q[0] + " (" + q[1] + " °C)", N1(ST.gc.tr(s, i), 2) + " dk"]),
    ["İlke", "Kaynama noktası düşük ve kolona az tutunan bileşik önce çıkar. Tepe alanı miktarla orantılıdır."],
  ],
}
// ---- FTIR ----
const IRD = {
  etanol: [
    "Etanol",
    "C₂H₅OH",
    [
      [3340, 150, 0.78, "O–H"],
      [2972, 40, 0.6, "C–H"],
      [2890, 40, 0.4],
      [1380, 30, 0.3],
      [1088, 28, 0.55],
      [1048, 24, 0.85, "C–O"],
      [880, 22, 0.5],
    ],
  ],
  aseton: [
    "Aseton",
    "CH₃COCH₃",
    [
      [3000, 30, 0.15, "C–H"],
      [1715, 18, 0.93, "C=O"],
      [1420, 20, 0.35],
      [1362, 16, 0.65],
      [1222, 16, 0.72, "C–C–C"],
      [1092, 16, 0.2],
      [530, 18, 0.45],
    ],
  ],
  asetik: [
    "Asetik asit",
    "CH₃COOH",
    [
      [3050, 330, 0.62, "O–H (geniş)"],
      [1714, 28, 0.93, "C=O"],
      [1412, 26, 0.5],
      [1294, 28, 0.68, "C–O"],
      [1014, 20, 0.35],
      [935, 40, 0.42],
    ],
  ],
  etas: [
    "Etil asetat",
    "CH₃COOC₂H₅",
    [
      [2985, 34, 0.3, "C–H"],
      [1742, 18, 0.93, "C=O"],
      [1374, 18, 0.5],
      [1242, 24, 0.9, "C–O"],
      [1048, 20, 0.72],
      [847, 18, 0.18],
    ],
  ],
  hek: [
    "Hekzan",
    "C₆H₁₄",
    [
      [2960, 26, 0.88, "C–H"],
      [2928, 24, 0.8],
      [2873, 22, 0.65],
      [1466, 18, 0.45, "CH₂"],
      [1379, 14, 0.3, "CH₃"],
      [725, 14, 0.14],
    ],
  ],
}
ST.ftir = {
  n: "Kızılötesi spektroskopi (FTIR)",
  g: "13",
  ui: [
    ["c", "m", "Örnek", Object.entries(IRD).map(([k, v]) => [k, v[0]])],
    [
      "c",
      "q",
      "Bağı titreştir",
      [
        ["", "Yok"],
        ["O–H", "O–H"],
        ["C=O", "C=O"],
        ["C–O", "C–O"],
        ["C–H", "C–H"],
      ],
    ],
    ["b", "go", "Tara"],
  ],
  init: () => ({ m: "etanol", q: "", t: 1, seen: {} }),
  ch(s, k) {
    if (k == "m") s.t = 0
  },
  act: (s) => (s.t = 0),
  draw(s, dt, c) {
    s.t = Math.min(1, s.t + dt * 0.5)
    const [ad, fo, L] = IRD[s.m]
    if (s.t >= 1) s.seen[s.m] = 1
    const y = BY - 4,
      x = c - W * 0.47,
      w = W * 0.36
    cihaz(x, y - 176, w, 176, "FTIR SPEKTROMETRE", "#8f4a2f")
    X.fillStyle = "#131c21"
    X.beginPath()
    X.roundRect(x + 16, y - 140, w - 32, 80, 6)
    X.fill()
    X.save()
    X.globalCompositeOperation = "lighter"
    const f = Math.sin(time * 5) * 6
    X.strokeStyle = "rgba(255,90,60,.85)"
    X.lineWidth = 5
    X.beginPath()
    X.moveTo(x + 30, y - 100)
    X.lineTo(x + w * 0.45, y - 100)
    X.lineTo(x + w * 0.45, y - 128 + f * 0.3)
    X.moveTo(x + w * 0.45, y - 100)
    X.lineTo(x + w - 34 + f * 0.4, y - 100)
    X.moveTo(x + w * 0.45, y - 100)
    X.lineTo(x + w * 0.45, y - 70)
    X.stroke()
    X.restore()
    X.save()
    X.translate(x + w * 0.45, y - 100)
    X.rotate(-0.785)
    X.fillStyle = "rgba(210,238,246,.75)"
    X.fillRect(-18, -2, 36, 4)
    X.restore()
    X.fillStyle = mgr(X, x + w - 36, x + w - 26, [210, 216, 220])
    X.fillRect(x + w - 34 + f * 0.4, y - 114, 7, 28)
    lcd(x + w / 2, y - 32, w * 0.7, 24, s.t < 1 ? "TARIYOR %" + Math.round(s.t * 100) : "HAZIR")
    // molekül
    const M = {
      etanol: [
        ["C", -1.6, 0],
        ["C", -0.3, 0.7],
        ["O", 1, 0],
        ["H", 1.9, 0.5],
        ["H", -2.3, 0.8],
        ["H", -2.2, -0.8],
        ["H", -1.2, -1],
        ["H", -0.5, 1.6],
        ["H", 0.1, 1.5],
      ],
      aseton: [
        ["C", -1.5, -0.4],
        ["C", 0, 0.4],
        ["C", 1.5, -0.4],
        ["O", 0, 1.7],
        ["H", -2.3, 0.3],
        ["H", -1.8, -1.3],
        ["H", 2.3, 0.3],
        ["H", 1.8, -1.3],
      ],
      asetik: [
        ["C", -1.2, 0],
        ["C", 0.3, 0.2],
        ["O", 0.8, 1.4],
        ["O", 1.2, -0.8],
        ["H", 2.1, -0.5],
        ["H", -1.7, 0.9],
        ["H", -1.9, -0.6],
        ["H", -1.1, -1],
      ],
      etas: [
        ["C", -2.4, 0],
        ["C", -1, 0.3],
        ["O", -0.7, 1.5],
        ["O", 0, -0.6],
        ["C", 1.3, -0.3],
        ["C", 2.4, -1.2],
        ["H", -3, 0.8],
        ["H", -2.8, -0.9],
        ["H", 1.5, 0.7],
        ["H", 3.3, -0.8],
        ["H", 2.3, -2.1],
      ],
      hek: [
        ["C", -3, 0],
        ["C", -1.8, 0.7],
        ["C", -0.6, 0],
        ["C", 0.6, 0.7],
        ["C", 1.8, 0],
        ["C", 3, 0.7],
        ["H", -3.8, 0.6],
        ["H", -3.1, -1],
        ["H", -1.8, 1.7],
        ["H", -0.6, -1],
        ["H", 0.6, 1.7],
        ["H", 1.8, -1],
        ["H", 3.8, 0],
        ["H", 3.1, 1.7],
      ],
    }[s.m]
    const z = Math.min(30, W * 0.036),
      mx = x + w / 2,
      my = 230,
      an = Math.sin(time * 13) * 0.16,
      P = M.map((a, i) => {
        let dx = 0,
          dy = 0
        if (s.q) {
          for (let j = 0; j < M.length; j++) {
            if (j == i) continue
            const b = M[j],
              d = Math.hypot(a[1] - b[1], a[2] - b[2]),
              pr = [a[0], b[0]].sort().join("")
            if (
              d < 1.6 &&
              ((s.q == "O–H" && pr == "HO") ||
                (s.q == "C–H" && pr == "CH") ||
                ((s.q == "C=O" || s.q == "C–O") && pr == "CO"))
            ) {
              if (pr == "CO") {
                const dbl =
                  M.filter(
                    (q, k) =>
                      k != (a[0] == "O" ? i : j) &&
                      Math.hypot(q[1] - (a[0] == "O" ? a : b)[1], q[2] - (a[0] == "O" ? a : b)[2]) < 1.6,
                  ).length == 1
                if (dbl != (s.q == "C=O")) continue
              }
              dx += ((a[1] - b[1]) / d) * an
              dy += ((a[2] - b[2]) / d) * an
            }
          }
        }
        return [mx + (a[1] + dx) * z, my - (a[2] + dy) * z, a[0]]
      })
    for (let i = 0; i < M.length; i++)
      for (let j = i + 1; j < M.length; j++) {
        const d = Math.hypot(M[i][1] - M[j][1], M[i][2] - M[j][2])
        if (d < 1.62 && !(M[i][0] == "H" && M[j][0] == "H"))
          line(
            [
              [P[i][0], P[i][1]],
              [P[j][0], P[j][1]],
            ],
            "rgba(230,240,245,.85)",
            5,
          )
      }
    for (const p of P)
      ball(p[0], p[1], p[2] == "H" ? z * 0.32 : z * 0.46, { C: "#4c565d", O: "#e8493c", H: "#f2f6f8" }[p[2]])
    txt(ad + "  " + fo, mx, 340, 17)
    const g = grafik(
      c - W * 0.09,
      96,
      W * 0.57,
      370,
      (u) => {
        const v = 4000 - 3500 * u
        let a = 0.05
        for (const q of L) a += q[2] * gau(v, q[0], q[1])
        return 1 - Math.min(0.97, a)
      },
      {
        b: "Kızılötesi spektrum",
        xl: "dalga sayısı (cm⁻¹)",
        yl: "geçirgenlik",
        son: s.t,
        x: [
          [0, "4000"],
          [0.286, "3000"],
          [0.571, "2000"],
          [0.714, "1500"],
          [0.857, "1000"],
          [1, "500"],
        ],
        c: "#ffb07a",
        n: 700,
      },
    )
    for (const q of L)
      if (q[3] && s.t > (4000 - q[0]) / 3500) {
        const xx = g.px((4000 - q[0]) / 3500),
          yy = Math.min(g.b - 10, g.py(1 - Math.min(0.97, q[2] + 0.05)) + 16),
          on = s.q && q[3].startsWith(s.q)
        if (on) {
          X.fillStyle = "rgba(255,210,74,.22)"
          X.fillRect(xx - 14, g.t, 28, g.b - g.t)
        }
        txt(q[3], clamp(xx, g.l + 22, g.r - 20), yy, 13.5, on ? YEL : "#e8f4f8")
        txt(q[0], clamp(xx, g.l + 22, g.r - 20), yy + 13, 11, c9)
      }
  },
  info: (s) => [
    ["O–H", "3200–3600 cm⁻¹, geniş bant (asitte 2500–3300)"],
    ["C=O", "1700–1750 cm⁻¹, çok kuvvetli"],
    ["C–H", "2850–3000 cm⁻¹"],
    ["Taranan örnek", Object.keys(s.seen).length + " / 5"],
  ],
}
// ---- NMR ----
const NMD = {
  etanol: [
    "Etanol",
    "CH₃–CH₂–OH",
    [
      [1.22, 3, 3, "CH₃"],
      [2.6, 1, 1, "OH"],
      [3.69, 4, 2, "CH₂"],
    ],
  ],
  aseton: ["Aseton", "CH₃–CO–CH₃", [[2.17, 1, 6, "2 × CH₃"]]],
  etas: [
    "Etil asetat",
    "CH₃COO–CH₂–CH₃",
    [
      [1.26, 3, 3, "CH₃"],
      [2.04, 1, 3, "CH₃CO"],
      [4.12, 4, 2, "OCH₂"],
    ],
  ],
  asetik: [
    "Asetik asit",
    "CH₃–COOH",
    [
      [2.1, 1, 3, "CH₃"],
      [11.42, 1, 1, "COOH"],
    ],
  ],
  eter: [
    "Dietil eter",
    "(CH₃CH₂)₂O",
    [
      [1.21, 3, 6, "CH₃"],
      [3.48, 4, 4, "CH₂"],
    ],
  ],
  benzen: ["Benzen", "C₆H₆", [[7.36, 1, 6, "Ar–H"]]],
}
ST.nmr = {
  n: "NMR spektroskopisi (¹H)",
  g: "13",
  ui: [
    ["c", "m", "Örnek", Object.entries(NMD).map(([k, v]) => [k, v[0]])],
    ["b", "go", "Radyo dalgası gönder"],
  ],
  init: () => ({ m: "etanol", t: 1, seen: {} }),
  ch: (s) => (s.t = 0),
  act: (s) => (s.t = 0),
  draw(s, dt, c) {
    s.t = Math.min(1, s.t + dt * 0.45)
    if (s.t >= 1) s.seen[s.m] = 1
    const [ad, fo, L] = NMD[s.m],
      y = BY - 4,
      x = c - W * 0.35
    shd(X, x, y + 6, 140, 0.13)
    for (const k of [-62, 62]) {
      X.fillStyle = mgr(X, x + k - 8, x + k + 8, [120, 132, 140])
      X.fillRect(x + k - 8, y - 70, 16, 72)
    }
    X.fillStyle = mgr(X, x - 96, x + 96, [214, 222, 227])
    X.beginPath()
    X.roundRect(x - 96, y - 330, 192, 268, 30)
    X.fill()
    X.fillStyle = "#2f6f8f"
    X.fillRect(x - 96, y - 210, 192, 26)
    txt("600 MHz", x, y - 191, 16)
    txt("süper iletken mıknatıs", x, y - 160, 13, "#24323a", "center", 600, 184)
    X.fillStyle = mgr(X, x - 15, x + 15, [170, 180, 187])
    X.fillRect(x - 15, y - 366, 30, 40)
    X.fillStyle = "rgba(225,245,252,.9)"
    X.fillRect(x - 4, y - 392, 8, 40)
    for (const k of [-56, 56]) {
      X.fillStyle = mgr(X, x + k - 7, x + k + 7, [190, 198, 204])
      X.fillRect(x + k - 7, y - 356, 14, 30)
      if (Math.random() < 0.12)
        addP({ k: "puf", x: x + k, y: y - 358, vy: -26, r: 7, gr: 14, c: [245, 250, 252], a: 0.4, l: 1.8 })
    }
    X.save()
    X.beginPath()
    X.arc(x, y - 110, 34, 0, 7)
    X.fillStyle = "#0b1d26"
    X.fill()
    X.clip()
    for (let i = 0; i < 5; i++) {
      const xx = x - 20 + (i % 3) * 20,
        yy = y - 120 + ((i / 3) | 0) * 22,
        a = s.t < 0.5 ? 1.3 * Math.sin(s.t * 6.28) : 0.25 * (1 - s.t)
      X.save()
      X.translate(xx, yy)
      X.rotate(a * Math.cos(time * 9 + i))
      line(
        [
          [0, 8],
          [0, -9],
        ],
        "#ff9d7a",
        2.4,
      )
      line(
        [
          [-4, -5],
          [0, -10],
          [4, -5],
        ],
        "#ff9d7a",
        2.4,
      )
      ball(0, 2, 4.4, "#fff")
      X.restore()
    }
    X.restore()
    X.strokeStyle = "#587684"
    X.lineWidth = 2.4
    X.beginPath()
    X.arc(x, y - 110, 34, 0, 7)
    X.stroke()
    const g = grafik(
      c - W * 0.12,
      110,
      W * 0.6,
      398,
      (u) => {
        const d = 12 - 12 * u
        let v = 0.02 + 0.01 * Math.sin(u * 900) * Math.sin(u * 311)
        for (const [p, n, h] of L) {
          const pt = [[1], [1], [1, 2, 1], [1, 3, 3, 1]][n - 1] || [1],
            sm = pt.reduce((a, b) => a + b),
            mx = Math.max(...L.map((q) => q[2]))
          pt.forEach(
            (w, i) =>
              (v +=
                ((((0.62 * h) / mx) * w) / sm) *
                (n == 1 ? 1 : 1.5) *
                gau(d, p + (i - (pt.length - 1) / 2) * 0.075, 0.014)),
          )
        }
        return v
      },
      {
        b: ad + ":  " + fo,
        xl: "kimyasal kayma δ (ppm)",
        yl: "şiddet",
        x: [0, 2, 4, 6, 8, 10, 12].map((q) => [1 - q / 12, q]),
        son: s.t,
        n: 2600,
        c: "#7fd8ff",
      },
    )
    // Yakın piklerin etiketleri üst üste gelmesin. Kimyasal kayma ekseni sağa doğru azalır.
    L.forEach(([p, n, h, t], i) => {
      if (s.t <= 1 - p / 12) return
      const split = ["", "tekli", "ikili", "üçlü", "dörtlü"][n]
      const label = N1(p, 2) + " ppm   " + t + "   " + h + "H, " + split
      txt(label, g.l + 8, g.t + 24 + (L.length - 1 - i) * 28, 15, "#26568b", "left", 600, g.r - g.l - 16)
    })
  },
  info: (s) => [
    ["Kimyasal kayma", "Elektron çeken gruba yakın H daha büyük δ verir."],
    ["Yarılma", "Komşu n hidrojen, sinyali n + 1 tepeye böler."],
    ["Alan", "Sinyal alanı H sayısıyla orantılıdır."],
    ["İncelenen", Object.keys(s.seen).length + " / 6"],
  ],
}
// ---- atomik absorpsiyon ----
const AAE = {
  Pb: ["Kurşun", 283.3, [150, 160, 200], 20],
  Cu: ["Bakır", 324.8, [70, 220, 140], 5],
  Ca: ["Kalsiyum", 422.7, [255, 120, 50], 5],
  Na: ["Sodyum", 589, [255, 190, 40], 1],
  Fe: ["Demir", 248.3, [255, 190, 110], 5],
}
ST.aas = {
  n: "Atomik absorpsiyon (AAS)",
  g: "13",
  ui: [
    ["c", "e", "Lamba", Object.entries(AAE).map(([k, v]) => [k, v[0]])],
    ["s", "f", "Standart derişimi", 0, 100, 10, "%"],
    ["b", "ek", "Standardı ölç"],
    ["b", "bil", "Su örneğini ölç"],
  ],
  init: () => ({ e: "Pb", f: 50, P: [], bi: 0, u: 0.15 + Math.random() * 0.7, w: "std" }),
  ch: (s) => {
    s.P = []
    s.bi = 0
    s.u = 0.15 + Math.random() * 0.7
  },
  act(s, b) {
    if (b == "ek") {
      const f = s.f / 100
      s.P = s.P.filter((p) => p[0] != f)
      s.P.push([f, f * 0.8])
      s.w = "std"
      SND.ok()
    } else {
      if (s.P.length < 3) return UI.toast("Önce en az 3 standart ölç.")
      s.bi = 1
      s.w = "su"
    }
  },
  draw(s, dt, c) {
    const E = AAE[s.e],
      f = s.w == "su" ? s.u : s.f / 100,
      y = BY - 4,
      x = c - W * 0.47,
      w = W * 0.94,
      by = y - 210
    plate(x, y - 54, w, 54, 10, "#f4f7f8", "#b4c0c7", "#8d9aa3")
    X.fillStyle = mgr(X, x + 20, x + 94, [84, 96, 104])
    X.beginPath()
    X.roundRect(x + 18, by - 26, 82, 52, 10)
    X.fill()
    X.save()
    X.globalCompositeOperation = "lighter"
    X.drawImage(puff(E[2]), x + 50, by - 30, 60, 60)
    X.fillStyle = rgb(E[2], 0.7)
    X.fillRect(x + 96, by - 3, w * 0.2 - 90, 6)
    const fx_ = x + w * 0.3
    X.fillRect(x + 96, by - 3, fx_ - x - 96, 6)
    X.fillStyle = rgb(E[2], 0.75 * 10 ** (-f * 0.8))
    X.fillRect(fx_, by - 3, w * 0.17, 6)
    X.restore()
    txt("Oyuk katot lambası (" + s.e + ")", x, by - 44, 13, "#fff", "left", 600, w * 0.26)
    X.fillStyle = mgr(X, fx_ - 60, fx_ + 60, [176, 186, 192])
    X.fillRect(fx_ - 52, by + 56, 104, 18)
    X.fillRect(fx_ - 14, by + 74, 28, y - 54 - by - 74)
    for (let i = -4; i <= 4; i += 2)
      flame(
        X,
        fx_ + i * 11,
        by + 58,
        100 - Math.abs(i) * 4,
        f > 0.02 ? mixc([110, 150, 255], E[2], Math.min(0.9, 0.3 + f)) : [90, 130, 255],
        time + i,
        1,
      )
    txt("hava–asetilen alevi", fx_, by - 86, 13, "#fff", "center", 600, w * 0.28)
    const dx = x + w * 0.47
    X.fillStyle = vgr(X, by - 30, by + 30, "#8a98a1", "#3f4c54")
    X.beginPath()
    X.roundRect(dx, by - 30, 62, 60, 8)
    X.fill()
    txt("dedektör", c + W * 0.04, by - 44, 13, "#fff", "right", 600, w * 0.14)
    kap("viyal", fx_ - 110, y - 54, 0.6, s.w == "su" ? [150, 200, 225, 0.55] : [215, 235, 240, 0.4], 0.9)
    line(
      [
        [fx_ - 110, y - 64],
        [fx_ - 110, y - 140],
        [fx_ - 60, y - 140],
        [fx_ - 14, y - 110],
      ],
      "rgba(240,250,254,.8)",
      2.4,
    )
    txt(s.w == "su" ? "su örneği" : "standart", fx_ - 150, y - 70, 13, "#fff")
    lcd(x + w * 0.16, y - 26, w * 0.2, 26, "A = " + N1(f * 0.8, 3))
    lcd(x + w * 0.4, y - 26, w * 0.2, 26, N1(E[1]) + " nm")
    const g = grafik(c + W * 0.06, 86, W * 0.41, 290, (u) => (s.P.length > 1 ? (u * 0.8) / 0.9 : -1), {
      b: "Kalibrasyon: " + E[0],
      xl: "derişim (mg/L)",
      yl: "soğurbanlık",
      x: [
        [0, "0"],
        [0.5, N1(E[3] / 2)],
        [1, N1(E[3], 0)],
      ],
    })
    for (const p of s.P) ball(g.px(p[0]), g.py(p[1] / 0.9), 5.5, "#ff9d7a")
    if (s.bi) {
      line(
        [
          [g.l, g.py((s.u * 0.8) / 0.9)],
          [g.px(s.u), g.py((s.u * 0.8) / 0.9)],
          [g.px(s.u), g.b],
        ],
        YEL,
        2,
      )
      txt("su örneği: " + N1(s.u * E[3], 2) + " mg/L", g.px(0.5), g.t + 20, 15, YEL)
    }
  },
  info: (s) => [
    ["Neden her element için ayrı lamba?", "Atom yalnız kendi elektron geçişine uyan dalga boyunu soğurur."],
    ["Çizgi", N1(AAE[s.e][1]) + " nm"],
    ["Ölçülen standart", s.P.length + ""],
  ],
}
// ---- XRD ----
const XRD = {
  NaCl: [
    "Sofra tuzu",
    [
      [27.4, 0.12],
      [31.7, 1],
      [45.5, 0.55],
      [56.5, 0.16],
      [66.2, 0.07],
      [75.3, 0.1],
    ],
  ],
  Cu: [
    "Bakır",
    [
      [43.3, 1],
      [50.4, 0.46],
      [74.1, 0.2],
    ],
  ],
  Fe: [
    "Demir",
    [
      [44.7, 1],
      [65, 0.2],
      [82.3, 0.3],
    ],
  ],
  kuv: [
    "Kuvars",
    [
      [20.9, 0.2],
      [26.6, 1],
      [36.5, 0.09],
      [39.5, 0.08],
      [50.1, 0.14],
      [60, 0.1],
      [68.2, 0.08],
    ],
  ],
  cam: ["Cam (amorf)", []],
}
ST.xrd = {
  n: "X-ışını kırınımı (XRD)",
  g: "13",
  ui: [
    ["c", "m", "Toz örnek", Object.entries(XRD).map(([k, v]) => [k, v[0]])],
    ["b", "go", "Taramayı başlat"],
  ],
  init: () => ({ m: "NaCl", t: 0, on: 0, seen: {} }),
  ch: (s) => {
    s.t = 0
    s.on = 0
  },
  act: (s) => {
    s.t = 0
    s.on = 1
  },
  draw(s, dt, c) {
    if (s.on && s.t < 1) s.t = Math.min(1, s.t + dt * 0.14 * speed)
    if (s.t >= 1) s.seen[s.m] = 1
    const th = 10 + 80 * s.t,
      L = XRD[s.m][1],
      I = L.reduce((a, q) => a + q[1] * gau(th, q[0], 0.9), 0),
      x = c - W * 0.25,
      y = 330,
      R = Math.min(170, W * 0.22)
    plate(x - R - 26, y - R - 26, 2 * R + 52, BY - y + R + 20, 14, "#33444e", "#131e24")
    X.fillStyle = "rgba(255,255,255,.05)"
    X.beginPath()
    X.arc(x, y, R, 0, 7)
    X.fill()
    X.strokeStyle = "rgba(200,225,235,.4)"
    X.lineWidth = 2
    X.beginPath()
    X.arc(x, y, R, 3.14, 6.283)
    X.stroke()
    const a = ((th / 2) * Math.PI) / 180,
      sx = x - Math.cos(a) * R,
      sy = y - Math.sin(a) * R,
      dx = x + Math.cos(a) * R,
      dy = y - Math.sin(a) * R
    X.save()
    X.globalCompositeOperation = "lighter"
    line(
      [
        [sx, sy],
        [x, y],
      ],
      "rgba(120,200,255,.8)",
      4,
    )
    line(
      [
        [x, y],
        [dx, dy],
      ],
      `rgba(255,220,110,${0.08 + 0.92 * Math.min(1, I)})`,
      2 + I * 4,
    )
    X.restore()
    X.fillStyle = mgr(X, x - 44, x + 44, [190, 198, 204])
    X.beginPath()
    X.roundRect(x - 44, y + 2, 88, 14, 4)
    X.fill()
    X.fillStyle = { NaCl: "#fff", Cu: "#c97a4a", Fe: "#6b7078", kuv: "#e8e2d0", cam: "#b8dcd2" }[s.m]
    X.fillRect(x - 34, y - 3, 68, 6)
    for (const [px, py, q, t] of [
      [sx, sy, a, "X-ışını tüpü"],
      [dx, dy, -a, "dedektör"],
    ]) {
      X.save()
      X.translate(px, py)
      X.rotate(q)
      X.fillStyle = vgr(X, -18, 18, "#c9d3d8", "#5b6972")
      X.beginPath()
      X.roundRect(-30, -15, 60, 30, 6)
      X.fill()
      X.restore()
      const offset = clamp(px, x - R + 52, x + R - 52)
      txt(t, offset, py - 26, 13, "#fff", "center", 600, 130)
    }
    tag("2θ = " + N1(th) + "°", x, y + 50, YEL)
    const z = 13
    for (let r = 0; r < 4; r++)
      for (let q = -5; q <= 5; q++) {
        const am = s.m == "cam"
        ball(
          x + q * z * 2 + (am ? (hf(r, q, 1) - 0.5) * 16 : 0),
          y + 84 + r * z * 1.7 + (am ? (hf(r, q, 2) - 0.5) * 14 : 0),
          6,
          am
            ? "#8fd0c2"
            : (q + r) & 1 && s.m == "NaCl"
              ? "#a779f0"
              : { NaCl: "#5fcf6a", Cu: "#dd8a4e", Fe: "#9aa3ab", kuv: "#e8d9a8" }[s.m],
        )
      }
    txt(s.m == "cam" ? "düzensiz dizilim" : "düzenli kristal örgü", x, y + 172, 14)
    const g = grafik(
      c + W * 0.03,
      130,
      W * 0.45,
      330,
      (u) => {
        const t = 10 + 80 * u
        let v = 0.03 + 0.008 * Math.sin(u * 700)
        if (s.m == "cam") v += 0.3 * gau(t, 23, 6) + 0.05 * gau(t, 44, 9)
        for (const q of L) v += 0.9 * q[1] * gau(t, q[0], 0.22)
        return v
      },
      {
        b: XRD[s.m][0] + " kırınım deseni",
        xl: "2θ (derece)",
        yl: "şiddet",
        son: s.t,
        n: 1100,
        x: [10, 30, 50, 70, 90].map((q) => [(q - 10) / 80, q]),
      },
    )
    for (const q of L)
      if (q[1] > 0.13 && s.t > (q[0] - 10) / 80)
        txt(N1(q[0]) + "°", g.px((q[0] - 10) / 80), Math.max(g.t + 13, g.py(q[1] * 0.93) - 6), 12, YEL)
  },
  info: (s) => {
    const L = XRD[s.m][1],
      m = L.reduce((a, q) => (!a || q[1] > a[1] ? q : a), null)
    return [
      ["Bragg yasası", "n·λ = 2·d·sin θ   (λ = 0,154 nm)"],
      [
        "En şiddetli tepe",
        m
          ? N1(m[0]) + "° → d = " + N1(0.15406 / 2 / Math.sin(((m[0] / 2) * Math.PI) / 180), 3) + " nm"
          : "yok, yalnız geniş kambur",
      ],
      ["Taranan örnek", Object.keys(s.seen).length + " / 5"],
    ]
  },
}
// ---- döner buharlaştırıcı ----
const RTS = {
  etanol: ["Etanol", "etanol"],
  aseton: ["Aseton", "aseton"],
  su: ["Su", "su"],
  dietileter: ["Dietil eter", "dietileter"],
}
ST.rota = {
  n: "Döner buharlaştırıcı (rotavap)",
  g: "13",
  ui: [
    ["c", "m", "Çözücü", Object.entries(RTS).map(([k, v]) => [k, v[0]])],
    ["s", "P", "Basınç", 10, 760, 5, "mmHg"],
    ["s", "T", "Banyo sıcaklığı", 20, 90, 1, "°C"],
    ["s", "r", "Dönme hızı", 0, 200, 10, "dev/dk"],
    ["b", "ye", "Yeni örnek"],
  ],
  init: () => ({ m: "etanol", P: 760, T: 40, r: 80, q: 1, a: 0 }),
  ch: (s) => {
    s.q = 1
  },
  act: (s) => (s.q = 1),
  draw(s, dt, c) {
    const pv = PV[RTS[s.m][1]](s.T - 3),
      b = pv > s.P,
      rt = b ? Math.min(1, 0.25 + (pv / s.P - 1) * 0.5) * (0.35 + s.r / 200) : 0
    s.b = b
    s.q = Math.max(0, s.q - rt * dt * 0.06 * speed)
    s.a += s.r * dt * 0.1
    const y = BY - 6,
      x = c - W * 0.12
    shd(X, c, y + 6, 300, 0.07)
    X.fillStyle = "#4c5b64"
    X.beginPath()
    X.roundRect(c - 290 * Math.min(1, W / 700), y - 12, 580 * Math.min(1, W / 700), 16, 6)
    X.fill()
    X.fillStyle = mgr(X, x + 92, x + 112, [180, 190, 196])
    X.fillRect(x + 92, y - 420, 20, 412)
    // balon
    const bx = x - 108,
      by = y - 96
    const front = () => {
      X.fillStyle = "rgba(110,185,225,.32)"
      X.fillRect(bx - 86, y - 96, 172, 78)
      X.fillStyle = "rgba(235,249,255,.45)"
      X.beginPath()
      X.ellipse(bx, y - 96, 86, 9, 0, 0, 7)
      X.fill()
      plate(bx - 94, y - 22, 188, 18, 5, "#e8eef1", "#9aa8b0")
      X.strokeStyle = "rgba(230,240,245,.8)"
      X.lineWidth = 4
      X.beginPath()
      X.moveTo(bx - 88, y - 106)
      X.lineTo(bx - 88, y - 20)
      X.lineTo(bx + 88, y - 20)
      X.lineTo(bx + 88, y - 106)
      X.stroke()
      lcd(bx, y - 12, 70, 16, s.T + " °C")
    }
    X.save()
    X.translate(bx, by)
    line(
      [
        [40, -38],
        [150, -140],
      ],
      "rgba(82,135,161,.42)",
      24,
    )
    line(
      [
        [40, -38],
        [150, -140],
      ],
      "rgba(255,255,255,.35)",
      5,
    )
    X.beginPath()
    X.arc(0, 0, 62, 0, 7)
    X.fillStyle = "rgba(205,232,241,.18)"
    X.fill()
    X.save()
    X.clip()
    const lvl = 62 - s.q * 70
    X.fillStyle = "rgba(222,196,120,.72)"
    X.beginPath()
    X.moveTo(-70, lvl + Math.sin(time * 3) * 2)
    for (let i = -70; i <= 70; i += 10) X.lineTo(i, lvl + Math.sin(time * 5 + i * 0.08) * (b ? 3.5 : 1))
    X.lineTo(70, 80)
    X.lineTo(-70, 80)
    X.fill()
    if (s.q < 0.05) {
      X.fillStyle = "rgba(248,244,230,.95)"
      X.beginPath()
      X.ellipse(0, 56, 34, 9, 0, 0, 7)
      X.fill()
    }
    if (b && s.q > 0)
      for (let i = 0; i < 12; i++) {
        const q = (time * 1.4 + i * 0.37) % 1,
          r = 2 + q * 5
        X.drawImage(BUB, Math.sin(i * 7) * 38 - r, 60 - q * (60 - lvl) - r, 2 * r, 2 * r)
      }
    X.strokeStyle = "rgba(50,83,104,.35)"
    X.lineWidth = 2
    for (let i = 0; i < 3; i++) {
      const p = Math.cos(s.a + i * 2.09) * 62
      X.beginPath()
      X.ellipse(0, 0, Math.abs(p), 62, 0, p > 0 ? -1.57 : 1.57, p > 0 ? 1.57 : 4.71)
      X.stroke()
    }
    X.restore()
    X.strokeStyle = GL
    X.lineWidth = 2
    X.beginPath()
    X.arc(0, 0, 62, 0, 7)
    X.stroke()
    X.fillStyle = "rgba(255,255,255,.35)"
    X.beginPath()
    X.ellipse(-26, -28, 9, 20, 0.7, 0, 7)
    X.fill()
    X.restore()
    front()
    plate(x + 28, by - 178, 76, 46, 8, "#f4f7f8", "#a9b6bd")
    // soğutucu
    const kx = x + 190,
      kt = 70
    X.fillStyle = "rgba(200,230,242,.18)"
    X.beginPath()
    X.roundRect(kx - 34, kt, 68, 230, 20)
    X.fill()
    X.strokeStyle = "rgba(110,190,235,.9)"
    X.lineWidth = 5
    X.beginPath()
    for (let i = 0; i <= 120; i++) {
      const u = i / 120
      X[i ? "lineTo" : "moveTo"](kx + Math.sin(u * 44) * 21, kt + 20 + u * 186)
    }
    X.stroke()
    X.strokeStyle = GL
    X.lineWidth = 2
    X.beginPath()
    X.roundRect(kx - 34, kt, 68, 230, 20)
    X.stroke()
    line(
      [
        [x + 104, by - 156],
        [kx - 34, by - 168],
      ],
      "rgba(82,135,161,.42)",
      18,
    )
    line(
      [
        [kx, kt + 230],
        [kx, kt + 254],
      ],
      "rgba(82,135,161,.46)",
      14,
    )
    const cy = kt + 300
    X.beginPath()
    X.arc(kx, cy, 48, 0, 7)
    X.fillStyle = "rgba(205,232,241,.18)"
    X.fill()
    X.save()
    X.clip()
    X.fillStyle = "rgba(205,232,245,.7)"
    X.fillRect(kx - 50, cy + 48 - (1 - s.q) * 70, 100, 100)
    X.restore()
    X.strokeStyle = GL
    X.lineWidth = 2
    X.stroke()
    if (b && s.q > 0) {
      if (Math.random() < 0.3)
        addP({
          k: "",
          x: kx + rnd(-10, 10),
          y: kt + 236,
          vy: 60,
          g: 260,
          r: 3,
          c: [215, 238, 248],
          l: 0.7,
          fl: cy + 40,
        })
      if (Math.random() < 0.4)
        addP({
          k: "puf",
          x: x + 110,
          y: by - 160,
          vx: 60,
          vy: -6,
          r: 9,
          gr: 10,
          c: [245, 250, 252],
          a: 0.3,
          l: 1.4,
        })
    }
    tag(s.P + " mmHg", kx + 4, kt - 16, YEL)
    tag(
      s.q < 0.03 ? "Çözücü uçtu, ürün kaldı" : b ? "Çözücü bu basınçta kaynıyor" : "Kaynamıyor: basıncı düşür",
      c - W * 0.14,
      64,
      b ? "#7ff0c0" : "#ffb98a",
    )
  },
  info: (s) => [
    ["Çözücünün buhar basıncı", N1(PV[RTS[s.m][1]](s.T - 3), 0) + " mmHg"],
    ["Kalan çözücü", "%" + N1(s.q * 100, 0)],
    ["Neden vakum?", "Çözücü düşük sıcaklıkta uçar; ısıya duyarlı ürün bozulmaz."],
  ],
}
// ---- Soxhlet ----
ST.sox = {
  n: "Soxhlet özütleme: çaydan kafein",
  g: "13",
  ui: [
    ["b", "go", "Isıtıcıyı aç / kapat"],
    ["s", "w", "Isıtma gücü", 20, 100, 5, "%"],
  ],
  init: () => ({ on: 0, w: 70, f: 0, n: 0, ex: 0, si: 0 }),
  act: (s) => (s.on = !s.on),
  draw(s, dt, c) {
    const d = dt * speed
    if (s.si > 0) {
      s.si -= d
      s.f = Math.max(0, s.f - d * 0.8)
      if (s.si <= 0) {
        s.n++
        s.ex += (1 - s.ex) * 0.42
      }
    } else if (s.on) {
      s.f += (d * 0.055 * s.w) / 70
      if (s.f >= 1) s.si = 1.3
    }
    const y = BY - 54,
      x = c - 60,
      am = mixc([225, 236, 238], [180, 130, 40], Math.min(1, s.ex * 1.2))
    plate(x - 86, BY - 48, 172, 48, 8, "#f7fafb", "#cfd9de", "#97a6ae")
    lcd(x, BY - 20, 86, 20, s.on ? "%" + s.w : "KAPALI")
    X.fillStyle = mgr(X, x + 116, x + 128, [180, 190, 196])
    X.fillRect(x + 116, 30, 12, BY - 36)
    X.fillStyle = "#5f6f78"
    X.beginPath()
    X.roundRect(x + 40, BY - 8, 150, 12, 4)
    X.fill()
    X.beginPath()
    X.arc(x, y - 54, 56, 0, 7)
    X.fillStyle = "rgba(205,232,241,.18)"
    X.fill()
    X.save()
    X.clip()
    X.fillStyle = rgb(am, 0.78)
    X.fillRect(x - 60, y - 50 + s.f * 16, 120, 80)
    if (s.on)
      for (let i = 0; i < 10; i++) {
        const q = (time * 1.3 + i * 0.37) % 1,
          r = 2 + q * 5
        X.drawImage(BUB, x + Math.sin(i * 7) * 36 - r, y - 4 - q * (44 - s.f * 16) - r, 2 * r, 2 * r)
      }
    X.restore()
    X.strokeStyle = GL
    X.lineWidth = 2
    X.beginPath()
    X.arc(x, y - 54, 56, 0, 7)
    X.stroke()
    X.fillStyle = "rgba(205,232,241,.2)"
    X.fillRect(x - 13, y - 138, 26, 32)
    const by = y - 138,
      h = 138
    X.fillStyle = "rgba(205,232,241,.16)"
    X.beginPath()
    X.roundRect(x - 40, by - h, 80, h, 10)
    X.fill()
    X.fillStyle = rgb(mixc([230, 240, 240], [190, 140, 50], 0.25 + 0.6 * (1 - s.ex)), 0.62)
    X.fillRect(x - 38, by - 4 - s.f * 104, 76, s.f * 104)
    X.fillStyle = "rgba(250,247,238,.55)"
    X.beginPath()
    X.roundRect(x - 24, by - 112, 48, 106, [4, 4, 14, 14])
    X.fill()
    for (let i = 0; i < 60; i++) {
      X.fillStyle = rgb(mixc([60, 40, 18], [150, 120, 80], s.ex))
      X.fillRect(x - 20 + hf(i, 1, 1) * 38, by - 14 - hf(i, 2, 1) * 78, 4, 2.4)
    }
    X.strokeStyle = GL
    X.lineWidth = 2
    X.beginPath()
    X.roundRect(x - 40, by - h, 80, h, 10)
    X.stroke()
    line(
      [
        [x - 40, by - 8],
        [x - 56, by - 8],
        [x - 56, by - 106],
        [x - 50, by - 114],
        [x - 46, by - 106],
        [x - 46, by + 20],
        [x - 12, by + 34],
      ],
      s.si > 0 ? rgb([210, 165, 70]) : "rgba(82,135,161,.42)",
      4.5,
    )
    line(
      [
        [x + 13, by + 14],
        [x + 62, by - 8],
        [x + 62, by - h + 14],
        [x + 40, by - h + 8],
      ],
      "rgba(82,135,161,.42)",
      11,
    )
    const kt = by - h - 132
    X.fillStyle = "rgba(200,230,242,.18)"
    X.beginPath()
    X.roundRect(x - 26, Math.max(8, kt), 52, 130, 14)
    X.fill()
    X.strokeStyle = "rgba(110,190,235,.9)"
    X.lineWidth = 4.5
    X.beginPath()
    for (let i = 0; i <= 80; i++) {
      const u = i / 80
      X[i ? "lineTo" : "moveTo"](x + Math.sin(u * 30) * 15, Math.max(8, kt) + 12 + u * 106)
    }
    X.stroke()
    X.strokeStyle = GL
    X.lineWidth = 2
    X.beginPath()
    X.roundRect(x - 26, Math.max(8, kt), 52, 130, 14)
    X.stroke()
    if (s.on && s.si <= 0 && Math.random() < 0.35)
      addP({
        k: "",
        x: x + rnd(-8, 8),
        y: by - h - 2,
        vy: 70,
        g: 300,
        r: 3,
        c: [225, 240, 246],
        l: 0.6,
        fl: by - 112,
      })
    if (s.on && Math.random() < 0.35)
      addP({ k: "puf", x: x + 62, y: by - 20, vy: -90, r: 6, gr: 4, c: [245, 250, 252], a: 0.35, l: 1.2 })
    const tx = c + W * 0.16
    ;[
      ["soğutucu", Math.max(8, kt) + 60],
      ["kartuş: çay yaprağı", by - 80],
      ["sifon borusu", by - 20],
      ["etanol + kafein", y - 50],
    ].forEach((q) => txt(q[0], tx, q[1], 16, "#fff", "left"))
    tag(
      s.si > 0 ? "Sifon boşalıyor!" : s.on ? "Çözücü buharı yoğunlaşıp çayın üstüne damlıyor" : "Isıtıcıyı aç",
      c + W * 0.2,
      500,
      s.si > 0 ? YEL : "#7ff0c0",
    )
    tag("özütlenen kafein: %" + N1(s.ex * 100, 0), c + W * 0.2, 534, YEL)
  },
  info: (s) => [
    ["Döngü sayısı", s.n + ""],
    ["Özütlenen", "%" + N1(s.ex * 100, 0)],
    ["Üstünlüğü", "Her döngüde taze çözücü kullanılır; az çözücüyle çok ürün alınır."],
  ],
}
// ---- kolon kromatografisi ve TLC ----
const KOL = [
  ["β-karoten", 0.9, [245, 150, 30]],
  ["Klorofil a", 0.5, [30, 130, 90]],
  ["Klorofil b", 0.38, [120, 170, 40]],
  ["Ksantofil", 0.2, [230, 205, 50]],
]
ST.kolon = {
  n: "Kolon kromatografisi: yaprak pigmentleri",
  g: "13",
  ui: [
    ["s", "p", "Çözücüde aseton oranı", 0, 60, 5, "%"],
    ["b", "go", "Musluğu aç / kapat"],
    ["b", "ye", "Yeni kolon"],
  ],
  init: () => ({ p: 10, on: 0, t: 0, z: [0, 0, 0, 0], top: 0 }),
  act(s, b) {
    if (b == "ye") {
      s.z = [0, 0, 0, 0]
      s.on = 0
      s.col = null
    } else s.on = !s.on
  },
  rf: (s, i) => clamp(KOL[i][1] ** (1.9 - s.p / 32), 0.004, 1),
  draw(s, dt, c) {
    const y = BY - 4,
      x = c - W * 0.1,
      t0 = 130,
      H = 250,
      w = 34
    if (s.on) for (let i = 0; i < 4; i++) s.z[i] = Math.min(1.25, s.z[i] + ST.kolon.rf(s, i) * dt * 0.075 * speed)
    const S = [...s.z].map((z, i) => [z, i]).sort((a, b) => b[0] - a[0])
    let mn = 9
    for (let i = 0; i < 3; i++) mn = Math.min(mn, S[i][0] >= 1.25 ? 0.3 : S[i][0] - S[i + 1][0])
    s.ayr = mn
    s.ck = s.z.filter((z) => z >= 1.02).length
    X.fillStyle = mgr(X, x - 130, x - 118, [180, 190, 196])
    X.fillRect(x - 130, 60, 12, y - 60)
    X.fillStyle = "#5f6f78"
    X.beginPath()
    X.roundRect(x - 150, y - 8, 130, 12, 4)
    X.fill()
    X.fillStyle = vgr(X, 200, 212, "#dfe7eb", "#56646d")
    X.fillRect(x - 128, 200, 96, 10)
    X.fillStyle = "rgba(205,232,241,.16)"
    X.fillRect(x - w, 60, 2 * w, H + 110)
    X.fillStyle = "rgba(215,235,190,.35)"
    X.fillRect(x - w, 84, 2 * w, 46)
    X.fillStyle = "#f3f1ea"
    X.fillRect(x - w, t0, 2 * w, H)
    X.save()
    X.beginPath()
    X.rect(x - w, t0 - 4, 2 * w, H + 4)
    X.clip()
    X.globalAlpha = 0.2
    X.fillStyle = grain()
    X.fillRect(x - w, t0, 2 * w, H)
    X.globalAlpha = 1
    for (let i = 3; i >= 0; i--) {
      const z = s.z[i],
        yy = t0 + 6 + z * H,
        sg = 5 + z * 8
      X.globalAlpha = 0.9
      const g = X.createLinearGradient(0, yy - sg * 2, 0, yy + sg * 2)
      g.addColorStop(0, rgb(KOL[i][2], 0))
      g.addColorStop(0.5, rgb(KOL[i][2], 0.95))
      g.addColorStop(1, rgb(KOL[i][2], 0))
      X.fillStyle = g
      X.fillRect(x - w, yy - sg * 2, 2 * w, sg * 4)
      X.globalAlpha = 1
    }
    X.restore()
    X.fillStyle = "#e8eef0"
    X.fillRect(x - w, t0 + H, 2 * w, 8)
    X.strokeStyle = GL
    X.lineWidth = 2
    X.beginPath()
    X.moveTo(x - w, 60)
    X.lineTo(x - w, t0 + H + 10)
    X.quadraticCurveTo(x - w, t0 + H + 30, x - 5, t0 + H + 36)
    X.lineTo(x - 4, t0 + H + 62)
    X.lineTo(x + 4, t0 + H + 62)
    X.lineTo(x + 5, t0 + H + 36)
    X.quadraticCurveTo(x + w, t0 + H + 30, x + w, t0 + H + 10)
    X.lineTo(x + w, 60)
    X.stroke()
    X.fillStyle = "#2f8fd0"
    X.save()
    X.translate(x, t0 + H + 48)
    X.rotate(s.on ? 1.57 : 0)
    X.fillRect(-14, -4, 28, 8)
    X.restore()
    const out = s.z.findIndex((z) => z >= 1.0 && z < 1.25)
    for (let i = 0; i < 4; i++)
      kap(
        "viyal",
        x + 74 + i * 46,
        y,
        s.z[i] >= 1.02 ? Math.min(0.62, (s.z[i] - 1) * 3) : 0,
        [...KOL[i][2], 0.85],
        0.95,
      )
    txt("toplanan kesitler", x + 143, y - 84, 14)
    kap("viyal", x, y, 0.35, [225, 235, 225, 0.4], 0.95)
    if (s.on && Math.random() < 0.5)
      addP({
        k: "",
        x,
        y: t0 + H + 66,
        vy: 80,
        g: 320,
        r: 2.8,
        c: out >= 0 ? KOL[out][2] : [225, 235, 225],
        l: 0.7,
        fl: y - 22,
      })
    KOL.forEach((k, i) => {
      if (s.z[i] < 1 && s.z[i] > 0.03) txt(k[0], x + w + 12, t0 + 12 + s.z[i] * H, 15, "#fff", "left")
    })
    tag(
      s.ck == 4
        ? "Dört pigment de toplandı"
        : s.p < 10
          ? "Apolar çözücü: yalnız karoten hızlı iner"
          : s.p > 40
            ? "Çok polar: bantlar birlikte iner, ayrılmaz"
            : "Bantlar ayrılıyor",
      c + W * 0.18,
      90,
      s.p > 40 ? "#ff9d7a" : "#7ff0c0",
    )
  },
  info: (s) => [
    ...KOL.map((k, i) => [k[0], "Rf ≈ " + N1(ST.kolon.rf(s, i), 2)]),
    ["Toplanan", s.ck + " / 4"],
    ["İlke", "Polar silikaya az tutunan apolar pigment önce iner. Çözücünün polarlığı artınca hepsi hızlanır."],
  ],
}
// ---- dönüşümlü voltametri ----
ST.cv = {
  n: "Dönüşümlü voltametri (CV)",
  g: "13",
  ui: [
    ["s", "v", "Tarama hızı", 10, 400, 10, "mV/s"],
    ["s", "k", "[Fe(CN)₆]³⁻ derişimi", 0, 10, 1, "mmol/L"],
    ["b", "go", "Taramayı başlat"],
    ["b", "te", "Eğrileri sil"],
  ],
  init: () => ({ v: 100, k: 5, t: -1, L: [], vs: {} }),
  act(s, b) {
    if (b == "te") {
      s.L = []
      s.t = -1
    } else {
      if (s.t >= 0 && s.t < 1) return
      s.t = 0
      s.L.push({ v: s.v, k: s.k, p: [] })
      if (s.L.length > 4) s.L.shift()
    }
  },
  I(e, v, k, f) {
    const r = (Math.sqrt(v / 100) * k) / 5,
      x = (e - 0.23) * 38.9
    const wv = (u) => {
      const z = 1 / (1 + Math.exp(-u))
      return z * Math.exp(-Math.max(0, u) * 0.085) * 1.55 * (1 - 0.33 * Math.exp(-Math.max(0, u) * 0.4))
    }
    return f > 0
      ? -r * wv(-(x + 1.1)) + 0.05 * Math.sqrt(v / 100) * -1
      : r * wv(x - 1.1) * 0.98 + 0.05 * Math.sqrt(v / 100)
  },
  draw(s, dt, c) {
    const cur_ = s.L[s.L.length - 1]
    if (s.t >= 0 && s.t < 1 && cur_) {
      const n = 6
      for (let i = 0; i < n; i++) {
        s.t = Math.min(1, s.t + ((dt * 0.22 * speed) / n) * Math.sqrt(cur_.v / 100))
        const e = s.t < 0.5 ? 0.6 - 1.6 * s.t : -0.2 + 1.6 * (s.t - 0.5)
        cur_.p.push([e, this.I(e, cur_.v, cur_.k, s.t < 0.5 ? 1 : -1)])
      }
      if (s.t >= 1) s.vs[cur_.v] = 1
    }
    const x = c - W * 0.3,
      y = BY - 4
    kap("beher", x, y, 0.62, mixc([210, 230, 236], [225, 215, 70], s.k / 12).concat(0.6), 1.25)
    for (const [d, cl, t] of [
      [-28, [60, 64, 70], "çalışma"],
      [0, [206, 206, 204], "karşıt"],
      [28, [190, 200, 206], "referans"],
    ]) {
      X.fillStyle = mgr(X, x + d - 5, x + d + 5, cl)
      X.fillRect(x + d - 5, y - 230, 10, 190)
      line(
        [
          [x + d, y - 230],
          [x + d * 1.4, y - 290],
          [x + d * 0.6, y - 330],
        ],
        { "-28": "#2fae6a", 0: "#e2362e", 28: "#3a86d8" }[d],
        3,
      )
    }
    txt("çalışma · karşıt · referans", x, y - 244, 13)
    plate(x - 90, y - 400, 180, 72, 9, "#51626c", "#1d2930")
    lcd(x, y - 364, 140, 34, s.t >= 0 && s.t < 1 ? N1(cur_.p[cur_.p.length - 1]?.[0] ?? 0, 2) + " V" : "HAZIR")
    txt("potansiyostat", x, y - 408, 14)
    const e = cur_ && s.t >= 0 && s.t < 1 ? (s.t < 0.5 ? 1 : -1) : 0
    for (let i = 0; i < 9; i++) {
      const a = i * 2.1 + time
      ball(
        x - 28 + Math.cos(a) * (22 + i * 2),
        y - 52 - i * 6 + Math.sin(a * 1.3) * 8,
        5,
        e > 0 ? "#7fb7ff" : "#ffd24a",
      )
    }
    const g = grafik(c - W * 0.1, 84, W * 0.58, 400, () => -9, {
      b: "Akım–gerilim eğrisi",
      xl: "gerilim (V)",
      yl: "akım",
      x: [-0.2, 0, 0.2, 0.4, 0.6].map((q) => [(q + 0.2) / 0.8, N1(q)]),
    })
    const cl = ["#7ff0c0", "#7fd8ff", "#ff9d7a", "#ffd24a"]
    X.save()
    X.beginPath()
    X.rect(g.l, g.t, g.r - g.l, g.b - g.t)
    X.clip()
    s.L.forEach((q, i) => {
      X.strokeStyle = cl[i % 4]
      X.lineWidth = 2.4
      X.beginPath()
      q.p.forEach((p, j) => X[j ? "lineTo" : "moveTo"](g.px((p[0] + 0.2) / 0.8), g.py(0.5 + p[1] * 0.2)))
      X.stroke()
    })
    X.restore()
    s.L.forEach((q, i) => txt(q.v + " mV/s, " + q.k + " mM", g.r - 10, g.t + 18 + i * 18, 13, cl[i % 4], "right"))
    line(
      [
        [g.l, g.py(0.5)],
        [g.r, g.py(0.5)],
      ],
      "rgba(255,255,255,.35)",
      1,
    )
    if (s.L.some((q) => q.p.length > 100 && q.k)) {
      txt("indirgenme", g.px(0.42), g.b - 12, 13, c9)
      txt("yükseltgenme", g.px(0.68), g.t + 88, 13, c9)
    }
  },
  info: (s) => [
    ["Çift", "[Fe(CN)₆]³⁻ + e⁻ ⇌ [Fe(CN)₆]⁴⁻"],
    ["E½", "yaklaşık 0,23 V (Ag/AgCl)"],
    ["Randles–Ševčík", "Tepe akımı derişimle ve √(tarama hızı) ile orantılıdır."],
    ["Denenen hız", Object.keys(s.vs).join(", ") || "—"],
  ],
}
// ---- TGA ----
const TGD = {
  ok: [
    "CaC₂O₄·H₂O",
    [
      [160, 18, 12.3, "H₂O"],
      [470, 18, 19.2, "CO"],
      [720, 30, 30.1, "CO₂"],
    ],
    "CaO",
  ],
  cu: [
    "CuSO₄·5H₂O",
    [
      [85, 9, 14.4, "2H₂O"],
      [115, 8, 14.4, "2H₂O"],
      [235, 14, 7.2, "H₂O"],
    ],
    "CuSO₄",
  ],
  ka: ["CaCO₃", [[760, 34, 44, "CO₂"]], "CaO"],
  so: ["NaHCO₃", [[150, 16, 36.9, "CO₂ + H₂O"]], "Na₂CO₃"],
}
ST.tga = {
  n: "Termogravimetri (TGA)",
  g: "13",
  ui: [
    ["c", "m", "Örnek (10 mg)", Object.entries(TGD).map(([k, v]) => [k, v[0]])],
    ["b", "go", "Isıtmayı başlat"],
  ],
  init: () => ({ m: "ok", t: 0, on: 0, seen: {} }),
  ch: (s) => {
    s.t = 0
    s.on = 0
  },
  act: (s) => {
    s.t = 0
    s.on = 1
  },
  ms: (s, T) => 100 - TGD[s.m][1].reduce((a, [m, w, d]) => a + d / (1 + Math.exp((-(T - m) / w) * 1.7)), 0),
  draw(s, dt, c) {
    if (s.on) s.t = Math.min(1, s.t + dt * 0.1 * speed)
    if (s.t >= 1) s.seen[s.m] = 1
    const T = 25 + 875 * s.t,
      M = ST.tga.ms(s, T),
      x = c - W * 0.3,
      y = BY - 4
    cihaz(x - 100, y - 330, 200, 330, "TGA", "#8f2f3f")
    X.fillStyle = "#1a1210"
    X.beginPath()
    X.roundRect(x - 56, y - 284, 112, 190, 10)
    X.fill()
    X.save()
    X.globalCompositeOperation = "lighter"
    X.globalAlpha = clamp((T - 200) / 600, 0, 0.95)
    X.drawImage(puff([255, 100, 30]), x - 110, y - 310, 220, 240)
    X.restore()
    const dy = (100 - M) * -0.5
    line(
      [
        [x, y - 284],
        [x, y - 196 + dy],
      ],
      "#cfd8dc",
      2,
    )
    X.fillStyle = mgr(X, x - 26, x + 26, [214, 218, 222])
    X.beginPath()
    X.ellipse(x, y - 184 + dy, 26, 6, 0, 0, 7)
    X.fill()
    nug(
      X,
      x,
      y - 194 + dy,
      11 * Math.cbrt(M / 100) + 1,
      {
        ok: [246, 246, 246],
        cu: T < 200 ? mixc([40, 110, 220], [235, 240, 242], clamp((T - 70) / 140, 0, 1)) : [235, 240, 242],
        ka: [246, 244, 238],
        so: [250, 250, 250],
      }[s.m],
      4,
      0.22,
      1,
      0.7,
      0.4,
    )
    const dM = ST.tga.ms(s, T - 6) - M
    if (dM > 0.12 && Math.random() < 0.6)
      addP({
        k: "puf",
        x: x + rnd(-10, 10),
        y: y - 204,
        vy: -50,
        r: 6,
        gr: 12,
        c: [250, 250, 250],
        a: 0.45,
        l: 1.6,
        ly: 1,
      })
    lcd(x, y - 66, 150, 26, N1(T, 0) + " °C")
    lcd(x, y - 32, 150, 26, "%" + N1(M) + " kaldı")
    const g = grafik(c - W * 0.13, 96, W * 0.61, 390, (u) => (ST.tga.ms(s, 25 + 875 * u) - 25) / 80, {
      b: TGD[s.m][0] + " ısıtılıyor",
      xl: "sıcaklık (°C)",
      yl: "kütle (%)",
      son: s.on ? s.t : 0,
      x: [
        [0, "25"],
        [0.2, "200"],
        [0.429, "400"],
        [0.657, "600"],
        [0.886, "800"],
      ],
      c: "#ffb07a",
    })
    for (const [m, w, d, t] of TGD[s.m][1])
      if (T > m + w * 2) {
        const xx = g.px((m - 25) / 875),
          yy = g.py((ST.tga.ms(s, m) - 25) / 80)
        txt(
          "−" + t + "  (%" + N1(d) + ")",
          Math.min(xx + 12, g.r - 60),
          yy,
          14,
          YEL,
          xx > g.r - 150 ? "right" : "left",
        )
      }
    if (s.t >= 1) txt("kalan: " + TGD[s.m][2], g.r - 12, g.b - 10, 15, "#7ff0c0", "right")
  },
  info: (s) => [
    ["Kalan kütle", "%" + N1(ST.tga.ms(s, 25 + 875 * s.t))],
    ["İlke", "Isıtılırken uçan maddenin kütlesi tartılır; her basamak bir bozunmadır."],
    ["İncelenen", Object.keys(s.seen).length + " / 4"],
  ],
}
// ---- erime noktası ----
const ERN = {
  naf: ["Naftalen", 80],
  ben: ["Benzoik asit", 122],
  asp: ["Aspirin", 136],
  sal: ["Salisilik asit", 159],
}
ST.erime = {
  n: "Erime noktası tayini",
  g: "13",
  ui: [
    ["c", "m", "Örnek", Object.entries(ERN).map(([k, v]) => [k, v[0]])],
    [
      "c",
      "s",
      "Saflık",
      [
        ["1", "Saf"],
        [".9", "%90 (katışkılı)"],
      ],
    ],
    ["s", "r", "Isıtma hızı", 0, 20, 1, "°C/dk"],
  ],
  init: () => ({ m: "ben", s: "1", r: 0, T: 40, rec: {} }),
  ch: (s) => {
    s.T = 40
    s.r = 0
  },
  draw(s, dt, c) {
    s.T = Math.min(190, s.T + s.r * dt * 0.8 * speed)
    if (s.r == 0 && s.T > 40) s.T -= dt * 0.6
    const T0 = ERN[s.m][1],
      pr = s.s == "1",
      a = pr ? T0 - 0.6 : T0 - 13,
      b = pr ? T0 + 0.6 : T0 - 5,
      q = clamp((s.T - a) / (b - a), 0, 1)
    if (q >= 1) s.rec[s.m + s.s] = [a, b]
    const y = BY - 4,
      x = c - W * 0.26
    cihaz(x - 110, y - 300, 220, 300, "ERİME NOKTASI CİHAZI", "#3f6f4a")
    X.fillStyle = "#131c21"
    X.beginPath()
    X.roundRect(x - 80, y - 258, 160, 150, 8)
    X.fill()
    for (const k of [-34, 0, 34]) {
      X.fillStyle = "rgba(215,238,246,.35)"
      X.beginPath()
      X.roundRect(x + k - 6, y - 250, 12, 134, 6)
      X.fill()
      X.fillStyle = "rgba(250,250,250,.95)"
      X.beginPath()
      X.roundRect(x + k - 4, y - 146, 8, 28, 4)
      X.fill()
    }
    lcd(x, y - 76, 150, 34, N1(s.T) + " °C")
    lcd(x, y - 34, 150, 22, s.r + " °C/dk")
    const zx = c + W * 0.2,
      zy = 270,
      R = Math.min(170, W * 0.24)
    X.save()
    X.beginPath()
    X.arc(zx, zy, R, 0, 7)
    X.fillStyle = "#22313a"
    X.fill()
    X.clip()
    X.fillStyle = "rgba(215,238,246,.16)"
    X.fillRect(zx - R * 0.42, zy - R, R * 0.84, 2 * R)
    X.fillStyle = `rgba(225,240,246,${0.25 + 0.5 * q})`
    X.fillRect(zx - R * 0.42, zy - R * 0.1 + R * 0.25 * q, R * 0.84, R * 1.2)
    for (let i = 0; i < 110; i++) {
      if (hf(i, 9, 1) < q * 1.05) continue
      nug(
        X,
        zx + (hf(i, 1, 2) - 0.5) * R * 0.72,
        zy + R * 0.02 + hf(i, 2, 2) * R * 0.9 + q * 14,
        R * 0.07 * (1 - q * 0.35),
        [246, 247, 248],
        i,
        0.35,
        0,
        1,
        0.5,
      )
    }
    X.strokeStyle = "rgba(240,250,254,.8)"
    X.lineWidth = 5
    X.beginPath()
    X.moveTo(zx - R * 0.42, zy - R)
    X.lineTo(zx - R * 0.42, zy + R)
    X.moveTo(zx + R * 0.42, zy - R)
    X.lineTo(zx + R * 0.42, zy + R)
    X.stroke()
    X.restore()
    X.strokeStyle = "#587684"
    X.lineWidth = 5
    X.beginPath()
    X.arc(zx, zy, R, 0, 7)
    X.stroke()
    txt("kılcal boru, büyüteçle", zx, zy + R + 24, 15)
    tag(
      q <= 0 ? "Kristaller katı" : q < 1 ? "Eriyor" : "Tamamı sıvı",
      zx,
      64,
      q <= 0 ? "#fff" : q < 1 ? YEL : "#7ff0c0",
    )
  },
  info: (s) => [
    ...Object.entries(s.rec).map(([k, v]) => [
      ERN[k.slice(0, 3)][0] + (k.endsWith(".9") ? " (%90)" : " (saf)"),
      N1(v[0]) + " – " + N1(v[1]) + " °C",
    ]),
    ["Kural", "Saf madde dar aralıkta erir. Katışkı erime noktasını düşürür ve aralığı genişletir."],
  ],
}
// ---- polarimetre ----
const PLD = {
  sak: ["Sakkaroz", 66.5],
  glu: ["Glikoz", 52.7],
  fru: ["Fruktoz", -92],
  inv: ["Tuz (optikçe etkin değil)", 0],
}
ST.polari = {
  n: "Polarimetre",
  g: "13",
  ui: [
    ["c", "m", "Çözelti", Object.entries(PLD).map(([k, v]) => [k, v[0]])],
    ["s", "k", "Derişim", 0, 0.4, 0.05, "g/mL"],
    [
      "c",
      "L",
      "Tüp boyu",
      [
        ["1", "1 dm"],
        ["2", "2 dm"],
      ],
    ],
    ["s", "a", "Analizör açısı", -90, 90, 1, "°"],
    ["b", "ok", "Karanlık noktayı kaydet"],
  ],
  init: () => ({ m: "sak", k: 0.2, L: "2", a: 0, rec: [] }),
  al: (s) => PLD[s.m][1] * s.k * +s.L,
  act(s) {
    const d = s.a - ST.polari.al(s)
    if (Math.abs(d) <= 1.5) {
      s.rec.push([s.m, s.k, s.a])
      SND.ok()
      UI.toast("Kaydedildi: " + s.a + "°")
    } else UI.toast("Alan tam karanlık değil. Analizörü çevir.")
  },
  draw(s, dt, c) {
    const al = ST.polari.al(s),
      I = Math.sin(((s.a - al) * Math.PI) / 180) ** 2,
      y = BY - 60,
      x = c - W * 0.46,
      w = W * 0.92,
      by = 390
    plate(x, y + 6, w, 50, 10, "#f4f7f8", "#a9b6bd")
    const px = x + w * 0.2,
      ax = x + w * 0.7
    X.save()
    X.globalCompositeOperation = "lighter"
    X.drawImage(puff([255, 200, 60]), x - 10, by - 50, 100, 100)
    X.fillStyle = "rgba(255,205,70,.6)"
    X.fillRect(x + 40, by - 10, px - x - 40, 20)
    X.fillStyle = "rgba(255,205,70,.42)"
    X.fillRect(px, by - 7, ax - px, 14)
    X.fillStyle = `rgba(255,205,70,${0.6 * I})`
    X.fillRect(ax, by - 7, x + w - ax - 30, 14)
    X.restore()
    txt("Na lambası", x + 42, by - 52, 13)
    const dsk = (xx, an, t) => {
      X.save()
      X.translate(xx, by)
      X.fillStyle = "#24323a"
      X.beginPath()
      X.ellipse(0, 0, 13, 48, 0, 0, 7)
      X.fill()
      X.fillStyle = "rgba(160,200,215,.5)"
      X.beginPath()
      X.ellipse(0, 0, 9, 40, 0, 0, 7)
      X.fill()
      X.strokeStyle = "#587684"
      X.lineWidth = 2.4
      X.beginPath()
      X.moveTo(-Math.sin(an) * 7, -Math.cos(an) * 34)
      X.lineTo(Math.sin(an) * 7, Math.cos(an) * 34)
      X.stroke()
      X.restore()
      txt(t, xx, by - 58, 13)
      X.fillStyle = "#5f6f78"
      X.fillRect(xx - 4, by + 48, 8, y + 6 - by - 48)
    }
    dsk(px, 0, "polarizör")
    const t0 = px + 30,
      tw = (ax - px - 60) * (+s.L == 2 ? 1 : 0.55)
    X.fillStyle = "rgba(220,235,225,.3)"
    X.beginPath()
    X.roundRect(t0, by - 20, tw, 40, 20)
    X.fill()
    X.strokeStyle = "rgba(240,250,254,.85)"
    X.lineWidth = 2
    X.stroke()
    for (let i = 0; i <= 8; i++) {
      const an = (((al * i) / 8) * Math.PI) / 180,
        xx = t0 + 12 + ((tw - 24) * i) / 8
      line(
        [
          [xx - Math.sin(an) * 5, by - Math.cos(an) * 15],
          [xx + Math.sin(an) * 5, by + Math.cos(an) * 15],
        ],
        "#ffe27a",
        2.4,
      )
    }
    txt(PLD[s.m][0].split(" (")[0] + ", " + N1(s.k, 2) + " g/mL", t0 + tw / 2, by + 40, 14)
    dsk(ax, ((s.a + 90) * Math.PI) / 180, "analizör")
    const R = Math.min(84, W * 0.12),
      zx = x + w - R - 6,
      zy = by - R - 84
    X.fillStyle = "#0a1216"
    X.beginPath()
    X.arc(zx, zy, R + 7, 0, 7)
    X.fill()
    X.fillStyle = `rgb(${(255 * I) | 0},${(200 * I) | 0},${(60 * I) | 0})`
    X.beginPath()
    X.arc(zx, zy, R, 0, 7)
    X.fill()
    X.strokeStyle = "#8a98a1"
    X.lineWidth = 5
    X.beginPath()
    X.arc(zx, zy, R + 4, 0, 7)
    X.stroke()
    txt("göz merceği", zx, zy + R + 26, 14)
    const rx = c - W * 0.1,
      ry = 190,
      rr = Math.min(94, W * 0.13)
    X.fillStyle = "rgba(8,24,32,.8)"
    X.beginPath()
    X.arc(rx, ry, rr, 0, 7)
    X.fill()
    X.strokeStyle = "#dfe9ed"
    X.lineWidth = 2
    X.stroke()
    for (let i = -90; i <= 90; i += 15) {
      const a = ((i - 90) * Math.PI) / 180
      line(
        [
          [rx + Math.cos(a) * rr, ry + Math.sin(a) * rr],
          [rx + Math.cos(a) * rr * 0.88, ry + Math.sin(a) * rr * 0.88],
        ],
        "#dfe9ed",
        i % 45 ? 1.4 : 2.6,
      )
      if (i % 45 == 0) txt(i + "°", rx + Math.cos(a) * rr * 0.7, ry + Math.sin(a) * rr * 0.7 + 5, 12)
    }
    const an = ((s.a - 90) * Math.PI) / 180
    line(
      [
        [rx, ry],
        [rx + Math.cos(an) * rr * 0.84, ry + Math.sin(an) * rr * 0.84],
      ],
      YEL,
      3,
    )
    tag(s.a + "°", rx, ry + 34, YEL)
  },
  info: (s) => [
    ["Bağıntı", "α = [α] · l · c"],
    ["Özgül çevirme [α]", "ölçtüğün α’yı l · c’ye böl"],
    ...s.rec.slice(-4).map((q) => [PLD[q[0]][0] + " " + N1(q[1], 2) + " g/mL", q[2] + "°"]),
  ],
}
// ---- jel elektroforezi ----
const JEL = [
  ["DNA cetveli", [1500, 1000, 750, 500, 250, 100]],
  ["Örnek", [1000, 500]],
  ["Kişi 1", [750, 250]],
  ["Kişi 2", [1000, 500]],
  ["Kişi 3", [1500, 250]],
]
ST.jel = {
  n: "Jel elektroforezi",
  g: "13",
  ui: [
    ["s", "V", "Gerilim", 0, 150, 10, "V"],
    ["b", "uv", "UV ışığını aç / kapat"],
    ["b", "ye", "Yeni jel"],
  ],
  init: () => ({ V: 0, t: 0, uv: 0 }),
  act(s, b) {
    if (b == "ye") s.t = 0
    else s.uv = !s.uv
  },
  draw(s, dt, c) {
    s.t = Math.min(1, s.t + (s.V / 100) * dt * 0.055 * speed)
    const w = Math.min(420, W * 0.62),
      h = 330,
      x = c - w / 2,
      y = 110
    plate(x - 34, y - 34, w + 68, h + 72, 16, "#51626c", "#1d2930")
    X.fillStyle = "rgba(120,180,215,.35)"
    X.fillRect(x - 20, y - 20, w + 40, h + 44)
    X.fillStyle = s.uv ? "#160f3a" : "rgba(214,232,240,.55)"
    X.beginPath()
    X.roundRect(x, y, w, h, 6)
    X.fill()
    const ds = (b) => clamp((Math.log10(3000) - Math.log10(b)) / (Math.log10(3000) - Math.log10(80)), 0, 1)
    JEL.forEach(([n, L], i) => {
      const lx = x + (w * (i + 0.5)) / 5,
        lw = (w / 5) * 0.56
      X.fillStyle = s.uv ? "#2b2060" : "rgba(60,90,110,.45)"
      X.fillRect(lx - lw / 2, y + 12, lw, 9)
      txt(n, lx, y - 42, 14, i == 1 ? YEL : "#fff")
      for (const b of L) {
        const yy = y + 20 + ds(b) * s.t * (h - 46) * 1.0
        if (s.uv) {
          X.save()
          X.globalCompositeOperation = "lighter"
          X.globalAlpha = 0.8
          X.drawImage(puff([120, 255, 150]), lx - lw * 0.8, yy - 13, lw * 1.6, 28)
          X.restore()
          X.fillStyle = "rgba(200,255,205,.95)"
          X.beginPath()
          X.roundRect(lx - lw / 2, yy - 2.5, lw, 5, 2)
          X.fill()
        }
        if (i == 0 && s.uv && s.t > 0.35) txt(b + " bç", lx - lw / 2 - 6, yy + 4, 12, "#bff5c6", "right")
      }
      const by = y + 20 + 0.93 * s.t * (h - 46)
      X.fillStyle = s.uv ? "rgba(60,60,150,.7)" : "rgba(40,60,190,.75)"
      X.beginPath()
      X.roundRect(lx - lw / 2, by - 3, lw, 6, 3)
      X.fill()
    })
    txt("(−)", x - 10, y + 4, 18, "#9fd8ff", "right")
    txt("(+)", x - 10, y + h, 18, "#ff9d7a", "right")
    if (s.V > 0)
      for (let i = 0; i < 5; i++)
        addP({ k: "", x: x + rnd(0, w), y: y - 12, vy: -14, r: 1.6, c: [255, 255, 255], a: 0.7, l: 0.7 })
    tag(s.V + " V", x + w + 4, y + h + 44, YEL)
    if (s.uv) {
      X.save()
      X.globalCompositeOperation = "lighter"
      X.globalAlpha = 0.25
      X.drawImage(puff([130, 80, 255]), x - 60, y - 60, w + 120, h + 120)
      X.restore()
    }
  },
  info: (s) => [
    ["Yol", "DNA negatif yüklüdür, artı uca yürür."],
    ["Kural", "Kısa parça jelin gözeneklerinden daha hızlı geçer."],
    ["Yürütme", "%" + N1(s.t * 100, 0)],
  ],
}
// ---- SEM ----
ST.sem = {
  n: "Taramalı elektron mikroskobu (SEM)",
  g: "13",
  ui: [
    [
      "c",
      "m",
      "Örnek",
      [
        ["tuz", "Tuz kristali"],
        ["pol", "Polen"],
        ["cnt", "Karbon nanotüp"],
        ["nan", "Altın nanoparçacık"],
      ],
    ],
    ["s", "z", "Büyütme: 10ⁿ, n", 1.5, 5, 0.05, "kat"],
  ],
  init: () => ({ m: "tuz", z: 2.2, seen: {} }),
  ch(s, k) {
    if (k == "m") s.z = 2.2
  },
  draw(s, dt, c) {
    const y = BY - 4,
      x = c - W * 0.35
    shd(X, x, y + 6, 130, 0.12)
    X.fillStyle = mgr(X, x - 34, x + 34, [206, 214, 219])
    X.beginPath()
    X.roundRect(x - 34, y - 430, 68, 290, 8)
    X.fill()
    for (const q of [400, 340, 280, 220]) {
      X.fillStyle = mgr(X, x - 44, x + 44, [160, 172, 180])
      X.beginPath()
      X.roundRect(x - 44, y - q, 88, 18, 4)
      X.fill()
    }
    X.save()
    X.globalCompositeOperation = "lighter"
    X.strokeStyle = "rgba(120,255,190,.75)"
    X.lineWidth = 2.4
    X.beginPath()
    X.moveTo(x, y - 424)
    X.lineTo(x + Math.sin(time * 9) * 6, y - 86)
    X.stroke()
    X.restore()
    X.fillStyle = mgr(X, x - 90, x + 90, [196, 205, 211])
    X.beginPath()
    X.roundRect(x - 90, y - 146, 180, 146, 12)
    X.fill()
    X.fillStyle = "#0c1519"
    X.beginPath()
    X.arc(x, y - 76, 40, 0, 7)
    X.fill()
    X.strokeStyle = "#8a98a1"
    X.lineWidth = 6
    X.stroke()
    X.fillStyle = "#9fb0b9"
    X.fillRect(x - 22, y - 66, 44, 8)
    txt("elektron demeti", x, y - 440, 13)
    const D = { tuz: 2.9, pol: 3.2, cnt: 4.75, nan: 4.85 }[s.m],
      w = W * 0.6,
      h = 390,
      x0 = c - W * 0.12,
      y0 = 74,
      cx = x0 + w / 2,
      cy = y0 + h / 2
    if (s.z >= D - 0.12) s.seen[s.m] = 1
    const f = 10 ** (s.z - D)
    ekran(x0, y0, w, h)
    X.save()
    X.beginPath()
    X.rect(x0, y0, w, h)
    X.clip()
    X.fillStyle = "#17191b"
    X.fillRect(x0, y0, w, h)
    const G = (v) => `rgb(${v | 0},${v | 0},${v | 0})`
    if (f < 0.12) {
      for (let i = 0; i < 260; i++) {
        const r = (1 + hf(i, 3, 1) * 2.6) * Math.max(0.7, f * 12)
        ball(cx + (hf(i, 1, 1) - 0.5) * w, cy + (hf(i, 2, 1) - 0.5) * h, r, G(110 + hf(i, 4, 1) * 120))
      }
    } else {
      X.translate(cx, cy)
      X.scale(f, f)
      const n = { tuz: 26, pol: 20, cnt: 80, nan: 120 }[s.m],
        sp = f < 1 ? 1 / f : 1
      if (s.m == "tuz")
        for (let i = 0; i < n; i++) {
          const a = hf(i, 1, 5) * 6.28,
            d = i ? 90 + hf(i, 2, 5) * 420 : 0,
            z = i ? 34 + hf(i, 3, 5) * 60 : 92,
            X1 = Math.cos(a) * d,
            Y1 = Math.sin(a) * d * 0.8
          X.save()
          X.translate(X1, Y1)
          X.rotate((hf(i, 4, 5) - 0.5) * 1.2)
          X.fillStyle = G(150)
          X.fillRect(-z / 2, -z / 2, z, z)
          X.fillStyle = G(214)
          X.beginPath()
          X.moveTo(-z / 2, -z / 2)
          X.lineTo(-z * 0.24, -z * 0.8)
          X.lineTo(z * 0.76, -z * 0.8)
          X.lineTo(z / 2, -z / 2)
          X.fill()
          X.fillStyle = G(92)
          X.beginPath()
          X.moveTo(z / 2, -z / 2)
          X.lineTo(z * 0.76, -z * 0.8)
          X.lineTo(z * 0.76, z * 0.2)
          X.lineTo(z / 2, z / 2)
          X.fill()
          for (let k = 0; k < 4; k++) {
            X.strokeStyle = "rgba(60,60,60,.35)"
            X.lineWidth = 1.4
            X.strokeRect(-z / 2 + k * z * 0.09, -z / 2 + k * z * 0.09, z * (1 - k * 0.18), z * (1 - k * 0.18))
          }
          X.restore()
        }
      else if (s.m == "pol")
        for (let i = 0; i < n; i++) {
          const a = hf(i, 1, 7) * 6.28,
            d = i ? 150 + hf(i, 2, 7) * 420 : 0,
            r = i ? 50 + hf(i, 3, 7) * 20 : 88,
            X1 = Math.cos(a) * d,
            Y1 = Math.sin(a) * d * 0.8
          for (let k = 0; k < 44; k++) {
            const b = (k / 44) * 6.283
            X.fillStyle = G(150)
            X.beginPath()
            X.moveTo(X1 + Math.cos(b - 0.06) * r * 0.96, Y1 + Math.sin(b - 0.06) * r * 0.96)
            X.lineTo(X1 + Math.cos(b) * r * 1.2, Y1 + Math.sin(b) * r * 1.2)
            X.lineTo(X1 + Math.cos(b + 0.06) * r * 0.96, Y1 + Math.sin(b + 0.06) * r * 0.96)
            X.fill()
          }
          const g = X.createRadialGradient(X1 - r * 0.3, Y1 - r * 0.35, r * 0.1, X1, Y1, r)
          g.addColorStop(0, G(225))
          g.addColorStop(0.75, G(140))
          g.addColorStop(1, G(205))
          X.fillStyle = g
          X.beginPath()
          X.arc(X1, Y1, r, 0, 7)
          X.fill()
          for (let k = 0; k < 60; k++) {
            const u = hf(k, 1, 8) * 6.28,
              v = Math.sqrt(hf(k, 2, 8)) * r * 0.88
            X.fillStyle = G(238)
            X.beginPath()
            X.arc(X1 + Math.cos(u) * v, Y1 + Math.sin(u) * v, r * 0.035, 0, 7)
            X.fill()
            X.fillStyle = "rgba(40,40,40,.4)"
            X.beginPath()
            X.arc(X1 + Math.cos(u) * v + 2, Y1 + Math.sin(u) * v + 3, r * 0.03, 0, 7)
            X.fill()
          }
        }
      else if (s.m == "cnt") {
        X.lineCap = "round"
        for (let i = 0; i < n; i++) {
          const a = hf(i, 1, 9) * 3.14,
            ox = (hf(i, 2, 9) - 0.5) * 900,
            oy = (hf(i, 3, 9) - 0.5) * 600,
            L = 500,
            b = 90 + i * 1.6
          const p = [
            ox - Math.cos(a) * L,
            oy - Math.sin(a) * L,
            ox + (hf(i, 4, 9) - 0.5) * 400,
            oy + (hf(i, 5, 9) - 0.5) * 400,
            ox + Math.cos(a) * L,
            oy + Math.sin(a) * L,
          ]
          for (const [w_, q] of [
            [13, b * 0.35],
            [10, b],
            [3.4, Math.min(255, b * 1.5)],
          ]) {
            X.strokeStyle = G(q)
            X.lineWidth = w_
            X.beginPath()
            X.moveTo(p[0], p[1])
            X.quadraticCurveTo(p[2], p[3], p[4], p[5])
            X.stroke()
          }
        }
      } else
        for (let i = 0; i < n; i++) {
          const X1 = (hf(i, 1, 11) - 0.5) * 900,
            Y1 = (hf(i, 2, 11) - 0.5) * 600,
            r = 17 + hf(i, 3, 11) * 9,
            g = X.createRadialGradient(X1 - r * 0.3, Y1 - r * 0.3, 1, X1, Y1, r)
          g.addColorStop(0, "#fff")
          g.addColorStop(0.7, G(190))
          g.addColorStop(1, G(120))
          X.fillStyle = g
          X.beginPath()
          X.arc(X1, Y1, r, 0, 7)
          X.fill()
        }
    }
    X.restore()
    X.save()
    X.globalAlpha = 0.1
    X.fillStyle = grain()
    X.fillRect(x0, y0, w, h)
    X.restore()
    X.fillStyle = "rgba(255,255,255,.06)"
    X.fillRect(x0, y0 + ((time * 90) % h), w, 3)
    X.fillStyle = "rgba(0,0,0,.65)"
    X.fillRect(x0, y0 + h - 30, w, 30)
    const um = 120000 / 10 ** s.z,
      ba =
        [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05].find((q) => (q / um) * w < w * 0.3) ||
        0.05,
      bp = (ba / um) * w
    X.fillStyle = "#fff"
    X.fillRect(x0 + w - 24 - bp, y0 + h - 12, bp, 4)
    txt(ba >= 1 ? ba + " µm" : ba * 1000 + " nm", x0 + w - 24 - bp / 2, y0 + h - 16, 13)
    txt(N1(10 ** s.z / 1000, s.z < 4 ? 1 : 0) + " bin kat     20 kV", x0 + 14, y0 + h - 10, 14, "#fff", "left")
    tag(
      s.seen[s.m]
        ? {
            tuz: "Küp biçimli NaCl kristalleri",
            pol: "Dikenli polen taneleri, 20–30 µm",
            cnt: "Karbon nanotüpler, birkaç on nm",
            nan: "Altın nanoparçacıklar, yaklaşık 20 nm",
          }[s.m]
        : "Büyütmeyi artır",
      cx,
      y0 - 24,
      YEL,
    )
  },
  info: (s) => [
    ["Büyütme", N1(10 ** s.z, 0) + " kat"],
    ["Neden ışık değil?", "Elektronun dalga boyu çok kısadır, bu yüzden nanometre ölçeğindeki ayrıntı görülür."],
    ["Görüntülenen", Object.keys(s.seen).length + " / 4"],
  ],
}

ST.guv.draw = duz(ST.guv.draw.bind(ST.guv))

// Organik kimya: 12. sınıf deneylerinin türleri, tepkimeleri ve kimyasalları.
// mix: alkolün bol olduğu karışımda çözünür. o: -1 sudan yoğun ayrı faz.
Object.assign(SP, {
  Ety: { f: "C₂H₄(suda)" },
  Etyn: { f: "C₂H₂(suda)" },
  CaC2: { f: "CaC₂(k)", M: 64, s: [112, 108, 102] },
  Ag2C2: { f: "Ag₂C₂↓", M: 240, s: [238, 236, 226], w: 14 },
  Tln: { f: "C₆H₅CH₃", M: 92, d: 0.87, b: 111, o: 1, H: 3910 },
  TBF: { f: "2,4,6-tribromofenol↓", M: 331, s: [250, 248, 240], w: 14 },
  TBu: { f: "(CH₃)₃COH", M: 74, d: 0.78, b: 82, H: 2644 },
  LRCl: { f: "R–Cl (damlacık)", M: 92, s: [238, 241, 244], w: 3 },
  ZnCl: { f: "ZnCl₂" },
  NaOEt: { f: "C₂H₅ONa" },
  NaOPr: { f: "C₃H₇ONa" },
  Sch: { f: "Schiff reaktifi (renksiz)" },
  SchA: { f: "Schiff-aldehit boyası", k: [35, 900, 260] },
  MSal: { f: "metil salisilat", mix: 1, M: 152, d: 1.17, b: 222, o: -1, H: 3700, c: [235, 240, 245] },
  An: { f: "C₆H₅NH₃⁺", z: 1 },
  NO2i: { f: "NO₂⁻", z: -1 },
  Dzo: { f: "C₆H₅N₂⁺", z: 1, k: [0.1, 0.6, 9] },
  Naf: { f: "2-naftol / 2-naftolat" },
  Azo: { f: "azo boyası↓", M: 248, s: [226, 62, 18], w: 10 },
  NBA: { f: "2-nitrobenzaldehit" },
  Ind: { f: "indigo↓", M: 262, s: [28, 30, 104], w: 14 },
  BuCl: { f: "C₄H₉Cl", mix: 1, M: 92.5, d: 0.89, b: 78, o: 1, H: 2700 },
  BuBr: { f: "C₄H₉Br", mix: 1, M: 137, d: 1.27, b: 101, o: -1, H: 2700 },
  BuI: { f: "C₄H₉I", mix: 1, M: 184, d: 1.6, b: 130, o: -1, H: 2700 },
  Pva: { f: "polivinil alkol" },
  Bor: { f: "borik asit / borat" },
  Slm: { f: "çapraz bağlı jel", z: -0.1, M: 60, s: [96, 204, 150], w: 3 },
  Nin: { f: "ninhidrin" },
  NinP: { f: "Ruhemann moru", k: [420, 900, 130] },
  Gli: { f: "glisin" },
})
Object.assign(WA, { Naf: [0, 3.2e-10], Bor: [0, 5.8e-10] })
// Suda az çözünen gazların 1 atm’deki doygunluğu, mol/L
const GAS = { Ety: ["C2H4", 4.9e-3], Etyn: ["C2H2", 4.2e-2] }
RX.push(
  {
    id: "BrEty",
    eq: "CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br",
    o: "Bromlu suyun turuncu rengi kayboldu: eten bromu kattı.",
    h: -120,
    d: { Br2: -1, Ety: -1 },
    r: (v) => 3 * Math.min(v.sp.Br2, v.sp.Ety),
  },
  {
    id: "BrEtyn",
    eq: "HC≡CH + 2Br₂ → CHBr₂–CHBr₂",
    o: "Bromlu suyun rengi kayboldu: etin iki molekül brom kattı.",
    h: -240,
    d: { Br2: -2, Etyn: -1 },
    r: (v) => Math.min(v.sp.Br2 / 2, v.sp.Etyn),
  },
  {
    id: "MnEty",
    eq: "3CH₂=CH₂ + 2MnO₄⁻ + 4H₂O → 3HOCH₂–CH₂OH + 2MnO₂(k) + 2OH⁻",
    o: "Mor renk kayboldu, kahverengi MnO₂ oluştu (Baeyer testi).",
    h: -100,
    d: { MnO4: -1, Ety: -1.5, MnO2: 1 },
    r: (v) => 3 * Math.min(v.sp.MnO4, v.sp.Ety / 1.5),
  },
  {
    id: "Krp",
    eq: "CaC₂(k) + 2H₂O(s) → Ca(OH)₂ + C₂H₂(g)",
    o: "Karpit suyla köpürdü: asetilen gazı çıktı, su kireçli ve bazik oldu.",
    h: -127,
    foam: 0.5,
    d: { CaC2: -1, CaOH: 1 },
    g: { C2H2: 1 },
    r: (v) => (v.w > 2 ? v.sp.CaC2 * 0.09 * (1 + v.stir) : 0),
  },
  {
    id: "AgEtyn",
    eq: "HC≡CH + 2[Ag(NH₃)₂]⁺ → Ag₂C₂(k) + 2NH₄⁺ + 2NH₃",
    o: "Açık renkli gümüş asetilenür çöktü: molekülde uç alkin hidrojeni var.",
    h: -40,
    d: { AgN: -2, Etyn: -1, Ag2C2: 1, NT: 4 },
    r: (v) => 0.6 * Math.min(v.sp.AgN / 2, v.sp.Etyn),
  },
  {
    id: "TriB",
    eq: "C₆H₅OH + 3Br₂ → C₆H₂Br₃OH(k) + 3HBr",
    o: "Renk hemen kayboldu ve beyaz 2,4,6-tribromofenol çöktü: –OH halkayı etkinleştirir.",
    h: -200,
    d: { Br2: -3, Fen: -1, TBF: 1, Br: 3 },
    r: (v) => 0.9 * Math.min(v.sp.Br2 / 3, v.sp.Fen),
  },
  {
    id: "Luc3",
    eq: "(CH₃)₃COH + HCl → (CH₃)₃CCl + H₂O (ZnCl₂)",
    o: "Karışım hemen bulandı: tersiyer alkol anında alkil klorüre dönüştü.",
    h: -20,
    d: { TBu: -1, Cl: -1, LRCl: 1 },
    r: (v, c) => (c("H") > 3 && v.sp.ZnCl > 0 ? v.sp.TBu * 0.35 : 0),
  },
  {
    id: "Luc2",
    eq: "(CH₃)₂CHOH + HCl → (CH₃)₂CHCl + H₂O (ZnCl₂)",
    o: "Karışım birkaç dakikada bulandı: sekonder alkol.",
    h: -20,
    d: { PrOH: -1, Cl: -1, LRCl: 1 },
    r: (v, c) => (c("H") > 3 && v.sp.ZnCl > 0 ? v.sp.PrOH * 0.0016 : 0),
  },
  {
    id: "NaEt",
    eq: "2C₂H₅OH + 2Na(k) → 2C₂H₅ONa + H₂(g)",
    o: "Sodyum etanolde sakin sakin kabarcık çıkardı: –OH hidrojeni yer değiştirdi.",
    h: -90,
    dry: -60,
    d: { Nas: -1, EtOH: -1, NaOEt: 1 },
    g: { H2: 0.5 },
    r: (v) => 2.2e-4 * lim(v.sp.Nas, 0.001),
  },
  {
    id: "NaPr",
    eq: "2C₃H₇OH + 2Na(k) → 2C₃H₇ONa + H₂(g)",
    o: "Sodyum 2-propanolde etanoldekinden yavaş tepkidi.",
    h: -90,
    dry: -60,
    d: { Nas: -1, PrOH: -1, NaOPr: 1 },
    g: { H2: 0.5 },
    r: (v) => 9e-5 * lim(v.sp.Nas, 0.001),
  },
  {
    id: "SchR",
    eq: "R–CHO + Schiff reaktifi → magenta boya",
    o: "Renksiz reaktif magentaya döndü: aldehit var.",
    h: 0,
    d: { Sch: -1, Ald: -1, SchA: 1 },
    r: (v) => 0.25 * Math.min(v.sp.Sch, v.sp.Ald),
  },
  {
    id: "MSalS",
    eq: "C₇H₆O₃ + CH₃OH ⇌ C₈H₈O₃ + H₂O (H₂SO₄)",
    o: "Metil salisilat oluştu: kas ağrısı kremi kokusu duyuldu.",
    h: -10,
    d: { Sals: -1, MeOH: -1, MSal: 1 },
    r: (v, c) =>
      c("SO4") > 0.5 && v.T > 45 && !(v.sp.AnA > 0) ? 0.05 * Math.min(v.sp.Sals, v.sp.MeOH) * q10(v.T - 55) : 0,
  },
  {
    id: "EsH",
    eq: "CH₃COOC₂H₅ + OH⁻ → CH₃COO⁻ + C₂H₅OH",
    o: "Üstteki ester fazı azaldı: ester, bazla tuz ve alkole ayrıldı (sabunlaşma).",
    h: -50,
    d: { EtAc: -1, Ac: 1, EtOH: 1 },
    r: (v, c) =>
      c("OH") > 1e-5 && v.T > 30
        ? 0.02 * Math.min(v.sp.EtAc, 0.02) * Math.min(1, c("OH") * 8 + 0.04) * q10(v.T - 45) * (1 + 2 * v.stir)
        : 0,
  },
  {
    id: "Diaz",
    eq: "C₆H₅NH₂ + NO₂⁻ + 2H⁺ → C₆H₅N₂⁺ + 2H₂O (0–5 °C)",
    o: "Soğukta açık sarı diazonyum tuzu oluştu.",
    h: -60,
    d: { An: -1, NO2i: -1, Dzo: 1 },
    r: (v, c) => (c("H") > 0.02 ? 0.5 * Math.min(v.sp.An, v.sp.NO2i) : 0),
  },
  {
    id: "DzB",
    eq: "C₆H₅N₂⁺ + H₂O → C₆H₅OH + N₂(g) + H⁺",
    o: "Diazonyum tuzu ısınınca bozundu: N₂ kabarcıkları çıktı, geriye fenol kaldı. Bu yüzden buz banyosu gerekir.",
    h: -100,
    d: { Dzo: -1, Fen: 1 },
    g: { N2: 1 },
    r: (v) => (v.T > 14 ? (v.sp.Dzo * 0.02 * (v.T - 13)) / 8 : 0),
  },
  {
    id: "AzoK",
    eq: "C₆H₅N₂⁺ + 2-naftol → turuncu-kırmızı azo boyası(k) + H⁺",
    o: "Parlak turuncu-kırmızı azo boyası anında çöktü (kenetlenme).",
    h: -60,
    d: { Dzo: -1, Naf: -1, Azo: 1 },
    // Kenetlenen tür naftolattır; asitte derişimi yok denecek kadar azdır.
    r: (v, c) => 0.8 * Math.min(v.sp.Dzo, v.sp.Naf / (1 + c("H") / 3.2e-10)),
  },
  {
    id: "IndS",
    eq: "2 nitrobenzaldehit + 2 aseton + 2OH⁻ → indigo(k) + 2CH₃COO⁻ + 4H₂O",
    o: "Sarı karışım önce koyulaştı, sonra lacivert indigo çöktü: kot pantolonun boyası.",
    h: -120,
    d: { NBA: -2, Ace: -2, Ind: 1, Ac: 2 },
    r: (v, c) => (c("OH") > 0.02 ? 0.035 * Math.min(v.sp.NBA, v.sp.Ace) * q10(v.T - 22) : 0),
  },
  ...[
    ["Cl", 6e-5, "yavaş"],
    ["Br", 1.3e-3, "orta hızda"],
    ["I", 1.6e-2, "hızla"],
  ].map(([x, k, s]) => ({
    id: "HH" + x,
    eq: `C₄H₉–${x} + H₂O → C₄H₉OH + H⁺ + ${x}⁻`,
    o: `C–${x} bağı ${s} koptu, açığa çıkan ${x}⁻ iyonu Ag⁺ ile çöktü.`,
    h: 0,
    d: { ["Bu" + x]: -1, [x]: 1 },
    r: (v) => v.sp["Bu" + x] * k * q10(v.T - 50),
  })),
  {
    id: "Slim",
    eq: "polivinil alkol + borat ⇌ çapraz bağlı jel",
    o: "Akışkan sıvı lastik gibi bir jele dönüştü: borat iyonları polimer zincirlerini birbirine bağladı.",
    h: 0,
    d: { Pva: -1, Bor: -0.2, Slm: 1 },
    // Tersinir: boratın bir bölümü jelin dışında dengede kalır.
    r: (v) => 0.2 * Math.max(0, Math.min(v.sp.Pva, (v.sp.Bor - 0.1 * (v.sp.Slm || 0)) * 5)) * (0.3 + v.stir),
  },
  {
    id: "NinR",
    eq: "amino asit + 2 ninhidrin → Ruhemann moru + CO₂ + RCHO",
    o: "Isıtılınca mor renk oluştu: serbest –NH₂ grubu taşıyan amino asit var.",
    h: 0,
    d: { Nin: -2, Gli: -1, NinP: 1 },
    r: (v) => (v.T > 55 ? 0.05 * Math.min(v.sp.Nin / 2, v.sp.Gli) * q10(v.T - 60) : 0),
  },
  {
    id: "Inv",
    eq: "C₁₂H₂₂O₁₁ + H₂O → glikoz + fruktoz (H⁺)",
    o: "Asit, sakkarozdaki glikozit bağını kopardı; indirgen şekerler oluştu.",
    h: -15,
    d: { Suc: -1, Glu: 2 },
    r: (v, c) => (c("H") > 0.05 && v.T > 50 ? v.sp.Suc * 0.006 * Math.min(1, c("H") * 2) * q10(v.T - 60) : 0),
  },
)
{
  const A = (id, n, f, t, p, u, h) => (CH[id] = { id, n, f, t, p, u, h: h || "" }),
    x = (id, n, f, sp, h, u, w = 1) => A(id, n, f, "x", { w, sp }, u || [2, 5, 10], h),
    o = (id, n, f, h, u) => A(id, n, f, "o", id, u || [1, 5, 20], h)
  A("C2H4g", "Eten gazı", "C₂H₄", "g", { sp: "Ety" }, [50, 200], "alevlenir")
  A("C2H2g", "Etin (asetilen) gazı", "C₂H₂", "g", { sp: "Etyn" }, [50, 200], "alevlenir")
  A("CaC2", "Karpit (kalsiyum karbür)", "CaC₂", "s", { k: "CaC2", pw: 1 }, [0.5, 1, 3], "suyla tepkir")
  o("Tln", "Toluen", "C₆H₅CH₃", "alevlenir")
  o("TBu", "2-Metil-2-propanol", "(CH₃)₃COH", "alevlenir")
  o("BuCl", "1-Klorobütan", "C₄H₉Cl", "alevlenir", [0.5, 1, 2])
  o("BuBr", "1-Bromobütan", "C₄H₉Br", "alevlenir", [0.5, 1, 2])
  o("BuI", "1-İyodobütan", "C₄H₉I", "alevlenir", [0.5, 1, 2])
  x("Lucas", "Lucas reaktifi", "ZnCl₂ / der. HCl", { Cl: 0.011, ZnCl: 0.005 }, "aşındırıcı")
  x("Schf", "Schiff reaktifi", "fuksin / SO₂", { Sch: 4e-6 }, "zararlı")
  x("Anil", "Anilin (HCl içinde)", "C₆H₅NH₃Cl", { An: 2e-4, Cl: 7e-4 }, "zehirli", [5, 10, 20])
  x("NaNO2", "Sodyum nitrit çözeltisi", "NaNO₂", { Na: 8e-4, NO2i: 8e-4 }, "zehirli")
  x("Nafc", "2-Naftol çözeltisi (bazik)", "C₁₀H₇ONa", { Na: 1.1e-3, Naf: 4e-4 }, "zararlı")
  x(
    "NBAc",
    "2-Nitrobenzaldehit (asetonda)",
    "C₇H₅NO₃",
    { NBA: 1.2e-4, Ace: 4e-3 },
    "zararlı, alevlenir",
    [2, 5, 10],
    0.3,
  )
  x("PVA", "Polivinil alkol çözeltisi (%4)", "–[CH₂–CHOH]ₙ–", { Pva: 9e-4 }, "", [10, 20, 50])
  x("Borx", "Boraks çözeltisi (%4)", "Na₂B₄O₇", { Bor: 4e-4, Na: 2e-4 }, "zararlı", [2, 5, 10])
  x("Nihd", "Ninhidrin çözeltisi", "C₉H₆O₄", { Nin: 6e-6 }, "zararlı", [1, 2, 5])
  x("Glic", "Glisin çözeltisi", "NH₂CH₂COOH", { Gli: 1e-5 }, "", [2, 5, 10])
  x(
    "NH3Ag",
    "Amonyaklı gümüş nitrat",
    "[Ag(NH₃)₂]NO₃",
    { AgN: 6e-5, NO3: 6e-5, NT: 2e-4 },
    "leke yapar",
    [2, 5, 10],
  )
  const cat = (n, L) => CAT.find((c) => c[0] == n)[1].push(...L)
  cat("Organik", [
    "Tln",
    "TBu",
    "BuCl",
    "BuBr",
    "BuI",
    "Anil",
    "NaNO2",
    "Nafc",
    "NBAc",
    "PVA",
    "Borx",
    "Glic",
    "CaC2",
    "C2H4g",
    "C2H2g",
  ])
  cat("Analiz ve test reaktifleri", ["Lucas", "Schf", "Nihd", "NH3Ag"])
}

const EX = experiments({ ST, DY, IRD, MSD, NMD, UVS, rnd, uvE })
const hzOf = (id) =>
  (CH[id].h || "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
const root = document.getElementById("guided")
const $ = (s) => root.querySelector(s),
  esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
let vw = "b",
  mode = "bench",
  cur = null,
  step = 0,
  stat = null,
  ss_ = null,
  tab = "den",
  shelf = "kim",
  ans = null,
  open_ = null,
  q_ = ""
const UI = {
  dirty: 1,
  logs: [],
  log(v, eq, o) {
    this.logs.unshift({ n: v.name || "", eq, o })
    if (this.logs.length > 60) this.logs.pop()
    this.dirty = 1
    const e = $("#eq")
    e.textContent = eq
    e.classList.add("on")
    clearTimeout(this.et)
    this.et = setTimeout(() => e.classList.remove("on"), 6500)
  },
  toast(s, bad) {
    const e = $("#toast")
    e.textContent = s
    e.className = "on" + (bad ? " bad" : "")
    clearTimeout(this.tt)
    this.tt = setTimeout(() => (e.className = ""), bad ? 6500 : 3200)
  },
  used(v, id) {
    ;(v.us ??= {})[id] = (v.us[id] || 0) + 1
    this.act()
  },
  act() {
    this.dirty = 1
  },
}
function resetBench() {
  Z = 1
  W = W0
  drag = null
  microOn = false
  dark_ = 0
  open_ = null
  q_ = ""
  shelf = "kim"
  for (const k in safe) safe[k] = 0
  mode = "bench"
  grk = "T"
  ss_ = null
  cur = null
  stat = null
  items = []
  P = []
  sel = null
  PX = 0
  upan = false
  held = null
  UI.logs = []
}
const NM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
function addV(shape, name) {
  const n = name || [...NM].find((c) => !V_(c)) || "?",
    L = vs().length
  let x = 110
  while (items.some((i) => i.k != "b" && Math.abs(i.x - x) < 125) && x < 1600) x += shape == "tup" ? 66 : 65
  const v = mk(shape, x, n)
  items.push(v)
  sel = v
  upan = false
  UI.dirty = 1
  return v
}
function heat(id, v) {
  let h = items.find((i) => i.k == "h" && i.id == id && !vs().some((u) => u.on == i && u != v && id != "tupluk"))
  if (!h) {
    h = { k: "h", id, x: v ? v.x : W / 2, on: !["bunsen", "ispirto", "isitici"].includes(id) }
    items.push(h)
  }
  h.on = true
  if (v) {
    seat(v, h)
    if (["bunsen", "ispirto", "isitici"].includes(id)) h.on = true
  }
  UI.dirty = 1
  return h
}
function unseat(v) {
  if (v.on) {
    const h = v.on
    v.on = null
    v.y = BY
    if (["bunsen", "ispirto", "isitici"].includes(h.id)) h.on = false
    items = items.filter((i) => i != h)
  }
}
function seat(v, h) {
  if (v.on && v.on != h) unseat(v)
  v.on = h
  h.x = v.x
  v.y = BY - hTop(h.id)
  if (!items.includes(h)) items.push(h)
}
function autoPour(id, v, q) {
  const b = { k: "b", id, x: v.x + 90, y: BY - 20, q, left: q, auto: v }
  items.push(b)
}
function moveV(a, b, ml) {
  a.pt = { b, ml }
}
// ---- deney başlat ----
function start(e) {
  resetBench()
  setSp(1)
  previousStep = undefined
  $("#tools").scrollTop = 0
  $("#toast").className = $("#eq").className = ""
  cur = e
  step = 0
  ans = null
  tab = "den"
  vw = "b"
  UI.logs = []
  if (e.st) {
    mode = "st"
    stat = e.st
    ss_ = ST[stat].init()
  } else {
    e.ku.split(",").forEach((k, i, L) => {
      const [n, r] = k.split(":"),
        pr = k.slice(k.indexOf(":") + 1).split("+"),
        v = mk(pr[0], 0, n)
      const nn = L.length,
        gap = pr[0] == "tup" ? Math.min(104, (W0 - 60) / nn) : Math.min(185, (W0 - 40) / nn)
      v.x = W0 / 2 + (i - (nn - 1) / 2) * gap
      for (const a of pr.slice(1)) {
        const [c, q] = a.split(":")
        addChem(v, c, +q)
      }
      v.log = {
        ...Object.fromEntries(
          Object.keys(v.log)
            .filter((x) => v.log[x] === 1 && !CH[x])
            .map((x) => [x, 1]),
        ),
      }
      for (const k2 of Object.keys(v.sp)) if (SP[k2].m) v.log[k2] = 1
      for (const k2 of Object.keys(SOL)) if (v.sp["s_" + k2]) v.log[k2] = 1
      for (let t = 0; t < 3; t++) v.step(0.1)
      v.seen = {}
      items.push(v)
    })
    sel = items[0]
  }
  UI.logs = []
  draw_()
  $("#pan").scrollTop = 0
}
function cmd(c) {
  let m
  if ((m = c.match(/^(\w)\+([^:]+):([\d.]+)$/))) return { t: "+", v: m[1], c: m[2], q: +m[3] }
  if ((m = c.match(/^(\w)@(.+)$/))) return { t: "@", v: m[1], id: m[2] }
  if ((m = c.match(/^(\w)#(.+)$/))) return { t: "#", v: m[1], id: m[2] }
  if ((m = c.match(/^(\w)!(\w+)(?:@(\d))?$/))) return { t: "!", v: m[1], id: m[2], n: +(m[3] || 1) }
  if ((m = c.match(/^(\w)>(\w)$/))) return { t: ">", v: m[1], b: m[2] }
  if ((m = c.match(/^(\w)&(.+)$/))) return { t: "&", v: m[1], c: m[2] }
  m = c.match(/^(\w)\?([^|]+|.*?\|\|.*?)(?:\|(open|ceker|isikk))?$/)
  return { t: "?", v: m[1], e: m[2], d: m[3] }
}
const FN = {}
function okStep(i) {
  const s = cur.steps[i]
  if (cur.st) return !!s[1](ss_)
  const c = cmd(s[1]),
    v = V_(c.v)
  if (!v) return false
  const N = () => cur.steps.slice(0, i).filter((q) => q[1] == s[1]).length
  switch (c.t) {
    case "+":
      return (v.log[c.c] || 0) >= c.q - 1e-6
    case "@":
      return v.on?.id == c.id && v.on.on !== false
    case "#":
      return !!v.pr[c.id]
    case "!":
      return (v.us?.[c.id] || 0) >= Math.max(c.n, N() + 1)
    case ">":
      return !v.pt && !!V_(c.b)?.from?.[c.v] && (v.vol() <= 0.3 || (v.shape === "ayir" && v.w < 1))
    case "&":
      return v.bur?.chem == c.c
    case "?": {
      const f = (FN[c.e] ??= compile(c.e))
      return !!f(v)
    }
  }
}
// koşullar güvenli biçimde çözümlenir (eval yok)
function compile(e) {
  const val = (v, t) => {
    t = t.trim().replace(/^\((.*)\|\|0\)$/, "$1")
    if (/^-?[\d.e-]+$/.test(t) && !isNaN(+t)) return +t
    const p = t.split(".")
    let o = p[0] == "safe" ? { safe } : { v }
    for (const k of p) o = o?.[k]
    return o === undefined || o === null ? 0 : o
  }
  const at = (v, s) => {
    s = s.trim()
    let ng = 0
    if (s[0] == "!") {
      ng = 1
      s = s.slice(1).replace(/^\((.*)\)$/, "$1")
    }
    const m = s.match(/^(.*?)(>=|<=|>|<)([^<>=]+)$/)
    let r = m
      ? { ">": (a, b) => a > b, "<": (a, b) => a < b, ">=": (a, b) => a >= b, "<=": (a, b) => a <= b }[m[2]](
          +val(v, m[1]),
          +val(v, m[3]),
        )
      : !!val(v, s)
    return ng ? !r : r
  }
  return (v) => e.split("&&").every((s) => at(v, s))
}
function doStep(i) {
  vw = "a"
  const s = cur.steps[i]
  if (cur.st) {
    s[2](ss_)
    draw_()
    return
  }
  const c = cmd(s[1]),
    v = V_(c.v)
  if (!v) return UI.toast("Gerekli kap kaldırıldı. Deneyi baştan kur.", true)
  if (v.pt || items.some((b) => b.auto === v && b.left > 0)) return
  if (c.t === ">" && !V_(c.b)) return UI.toast("Gerekli kap kaldırıldı. Deneyi baştan kur.", true)
  sel = v
  switch (c.t) {
    case "+":
      autoPour(c.c, v, +(c.q - (v.log[c.c] || 0)).toFixed(3) || c.q)
      break
    case "@":
      heat(c.id, v)
      break
    case "#":
      if (!v.pr[c.id]) useTool(c.id, v)
      break
    case "!": {
      const N = cur.steps.slice(0, i).filter((q) => q[1] == s[1]).length,
        k = Math.max(1, Math.max(c.n, N + 1) - (v.us?.[c.id] || 0))
      for (let j = 0; j < k; j++) useTool(c.id, v)
      break
    }
    case ">":
      moveV(v, V_(c.b), 999)
      break
    case "&":
      setBur(v, c.c)
      break
    case "?":
      if (c.d == "open" && v.bur) {
        v.bur.open = true
        v.bur.auto = { condition: c.e, limit: s[2] }
      }
      if (c.d == "ceker" || c.d == "isikk") safe[c.d] = 1
      if (!c.d) setSp(20)
  }
  UI.dirty = 1
}
function setSp(x) {
  speed = x
  root.querySelectorAll("#sp button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.x == x))
}
// ---- panel ----
const thumb = (k, id) => `<canvas class="th" data-k="${k}" data-i="${id}" width="112" height="112"></canvas>`
const TC = {}
function thumbs() {
  root.querySelectorAll("canvas.th").forEach((e) => {
    const key = e.dataset.k + e.dataset.i,
      c = e.getContext("2d")
    if (e.dataset.ready) return
    e.dataset.ready = "true"
    if (!TC[key]) {
      const o = document.createElement("canvas")
      o.width = o.height = 112
      const g = o.getContext("2d")
      if (e.dataset.k == "b") bottle(g, e.dataset.i, 56, 104, 0.98)
      else if (e.dataset.k == "t") icon(g, e.dataset.i, 6, 6, 100)
      else
        withCtx(g, () => {
          const s = SH[e.dataset.i],
            R = Math.max(...s.p.map((p) => p[1]), s.foot || 0),
            sc = Math.min(94 / s.h, 92 / (2 * R))
          if (s.por || s.foamc) {
            const v = { ...mk(e.dataset.i, 0, ""), w: 0 }
            X.save()
            X.translate(56, 104)
            X.scale(sc, sc)
            const m = mk(e.dataset.i, 0, "")
            drawPor(m, s, 0, 0, 0, m.color(), m.solids())
            X.restore()
          } else {
            g.fillStyle = "#f5f8fa"
            g.beginPath()
            g.roundRect(0, 0, 112, 112, 14)
            g.fill()
            kap(e.dataset.i, 56, 102, 0.4, [90, 190, 235, 0.8], sc * 0.94)
          }
        })
      TC[key] = o
    }
    c.clearRect(0, 0, 112, 112)
    c.drawImage(TC[key], 0, 0)
  })
}

const gN = (g) => (g == 13 ? "İleri laboratuvar" : g + ". sınıf")
function malz(e) {
  const V = new Set(),
    C = new Map(),
    T = new Set()
  if (!e.st) {
    e.ku.split(",").forEach((k) => {
      const p = k.slice(k.indexOf(":") + 1).split("+")
      V.add(p[0])
      p.slice(1).forEach((q) => {
        const [c, m] = q.split(":")
        C.set(c, (C.get(c) || 0) + +m)
      })
    })
    // Ekleme komutları her kap için birikimli miktarı verir.
    const used = new Map()
    for (const s of e.steps) {
      const c = cmd(s[1])
      if (c.t == "+") {
        const key = c.v + ":" + c.c
        C.set(c.c, (C.get(c.c) || 0) + c.q - (used.get(key) || 0))
        used.set(key, c.q)
      } else if (c.t == "&") {
        C.set(c.c, 50)
        T.add("buret")
      } else if (c.t == "@" || c.t == "#" || c.t == "!") T.add(c.id)
      else if (c.d && c.d != "open") T.add(c.d)
    }
  }
  return { V: [...V], C: [...C], T: [...T] }
}
function bilgi() {
  const e = cur,
    b = BL[e.id] || [],
    m = malz(e),
    hz = new Map()
  for (const [c] of m.C) for (const h of hzOf(c)) if (HZT[h]) hz.set(h, [...(hz.get(h) || []), CH[c].f])
  return `<p class="am">${esc(e.am)}</p><h3>Ön bilgi</h3><p>${esc(b[0] || "")}</p>${e.st ? `<h3>Düzenek</h3><p>${esc(ST[e.st].n)}. Ayarları düzenek panelindeki düğme ve sürgülerle değiştir.</p>` : `<h3>Malzemeler</h3><div class="grid mz">${m.V.map((v) => `<div>${thumb("v", v)}<b>${SH[v].n}</b></div>`).join("")}${m.C.map(([c, q]) => `<div>${thumb("b", c)}<b>${esc(CH[c].n)}</b><span>${String(+(+q).toFixed(2)).replace(".", ",")} ${unit(CH[c])}</span></div>`).join("")}${m.T.map((t) => `<div>${thumb("t", t)}<b>${TL[t][0]}</b></div>`).join("")}</div>`}<h3>Güvenlik</h3><ul>${hz.size ? [...hz].map(([h, L]) => `<li><b>${esc(h[0].toLocaleUpperCase("tr") + h.slice(1))}</b> (${esc([...new Set(L)].slice(0, 4).join(", "))}): ${esc(HZT[h])}</li>`).join("") : ""}<li>Bu etkinlik yalnızca simülasyon içindir. Adımları gerçek malzemelerle uygulama.</li></ul>${b[1] ? `<h3>Günlük hayatta</h3><p>${esc(b[1])}</p>` : ""}<button class="b1 go" data-a="basla">Adımlara geç</button>`
}
function adimBilgi(s) {
  if (cur.st) return ""
  const c = cmd(s[1])
  let t = "",
    k = "",
    id = ""
  if (c.t == "+" || c.t == "&") {
    const q = CH[c.c]
    k = "b"
    id = c.c
    const m = q.met && METD[q.met],
      h = hzOf(c.c)
        .map((x) => HZT[x])
        .filter(Boolean)[0]
    t = `<b>${esc(q.n)} (${esc(q.f)})</b> ${esc(m ? m.t : ACK[c.c] || "")}${h ? ` <em>${esc(h)}</em>` : ""}`
  } else if (c.id || (c.d && c.d != "open")) {
    id = c.id || c.d
    k = "t"
    t = `<b>${TL[id][0]}</b> ${esc(TIP[id] || TL[id][2])}`
  } else if (c.t == ">") t = "Kabı sürükleyip ötekinin üstünde tutarak da boşaltabilirsin."
  else if (c.d == "open")
    t = "<b>Büret</b> Musluğu aç. Renk değişimine yaklaşınca musluğu kapatıp “1 damla” ile ilerle."
  else t = "Kaptaki değişimi izle. Beklemek istemezsen üstteki hız düğmesini kullan."
  return `<span class="ip">${id ? thumb(k, id) : ""}<span>${t}</span></span>`
}
function pDen() {
  if (cur) {
    const n = cur.steps.length,
      fin = step >= n,
      L = UI.logs[0]
    return `<h2>${esc(cur.ad)}</h2><p class="mut">${gN(cur.g)}, ${cur.th}${cur.kod ? " · KİM." + cur.kod : ""}</p><div class="chips sg" role="group" aria-label="Görünüm"><button data-a="vw" data-i="b" aria-pressed="${vw == "b"}">Ön bilgi</button><button data-a="vw" data-i="a" aria-pressed="${vw == "a"}">Adımlar ${Math.min(step, n)}/${n}</button></div>${vw == "b" ? bilgi() : `<ol class="st">${cur.steps.map((s, i) => `<li class="${i < step ? "ok" : i == step ? "now" : ""}"><span>${esc(s[0])}</span>${i == step ? `${adimBilgi(s)}<span class="row">${stepBtn(s)}<button class="b2" data-a="do" data-i="${i}">Benim için yap</button></span>` : ""}</li>`).join("")}</ol>${L ? `<section class="gz"><h3>Ne gözledin?</h3><p class="eq">${esc(L.eq)}</p><p>${esc(L.o)}</p></section>` : ""}${fin ? `<section class="res"><h3>Sonuç</h3><p>${esc(cur.so)}</p>${cur.dk ? `<p class="eq">${esc(cur.dk)}</p>` : ""}${BL[cur.id] ? `<h3>Açıklama</h3><p>${esc(BL[cur.id][0])}</p>` : ""}<h3>${esc(cur.q.s)}</h3>${cur.q.o.map((o, i) => `<button class="opt ${ans != null ? (i == cur.q.d ? "yes" : i == ans ? "no" : "") : ""}" data-a="ans" data-i="${i}">${esc(o)}</button>`).join("")}${ans != null ? `<p><b>${ans == cur.q.d ? "Doğru." : "Yanlış."}</b> ${esc(cur.q.ac)}</p><button class="b1" data-a="next">Sonraki deney</button>` : ""}</section>` : ""}`}<button class="b2" data-a="again">Deneyi baştan kur</button>`
  }

  return pOlc()
}
function stepBtn(s) {
  if (cur.st) return ""
  const c = cmd(s[1])
  const v = c.v
  return c.t == "+"
    ? `<button class="b1" data-a="bring" data-i="${c.c}" data-v="${v}" data-q="${c.q}">${esc(CH[c.c].n)} şişesini getir</button>`
    : c.t == "@" || c.t == "#" || c.t == "!"
      ? `<button class="b1" data-a="tool" data-i="${c.id}" data-v="${v}">${TL[c.id][0]}</button>`
      : c.t == "&"
        ? `<button class="b1" data-a="bur" data-i="${c.c}" data-v="${v}">Büreti kur</button>`
        : c.d && c.d != "open"
          ? `<button class="b1" data-a="tool" data-i="${c.d}">${TL[c.d][0]}</button>`
          : c.d == "open"
            ? `<button class="b1" data-a="tap">Musluğu aç / kapat</button>`
            : c.t == ">"
              ? `<button class="b1" data-a="do" data-i="${cur.steps.indexOf(s)}">Boşalt</button>`
              : ""
}
function ctl() {
  const T = ST[stat],
    s = ss_
  return `<div class="ctl">${T.ui.map((u) => (u[0] == "s" ? `<label for="c_${u[1]}"><span>${u[2]}</span><output id="o_${u[1]}">${fmt(s[u[1]], u)}</output><input id="c_${u[1]}" type="range" data-s="${u[1]}" min="${u[3]}" max="${u[4]}" step="${u[5]}" value="${s[u[1]]}"></label>` : u[0] == "c" ? `<div class="grp"><span>${u[2]}</span><div class="chips">${u[3].map((o) => `<button data-a="set" data-s="${u[1]}" data-i="${o[0]}" aria-pressed="${s[u[1]] == o[0]}">${o[1]}</button>`).join("")}</div></div>` : `<button class="b1" data-a="act" data-i="${u[1]}">${u[2]}</button>`)).join("")}</div>`
}
const fmt = (v, u) =>
  u[2].includes("log")
    ? "10^" + v + " = " + (10 ** v).toFixed(4).replace(/0+$/, "").replace(/\.$/, "").replace(".", ",") + " M"
    : String(+(+v).toFixed(2)).replace(".", ",") + " " + u[6]
function pKim() {
  const v = sel && vs().includes(sel) ? sel : null
  const L = q_
    ? [["Arama", Object.keys(CH).filter((k) => (CH[k].n + CH[k].f).toLocaleLowerCase("tr").includes(q_))]]
    : CAT
  return `<label class="sr" for="ara_d">Kimyasal ara</label><input id="ara_d" type="search" placeholder="Kimyasal ara: bakır, NaOH, asit…" value="${esc(q_)}"><p class="mut">${v ? `Seçili kap: <b>${v.name}</b> (${v.s.n}). Miktarı seçince içine dökülür; şişeyi tezgâha alıp kabın üstüne sürükleyerek de dökebilirsin.` : "Önce “Araçlar” sekmesinden bir kap koy."}</p>${L.map(
    ([n, I]) =>
      `<h3>${n}</h3><div class="grid">${I.map((id) => {
        const c = CH[id]
        return `<div class="ch${open_ == id ? " on" : ""}"><button data-a="open" data-i="${id}" aria-expanded="${open_ == id}">${thumb("b", id)}<b>${esc(c.n)}</b><span>${esc(c.f)}</span></button>${
          open_ == id
            ? `<p class="ck">${esc(c.met ? METD[c.met].t : ACK[id] || "")} ${hzOf(id)
                .map((h) => (HZT[h] ? `<em>${esc(HZT[h])}</em>` : ""))
                .join(
                  " ",
                )}</p>${c.met ? `<p class="ck">Yoğunluk ${N1(METD[c.met].d, 2)} g/cm³ · erime ${N1(METD[c.met].mp, 0)} °C</p>` : ""}<div class="chips">${c.u.map((q) => `<button data-a="dose" data-i="${id}" data-q="${q}" ${v ? "" : "disabled"}>${String(q).replace(".", ",")} ${unit(c)}</button>`).join("")}<button data-a="bottle" data-i="${id}">Tezgâha al</button>${c.t == "a" ? `<button data-a="burf" data-i="${id}" ${v ? "" : "disabled"}>Bürete doldur</button>` : ""}</div>`
            : ""
        }</div>`
      }).join("")}</div>`,
  ).join("")}`
}
function pAra() {
  const G = [
    ["Cam ve porselen kaplar", Object.keys(SH), "v"],
    ["Isıtma, soğutma ve tartma", Object.keys(TL).filter((k) => TL[k][1] == "h"), "t"],
    ["Kaba takılan araçlar", Object.keys(TL).filter((k) => TL[k][1] == "p"), "t"],
    ["El araçları ve testler", Object.keys(TL).filter((k) => TL[k][1] == "a"), "t"],
    ["Güvenlik ve ortam", Object.keys(TL).filter((k) => TL[k][1] == "s"), "t"],
  ]
  const v = sel && vs().includes(sel) ? sel : null
  return (
    `<p class="mut">${v ? `Araçlar seçili <b>${v.name}</b> kabında kullanılır. Başka bir kap için tezgâhta üstüne dokun.` : "Bir kaba dokunarak başla."}</p>` +
    G.map(
      ([n, I, k]) =>
        `<h3>${n}</h3><div class="grid">${I.map((id) => `<div class="ch"><button data-a="${k == "v" ? "addv" : "tool"}" data-i="${id}" ${k == "t" && (v?.pr[id] || safe[id] || (id == "buret" && v?.bur) || v?.on?.id == id) ? 'aria-pressed="true"' : ""}>${thumb(k, id)}<b>${k == "v" ? SH[id].n : TL[id][0]}</b>${k == "t" ? `<span>${TL[id][2]}</span>` : ""}</button></div>`).join("")}</div>`,
    ).join("")
  )
}
function pOlc() {
  const v = sel && vs().includes(sel) ? sel : null
  if (mode == "st") return '<h2>Ölçüm</h2><dl id="inf"></dl>'
  if (!v) return "<p>Ölçüm için tezgâhta bir kaba dokun.</p>"
  return `<h2>${v.name}: ${v.s.n}</h2><dl id="inf"></dl><canvas id="gr" width="700" height="330"></canvas><div class="chips">${[
    ["T", "Sıcaklık–zaman"],
    ["pH", "pH–zaman"],
    ["b", "Titrasyon eğrisi"],
    ["k", "Bağıl iletkenlik–zaman"],
  ]
    .map((a) => `<button data-a="gr" data-i="${a[0]}" aria-pressed="${grk == a[0]}">${a[1]}</button>`)
    .join("")}</div><h3>Kaptaki türler</h3><dl id="spc"></dl>`
}
let grk = "T"
function pNot() {
  return `<h2>Gözlem defteri</h2>${UI.logs.length ? UI.logs.map((l) => `<article><p class="eq">${l.n ? `<b>${l.n}</b> ` : ""}${esc(l.eq)}</p><p>${esc(l.o)}</p></article>`).join("") : "<p>Tepkime oldukça denklemi ve gözlemi buraya yazılır.</p>"}`
}

let previousStep, shelfKey
function draw_() {
  const active = document.activeElement
  const focus = active?.id
  const pos = active?.selectionStart
  const panel = $("#pan"),
    tools = $("#tools")
  const station = mode === "st"
  $("#mobile-tools").textContent = station ? "Düzenek" : "Malzemeler"
  $("#shelf-tabs").hidden = station
  $("#station-name").hidden = !station
  $("#guide-tab").hidden = !cur
  for (const b of root.querySelectorAll("[data-shelf],[data-panel]")) {
    b.setAttribute("aria-pressed", String(b.dataset.shelf === shelf || b.dataset.panel === tab))
  }
  const key = [
    shelf,
    q_,
    open_,
    sel?.name,
    sel?.shape,
    sel?.on?.id,
    !!sel?.bur,
    JSON.stringify(sel?.pr),
    JSON.stringify(safe),
  ].join("|")
  if (station) {
    $("#station-name").textContent = ST[stat].n
    const controls = ctl()
    if (tools.innerHTML !== controls) tools.innerHTML = controls
  } else if (key !== shelfKey) {
    const scroll = tools.scrollTop
    tools.innerHTML = shelf === "kim" ? pKim() : pAra()
    tools.scrollTop = scroll
  }
  shelfKey = key
  const scroll = panel.scrollTop
  panel.innerHTML = { den: pDen, olc: pOlc, not: pNot }[tab]()
  panel.scrollTop = scroll
  if (focus && active !== document.activeElement && root.querySelector("#" + CSS.escape(focus))) {
    const el = root.querySelector("#" + CSS.escape(focus))
    el.focus({ preventScroll: true })
    if (pos != null && el.type === "search") el.setSelectionRange(pos, pos)
  }
  thumbs()
  bar()
  info()
  UI.dirty = 0
  if (cur && previousStep !== step && tab === "den" && vw === "a" && panel.clientHeight < panel.scrollHeight) {
    const next = panel.querySelector(".now, .res")
    if (next && next.getBoundingClientRect().bottom > panel.getBoundingClientRect().bottom)
      panel.scrollTop += next.getBoundingClientRect().top - panel.getBoundingClientRect().top - 12
  }
  previousStep = step
}

function bar() {
  const v = sel && vs().includes(sel) ? sel : null,
    h = v?.on
  $("#bar").innerHTML =
    mode == "st"
      ? `<span>${ST[stat].n}</span>`
      : v
        ? `<b>${v.name}</b><button data-a="tool" data-i="baget">Karıştır</button>${h && ["bunsen", "ispirto", "isitici"].includes(h.id) ? `<button data-a="hot">${h.on ? "Isıyı kapat" : "Isıyı aç"}</button>` : ""}${h ? '<button data-a="off">Isıtıcıdan al</button>' : ""}${v.bur ? `<button data-a="tap" aria-pressed="${v.bur.open}">${v.bur.open ? "Musluğu kapat" : "Musluğu aç"}</button><button data-a="drop">1 damla</button>` : ""}<button data-a="pour">${v.shape == "ayir" ? "Musluğu aç" : "Boşalt"}</button><button data-a="mic" aria-pressed="${microOn}">Tanecikler</button><button data-a="del">Kaldır</button>`
        : "<span>Araçlar sekmesinden bir kap koy ya da tezgâhtaki bir kaba dokun.</span>"
}
function info() {
  const e = $("#inf")
  if (e) {
    const L =
      mode == "st"
        ? ST[stat].info(ss_)
        : sel
          ? [
              ["Hacim", N1(sel.vol()) + " mL"],
              ...(sel.bur ? [["Büretten eklenen", N1(sel.bur.used, 2) + " mL"]] : []),
              ...(sel.pr.ilet ? [["Lamba", sel.lamp > 0.01 ? "Yanıyor" : "Sönük"]] : []),
              ["Kütle", N1(sel.mass(), 2) + " g"],
              ["Sıcaklık", N1(sel.T) + " °C"],
              ["pH", sel.pH == null ? "—" : N1(clamp(sel.pH, 0, 14), 2)],
              ...Object.entries(sel.gas)
                .filter(([g, n]) => g != "H2Ob" && n > 1e-5)
                .map(([g, n]) => [
                  "Çıkan " +
                    ({
                      H2: "H₂",
                      O2: "O₂",
                      CO2: "CO₂",
                      NO2: "NO₂",
                      Cl2: "Cl₂",
                      SO2: "SO₂",
                      NH3: "NH₃",
                      I2: "I₂",
                      N2: "N₂",
                      C2H2: "C₂H₂",
                      C2H4: "C₂H₄",
                    }[g] || g),
                  N1(n * 24500 * 0.99, 0) + " mL",
                ]),
            ]
          : []
    const h = L.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")
    if (e.innerHTML != h) e.innerHTML = h
  }
  const s = $("#spc")
  if (s && sel) {
    const V = (sel.w > 0.5 ? sel.w : sel.vol()) / 1000
    s.innerHTML = Object.entries(sel.sp)
      .filter(([k, n]) => n > 1e-6)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 14)
      .map(
        ([k, n]) =>
          `<dt>${SP[k].f}</dt><dd>${SP[k].s ? N1(n * SP[k].M, 2) + " g" : SP[k].M ? N1((n * SP[k].M) / SP[k].d, 1) + " mL" : N1(n / V, n / V < 0.01 ? 5 : 3) + " M"}</dd>`,
      )
      .join("")
  }
  const g = $("#gr")
  if (g && sel) {
    const X0 = X
    const c = g.getContext("2d")
    c.clearRect(0, 0, 700, 330)
    const H = sel.hist,
      xi = grk == "b" ? 3 : 0,
      yi = { T: 1, pH: 2, b: 2, k: 4 }[grk],
      pts = H.filter((h) => h[yi] != null).map((h) => [
        h[xi],
        grk == "k" ? h[yi] * 100 : yi == 2 ? clamp(h[yi], 0, 14) : h[yi],
      ])
    const y1 = grk == "T" ? 110 : grk == "k" ? Math.max(10, ...pts.map((p) => p[1])) : 14,
      x1 = grk == "b" ? 50 : Math.max(30, ...pts.map((p) => p[0]))
    withCtx(c, () => {
      X.save()
      X.scale(1.6, 1.6)
      plot(0, 0, 437, 206, pts.length ? pts : [[0, 0]], {
        x1,
        y1,
        xl: grk == "b" ? "eklenen hacim (mL)" : "süre (s)",
        yl: { T: "°C", pH: "pH", b: "pH", k: "Bağıl iletkenlik" }[grk],
      })
      X.restore()
    })
  }
}
// ---- olaylar ----
const V0 = (e) => {
  const v = e.dataset.v && V_(e.dataset.v)
  if (v) sel = v
  return sel && vs().includes(sel) ? sel : null
}
function bringBottle(id, v, q) {
  items = items.filter((i) => !(i.k == "b" && !i.auto))
  const x = v ? clamp(v.x + (v.x > PX + W / 2 ? -120 : 120), PX + 40, PX + W - 40) : PX + W / 2
  items.push({ k: "b", id, x, y: BY, q, left: q })
  UI.toast("Şişeyi kabın üstüne sürükle ve tut.")
}
const ACT = {
  vw: (e) => {
    vw = e.dataset.i
    $("#pan").scrollTop = 0
  },
  basla: () => {
    vw = "a"
    $("#pan").scrollTop = 0
  },
  again: () => start(cur),
  do: (e) => doStep(+e.dataset.i),
  next: () => load(EX[(EX.indexOf(cur) + 1) % EX.length].id),
  ans: (e) => {
    if (ans == null) {
      ans = +e.dataset.i
      if (ans == cur.q.d) SND.ok()
    }
  },
  open: (e) => (open_ = open_ == e.dataset.i ? null : e.dataset.i),
  dose: (e) => {
    const v = V0(e)
    if (v) autoPour(e.dataset.i, v, +e.dataset.q)
  },
  bottle: (e) => bringBottle(e.dataset.i, V0(e), CH[e.dataset.i].u[1] ?? CH[e.dataset.i].u[0]),
  bring: (e) => {
    const v = V0(e)
    if (!v) return UI.toast("Deneyi baştan kur.", true)
    bringBottle(e.dataset.i, v, +(e.dataset.q - (v.log[e.dataset.i] || 0)).toFixed(3) || +e.dataset.q)
  },
  burf: (e) => {
    const v = V0(e)
    if (v) {
      setBur(v, e.dataset.i)
      tab = "olc"
      grk = "b"
      if (!v.pr.phm) v.pr.phm = true
    }
  },
  bur: (e) => {
    const v = V0(e)
    if (v) setBur(v, e.dataset.i)
  },
  addv: (e) => {
    if (mode == "st") return
    addV(e.dataset.i)
  },
  tool: (e) => {
    const id = e.dataset.i,
      k = TL[id][1],
      v = V0(e)
    if (mode == "st" && k != "s") {
      UI.toast("Bu araç bu düzenekte kullanılamaz.")
      return
    }
    if (k == "s") {
      safe[id] = !safe[id]
      UI.toast(TL[id][0] + (safe[id] ? " hazır." : " çıkarıldı."))
      return
    }
    if (k == "h") {
      if (v?.on?.id == id) unseat(v)
      else heat(id, v)
      return
    }
    if (!v) {
      UI.toast("Önce bir kap seç.")
      return
    }
    useTool(id, v)
  },
  hot: () => {
    sel.on.on = !sel.on.on
  },
  off: () => unseat(sel),
  tap: () => {
    if (!sel?.bur) sel = vs().find((v) => v.bur) || sel
    if (!sel?.bur) return
    sel.bur.open = !sel.bur.open
    sel.bur.auto = null
    sel.bur.rate = 1
  },
  drop: () => {
    const b = sel.bur
    if (b.used < 50) {
      addChem(sel, b.chem, 0.05)
      b.used += 0.05
      sel.dropT = time
      sel.dropC = chemCol(b.chem)
      sel.hist.push([sel.t, sel.T, sel.pH, b.used, ionS(sel)])
    }
  },
  pour: () => {
    const u = nextV(sel)
    if (u) moveV(sel, u, 999)
    else UI.toast("Boşaltmak için ikinci bir kap koy.")
  },
  mic: () => (microOn = !microOn),
  del: () => {
    unseat(sel)
    items = items.filter((i) => i != sel)
    sel = vs()[0] || null
  },
  gr: (e) => (grk = e.dataset.i),
  set: (e) => {
    ss_[e.dataset.s] = e.dataset.i
    ST[stat].ch?.(ss_, e.dataset.s)
  },
  act: (e) => {
    ST[stat].act?.(ss_, e.dataset.i)
  },
}

root.addEventListener("click", (ev) => {
  const e = ev.target.closest("button")
  if (!e || e.disabled) return
  if (e.dataset.shelf) {
    shelf = e.dataset.shelf
    q_ = ""
    open_ = null
    $("#tools").scrollTop = 0
  } else if (e.dataset.panel) {
    tab = e.dataset.panel
    $("#pan").scrollTop = 0
  } else if (e.dataset.a) {
    const old = tab
    ACT[e.dataset.a]?.(e)
    if (old !== tab) $("#pan").scrollTop = 0
  } else return
  draw_()
  if (e.dataset.a === "open") {
    const el = $(".ch.on")
    if (el) $("#tools").scrollTop += el.getBoundingClientRect().top - $("#tools").getBoundingClientRect().top - 4
  }
})

let adjusting = false
root.addEventListener("pointerdown", (e) => {
  adjusting = e.target.type === "range"
})
for (const event of ["pointerup", "pointercancel"])
  window.addEventListener(event, () => {
    adjusting = false
  })
root.addEventListener("input", (ev) => {
  const e = ev.target
  if (e.id == "ara_d") {
    q_ = e.value.toLocaleLowerCase("tr").trim()
    const v = e.value
    draw_()
    $("#ara_d").value = v
  } else if (e.dataset.s && ss_) {
    const u = ST[stat].ui.find((u) => u[1] == e.dataset.s)
    ss_[u[1]] = +e.value
    $("#o_" + u[1]).textContent = fmt(ss_[u[1]], u)
    if (stat == "mplas") ss_.tch = 1
    if (stat == "biyop") ST[stat].ch(ss_)
  }
})
$("#sp").addEventListener("click", (e) => {
  const b = e.target.closest("button")
  if (b) setSp(+b.dataset.x)
})
$("#snd").addEventListener("click", () => {
  SND.on = !SND.on
  if (SND.on) SND.ctx()?.resume()
  else SND.c?.suspend()
  $("#snd").textContent = SND.on ? "Ses açık" : "Ses kapalı"
})
// ---- sürükleme ----
const pt = (e) => {
  const r = cv.getBoundingClientRect()
  return [(e.clientX - r.left) / SC / Z, HH - (HH - (e.clientY - r.top) / SC) / Z]
}
function hit(x, y) {
  const wx = x + PX
  for (const i of [...items].reverse()) {
    if (i.k == "b" && !i.auto && Math.abs(wx - i.x) < 40 && y < i.y + 14 && y > i.y - 112) return i
  }
  let b = null
  for (const v of vs()) {
    const R = Math.max(...v.s.p.map((p) => p[1]), 24) + 10
    if (
      Math.abs(wx - v.x) < R &&
      y < v.y + 26 &&
      y > topY(v) - 30 &&
      (!b || Math.abs(wx - v.x) < Math.abs(wx - b.x))
    )
      b = v
  }
  if (b) return b
  return items.find((i) => i.k == "h" && Math.abs(wx - i.x) < 80 && y > BY - 120)
}
cv.addEventListener("pointerdown", (e) => {
  const [x, y] = pt(e)
  cv.setPointerCapture(e.pointerId)
  if (mode == "st") {
    ST[stat].tap?.(ss_, x, y)
    drag = { st: 1, x, y }
    draw_()
    return
  }
  const i = hit(x, y)
  if (!i) {
    drag = { pan: 1, x, px: PX }
    return
  }
  if (i.k == "v") {
    if ((held && sel != i) || (held && held.wait)) {
      sel = i
      useTool(held.id, i)
      draw_()
      return
    }
    if (held) held.wait = 1
    sel = i
    UI.dirty = 1
  }
  drag = { it: i, x, y, ox: i.x - x, oy: i.y - y, sx: i.x, sy: i.y, mv: 0 }
})
cv.addEventListener("pointermove", (e) => {
  if (!drag) return
  const [x, y] = pt(e)
  if (drag.st) {
    ST[stat].drag?.(ss_, x - drag.x, y - drag.y)
    drag.x = x
    drag.y = y
    return
  }
  if (drag.pan) {
    upan = true
    PX = clamp(drag.px - (x - drag.x), -100, Math.max(0, 1700 - W))
    return
  }
  if (Math.hypot(x - drag.x, y - drag.y) > 7) drag.mv = 1
  if (!drag.mv) return
  const i = drag.it
  if (i.k == "h") {
    i.x = x + drag.ox
    for (const v of vs()) if (v.on == i) v.x = i.x
    return
  }
  if (i.k == "v" && i.on) {
    const h = i.on
    if (Math.hypot(x - drag.x, y - drag.y) > 46) {
      i.on = null
      if (["bunsen", "ispirto", "isitici"].includes(h.id)) h.on = false
    } else return
  }
  i.x = x + drag.ox
  i.y = Math.min(BY, y + drag.oy)
})
const drop = () => {
  if (!drag) return
  const i = drag.it
  const d = drag
  drag = null
  if (!i || !d.mv) return
  i.tilt = 0
  if (i.k == "b") {
    i.y = BY
    if (i.left <= 0) items = items.filter((q) => q != i)
  } else if (i.k == "v") {
    const h = items.find((h) => h.k == "h" && Math.abs(h.x - i.x) < 70 && !vs().some((v) => v.on == h && v != i))
    i.y = BY
    if (h) {
      i.x = h.x
      seat(i, h)
      if (["bunsen", "ispirto", "isitici"].includes(h.id)) h.on = true
    } else {
      for (let k = 0; k < 20 && vs().some((v) => v != i && Math.abs(v.x - i.x) < 54); k++)
        i.x += i.x > d.sx ? 18 : -18
    }
    i.x = Math.max(40, i.x)
  }
  UI.dirty = 1
}
cv.addEventListener("pointerup", drop)
cv.addEventListener("pointercancel", drop)
function hoverPour(dt) {
  const i = drag?.it
  if (!i || !drag.mv || i.k == "h") return
  const v = vs()
    .filter((v) => v != i && Math.abs(v.x - i.x) < 95 && i.y < topY(v) + 70)
    .sort((a, b) => Math.abs(a.x - i.x) - Math.abs(b.x - i.x))[0]
  if (!v) {
    i.tilt = (i.tilt || 0) * 0.8
    return
  }
  const s = i.x >= v.x ? -1 : 1
  i.tilt = (i.tilt || 0) + (s * 1.75 - (i.tilt || 0)) * 0.2
  if (Math.abs(i.tilt) < 1.2) return
  if (i.k == "b") pourBottle(i, v, dt)
  else pourV(i, v, dt)
}
function pourV(a, b, dt) {
  const q = take(a, 38 * dt, a.shape == "ayir")
  if (a.vol() <= 0 && !q.w && !Object.keys(q.sp).some((k) => q.sp[k] > 1e-7)) return false
  const c = a.color().c
  put(b, q, c)
  ;(b.from ??= {})[a.name] = 1
  b.streamT = time + 0.09
  b.streamC = c
  return a.vol() > 0.3 && !(a.shape == "ayir" && a.w < 1)
}
function autos(dt) {
  for (const b of items.filter((i) => i.k == "b" && i.auto)) {
    const v = b.auto,
      tx = v.x + 34,
      ty = topY(v) - 28
    b.x += (tx - b.x) * 0.16
    b.y += (ty - b.y) * 0.16
    if (Math.hypot(tx - b.x, ty - b.y) < 14) {
      b.tilt = (b.tilt || 0) + (-1.8 - (b.tilt || 0)) * 0.2
      if (b.tilt < -1.3) pourBottle(b, v, dt)
    }
    if (b.left <= 0) {
      b.end = (b.end || 0) + dt
      if (b.end > 0.25) items = items.filter((i) => i != b)
    }
  }
  for (const v of vs())
    if (v.pt) {
      const p = v.pt,
        b = p.b
      p.o ??= [v.x, v.y, v.on]
      if (p.o[2] && v.on) v.on = null
      if (p.e) {
        v.tilt = (v.tilt || 0) * 0.8
        v.x += (p.o[0] - v.x) * 0.2
        v.y += (p.o[1] - v.y) * 0.2
        if (Math.abs(v.x - p.o[0]) < 1.5) {
          v.x = p.o[0]
          v.y = p.o[1]
          v.tilt = 0
          v.pt = null
          if (p.o[2]) v.on = p.o[2]
          UI.dirty = 1
        }
        continue
      }
      if (v.shape == "ayir") {
        b.x += (v.x - b.x) * 0.15
        if (Math.abs(b.x - v.x) < 3) {
          v.s.stand = 130
          if (!pourV(v, b, dt)) p.e = 1
        }
        continue
      }
      const s = b.x >= v.x ? 1 : -1
      p.s ??= s
      const tx = b.x - p.s * (v.s.r(1) + 30),
        ty = topY(b) - 10 + v.s.h * 0.35
      v.x += (tx - v.x) * 0.14
      v.y += (ty - v.y) * 0.14
      if (Math.hypot(tx - v.x, ty - v.y) < 14) {
        v.tilt = (v.tilt || 0) + (p.s * 1.75 - (v.tilt || 0)) * 0.12
        if (Math.abs(v.tilt) > 1.2 && !pourV(v, b, dt * 1.4)) p.e = 1
      }
    }
  for (const v of vs())
    if (v.bur?.open && v.bur.auto) {
      const { condition } = v.bur.auto
      const f = (FN[condition] ??= compile(condition))
      v.bur.rate = v.bur.used > 18.8 && v.bur.used < 20.6 ? 0.35 : 1.6
      if (f(v)) {
        v.bur.open = false
        v.bur.auto = null
        UI.dirty = 1
      }
    }
}
// ---- döngü ----
let ch_ = 0
function tick(dt) {
  time += dt
  if (mode == "st") {
    stepP(dt)
  } else {
    autos(dt)
    hoverPour(dt)
    let r = dt * speed
    while (r > 0) {
      const d = Math.min(0.12, r)
      sim(d)
      r -= d
    }
    fx(dt)
    stepP(dt)
  }
  if (cur && step < cur.steps.length) {
    let n = 0
    while (step < cur.steps.length && okStep(step) && n++ < 20) {
      step++
      vw = "a"
      UI.dirty = 1
      SND.ok()
      if (step == cur.steps.length) {
        root.dispatchEvent(new CustomEvent("completed", { detail: cur.id }))
        tab = "den"
      }
    }
  }
}
let last = 0
function frame(t) {
  if (last && t - last < 400 && running) kalite(t - last)
  const dt = clamp((t - last) / 1000 || 0.016, 0, 0.05)
  last = t
  tick(dt)
  camera(dt)
  const q = SC * DPR
  X.resetTransform()
  X.clearRect(0, 0, cv.width, cv.height)
  X.setTransform(q * Z, 0, 0, q * Z, 0, q * (HH - HH * Z))
  if (mode == "st") {
    ST[stat].draw(ss_, dt, W / 2)
    drawP(X, 0)
    drawP(X, 1)
  } else drawBench(dt)
  // Boya dokusu yalnız düzenek ve sıvıların üzerinde görünür.
  X.save()
  X.resetTransform()
  X.globalCompositeOperation = "source-atop"
  X.fillStyle = paper
  X.globalAlpha = 0.52
  X.fillRect(0, 0, cv.width, cv.height)
  X.restore()
  if (UI.dirty && !drag && !adjusting) draw_()
  if ((ch_ += dt) > 0.35) {
    ch_ = 0
    info()
    AMB.go()
  }
  if (running) animation = requestAnimationFrame(frame)
}
function size() {
  const r = cv.parentElement.getBoundingClientRect()
  if (!r.width || !r.height) return
  DPR = Math.min(KAL > 1 ? 1.25 : 2, Math.max(1.5, devicePixelRatio || 1))
  SC = r.height / HH
  W0 = r.width / SC
  W = W0 / Z
  cv.width = r.width * DPR
  cv.height = r.height * DPR
}

let animation,
  running = false
const observer = new ResizeObserver(size)
export function pause() {
  running = false
  cancelAnimationFrame(animation)
  observer.disconnect()
  SND.c?.suspend()
}
export function resume() {
  if (running) return
  running = true
  observer.observe(cv.parentElement)
  size()
  last = 0
  if (SND.on) SND.c?.resume()
  animation = requestAnimationFrame(frame)
}
export function load(id) {
  switchPanel("guide")
  const experiment = EX.find((e) => e.id === id)
  if (!experiment) throw new Error("Deney bulunamadı")
  resume()
  shelfKey = null
  $("#pan").scrollTop = 0
  start(experiment)
  root.dispatchEvent(new CustomEvent("lesson", { detail: id }))
}

function switchPanel(view) {
  root.dataset.view = view
  for (const button of root.querySelectorAll("[data-view]"))
    button.setAttribute("aria-pressed", String(button.dataset.view === view))
}
for (const button of root.querySelectorAll("[data-view]")) button.onclick = () => switchPanel(button.dataset.view)
