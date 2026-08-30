import React from "react";
import { C, FONT_MONO } from "../../theme.js";
import { HEATMAP, HEAT_DAYS, dateLabel } from "../../data/mockData.js";
import { heatColor } from "../../utils/colorUtils.js";
import Panel from "../ui/Panel.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";

export default function Heatmap() {
  return (
    <div style={{ marginBottom: 44 }}>
      <SectionHeader
        eyebrow="Sector view"
        title="Route heatmap — last 14 days"
        note="Deviation from each route's 90-day mean fare. Amber = above trend, teal = below trend."
      />
      <Panel>
        <div className="apix-scroll" style={{ overflowX: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: `140px repeat(${HEAT_DAYS}, 40px)`, gap: 4, minWidth: 700 }}>
            <div />
            {Array.from({ length: HEAT_DAYS }, (_, d) => (
              <div key={d} style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: C.textFaint, textAlign: "center" }}>
                {dateLabel(-(HEAT_DAYS - 1) + d, { day: "2-digit" })}
              </div>
            ))}
            {HEATMAP.map((r) => (
              <React.Fragment key={r.code}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: C.textMuted, display: "flex", alignItems: "center" }}>
                  {r.code}
                </div>
                {r.cells.map((v, i) => (
                  <div
                    key={i}
                    title={`${r.code} · ${v > 0 ? "+" : ""}${v}%`}
                    style={{
                      height: 26,
                      background: heatColor(v),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 9,
                      color: Math.abs(v) > 14 ? C.bg : C.textFaint,
                    }}
                  >
                    {v > 0 ? "+" : ""}
                    {v}
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16, fontFamily: FONT_MONO, fontSize: 10.5, color: C.textFaint }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 12, background: C.teal, display: "inline-block" }} />
            BELOW TREND
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 12, background: C.panelAlt, border: `1px solid ${C.hairline}`, display: "inline-block" }} />
            AT TREND
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 12, background: C.amber, display: "inline-block" }} />
            ABOVE TREND
          </span>
        </div>
      </Panel>
    </div>
  );
}
