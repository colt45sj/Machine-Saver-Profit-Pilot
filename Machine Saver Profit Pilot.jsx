import { useState } from "react";

const LOGO_SRC = "data:image/jpeg;base64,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";

// ─── List prices (EST112) ───────────────────────────────────────────────────
const SENSOR_LIST        = 450;
const MAGNET_LIST        = 72;
const GATEWAY_LIST       = 1450;
const ANTENNA_LIST       = 412;
const CLOUD_3YR_PER_GW   = 2700;
const MULTIVIZ_3YR       = 240;
const SENSORS_PER_GW_DEFAULT = 25;

// ─── Installation (verified field estimate spreadsheet) ─────────────────────
const INSTALL_RATE           = 275;
const MS_INSTALL_HRS         = 0.40;
const COMPETITOR_INSTALL_HRS = 0.75;
const INSTALL_OVERHEAD_PCT   = 0.535;

// ─── Battery ─────────────────────────────────────────────────────────────────
const MS_BATTERY_YEARS         = 8;
const COMPETITOR_BATTERY_YEARS = 2;
const BATTERY_COST_PER_SWAP    = 45;

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmt  = (n) => n >= 1_000_000 ? `$${(n/1_000_000).toFixed(2)}M` : n >= 1_000 ? `$${(n/1_000).toFixed(1)}K` : `$${Math.round(n).toLocaleString()}`;
const fmtM = (n) => n >= 1_000_000 ? `$${(n/1_000_000).toFixed(2)}M` : n >= 1_000 ? `$${(n/1_000).toFixed(0)}K` : `$${Math.round(n)}`;
const pct  = (n) => `${Math.round(n)}%`;
const pctD = (n) => `${n.toFixed(1)}%`;

function calcNPV(cashFlows, r) {
  return cashFlows.reduce((s, cf, t) => s + cf / Math.pow(1 + r, t), 0);
}
function calcIRR(cashFlows) {
  if (cashFlows[0] >= 0) return null;
  let lo = -0.999, hi = 100;
  for (let i = 0; i < 120; i++) {
    const mid = (lo + hi) / 2;
    calcNPV(cashFlows, mid) > 0 ? (lo = mid) : (hi = mid);
  }
  const irr = (lo + hi) / 2;
  return irr > 99 ? null : irr;
}

const INDUSTRIES = ["Manufacturing","Oil & Gas","Mining","Utilities / Power Gen","Food & Beverage","Pulp & Paper","Chemical Processing","Water / Wastewater"];

const C = {
  navy:"#0a1f44",blue:"#1a5fb4",blueMid:"#2f80ed",blueLight:"#56a3f5",
  bluePale:"#dbeafe",blueGhost:"#eff6ff",
  green:"#16a34a",greenLight:"#22c55e",greenPale:"#dcfce7",
  amber:"#d97706",amberLight:"#fbbf24",amberPale:"#fef3c7",
  grey900:"#111827",grey700:"#374151",grey500:"#6b7280",grey300:"#d1d5db",grey100:"#f3f4f6",
  white:"#ffffff",slate:"#475569",slateLight:"#94a3b8",
};

// ─── Sub-components ──────────────────────────────────────────────────────────
const Slider = ({ label, min, max, step, value, onChange, unit="", description, accent=C.blueMid }) => {
  const ratio = ((value - min) / (max - min)) * 100;
  const display = unit==="$" ? `$${value.toLocaleString()}` : unit==="%" ? `${value}%` : `${value}${unit}`;
  return (
    <div style={{ marginBottom:"24px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:"4px" }}>
        <label style={{ fontSize:"12px", fontWeight:"600", color:C.grey700, letterSpacing:"0.04em", textTransform:"uppercase" }}>{label}</label>
        <span style={{ fontSize:"18px", fontWeight:"800", color:accent, fontFamily:"'DM Mono',monospace" }}>{display}</span>
      </div>
      {description && <p style={{ fontSize:"11px", color:C.grey500, marginBottom:"8px", lineHeight:"1.5" }}>{description}</p>}
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e)=>onChange(Number(e.target.value))}
        style={{ width:"100%", WebkitAppearance:"none", height:"5px", borderRadius:"3px", outline:"none", cursor:"pointer",
          background:`linear-gradient(to right,${accent} ${ratio}%,${C.grey300} ${ratio}%)` }}/>
    </div>
  );
};

const Callout = ({ icon, color=C.blueMid, bg=C.blueGhost, border=C.bluePale, children }) => (
  <div style={{ background:bg, border:`1px solid ${border}`, borderLeft:`4px solid ${color}`, borderRadius:"8px", padding:"14px 16px", marginBottom:"24px", display:"flex", gap:"12px" }}>
    <span style={{ fontSize:"18px", flexShrink:0, marginTop:"1px" }}>{icon}</span>
    <p style={{ fontSize:"12px", color:C.grey700, lineHeight:"1.7", margin:0 }}>{children}</p>
  </div>
);

const StatTile = ({ label, value, sub, color=C.blueMid, bg=C.blueGhost }) => (
  <div style={{ background:bg, border:`1px solid ${color}25`, borderRadius:"8px", padding:"12px 14px" }}>
    <div style={{ fontSize:"9px", fontWeight:"700", color:C.grey500, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"4px" }}>{label}</div>
    <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"16px", fontWeight:"800", color }}>{value}</div>
    {sub && <div style={{ fontSize:"10px", color:C.grey500, marginTop:"2px" }}>{sub}</div>}
  </div>
);

const CostRow = ({ label, value, sub, color=C.grey700 }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", paddingBottom:"10px", marginBottom:"10px", borderBottom:`1px solid ${C.grey100}` }}>
    <div>
      <div style={{ fontSize:"12px", fontWeight:"600", color }}>{label}</div>
      {sub && <div style={{ fontSize:"10px", color:C.grey500, marginTop:"2px" }}>{sub}</div>}
    </div>
    <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"14px", fontWeight:"700", color, whiteSpace:"nowrap", marginLeft:"12px" }}>{value}</div>
  </div>
);

// ─── Executive KPI Card ───────────────────────────────────────────────────────
const ExecKPI = ({ label, value, sub, color=C.navy, positive=null }) => (
  <div style={{ background:C.white, border:`1px solid ${C.grey300}`, borderTop:`3px solid ${color}`, borderRadius:"10px", padding:"20px 22px" }}>
    <div style={{ fontSize:"9px", fontWeight:"700", color:C.grey500, letterSpacing:"0.14em", textTransform:"uppercase", marginBottom:"8px" }}>{label}</div>
    <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"28px", fontWeight:"800", color, lineHeight:1 }}>{value}</div>
    {sub && <div style={{ fontSize:"11px", color:C.grey500, marginTop:"6px", lineHeight:"1.4" }}>{sub}</div>}
  </div>
);

export default function App() {
  // ── Inputs ──────────────────────────────────────────────────────────────────
  const [industry, setIndustry]                   = useState("Manufacturing");
  const [numMachines, setNumMachines]             = useState(20);
  const [hourlyProd, setHourlyProd]               = useState(5000);
  const [failures, setFailures]                   = useState(6);
  const [dtHours, setDtHours]                     = useState(18);
  const [dtReduction, setDtReduction]             = useState(70);
  const [repairsPerYr, setRepairsPerYr]           = useState(4);
  const [repairCost, setRepairCost]               = useState(15000);
  const [earlyDetect, setEarlyDetect]             = useState(25);
  const [maintBudget, setMaintBudget]             = useState(500000);
  const [cbmReduction, setCbmReduction]           = useState(30);
  const [energyBill, setEnergyBill]               = useState(300000);
  const [energySavings, setEnergysSavings]        = useState(8);
  const [sensorsPerMachine, setSensorsPerMachine] = useState(3);
  const [wiredPct, setWiredPct]                   = useState(20);
  const [sensorsPerGw, setSensorsPerGw]           = useState(SENSORS_PER_GW_DEFAULT);
  const [discountPct, setDiscountPct]             = useState(0);
  const [activeTab, setActiveTab]                 = useState("profile");
  const [execView, setExecView]                   = useState(false);
  const [wacc, setWacc]                           = useState(12); // %

  // ── Hardware ────────────────────────────────────────────────────────────────
  const totalSensors    = numMachines * sensorsPerMachine;
  const wirelessSensors = Math.round(totalSensors * (1 - wiredPct / 100));
  const wiredSensors    = totalSensors - wirelessSensors;
  const numGateways     = Math.ceil(totalSensors / sensorsPerGw);
  const sensorPrice     = SENSOR_LIST * (1 - discountPct / 100);
  const magnetPrice     = MAGNET_LIST * (1 - discountPct / 100);
  const gwHardwareTotal = numGateways * (GATEWAY_LIST + ANTENNA_LIST) * (1 - discountPct / 100);
  const gwPerSensor     = gwHardwareTotal / totalSensors;
  const hardwareCostPerSensor = sensorPrice + magnetPrice + gwPerSensor;
  const totalHardwareCost     = totalSensors * hardwareCostPerSensor;

  // ── Software ────────────────────────────────────────────────────────────────
  const cloudAnnualPerSensor    = (CLOUD_3YR_PER_GW / sensorsPerGw) / 3;
  const multivizAnnualPerSensor = MULTIVIZ_3YR / 3;
  const annualSoftwarePerSensor = cloudAnnualPerSensor + multivizAnnualPerSensor;
  const annualSoftwareCost      = totalSensors * annualSoftwarePerSensor;

  // ── Install ─────────────────────────────────────────────────────────────────
  const msInstallLaborPerSensor   = MS_INSTALL_HRS * INSTALL_RATE;
  const msInstallTotalPerSensor   = msInstallLaborPerSensor * (1 + INSTALL_OVERHEAD_PCT);
  const compInstallLaborPerSensor = COMPETITOR_INSTALL_HRS * INSTALL_RATE;
  const compInstallTotalPerSensor = compInstallLaborPerSensor * (1 + INSTALL_OVERHEAD_PCT);
  const totalInstallCost          = totalSensors * msInstallTotalPerSensor;
  const totalInstallSavings       = totalSensors * (compInstallTotalPerSensor - msInstallTotalPerSensor);

  // ── Battery ─────────────────────────────────────────────────────────────────
  const msSwaps5yr        = wirelessSensors * Math.floor(5 / MS_BATTERY_YEARS);
  const compSwaps5yr      = wirelessSensors * Math.floor(5 / COMPETITOR_BATTERY_YEARS);
  const batterySavings5yr = (compSwaps5yr - msSwaps5yr) * BATTERY_COST_PER_SWAP;
  const totalVsCompetitor5yr = totalInstallSavings + batterySavings5yr;

  // ── Value ───────────────────────────────────────────────────────────────────
  const downtimeValue    = numMachines * failures * dtHours * hourlyProd * (dtReduction / 100);
  const equipmentValue   = numMachines * repairsPerYr * repairCost * (earlyDetect / 100);
  const maintValue       = maintBudget * (cbmReduction / 100);
  const energyValue      = energyBill  * (energySavings / 100);
  const totalAnnualValue = downtimeValue + equipmentValue + maintValue + energyValue;
  const netAnnualValue   = totalAnnualValue - annualSoftwareCost;
  const upfrontCost      = totalHardwareCost + totalInstallCost;

  // ── Simple metrics ──────────────────────────────────────────────────────────
  const paybackMonths   = netAnnualValue > 0 ? upfrontCost / (netAnnualValue / 12) : Infinity;
  const threeYrTotalCost= upfrontCost + annualSoftwareCost * 3;
  const threeYrROI      = threeYrTotalCost > 0 ? ((totalAnnualValue * 3 - threeYrTotalCost) / threeYrTotalCost) * 100 : 0;

  // ── NPV / IRR ───────────────────────────────────────────────────────────────
  const r = wacc / 100;
  // Year 0: -(hardware + install), Year 1+: annualBenefit - annualSoftware
  // For battery: in year 5 for wireless sensors with 8yr battery → 0 swaps; competitor would swap at yr 2, yr 4
  const yearlyCashFlows = (mult=1) => {
    const benefit = netAnnualValue * mult;
    return [-upfrontCost, ...Array.from({length:10}, (_,i) => benefit)];
  };

  const baseCFs        = yearlyCashFlows(1);
  const conservCFs     = yearlyCashFlows(0.5);
  const optimisticCFs  = yearlyCashFlows(1.5);

  const npv5yr  = calcNPV(baseCFs.slice(0,6), r);
  const npv3yr  = calcNPV(baseCFs.slice(0,4), r);
  const npv10yr = calcNPV(baseCFs, r);
  const irr     = calcIRR(baseCFs.slice(0,6));

  // Scenario NPVs (5yr)
  const scenarioNPV = {
    conserv:    calcNPV(conservCFs.slice(0,6), r),
    base:       npv5yr,
    optimistic: calcNPV(optimisticCFs.slice(0,6), r),
  };
  const scenarioIRR = {
    conserv:    calcIRR(conservCFs.slice(0,6)),
    base:       irr,
    optimistic: calcIRR(optimisticCFs.slice(0,6)),
  };
  const scenarioPayback = {
    conserv:    netAnnualValue*0.5 > 0 ? upfrontCost/(netAnnualValue*0.5/12) : Infinity,
    base:       paybackMonths,
    optimistic: netAnnualValue*1.5 > 0 ? upfrontCost/(netAnnualValue*1.5/12) : Infinity,
  };
  const scenarioROI = {
    conserv:    threeYrTotalCost>0 ? ((totalAnnualValue*0.5*3-threeYrTotalCost)/threeYrTotalCost)*100:0,
    base:       threeYrROI,
    optimistic: threeYrTotalCost>0 ? ((totalAnnualValue*1.5*3-threeYrTotalCost)/threeYrTotalCost)*100:0,
  };

  // Year-by-year table (5 years)
  const yrData = Array.from({length:5}, (_, i) => {
    const yr = i + 1;
    const cumCash = -upfrontCost + netAnnualValue * yr;
    const discounted = netAnnualValue / Math.pow(1 + r, yr);
    const cumNPV = calcNPV(baseCFs.slice(0, yr + 2), r);
    return { yr, gross: totalAnnualValue, software: annualSoftwareCost, net: netAnnualValue, cumCash, discounted, cumNPV };
  });

  // NPV sensitivity table
  const sensRates = [0.06, 0.08, 0.10, 0.12, 0.15, 0.20, 0.25];

  // ── UI helpers ──────────────────────────────────────────────────────────────
  const tabs = [
    { id:"profile",label:"Profile",icon:"🏭" },
    { id:"downtime",label:"Downtime",icon:"⚡" },
    { id:"equipment",label:"Equipment",icon:"🔧" },
    { id:"maintenance",label:"Maintenance",icon:"📋" },
    { id:"energy",label:"Energy",icon:"⚙️" },
    { id:"deployment",label:"Deployment",icon:"📡" },
  ];
  const breakdown = [
    { label:"Downtime Reduction", value:downtimeValue,  color:C.blue,      icon:"⚡" },
    { label:"Equipment / Repair", value:equipmentValue, color:C.blueMid,   icon:"🔧" },
    { label:"Maintenance",        value:maintValue,     color:C.blueLight, icon:"📋" },
    { label:"Energy Efficiency",  value:energyValue,    color:C.green,     icon:"⚙️" },
  ];

  // ── Max bar scale for cash flow chart ───────────────────────────────────────
  const maxCumCash = Math.max(...yrData.map(d => Math.abs(d.cumCash)), upfrontCost);

  // ═══════════════════════════════════════════════════════════════════════════
  // EXECUTIVE VIEW
  // ═══════════════════════════════════════════════════════════════════════════
  if (execView) {
    return (
      <div style={{ minHeight:"100vh", background:C.grey100, fontFamily:"'DM Sans',sans-serif", color:C.grey900 }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,600;0,9..40,700;0,9..40,800&family=DM+Mono:wght@400;500;700&display=swap');
          *{box-sizing:border-box;margin:0;padding:0;}
          ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:${C.grey300};border-radius:4px}
          table{border-collapse:collapse;width:100%}
          th,td{padding:9px 12px;font-size:12px;text-align:right}
          th{font-weight:700;font-size:10px;letter-spacing:0.08em;text-transform:uppercase;color:${C.grey500};border-bottom:2px solid ${C.grey300}}
          td{border-bottom:1px solid ${C.grey100}}
          tr:last-child td{border-bottom:none;font-weight:800}
          td:first-child,th:first-child{text-align:left}
        `}</style>

        {/* Top bar */}
        <div style={{ background:C.navy, padding:"0 48px", height:"56px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:"16px" }}>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"18px", fontWeight:"800", color:C.blueLight, letterSpacing:"-0.01em" }}>Machine Saver's Profit Pilot</span>
            <div style={{ width:"1px", height:"24px", background:"rgba(255,255,255,0.15)" }}/>
            <span style={{ fontSize:"12px", fontWeight:"700", color:"rgba(255,255,255,0.6)", letterSpacing:"0.1em", textTransform:"uppercase" }}>Executive Financial Summary</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ fontSize:"11px", color:"rgba(255,255,255,0.4)", fontWeight:"600" }}>WACC / Discount Rate</span>
              <div style={{ display:"flex", alignItems:"center", background:"rgba(255,255,255,0.08)", borderRadius:"6px", border:"1px solid rgba(255,255,255,0.12)", padding:"4px 10px", gap:"6px" }}>
                <input type="range" min={4} max={25} step={1} value={wacc} onChange={e=>setWacc(Number(e.target.value))}
                  style={{ width:"80px", WebkitAppearance:"none", height:"4px", borderRadius:"2px", outline:"none", cursor:"pointer",
                    background:`linear-gradient(to right,${C.greenLight} ${((wacc-4)/21)*100}%,rgba(255,255,255,0.2) ${((wacc-4)/21)*100}%)` }}/>
                <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"14px", fontWeight:"700", color:C.greenLight, minWidth:"32px" }}>{wacc}%</span>
              </div>
            </div>
            <button onClick={()=>setExecView(false)} style={{ padding:"7px 16px", borderRadius:"6px", border:"1px solid rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.07)", color:C.white, fontSize:"11px", fontWeight:"700", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.06em" }}>
              ← CALCULATOR
            </button>
          </div>
        </div>

        <div style={{ maxWidth:"1140px", margin:"0 auto", padding:"36px 32px 64px" }}>

          {/* Context bar */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"28px" }}>
            <div>
              <h1 style={{ fontSize:"22px", fontWeight:"800", color:C.navy, marginBottom:"4px" }}>MachineSaver Predictive Monitoring — Investment Analysis</h1>
              <p style={{ fontSize:"13px", color:C.grey500 }}>{numMachines} machines · {totalSensors} sensors · {industry} · {Math.round(MS_INSTALL_HRS*60)} min install/point · WACC {wacc}%</p>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:"9px", fontWeight:"700", color:C.grey500, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"2px" }}>Total Investment</div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"24px", fontWeight:"800", color:C.navy }}>{fmt(upfrontCost)}</div>
              <div style={{ fontSize:"11px", color:C.grey500 }}>hardware + install (before software)</div>
            </div>
          </div>

          {/* ── Headline KPIs ── */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:"14px", marginBottom:"28px" }}>
            {[
              { label:"5-Year NPV",        value: npv5yr >= 0 ? fmt(npv5yr) : `-${fmt(Math.abs(npv5yr))}`, sub:`At ${wacc}% WACC`, color: npv5yr>=0?C.green:C.amber },
              { label:"IRR",               value: irr ? pctD(irr*100) : "N/A",                              sub:"5-year horizon",   color: irr&&irr>r?C.green:C.amber },
              { label:"Simple Payback",    value: paybackMonths<Infinity ? `${paybackMonths.toFixed(1)} mo` : "N/A", sub:`${paybackMonths<Infinity?paybackMonths<12?"< 1 year":"":""}`, color: paybackMonths<=18?C.green:C.amber },
              { label:"3-Year ROI",        value: pct(threeYrROI),                                           sub:"Net of all costs", color: threeYrROI>100?C.green:threeYrROI>0?C.blue:C.amber },
              { label:"Annual Net Value",  value: fmt(netAnnualValue),                                        sub:"After software",   color: C.blue },
              { label:"10-Year NPV",       value: npv10yr>=0 ? fmt(npv10yr) : `-${fmt(Math.abs(npv10yr))}`,  sub:`At ${wacc}% WACC`, color: npv10yr>=0?C.green:C.amber },
            ].map(k=>(
              <ExecKPI key={k.label} {...k}/>
            ))}
          </div>

          {/* ── Two-column: Cash Flow Chart + Scenario Table ── */}
          <div style={{ display:"grid", gridTemplateColumns:"1.1fr 0.9fr", gap:"20px", marginBottom:"20px" }}>

            {/* Cash flow waterfall bars */}
            <div style={{ background:C.white, border:`1px solid ${C.grey300}`, borderRadius:"12px", padding:"24px 26px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:"20px" }}>
                <div style={{ fontSize:"13px", fontWeight:"800", color:C.navy }}>Cumulative Cash Flow — 5 Years</div>
                <div style={{ fontSize:"10px", color:C.grey500 }}>Base scenario · {wacc}% WACC</div>
              </div>
              {/* Year 0 */}
              <div style={{ marginBottom:"12px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"5px" }}>
                  <span style={{ fontSize:"11px", fontWeight:"700", color:C.grey500, width:"48px" }}>Year 0</span>
                  <div style={{ flex:1, margin:"0 10px", height:"22px", background:C.grey100, borderRadius:"4px", overflow:"hidden", position:"relative" }}>
                    <div style={{ position:"absolute", right:0, height:"100%", width:`${(upfrontCost/maxCumCash)*100}%`, background:C.amber, borderRadius:"4px", opacity:0.85 }}/>
                  </div>
                  <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"12px", fontWeight:"700", color:C.amber, width:"80px", textAlign:"right" }}>-{fmt(upfrontCost)}</span>
                </div>
              </div>
              {yrData.map(d=>{
                const isPositive = d.cumCash >= 0;
                const barW = Math.min((Math.abs(d.cumCash)/maxCumCash)*100, 100);
                return (
                  <div key={d.yr} style={{ marginBottom:"10px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"5px" }}>
                      <span style={{ fontSize:"11px", fontWeight:"700", color:C.grey500, width:"48px" }}>Year {d.yr}</span>
                      <div style={{ flex:1, margin:"0 10px", height:"22px", background:C.grey100, borderRadius:"4px", overflow:"hidden", position:"relative" }}>
                        <div style={{ position:"absolute", left:isPositive?"0":"auto", right:isPositive?"auto":"0", height:"100%", width:`${barW}%`,
                          background:isPositive?`linear-gradient(90deg,${C.green},${C.greenLight})`:`${C.amber}cc`, borderRadius:"4px", transition:"width 0.4s ease" }}/>
                      </div>
                      <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"12px", fontWeight:"700", color:isPositive?C.green:C.amber, width:"80px", textAlign:"right" }}>
                        {isPositive?"":"-"}{fmt(Math.abs(d.cumCash))}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div style={{ marginTop:"16px", paddingTop:"14px", borderTop:`1px solid ${C.grey100}`, display:"flex", gap:"16px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"6px" }}><div style={{ width:"10px", height:"10px", borderRadius:"2px", background:C.green }}/><span style={{ fontSize:"10px", color:C.grey500 }}>Positive cum. cash</span></div>
                <div style={{ display:"flex", alignItems:"center", gap:"6px" }}><div style={{ width:"10px", height:"10px", borderRadius:"2px", background:C.amber }}/><span style={{ fontSize:"10px", color:C.grey500 }}>Negative / investment</span></div>
              </div>
            </div>

            {/* Scenario comparison */}
            <div style={{ background:C.white, border:`1px solid ${C.grey300}`, borderRadius:"12px", padding:"24px 26px" }}>
              <div style={{ fontSize:"13px", fontWeight:"800", color:C.navy, marginBottom:"6px" }}>Scenario Analysis</div>
              <p style={{ fontSize:"11px", color:C.grey500, marginBottom:"20px", lineHeight:"1.5" }}>Conservative assumes 50% of modeled benefit; Optimistic assumes 150%</p>
              {[
                { label:"Conservative", key:"conserv", mult:"50%",  color:C.amber,  bg:C.amberPale  },
                { label:"Base Case",    key:"base",    mult:"100%", color:C.blue,   bg:C.blueGhost  },
                { label:"Optimistic",   key:"optimistic", mult:"150%", color:C.green, bg:C.greenPale },
              ].map(s=>(
                <div key={s.key} style={{ background:s.bg, border:`1px solid ${s.color}20`, borderLeft:`3px solid ${s.color}`, borderRadius:"8px", padding:"14px 16px", marginBottom:"12px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
                    <span style={{ fontSize:"12px", fontWeight:"800", color:s.color }}>{s.label}</span>
                    <span style={{ fontSize:"10px", color:s.color, fontWeight:"700", background:`${s.color}15`, padding:"2px 8px", borderRadius:"4px" }}>{s.mult} of benefits</span>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" }}>
                    {[
                      { l:"5-yr NPV",  v: scenarioNPV[s.key]>=0?fmt(scenarioNPV[s.key]):`-${fmt(Math.abs(scenarioNPV[s.key]))}` },
                      { l:"IRR",       v: scenarioIRR[s.key] ? pctD(scenarioIRR[s.key]*100) : "N/A" },
                      { l:"Payback",   v: scenarioPayback[s.key]<Infinity ? `${scenarioPayback[s.key].toFixed(1)} mo` : "N/A" },
                      { l:"3-yr ROI",  v: pct(scenarioROI[s.key]) },
                    ].map(m=>(
                      <div key={m.l}>
                        <div style={{ fontSize:"9px", fontWeight:"700", color:s.color, letterSpacing:"0.1em", textTransform:"uppercase", opacity:0.7 }}>{m.l}</div>
                        <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"15px", fontWeight:"800", color:s.color }}>{m.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Year-by-Year Cash Flow Table ── */}
          <div style={{ background:C.white, border:`1px solid ${C.grey300}`, borderRadius:"12px", padding:"24px 26px", marginBottom:"20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:"18px" }}>
              <div style={{ fontSize:"13px", fontWeight:"800", color:C.navy }}>Year-by-Year Cash Flow Detail</div>
              <div style={{ fontSize:"10px", color:C.grey500 }}>Discount rate: {wacc}% | Costs based on MachineSaver list prices (EST112)</div>
            </div>
            <table>
              <thead>
                <tr>
                  <th style={{ width:"70px" }}>Year</th>
                  <th>Gross Value</th>
                  <th>Software Cost</th>
                  <th>Net Cash Flow</th>
                  <th>Cumulative Cash</th>
                  <th>Discounted CF</th>
                  <th>Cumulative NPV</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight:"700", color:C.grey700 }}>0 (invest)</td>
                  <td style={{ color:C.grey500 }}>—</td>
                  <td style={{ color:C.grey500 }}>—</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", fontWeight:"700", color:C.amber }}>-{fmt(upfrontCost)}</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", fontWeight:"700", color:C.amber }}>-{fmt(upfrontCost)}</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", color:C.amber }}>-{fmt(upfrontCost)}</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", color:C.amber }}>-{fmt(upfrontCost)}</td>
                </tr>
                {yrData.map(d=>(
                  <tr key={d.yr}>
                    <td style={{ fontWeight:"700", color:C.grey700 }}>{d.yr}</td>
                    <td style={{ fontFamily:"'DM Mono',monospace", color:C.blue }}>{fmt(d.gross)}</td>
                    <td style={{ fontFamily:"'DM Mono',monospace", color:C.grey500 }}>-{fmt(d.software)}</td>
                    <td style={{ fontFamily:"'DM Mono',monospace", color:d.net>=0?C.green:C.amber }}>{d.net>=0?fmt(d.net):`-${fmt(Math.abs(d.net))}`}</td>
                    <td style={{ fontFamily:"'DM Mono',monospace", fontWeight:"700", color:d.cumCash>=0?C.green:C.amber }}>{d.cumCash>=0?fmt(d.cumCash):`-${fmt(Math.abs(d.cumCash))}`}</td>
                    <td style={{ fontFamily:"'DM Mono',monospace", color:C.grey700 }}>{fmt(d.discounted)}</td>
                    <td style={{ fontFamily:"'DM Mono',monospace", fontWeight:"700", color:d.cumNPV>=0?C.green:C.amber }}>{d.cumNPV>=0?fmt(d.cumNPV):`-${fmt(Math.abs(d.cumNPV))}`}</td>
                  </tr>
                ))}
                <tr style={{ background:C.grey100 }}>
                  <td style={{ color:C.navy }}>5-yr Total</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", color:C.blue }}>{fmt(totalAnnualValue*5)}</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", color:C.grey500 }}>-{fmt(annualSoftwareCost*5)}</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", color:C.green }}>{fmt(netAnnualValue*5-upfrontCost)}</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", color:C.green }}>{fmt(netAnnualValue*5-upfrontCost)}</td>
                  <td style={{ color:C.grey500 }}>—</td>
                  <td style={{ fontFamily:"'DM Mono',monospace", color:npv5yr>=0?C.green:C.amber }}>{npv5yr>=0?fmt(npv5yr):`-${fmt(Math.abs(npv5yr))}`}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ── Two-column bottom: NPV Sensitivity + Investment Breakdown ── */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px", marginBottom:"20px" }}>

            {/* NPV sensitivity */}
            <div style={{ background:C.white, border:`1px solid ${C.grey300}`, borderRadius:"12px", padding:"24px 26px" }}>
              <div style={{ fontSize:"13px", fontWeight:"800", color:C.navy, marginBottom:"6px" }}>NPV Sensitivity to Discount Rate</div>
              <p style={{ fontSize:"11px", color:C.grey500, marginBottom:"18px" }}>5-year NPV across cost-of-capital assumptions</p>
              <table>
                <thead>
                  <tr>
                    <th>Discount Rate</th>
                    <th>5-yr NPV</th>
                    <th>3-yr NPV</th>
                    <th>Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {sensRates.map(rate=>{
                    const n5 = calcNPV(baseCFs.slice(0,6), rate);
                    const n3 = calcNPV(baseCFs.slice(0,4), rate);
                    const isSelected = Math.round(rate*100) === wacc;
                    return (
                      <tr key={rate} style={{ background: isSelected ? C.blueGhost : "transparent" }}>
                        <td style={{ fontWeight: isSelected?"800":"600", color: isSelected?C.blue:C.grey700 }}>
                          {pctD(rate*100)} {isSelected?"← selected":""}
                        </td>
                        <td style={{ fontFamily:"'DM Mono',monospace", color:n5>=0?C.green:C.amber }}>{n5>=0?fmt(n5):`-${fmt(Math.abs(n5))}`}</td>
                        <td style={{ fontFamily:"'DM Mono',monospace", color:n3>=0?C.green:C.amber }}>{n3>=0?fmt(n3):`-${fmt(Math.abs(n3))}`}</td>
                        <td style={{ fontWeight:"700", color:n5>=0?C.green:C.amber, fontSize:"11px" }}>{n5>=0?"✓ Invest":"✗ Review"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Investment + value breakdown */}
            <div style={{ background:C.white, border:`1px solid ${C.grey300}`, borderRadius:"12px", padding:"24px 26px" }}>
              <div style={{ fontSize:"13px", fontWeight:"800", color:C.navy, marginBottom:"18px" }}>Investment & Value Breakdown</div>
              <div style={{ marginBottom:"18px" }}>
                <div style={{ fontSize:"10px", fontWeight:"700", color:C.grey500, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"10px" }}>One-Time Investment</div>
                {[
                  { label:"Hardware (sensors + magnets + gateways)", value:fmt(totalHardwareCost), pct: (totalHardwareCost/upfrontCost*100), color:C.blue },
                  { label:`Installation (${Math.round(MS_INSTALL_HRS*60)} min/sensor @ $275/hr + overhead)`, value:fmt(Math.round(totalInstallCost)), pct:(totalInstallCost/upfrontCost*100), color:C.blueMid },
                ].map(r=>(
                  <div key={r.label} style={{ marginBottom:"10px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"4px" }}>
                      <span style={{ fontSize:"12px", color:C.grey700 }}>{r.label}</span>
                      <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"13px", fontWeight:"700", color:r.color }}>{r.value}</span>
                    </div>
                    <div style={{ height:"4px", background:C.grey100, borderRadius:"2px" }}>
                      <div style={{ height:"100%", width:`${r.pct}%`, background:r.color, borderRadius:"2px" }}/>
                    </div>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", paddingTop:"10px", borderTop:`1px solid ${C.grey100}`, marginTop:"4px" }}>
                  <span style={{ fontSize:"12px", fontWeight:"800", color:C.navy }}>Total Upfront</span>
                  <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"15px", fontWeight:"800", color:C.navy }}>{fmt(upfrontCost)}</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize:"10px", fontWeight:"700", color:C.grey500, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"10px" }}>Annual Value Drivers</div>
                {[
                  { label:"Downtime reduction",  value:downtimeValue,  color:C.blue },
                  { label:"Equipment / repairs",  value:equipmentValue, color:C.blueMid },
                  { label:"Maintenance savings",  value:maintValue,     color:C.blueLight },
                  { label:"Energy efficiency",    value:energyValue,    color:C.green },
                ].map(r=>(
                  <div key={r.label} style={{ marginBottom:"8px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"3px" }}>
                      <span style={{ fontSize:"12px", color:C.grey700 }}>{r.label}</span>
                      <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"13px", fontWeight:"700", color:r.color }}>{fmt(r.value)}</span>
                    </div>
                    <div style={{ height:"4px", background:C.grey100, borderRadius:"2px" }}>
                      <div style={{ height:"100%", width:`${totalAnnualValue>0?(r.value/totalAnnualValue)*100:0}%`, background:r.color, borderRadius:"2px" }}/>
                    </div>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", paddingTop:"10px", borderTop:`1px solid ${C.grey100}`, marginTop:"4px" }}>
                  <span style={{ fontSize:"12px", fontWeight:"800", color:C.navy }}>Annual Software</span>
                  <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"13px", fontWeight:"700", color:C.grey500 }}>-{fmt(annualSoftwareCost)}/yr</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", paddingTop:"8px" }}>
                  <span style={{ fontSize:"13px", fontWeight:"800", color:C.navy }}>Net Annual Value</span>
                  <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"16px", fontWeight:"800", color:C.green }}>{fmt(netAnnualValue)}/yr</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer disclaimer */}
          <div style={{ fontSize:"10px", color:C.grey500, lineHeight:"1.7", textAlign:"center", paddingTop:"8px" }}>
            Analysis based on MachineSaver list prices (EST112). Installation: $275/hr · {Math.round(MS_INSTALL_HRS*60)} min/sensor · verified field estimate. NPV and IRR use discounted cash flow methodology. Competitor assumes {Math.round(COMPETITOR_INSTALL_HRS*60)} min/sensor install + {COMPETITOR_BATTERY_YEARS}-yr battery vs. MachineSaver {MS_BATTERY_YEARS}-yr battery. Results are projections based on inputs provided and do not constitute a guarantee of financial outcome.
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // STANDARD VIEW
  // ═══════════════════════════════════════════════════════════════════════════
  return (
    <div style={{ minHeight:"100vh", background:C.grey100, fontFamily:"'DM Sans',sans-serif", color:C.grey900, display:"grid", gridTemplateColumns:"1fr 380px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,600;0,9..40,700;0,9..40,800&family=DM+Mono:wght@400;500;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        input[type=range]{-webkit-appearance:none;}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:${C.blueMid};cursor:pointer;box-shadow:0 0 0 4px ${C.bluePale};border:2px solid ${C.white}}
        input[type=range]::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:${C.blueMid};cursor:pointer;border:2px solid ${C.white};box-shadow:0 0 0 4px ${C.bluePale}}
        select{-webkit-appearance:none;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231a5fb4' d='M6 8L1 3h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:${C.grey100}} ::-webkit-scrollbar-thumb{background:${C.grey300};border-radius:4px}
        .tab-btn{transition:all 0.15s}
        .tab-btn:hover{background:${C.bluePale}!important;color:${C.blue}!important;border-color:${C.blueLight}!important}
        .kpi-card{transition:transform 0.15s,box-shadow 0.15s}
        .kpi-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(26,95,180,0.12)!important}
        .exec-btn:hover{background:${C.greenPale}!important;border-color:${C.green}!important}
      `}</style>

      {/* LEFT PANEL */}
      <div style={{ background:C.white, padding:"32px 44px", overflowY:"auto", borderRight:`1px solid ${C.grey300}` }}>

        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"28px", paddingBottom:"24px", borderBottom:`1px solid ${C.grey300}` }}>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"22px", fontWeight:"800", color:C.blue, letterSpacing:"-0.01em" }}>Machine Saver's Profit Pilot</span>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:"9px", fontWeight:"700", color:C.slateLight, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"3px" }}>vs. Competitor (5yr)</div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"22px", fontWeight:"800", color:C.green }}>{fmt(totalVsCompetitor5yr)}</div>
            <div style={{ fontSize:"10px", color:C.slateLight }}>MachineSaver advantage</div>
          </div>
        </div>

        {/* Differentiator Pillars */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"12px", marginBottom:"28px" }}>
          {[
            { icon:"📡", title:"Extended Line of Sight", detail:`${Math.round((1-MS_INSTALL_HRS/COMPETITOR_INSTALL_HRS)*100)}% lower install cost vs. standard`, color:C.blueMid, bg:C.blueGhost, border:C.bluePale, badge:"INSTALL ↓47%" },
            { icon:"🔋", title:"4× Battery Life", detail:`${MS_BATTERY_YEARS} yrs vs ~${COMPETITOR_BATTERY_YEARS} yr industry avg`, color:C.green, bg:C.greenPale, border:"#bbf7d0", badge:"LOWEST TCO" },
            { icon:"🔌", title:"Wired + Wireless", detail:"One platform — continuous & interval data", color:C.navy, bg:"#e8edf5", border:"#c7d4e8", badge:"ANY SETUP" },
          ].map(d=>(
            <div key={d.title} style={{ background:d.bg, border:`1px solid ${d.border}`, borderTop:`3px solid ${d.color}`, borderRadius:"10px", padding:"14px 14px 12px" }}>
              <div style={{ fontSize:"20px", marginBottom:"8px" }}>{d.icon}</div>
              <div style={{ fontSize:"11px", fontWeight:"800", color:d.color, marginBottom:"5px", lineHeight:"1.2" }}>{d.title}</div>
              <div style={{ fontSize:"10px", color:C.grey500, lineHeight:"1.5", marginBottom:"8px" }}>{d.detail}</div>
              <span style={{ display:"inline-block", fontSize:"8px", fontWeight:"800", letterSpacing:"0.1em", color:d.color, background:`${d.color}15`, border:`1px solid ${d.color}30`, borderRadius:"4px", padding:"2px 7px" }}>{d.badge}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:"6px", marginBottom:"28px", flexWrap:"wrap" }}>
          {tabs.map(t=>(
            <button key={t.id} className="tab-btn" onClick={()=>setActiveTab(t.id)} style={{
              display:"flex", alignItems:"center", gap:"5px", padding:"8px 14px", borderRadius:"8px", border:"1.5px solid",
              borderColor:activeTab===t.id?C.blueMid:C.grey300,
              background:activeTab===t.id?C.bluePale:C.white,
              color:activeTab===t.id?C.blue:C.grey500,
              fontSize:"11px", fontFamily:"'DM Sans',sans-serif", fontWeight:"700", cursor:"pointer", letterSpacing:"0.04em", textTransform:"uppercase",
            }}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        {activeTab==="profile" && (
          <div>
            <div style={{ marginBottom:"24px" }}>
              <label style={{ fontSize:"11px", fontWeight:"700", color:C.grey700, display:"block", marginBottom:"8px", letterSpacing:"0.06em", textTransform:"uppercase" }}>Industry</label>
              <select value={industry} onChange={e=>setIndustry(e.target.value)} style={{ width:"100%", background:C.white, border:`1.5px solid ${C.grey300}`, borderRadius:"8px", color:C.grey900, padding:"12px 16px", fontSize:"14px", fontFamily:"'DM Sans',sans-serif", cursor:"pointer" }}>
                {INDUSTRIES.map(i=><option key={i}>{i}</option>)}
              </select>
            </div>
            <Slider label="Monitored Machines" min={1} max={200} step={1} value={numMachines} onChange={setNumMachines} unit=" machines" description="Total critical rotating assets to be monitored with MachineSaver sensors"/>
            <Slider label="Hourly Production Value" min={500} max={50000} step={500} value={hourlyProd} onChange={setHourlyProd} unit="$" description="Revenue or throughput value generated per production hour"/>
          </div>
        )}
        {activeTab==="downtime" && (
          <div>
            <Callout icon="⚡" color={C.blue} bg={C.blueGhost} border={C.bluePale}>
              MachineSaver sensors detect imbalance, misalignment, and bearing faults <strong style={{ color:C.blue }}>2–8 weeks before failure</strong> — converting costly emergency shutdowns into scheduled, low-impact repairs.
            </Callout>
            <Slider label="Unplanned Failures / Year (per machine)" min={1} max={24} step={1} value={failures} onChange={setFailures} unit=" events"/>
            <Slider label="Average Downtime per Event" min={2} max={120} step={1} value={dtHours} onChange={setDtHours} unit=" hrs"/>
            <Slider label="Expected Downtime Reduction" min={30} max={90} step={5} value={dtReduction} onChange={setDtReduction} unit="%" description="Industry average with continuous vibration monitoring: 60–75%"/>
            <div style={{ background:C.blueGhost, border:`1px solid ${C.bluePale}`, borderRadius:"10px", padding:"18px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:"11px", fontWeight:"700", color:C.slateLight, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"4px" }}>Annual Hours Saved</div>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"36px", fontWeight:"800", color:C.blue }}>{Math.round(numMachines*failures*dtHours*(dtReduction/100)).toLocaleString()} hrs</div>
              </div>
              <div style={{ fontSize:"40px", opacity:0.15 }}>⚡</div>
            </div>
          </div>
        )}
        {activeTab==="equipment" && (
          <div>
            <Callout icon="🔧" color={C.navy} bg="#e8edf5" border="#c7d4e8">
              Running to failure causes cascade damage. MachineSaver wired sensors on high-value assets provide continuous data so faults never slip between wireless sampling windows.
            </Callout>
            <Slider label="Major Repair Events / Year (per machine)" min={1} max={12} step={1} value={repairsPerYr} onChange={setRepairsPerYr} unit=" events"/>
            <Slider label="Average Repair / Rebuild Cost" min={2000} max={150000} step={1000} value={repairCost} onChange={setRepairCost} unit="$"/>
            <Slider label="Repair Cost Reduction via Early Detection" min={10} max={60} step={5} value={earlyDetect} onChange={setEarlyDetect} unit="%" description="Catching faults early = smaller fixes. Benchmark: 20–35%."/>
          </div>
        )}
        {activeTab==="maintenance" && (
          <div>
            <Callout icon="📋" color={C.blueMid} bg={C.blueGhost} border={C.bluePale}>
              MachineSaver's <strong style={{ color:C.blueMid }}>8-year battery life</strong> reduces sensor upkeep overhead. MultiViz AI delivers automated alarms, machine behavior insights, and vibration reports.
            </Callout>
            <Slider label="Annual Maintenance Budget (labor + parts)" min={50000} max={5000000} step={25000} value={maintBudget} onChange={setMaintBudget} unit="$"/>
            <Slider label="Condition-Based Maintenance Savings" min={10} max={50} step={5} value={cbmReduction} onChange={setCbmReduction} unit="%" description="CBM benchmark: 25–35% reduction vs. calendar-based PM programs"/>
          </div>
        )}
        {activeTab==="energy" && (
          <div>
            <Callout icon="⚙️" color={C.green} bg={C.greenPale} border="#bbf7d0">
              Misalignment and imbalance can increase motor energy draw by <strong style={{ color:C.green }}>5–15%</strong>. MachineSaver wired sensors on high-draw motors catch efficiency drift in real time.
            </Callout>
            <Slider label="Annual Energy / Electricity Bill" min={25000} max={5000000} step={25000} value={energyBill} onChange={setEnergyBill} unit="$"/>
            <Slider label="Expected Energy Savings" min={2} max={20} step={1} value={energySavings} onChange={setEnergysSavings} unit="%" description="Typically 5–10% in rotating equipment-heavy facilities" accent={C.green}/>
          </div>
        )}
        {activeTab==="deployment" && (
          <div>
            <Callout icon="💡" color={C.navy} bg="#e8edf5" border="#c7d4e8">
              Costs based on <strong>MachineSaver list prices</strong> (EST112). Installation: <strong>$275/hr · {Math.round(MS_INSTALL_HRS*60)} min/sensor</strong> — verified from field estimate sheet including integration assistance, facility walkthrough, and travel overhead.
            </Callout>
            <Slider label="Sensors per Machine" min={1} max={8} step={1} value={sensorsPerMachine} onChange={setSensorsPerMachine} unit=" sensors" description="Typical: 2–4 per pump/motor · 4–6 for gearboxes or large fans"/>
            <Slider label="% of Points — Wired (Continuous Stream)" min={0} max={100} step={5} value={wiredPct} onChange={setWiredPct} unit="%"
              description={`${wiredSensors} wired (continuous) · ${wirelessSensors} wireless (interval) · ${numGateways} MachineGate gateways`} accent={C.navy}/>
            <Slider label="Sensors per Gateway" min={10} max={50} step={5} value={sensorsPerGw} onChange={setSensorsPerGw} unit=" sensors"
              description={`${numGateways} gateways × ($${GATEWAY_LIST.toLocaleString()} + $${ANTENNA_LIST} antenna) = ${fmt(numGateways*(GATEWAY_LIST+ANTENNA_LIST))} infrastructure`}/>
            <Slider label="Volume Discount off List Price" min={0} max={35} step={5} value={discountPct} onChange={setDiscountPct} unit="%"
              description={`Sensor: ${fmt(sensorPrice)} · Magnet: ${fmt(magnetPrice)} · Gateway infra/sensor: ${fmt(Math.round(gwPerSensor))}`}/>
            <div style={{ background:C.blueGhost, border:`1px solid ${C.bluePale}`, borderRadius:"10px", padding:"18px 20px", marginBottom:"20px" }}>
              <div style={{ fontSize:"10px", fontWeight:"800", color:C.blue, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"14px" }}>Cost Breakdown per Sensor (list prices)</div>
              <CostRow label="AirVibe Sensor (list $450)" value={fmt(sensorPrice)} sub={discountPct>0?`${discountPct}% discount applied`:undefined}/>
              <CostRow label="Magnet Assembly (list $72)" value={fmt(magnetPrice)} sub="1 per sensor (50/50 square + round)"/>
              <CostRow label="Gateway + Antenna (allocated)" value={fmt(Math.round(gwPerSensor))} sub={`$${GATEWAY_LIST.toLocaleString()} + $${ANTENNA_LIST} ÷ ${sensorsPerGw} sensors`}/>
              <CostRow label="Installation Labor" value={fmt(Math.round(msInstallLaborPerSensor))} sub={`${Math.round(MS_INSTALL_HRS*60)} min @ $${INSTALL_RATE}/hr (verified: 16hrs/40 sensors)`} color={C.blue}/>
              <CostRow label="Install Overhead (travel, integration)" value={fmt(Math.round(msInstallTotalPerSensor-msInstallLaborPerSensor))} sub="Standby/travel, integration, facility walkthrough" color={C.blue}/>
              <div style={{ display:"flex", justifyContent:"space-between", paddingTop:"10px" }}>
                <div style={{ fontSize:"13px", fontWeight:"800", color:C.navy }}>Total per Sensor (one-time)</div>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"16px", fontWeight:"800", color:C.navy }}>{fmt(Math.round(hardwareCostPerSensor+msInstallTotalPerSensor))}</div>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginTop:"8px", paddingTop:"8px", borderTop:`1px solid ${C.bluePale}` }}>
                <div style={{ fontSize:"12px", fontWeight:"700", color:C.green }}>Annual Software (cloud + MultiViz AI)</div>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"14px", fontWeight:"700", color:C.green }}>{fmt(Math.round(annualSoftwarePerSensor))}/yr</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px" }}>
              <StatTile label="🔌 Wired" value={`${wiredSensors} sensors`} sub="Continuous streaming" color={C.navy} bg="#e8edf5"/>
              <StatTile label="📡 Wireless" value={`${wirelessSensors} sensors`} sub="Interval, fast deploy" color={C.blueMid} bg={C.blueGhost}/>
              <StatTile label="Total Hardware" value={fmt(totalHardwareCost)} sub="Sensors + magnets + gateways" color={C.blue} bg={C.blueGhost}/>
              <StatTile label="Total Installation" value={fmt(Math.round(totalInstallCost))} sub={`~${fmt(Math.round(msInstallTotalPerSensor))}/sensor`} color={C.blue} bg={C.blueGhost}/>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT PANEL */}
      <div style={{ background:C.navy, padding:"32px 28px", overflowY:"auto", display:"flex", flexDirection:"column" }}>

        {/* Logo + exec button */}
        <div style={{ marginBottom:"20px", paddingBottom:"20px", borderBottom:"1px solid rgba(255,255,255,0.08)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"16px", fontWeight:"800", color:C.blueLight, letterSpacing:"-0.01em" }}>Machine Saver's Profit Pilot</span>
          <button className="exec-btn" onClick={()=>setExecView(true)} style={{
            display:"flex", alignItems:"center", gap:"6px", padding:"8px 14px", borderRadius:"7px",
            border:`1.5px solid ${C.greenLight}`, background:"rgba(34,197,94,0.1)", color:C.greenLight,
            fontSize:"11px", fontFamily:"'DM Sans',sans-serif", fontWeight:"800", cursor:"pointer",
            letterSpacing:"0.06em", textTransform:"uppercase", transition:"all 0.15s"
          }}>
            <span>📊</span> Exec Report
          </button>
        </div>

        {/* Annual Value Hero */}
        <div style={{ marginBottom:"20px", paddingBottom:"20px", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:"9px", fontWeight:"700", color:"rgba(255,255,255,0.4)", letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"6px" }}>Projected Annual Value</div>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"52px", fontWeight:"800", color:C.white, lineHeight:"1", letterSpacing:"-0.02em" }}>{fmt(totalAnnualValue)}</div>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"14px", color:C.greenLight, marginTop:"6px" }}>
            {fmt(netAnnualValue)} <span style={{ fontSize:"10px", color:"rgba(255,255,255,0.35)", fontFamily:"'DM Sans',sans-serif" }}>net of {fmt(annualSoftwareCost)}/yr software</span>
          </div>
          <div style={{ fontSize:"12px", color:"rgba(255,255,255,0.35)", marginTop:"6px" }}>{numMachines} machines · {totalSensors} sensors · {industry}</div>
        </div>

        {/* KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"20px" }}>
          {[
            { label:"Payback Period", value:paybackMonths<Infinity?`${paybackMonths.toFixed(1)} mo`:"N/A", color:paybackMonths<=12?C.greenLight:"#fbbf24" },
            { label:"5-Year NPV",     value:npv5yr>=0?fmt(npv5yr):`-${fmt(Math.abs(npv5yr))}`, color:npv5yr>=0?C.greenLight:C.amberLight },
            { label:"IRR (5yr)",      value:irr?pctD(irr*100):"N/A",                           color:irr&&irr>r?C.greenLight:C.blueLight },
            { label:"3-Year ROI",     value:pct(threeYrROI),                                   color:C.blueLight },
          ].map(kpi=>(
            <div key={kpi.label} className="kpi-card" style={{ background:"rgba(255,255,255,0.05)", borderRadius:"10px", padding:"16px", border:"1px solid rgba(255,255,255,0.07)", cursor:"default" }}>
              <div style={{ fontSize:"9px", fontWeight:"700", color:"rgba(255,255,255,0.35)", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"6px" }}>{kpi.label}</div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"22px", fontWeight:"800", color:kpi.color }}>{kpi.value}</div>
            </div>
          ))}
        </div>
        <div style={{ marginBottom:"16px", padding:"12px 14px", background:"rgba(255,255,255,0.04)", borderRadius:"8px", border:"1px solid rgba(255,255,255,0.06)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:"10px", color:"rgba(255,255,255,0.35)", fontWeight:"600" }}>WACC for NPV/IRR</span>
          <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
            <input type="range" min={4} max={25} step={1} value={wacc} onChange={e=>setWacc(Number(e.target.value))}
              style={{ width:"70px", WebkitAppearance:"none", height:"4px", borderRadius:"2px", outline:"none", cursor:"pointer",
                background:`linear-gradient(to right,${C.greenLight} ${((wacc-4)/21)*100}%,rgba(255,255,255,0.2) ${((wacc-4)/21)*100}%)` }}/>
            <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"14px", fontWeight:"700", color:C.greenLight, width:"32px" }}>{wacc}%</span>
          </div>
        </div>

        {/* Value Breakdown */}
        <div style={{ marginBottom:"20px" }}>
          <div style={{ fontSize:"9px", fontWeight:"700", color:"rgba(255,255,255,0.3)", letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"14px" }}>Value Breakdown</div>
          {breakdown.map(item=>(
            <div key={item.label} style={{ marginBottom:"16px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"6px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                  <span style={{ fontSize:"13px" }}>{item.icon}</span>
                  <span style={{ fontSize:"12px", fontWeight:"600", color:"rgba(255,255,255,0.6)" }}>{item.label}</span>
                </div>
                <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"14px", fontWeight:"800", color:item.color }}>{fmt(item.value)}</span>
              </div>
              <div style={{ height:"5px", background:"rgba(255,255,255,0.07)", borderRadius:"3px", overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${totalAnnualValue>0?(item.value/totalAnnualValue)*100:0}%`, background:item.color, borderRadius:"3px", transition:"width 0.4s ease" }}/>
              </div>
              <div style={{ fontSize:"9px", color:"rgba(255,255,255,0.22)", marginTop:"4px", textAlign:"right" }}>
                {totalAnnualValue>0?pct((item.value/totalAnnualValue)*100):"0%"} of total
              </div>
            </div>
          ))}
        </div>

        {/* Investment Summary */}
        <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderTop:`3px solid ${C.blueLight}`, borderRadius:"10px", padding:"18px", marginBottom:"16px" }}>
          <div style={{ fontSize:"10px", fontWeight:"800", color:C.blueLight, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"14px" }}>Investment Breakdown</div>
          {[
            { label:"Hardware (sensors + magnets + gateways)", value:fmt(totalHardwareCost), sub:`${fmt(Math.round(hardwareCostPerSensor))}/sensor at list price`, color:"rgba(255,255,255,0.65)" },
            { label:"Installation (labor + overhead)", value:fmt(Math.round(totalInstallCost)), sub:`~${fmt(Math.round(msInstallTotalPerSensor))}/sensor · $275/hr · ${Math.round(MS_INSTALL_HRS*60)} min`, color:"rgba(255,255,255,0.65)" },
            { label:"Annual Software (cloud + MultiViz AI)", value:fmt(Math.round(annualSoftwareCost))+"/yr", sub:`${fmt(Math.round(annualSoftwarePerSensor))}/sensor/yr`, color:C.greenLight },
          ].map((r,i)=>(
            <div key={r.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", paddingBottom:i<2?"12px":"0", marginBottom:i<2?"12px":"0", borderBottom:i<2?"1px solid rgba(255,255,255,0.05)":"none" }}>
              <div>
                <div style={{ fontSize:"12px", fontWeight:"600", color:"rgba(255,255,255,0.65)" }}>{r.label}</div>
                <div style={{ fontSize:"10px", color:"rgba(255,255,255,0.28)", marginTop:"2px" }}>{r.sub}</div>
              </div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"14px", fontWeight:"800", color:r.color, whiteSpace:"nowrap", marginLeft:"12px" }}>{r.value}</div>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:"14px", paddingTop:"14px", borderTop:"1px solid rgba(255,255,255,0.09)" }}>
            <div style={{ fontSize:"12px", fontWeight:"800", color:C.white }}>Total Upfront (hardware + install)</div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"18px", fontWeight:"800", color:C.white }}>{fmt(upfrontCost)}</div>
          </div>
        </div>

        {/* MachineSaver vs Competitor */}
        <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderTop:`3px solid ${C.greenLight}`, borderRadius:"10px", padding:"18px", marginBottom:"16px" }}>
          <div style={{ fontSize:"10px", fontWeight:"800", color:C.greenLight, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"14px" }}>MachineSaver vs. Competitor</div>
          {[
            { label:"Install Savings (extended range)", value:fmt(Math.round(totalInstallSavings)), sub:`${Math.round(MS_INSTALL_HRS*60)} min vs ${Math.round(COMPETITOR_INSTALL_HRS*60)} min/sensor · $275/hr`, color:C.greenLight },
            { label:"5-Year Battery Savings", value:fmt(batterySavings5yr), sub:`${MS_BATTERY_YEARS}-yr vs ${COMPETITOR_BATTERY_YEARS}-yr battery · ${compSwaps5yr} vs ${msSwaps5yr} swaps`, color:C.greenLight },
            { label:"Wired Sensor Points", value:`${wiredSensors}`, sub:"Continuous data — same platform, no extra cost", color:C.blueLight },
          ].map((r,i)=>(
            <div key={r.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", paddingBottom:i<2?"12px":"0", marginBottom:i<2?"12px":"0", borderBottom:i<2?"1px solid rgba(255,255,255,0.05)":"none" }}>
              <div>
                <div style={{ fontSize:"12px", fontWeight:"600", color:"rgba(255,255,255,0.65)" }}>{r.label}</div>
                <div style={{ fontSize:"10px", color:"rgba(255,255,255,0.28)", marginTop:"2px" }}>{r.sub}</div>
              </div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"16px", fontWeight:"800", color:r.color, whiteSpace:"nowrap", marginLeft:"12px" }}>{r.value}</div>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:"14px", paddingTop:"14px", borderTop:"1px solid rgba(255,255,255,0.09)" }}>
            <div style={{ fontSize:"12px", fontWeight:"800", color:C.white }}>Total 5-Year Advantage</div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"22px", fontWeight:"800", color:C.greenLight }}>{fmt(totalVsCompetitor5yr)}</div>
          </div>
        </div>

        {/* Deployment Snapshot */}
        <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"10px", padding:"16px 18px" }}>
          <div style={{ fontSize:"9px", fontWeight:"700", color:"rgba(255,255,255,0.28)", letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:"12px" }}>Deployment Snapshot</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"12px", textAlign:"center" }}>
            {[
              { stat:totalSensors, label:"Total Sensors" },
              { stat:`${wirelessSensors} 📡`, label:"Wireless" },
              { stat:`${wiredSensors} 🔌`, label:"Wired" },
              { stat:numGateways, label:"Gateways" },
              { stat:`${Math.round(MS_INSTALL_HRS*60)} min`, label:"Per Point" },
              { stat:"0", label:"Prod Hrs Lost" },
            ].map(s=>(
              <div key={s.label}>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"16px", fontWeight:"800", color:C.white }}>{s.stat}</div>
                <div style={{ fontSize:"9px", color:"rgba(255,255,255,0.28)", marginTop:"3px", lineHeight:"1.3" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop:"16px", fontSize:"9px", color:"rgba(255,255,255,0.13)", textAlign:"center", lineHeight:"1.7" }}>
          List prices (EST112). Install: $275/hr · 24 min/sensor. Click <strong style={{ color:"rgba(255,255,255,0.25)" }}>Exec Report</strong> for NPV, IRR & scenario analysis.
        </div>
      </div>
    </div>
  );
}
