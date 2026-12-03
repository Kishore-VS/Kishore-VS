"use client";

import { useState } from "react";
import type { ProjectDiagramKind } from "@/data/projects";

export function EngineeringDiagram({ kind }: { kind: ProjectDiagramKind }) {
  if (kind === "uwb-notch") return <UwbNotchDiagram />;
  if (kind === "fractal-wearable") return <FractalWearableDiagram />;
  if (kind === "radar-servo") return <RadarServoDiagram />;
  if (kind === "rehabsense-flow") return <RehabSenseFlowDiagram />;
  if (kind === "asl-glove") return <AslGloveDiagram />;
  if (kind === "veyra-wearable") return <VeyraDiagram />;
  return null;
}

function UwbNotchDiagram() {
  const [mode, setMode] = useState<"uwb" | "24" | "58">("24");

  const modeDescriptions: Record<typeof mode, { label: string; detail: string }> = {
    uwb: {
      label: "UWB Passband Behavior",
      detail:
        "Planar monopole patch and partial ground sustain wideband impedance matching across the passband outside the notched WLAN frequencies.",
    },
    "24": {
      label: "2.4 GHz C-Slot Rejection",
      detail:
        "Surface currents concentrate along the etched C-slot perimeter on the radiating patch, forming a quarter/half-wave reactive open/short stub that rejects 2.4 GHz energy.",
    },
    "58": {
      label: "5.8 GHz SRR Coupling Notch",
      detail:
        "Magnetic coupling into the Split-Ring Resonator (SRR) adjacent to the microstrip feed creates an opposing reactive notch at 5.8 GHz.",
    },
  };

  return (
    <div className="border border-[#292F29] bg-[#121512] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#292F29] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
            Interactive EM Architecture Schematic
          </p>
          <p className="mt-0.5 text-xs text-[#A5AAA2]">
            Inspect radiating patch, C-slot (2.4 GHz), and SRR (5.8 GHz) behavior
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Frequency inspection mode">
          {[
            { id: "24" as const, text: "2.4 GHz Notch" },
            { id: "58" as const, text: "5.8 GHz Notch" },
            { id: "uwb" as const, text: "UWB Passband" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id)}
              aria-pressed={mode === btn.id}
              className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                mode === btn.id
                  ? "border-[#617B61] bg-[#314A37]/40 text-[#F4F4EF]"
                  : "border-[#292F29] bg-[#0B0D0B] text-[#A5AAA2] hover:border-[#617B61]/50"
              }`}
            >
              {btn.text}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center">
        {/* Schematic Representation */}
        <div className="border border-[#292F29] bg-[#0B0D0B] p-4">
          <svg
            viewBox="0 0 320 210"
            className="h-auto w-full"
            role="img"
            aria-label="Conceptual planar monopole antenna schematic with C-slot and Split-Ring Resonator"
          >
            {/* Substrate */}
            <rect
              x="44"
              y="14"
              width="232"
              height="182"
              fill="#121512"
              stroke="#292F29"
              strokeWidth="1.2"
            />
            {/* Partial Ground Plane (dashed backside) */}
            <rect
              x="44"
              y="144"
              width="232"
              height="52"
              fill="#191D19"
              fillOpacity="0.6"
              stroke="#314A37"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <text
              x="54"
              y="186"
              fill="#A5AAA2"
              fontSize="8"
              fontFamily="monospace"
            >
              PARTIAL GROUND (BACK)
            </text>

            {/* Microstrip Feed */}
            <rect
              x="151"
              y="112"
              width="18"
              height="84"
              fill={mode === "uwb" ? "#617B61" : "#4E634E"}
            />

            {/* Monopole Patch */}
            <rect
              x="104"
              y="36"
              width="112"
              height="78"
              rx="4"
              fill={mode === "uwb" ? "#617B61" : "#314A37"}
              fillOpacity={mode === "uwb" ? 0.55 : 0.35}
              stroke="#617B61"
              strokeWidth="1.5"
            />

            {/* Etched C-Slot inside Patch */}
            <path
              d="M 134 56 H 186 V 92 H 134 V 78 H 144 V 83 H 176 V 65 H 144 V 70 H 134 Z"
              fill="#0B0D0B"
              stroke={mode === "24" ? "#F4F4EF" : "#617B61"}
              strokeWidth={mode === "24" ? "1.8" : "1"}
            />

            {/* Split Ring Resonator near feed */}
            <g opacity={mode === "58" ? 1 : 0.6}>
              <path
                d="M 186 126 H 214 V 154 H 186 V 143"
                fill="none"
                stroke={mode === "58" ? "#F4F4EF" : "#617B61"}
                strokeWidth={mode === "58" ? "2" : "1.3"}
              />
              <path
                d="M 208 133 H 192 V 147 H 208 V 141"
                fill="none"
                stroke={mode === "58" ? "#F4F4EF" : "#617B61"}
                strokeWidth={mode === "58" ? "1.8" : "1.1"}
              />
            </g>

            {/* Labels */}
            <text x="54" y="30" fill="#A5AAA2" fontSize="8.5" fontFamily="monospace">
              PLANAR SUBSTRATE
            </text>
            <text
              x="160"
              y="50"
              textAnchor="middle"
              fill={mode === "24" ? "#F4F4EF" : "#A5AAA2"}
              fontSize="8"
              fontFamily="monospace"
            >
              C-SLOT (2.4 GHz)
            </text>
            <text
              x="220"
              y="142"
              fill={mode === "58" ? "#F4F4EF" : "#A5AAA2"}
              fontSize="8"
              fontFamily="monospace"
            >
              SRR (5.8 GHz)
            </text>
            <text
              x="160"
              y="207"
              textAnchor="middle"
              fill="#617B61"
              fontSize="8"
              fontFamily="monospace"
            >
              50 Ω FEED PORT
            </text>
          </svg>
        </div>

        {/* Conceptual Notch Response Curve & Notes */}
        <div className="space-y-4">
          <div className="border border-[#292F29] bg-[#0B0D0B] p-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AAA2]">
              Qualitative S₁₁ Band-Rejection Profile
            </p>
            <svg viewBox="0 0 280 110" className="h-auto w-full" aria-hidden="true">
              <line x1="20" y1="24" x2="265" y2="24" stroke="#292F29" strokeDasharray="3 3" />
              <line x1="20" y1="90" x2="265" y2="90" stroke="#292F29" />
              <line x1="20" y1="12" x2="20" y2="90" stroke="#292F29" />
              <text x="4" y="27" fill="#A5AAA2" fontSize="7.5" fontFamily="monospace">
                -10
              </text>
              <text x="22" y="102" fill="#A5AAA2" fontSize="7.5" fontFamily="monospace">
                2.4 GHz
              </text>
              <text x="128" y="102" fill="#A5AAA2" fontSize="7.5" fontFamily="monospace">
                5.8 GHz
              </text>
              <text x="234" y="102" fill="#A5AAA2" fontSize="7.5" fontFamily="monospace">
                10+ GHz
              </text>

              {/* Qualitative UWB passband curve with two upward notch spikes */}
              <path
                d="M 20 18 C 35 20, 42 56, 52 38 C 60 12, 66 12, 74 58 C 90 76, 118 76, 134 52 C 142 13, 148 13, 156 58 C 176 80, 224 76, 255 44"
                fill="none"
                stroke="#617B61"
                strokeWidth="1.8"
              />
              {mode === "24" && (
                <circle cx="63" cy="14" r="5" fill="none" stroke="#F4F4EF" strokeWidth="1.5" />
              )}
              {mode === "58" && (
                <circle cx="145" cy="15" r="5" fill="none" stroke="#F4F4EF" strokeWidth="1.5" />
              )}
              {mode === "uwb" && (
                <rect
                  x="82"
                  y="45"
                  width="145"
                  height="38"
                  fill="#617B61"
                  fillOpacity="0.14"
                  stroke="#617B61"
                  strokeDasharray="2 2"
                />
              )}
            </svg>
          </div>

          <div className="border-l-2 border-[#617B61] bg-[#191D19]/70 p-3.5">
            <p className="font-mono text-xs text-[#F4F4EF]">
              {modeDescriptions[mode].label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#A5AAA2]">
              {modeDescriptions[mode].detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FractalWearableDiagram() {
  const bands = [
    { freq: "3.35 GHz", gain: "5.66 dB", role: "Lower band (Sub-6 GHz / WiMAX)" },
    { freq: "5.80 GHz", gain: "4.72 dB", role: "Mid band (ISM / WLAN)" },
    { freq: "6.71 GHz", gain: "4.41 dB", role: "Upper wireless band" },
  ];
  const [selectedBand, setSelectedBand] = useState(0);

  return (
    <div className="border border-[#292F29] bg-[#121512] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#292F29] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
            Published Tri-Band Textile Geometry (IEEE RAEEUCCI 2026)
          </p>
          <p className="mt-0.5 text-xs text-[#A5AAA2]">
            Denim substrate · 41.6 × 48.15 × 3.2 mm³ conformal profile
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {bands.map((b, idx) => (
            <button
              key={b.freq}
              type="button"
              onClick={() => setSelectedBand(idx)}
              aria-pressed={selectedBand === idx}
              className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                selectedBand === idx
                  ? "border-[#617B61] bg-[#314A37]/40 text-[#F4F4EF]"
                  : "border-[#292F29] bg-[#0B0D0B] text-[#A5AAA2] hover:border-[#617B61]/50"
              }`}
            >
              {b.freq}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
        <div className="border border-[#292F29] bg-[#0B0D0B] p-4">
          <svg
            viewBox="0 0 280 190"
            className="h-auto w-full"
            role="img"
            aria-label="Denim substrate fractal antenna geometry schematic"
          >
            {/* Denim substrate texture */}
            <rect
              x="40"
              y="18"
              width="200"
              height="154"
              fill="#141914"
              stroke="#314A37"
              strokeWidth="1.2"
            />
            <path
              d="M 40 34 L 240 34 M 40 50 L 240 50 M 40 66 L 240 66 M 40 82 L 240 82 M 40 98 L 240 98 M 40 114 L 240 114 M 40 130 L 240 130 M 40 146 L 240 146"
              stroke="#292F29"
              strokeOpacity="0.45"
              strokeWidth="0.6"
            />
            {/* Fractal stepped radiator */}
            <polygon
              points="140,36 160,56 176,56 176,74 194,92 176,110 176,126 154,126 140,140 126,126 104,126 104,110 86,92 104,74 104,56 120,56"
              fill="#314A37"
              fillOpacity="0.55"
              stroke="#F4F4EF"
              strokeOpacity="0.8"
              strokeWidth="1.3"
            />
            {/* Inner self-similar cutout */}
            <polygon
              points="140,68 158,92 140,116 122,92"
              fill="#0B0D0B"
              stroke="#617B61"
              strokeWidth="1.2"
            />
            {/* Feed */}
            <rect x="135" y="138" width="10" height="34" fill="#617B61" />

            {/* Dimension callouts */}
            <text x="140" y="13" textAnchor="middle" fill="#A5AAA2" fontSize="8" fontFamily="monospace">
              41.6 mm
            </text>
            <text
              x="252"
              y="96"
              fill="#A5AAA2"
              fontSize="8"
              fontFamily="monospace"
            >
              48.15 mm
            </text>
          </svg>
        </div>

        <div className="space-y-3">
          {bands.map((band, idx) => (
            <div
              key={band.freq}
              className={`border p-3.5 transition-colors ${
                selectedBand === idx
                  ? "border-[#617B61] bg-[#191D19]"
                  : "border-[#292F29] bg-[#0B0D0B]"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#F4F4EF]">{band.freq}</span>
                <span className="text-[#617B61]">Gain: {band.gain}</span>
              </div>
              <p className="mt-1 text-xs text-[#A5AAA2]">{band.role}</p>
            </div>
          ))}
          <p className="font-mono text-[10px] text-[#A5AAA2]/80">
            Source: IEEE RAEEUCCI 2026 abstract metrics · Thickness 3.2 mm denim
          </p>
        </div>
      </div>
    </div>
  );
}

function RadarServoDiagram() {
  const [azimuth, setAzimuth] = useState(45);
  const [elevation, setElevation] = useState(25);

  const rad = ((azimuth - 90) * Math.PI) / 180;
  const beamX = 110 + Math.cos(rad) * 70;
  const beamY = 105 + Math.sin(rad) * 70;

  return (
    <div className="border border-[#292F29] bg-[#121512] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#292F29] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
            IMD Chennai · Radar Pedestal Kinematics Explorer
          </p>
          <p className="mt-0.5 text-xs text-[#A5AAA2]">
            Interactive model of ESP32 azimuth/elevation control across slip-ring wiring
          </p>
        </div>
        <span className="border border-[#292F29] bg-[#0B0D0B] px-2.5 py-1 font-mono text-[11px] text-[#F4F4EF]">
          AZ {azimuth}° · EL {elevation}°
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center">
        <div className="border border-[#292F29] bg-[#0B0D0B] p-4">
          <svg viewBox="0 0 220 210" className="mx-auto h-auto max-w-[240px]">
            <circle cx="110" cy="105" r="76" fill="none" stroke="#292F29" />
            <circle
              cx="110"
              cy="105"
              r="50"
              fill="none"
              stroke="#292F29"
              strokeDasharray="3 3"
            />
            <circle cx="110" cy="105" r="24" fill="none" stroke="#292F29" />
            <line x1="30" y1="105" x2="190" y2="105" stroke="#292F29" />
            <line x1="110" y1="25" x2="110" y2="185" stroke="#292F29" />
            <line
              x1="110"
              y1="105"
              x2={beamX}
              y2={beamY}
              stroke="#617B61"
              strokeWidth="2.2"
            />
            <circle cx={beamX} cy={beamY} r="3.5" fill="#F4F4EF" />
            <circle cx="110" cy="105" r="4" fill="#314A37" stroke="#617B61" />
            <text x="110" y="18" textAnchor="middle" fill="#A5AAA2" fontSize="8" fontFamily="monospace">
              0° N
            </text>
            <text x="200" y="108" fill="#A5AAA2" fontSize="8" fontFamily="monospace">
              90°
            </text>
            <text x="110" y="200" textAnchor="middle" fill="#A5AAA2" fontSize="8" fontFamily="monospace">
              180°
            </text>
          </svg>
        </div>

        <div className="space-y-4">
          <div className="space-y-3 border border-[#292F29] bg-[#0B0D0B] p-4">
            <label className="block">
              <span className="flex justify-between font-mono text-[11px] text-[#A5AAA2]">
                <span>Azimuth Rotation (Slip-Ring 360°)</span>
                <span className="text-[#F4F4EF]">{azimuth}°</span>
              </span>
              <input
                type="range"
                min={0}
                max={359}
                value={azimuth}
                onChange={(e) => setAzimuth(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#617B61]"
              />
            </label>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px] text-[#A5AAA2]">
                <span>Elevation Tilt (-30° to +90°)</span>
                <span className="text-[#F4F4EF]">{elevation}°</span>
              </span>
              <input
                type="range"
                min={-30}
                max={90}
                value={elevation}
                onChange={(e) => setElevation(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#617B61]"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
            {[
              "1. Web Control GUI",
              "2. ESP32 PWM / Wi-Fi",
              "3. Motor + Servo Drive",
              "4. Slip-Ring Pedestal",
            ].map((node) => (
              <div
                key={node}
                className="border border-[#292F29] bg-[#191D19]/75 px-3 py-2 text-[#A5AAA2]"
              >
                {node}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RehabSenseFlowDiagram() {
  const stages = [
    {
      title: "Sensing Front-End",
      items: ["MPU6050 6-Axis IMU (I²C)", "Flex Sensors (ADC)", "Surface EMG Acquisition"],
    },
    {
      title: "Renesas RA6E2 · FreeRTOS",
      items: ["ARM Cortex-M33 MCU", "Deterministic Sampling Tasks", "Signal Filtering & Fusion"],
    },
    {
      title: "Biofeedback Layer",
      items: ["Range-of-Motion Metrics", "Muscle Activation Tracking", "Monitoring Only (No Actuation)"],
    },
  ];

  return (
    <div className="border border-[#292F29] bg-[#121512] p-5">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
        RehabSense Signal Acquisition & FreeRTOS Pipeline
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {stages.map((stage, index) => (
          <div
            key={stage.title}
            className="border border-[#292F29] bg-[#0B0D0B] p-4"
          >
            <p className="font-mono text-[10px] text-[#617B61]">
              STAGE 0{index + 1}
            </p>
            <h4 className="mt-1 font-serif text-lg text-[#F4F4EF]">{stage.title}</h4>
            <ul className="mt-2.5 space-y-1.5">
              {stage.items.map((item) => (
                <li key={item} className="text-xs text-[#A5AAA2]">
                  — {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function AslGloveDiagram() {
  const layers = [
    {
      title: "1. Multi-Channel Flex Array",
      detail:
        "Voltage-divider resistive flex strips calibrated along each finger to quantify bend profiles independently.",
    },
    {
      title: "2. Wrist MPU6050 6-Axis IMU",
      detail:
        "I²C accelerometer and gyroscope sensing disambiguating hand orientation and tilt-dependent signs.",
    },
    {
      title: "3. Haptic Posture Guidance",
      detail:
        "Embedded posture matcher driving tactile feedback vibration cues to confirm accurate ASL shapes.",
    },
  ];

  return (
    <div className="border border-[#292F29] bg-[#121512] p-5">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
        ASL Tutor Glove · Sensor &amp; Haptic Loop Architecture
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {layers.map((layer) => (
          <div
            key={layer.title}
            className="border border-[#292F29] bg-[#0B0D0B] p-4"
          >
            <h4 className="font-serif text-lg text-[#F4F4EF]">{layer.title}</h4>
            <p className="mt-2 text-xs leading-relaxed text-[#A5AAA2]">
              {layer.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function VeyraDiagram() {
  const modules = [
    {
      title: "1. Autonomous Vital Sensing",
      detail:
        "Samples pulse/SpO2 (MAX3010x) and skin temperature (TMP117/BME680) on ESP32-S3 with flash + SD persistence.",
    },
    {
      title: "2. Local Wi-Fi Hotspot (VEYRA-01)",
      detail:
        "Serves its own web dashboard at 192.168.4.1 with zero external internet or cloud dependency.",
    },
    {
      title: "3. SHA-256 Medical PDF Export",
      detail:
        "Embeds integrity-checked readings inside a portable PDF alongside optional A7670C SMS SOS alerts.",
    },
  ];

  return (
    <div className="border border-[#292F29] bg-[#121512] p-5">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
        VEYRA Health · Offline ESP32-S3 Triage Architecture
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {modules.map((mod) => (
          <div
            key={mod.title}
            className="border border-[#292F29] bg-[#0B0D0B] p-4"
          >
            <h4 className="font-serif text-lg text-[#F4F4EF]">{mod.title}</h4>
            <p className="mt-2 text-xs leading-relaxed text-[#A5AAA2]">
              {mod.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
