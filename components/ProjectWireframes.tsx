"use client";

import { motion } from "framer-motion";
import type { ProjectDiagramKind } from "@/data/projects";

export function ProjectWireframe({
  kind,
  compact = false,
}: {
  kind: ProjectDiagramKind;
  compact?: boolean;
}) {
  if (kind === "uwb-notch") return <UwbAntennaWireframe compact={compact} />;
  if (kind === "rehabsense-flow") return <RehabSenseWireframe compact={compact} />;
  if (kind === "asl-glove") return <AslGloveWireframe compact={compact} />;
  if (kind === "veyra-wearable") return <VeyraWireframe compact={compact} />;
  return null;
}

function BlueprintFrame({
  label,
  tag,
  children,
}: {
  label: string;
  tag: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#292F29] bg-[#0B0D0B] p-4">
      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-35"
      />
      {/* Corner fiducials */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-[#617B61]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-[#617B61]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[#617B61]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[#617B61]/70"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="border border-[#292F29] bg-[#121512]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#617B61]">
          {label}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5AAA2]/75">
          {tag}
        </span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        {children}
      </div>
    </div>
  );
}

function UwbAntennaWireframe({ compact }: { compact: boolean }) {
  return (
    <BlueprintFrame
      label="CST Planar Wireframe"
      tag="UWB // 2.4 & 5.8 GHz Notch"
    >
      <svg
        viewBox="0 0 360 220"
        className={`h-auto w-full ${compact ? "max-h-[220px]" : "max-h-[340px]"}`}
        role="img"
        aria-label="Animated wireframe of compact UWB planar monopole antenna with C-slot and Split-Ring Resonator"
      >
        {/* Subtle RF radiation wavefront arcs */}
        {[34, 52, 70].map((r, idx) => (
          <motion.path
            key={r}
            d={`M ${180 - r} 62 A ${r} ${r} 0 0 1 ${180 + r} 62`}
            fill="none"
            stroke="#617B61"
            strokeWidth="1"
            strokeDasharray="3 4"
            initial={{ opacity: 0.15 }}
            animate={{ opacity: [0.15, 0.75, 0.15] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: idx * 0.45,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Dielectric Substrate */}
        <motion.rect
          x="84"
          y="24"
          width="192"
          height="172"
          fill="#121512"
          fillOpacity="0.6"
          stroke="#292F29"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />

        {/* Partial Ground Plane */}
        <rect
          x="84"
          y="148"
          width="192"
          height="48"
          fill="#191D19"
          fillOpacity="0.5"
          stroke="#314A37"
          strokeDasharray="4 3"
          strokeWidth="1"
        />

        {/* 50-Ohm Microstrip Feed */}
        <motion.rect
          x="172"
          y="112"
          width="16"
          height="84"
          fill="none"
          stroke="#617B61"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        />

        {/* Animated feed excitation pulse */}
        <motion.circle
          cx="180"
          cy="188"
          r="2.5"
          fill="#F4F4EF"
          animate={{ cy: [190, 114], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
        />

        {/* Planar Monopole Radiating Patch */}
        <motion.rect
          x="130"
          y="46"
          width="100"
          height="66"
          rx="4"
          fill="#314A37"
          fillOpacity="0.22"
          stroke="#F4F4EF"
          strokeOpacity="0.85"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
        />

        {/* Etched C-Slot (2.4 GHz notch) */}
        <motion.path
          d="M 152 62 H 208 V 96 H 152 V 84 H 162 V 88 H 198 V 70 H 162 V 74 H 152 Z"
          fill="#0B0D0B"
          stroke="#617B61"
          strokeWidth="1.5"
          animate={{ strokeOpacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Split-Ring Resonator (5.8 GHz notch) */}
        <motion.g
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            delay: 1.2,
            ease: "easeInOut",
          }}
        >
          <path
            d="M 202 126 H 230 V 154 H 202 V 143"
            fill="none"
            stroke="#F4F4EF"
            strokeWidth="1.4"
          />
          <path
            d="M 224 132 H 208 V 148 H 224 V 141"
            fill="none"
            stroke="#617B61"
            strokeWidth="1.3"
          />
        </motion.g>

        {/* Wireframe callout leader lines */}
        <line x1="208" y1="68" x2="292" y2="52" stroke="#292F29" strokeWidth="1" />
        <text x="296" y="55" fill="#F4F4EF" fontSize="8.5" fontFamily="monospace">
          C-SLOT 2.4 GHz
        </text>

        <line x1="230" y1="138" x2="292" y2="138" stroke="#292F29" strokeWidth="1" />
        <text x="296" y="141" fill="#617B61" fontSize="8.5" fontFamily="monospace">
          SRR 5.8 GHz
        </text>

        <line x1="84" y1="176" x2="26" y2="176" stroke="#292F29" strokeWidth="1" />
        <text x="8" y="168" fill="#A5AAA2" fontSize="8" fontFamily="monospace">
          PARTIAL GND
        </text>

        <text
          x="180"
          y="212"
          textAnchor="middle"
          fill="#A5AAA2"
          fontSize="8.5"
          fontFamily="monospace"
        >
          50 Ω MICROSTRIP PORT
        </text>
      </svg>
    </BlueprintFrame>
  );
}

function RehabSenseWireframe({ compact }: { compact: boolean }) {
  return (
    <BlueprintFrame
      label="FreeRTOS Sensor Wireframe"
      tag="Renesas RA6E2 // Cortex-M33"
    >
      <svg
        viewBox="0 0 360 220"
        className={`h-auto w-full ${compact ? "max-h-[220px]" : "max-h-[340px]"}`}
        role="img"
        aria-label="Animated hardware wireframe for RehabSense showing MPU6050, flex sensor, EMG acquisition, and Renesas RA6E2 MCU"
      >
        {/* Forearm Wireframe Contour */}
        <motion.path
          d="M 42 138 Q 88 122 146 126 L 194 128 L 214 116 L 222 122 L 204 134 L 228 134 L 228 140 L 204 142 L 226 148 L 224 154 L 198 148 L 146 154 Q 90 162 42 158 Z"
          fill="#121512"
          fillOpacity="0.65"
          stroke="#292F29"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9 }}
        />

        {/* Sensor Nodes on Sleeve */}
        {/* EMG Electrode Pads */}
        <circle cx="84" cy="142" r="7" fill="#0B0D0B" stroke="#617B61" strokeWidth="1.3" />
        <circle cx="102" cy="142" r="7" fill="#0B0D0B" stroke="#617B61" strokeWidth="1.3" />
        <text x="64" y="176" fill="#A5AAA2" fontSize="8" fontFamily="monospace">
          SURFACE EMG
        </text>

        {/* MPU6050 IMU Module */}
        <rect x="132" y="130" width="24" height="18" fill="#191D19" stroke="#F4F4EF" strokeWidth="1.2" />
        <text x="120" y="118" fill="#F4F4EF" fontSize="8" fontFamily="monospace">
          MPU6050
        </text>

        {/* Flex Strip */}
        <path d="M 164 137 H 212" stroke="#617B61" strokeWidth="2.2" strokeDasharray="3 2" />
        <text x="172" y="172" fill="#617B61" fontSize="8" fontFamily="monospace">
          FLEX ARRAY
        </text>

        {/* Animated signal traces routing into Renesas RA6E2 */}
        <path
          d="M 93 135 V 66 H 240"
          fill="none"
          stroke="#314A37"
          strokeWidth="1.2"
        />
        <path
          d="M 144 130 V 82 H 240"
          fill="none"
          stroke="#617B61"
          strokeWidth="1.2"
        />
        <path
          d="M 188 135 V 98 H 240"
          fill="none"
          stroke="#314A37"
          strokeWidth="1.2"
        />

        {/* Moving telemetry data packets along traces */}
        {[
          { y: 66, delay: 0 },
          { y: 82, delay: 0.5 },
          { y: 98, delay: 1.0 },
        ].map((line) => (
          <motion.circle
            key={line.y}
            cx="150"
            cy={line.y}
            r="2.4"
            fill="#F4F4EF"
            animate={{ cx: [148, 240], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: line.delay,
              ease: "linear",
            }}
          />
        ))}

        {/* Renesas RA6E2 MCU IC Package */}
        <g transform="translate(242, 48)">
          <rect
            x="0"
            y="0"
            width="86"
            height="68"
            fill="#121512"
            stroke="#617B61"
            strokeWidth="1.5"
          />
          {/* IC Pins */}
          {[14, 26, 38, 50].map((py) => (
            <g key={py}>
              <line x1="-6" y1={py} x2="0" y2={py} stroke="#617B61" strokeWidth="1.2" />
              <line x1="86" y1={py} x2="92" y2={py} stroke="#617B61" strokeWidth="1.2" />
            </g>
          ))}
          <text x="43" y="24" textAnchor="middle" fill="#F4F4EF" fontSize="9.5" fontFamily="monospace">
            RA6E2
          </text>
          <text x="43" y="38" textAnchor="middle" fill="#617B61" fontSize="7.5" fontFamily="monospace">
            CORTEX-M33
          </text>
          <text x="43" y="52" textAnchor="middle" fill="#A5AAA2" fontSize="7.5" fontFamily="monospace">
            FreeRTOS
          </text>
        </g>

        {/* Live Biofeedback Waveform Window */}
        <rect x="242" y="136" width="86" height="44" fill="#121512" stroke="#292F29" />
        <motion.path
          d="M 248 162 L 260 162 L 266 146 L 273 172 L 280 152 L 286 162 L 302 162 L 308 149 L 314 169 L 322 162"
          fill="none"
          stroke="#617B61"
          strokeWidth="1.3"
          animate={{ pathLength: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <text x="285" y="192" textAnchor="middle" fill="#A5AAA2" fontSize="7.5" fontFamily="monospace">
          BIOFEEDBACK STREAM
        </text>
      </svg>
    </BlueprintFrame>
  );
}

function AslGloveWireframe({ compact }: { compact: boolean }) {
  return (
    <BlueprintFrame
      label="Gesture & Haptic Wireframe"
      tag="FLEX ×5 // MPU6050 // HAPTIC"
    >
      <svg
        viewBox="0 0 360 220"
        className={`h-auto w-full ${compact ? "max-h-[220px]" : "max-h-[340px]"}`}
        role="img"
        aria-label="Animated wireframe schematic of ASL Tutor Glove with 5 flex sensors, MPU6050 IMU, and haptic feedback"
      >
        {/* Minimalist Wireframe Hand / Glove Outline */}
        <motion.path
          d="M 118 190 L 118 132 L 94 106 C 90 101 97 95 103 100 L 122 118 L 122 58 C 122 50 133 50 133 58 L 135 106 L 143 44 C 143 36 155 36 155 44 L 156 104 L 166 50 C 166 42 178 42 178 50 L 177 108 L 188 68 C 188 61 199 61 199 68 L 194 136 C 192 158 184 176 180 190 Z"
          fill="#121512"
          fillOpacity="0.65"
          stroke="#617B61"
          strokeWidth="1.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
        />

        {/* 5 Finger Flex Sensor Channels */}
        {[
          "M 100 104 L 125 130",
          "M 127 58 L 129 110",
          "M 149 44 L 150 108",
          "M 172 50 L 171 112",
          "M 193 69 L 188 122",
        ].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="#F4F4EF"
            strokeWidth="1.6"
            strokeDasharray="3 2"
            animate={{ strokeOpacity: [0.35, 1, 0.35] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: i * 0.25,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Haptic Vibration Actuator Rings on Palm */}
        <circle cx="156" cy="134" r="5" fill="#314A37" stroke="#F4F4EF" strokeWidth="1.2" />
        {[12, 20].map((r, idx) => (
          <motion.circle
            key={r}
            cx="156"
            cy="134"
            r={r}
            fill="none"
            stroke="#617B61"
            strokeWidth="1"
            animate={{ opacity: [0.15, 0.85, 0.15], scale: [0.92, 1.05, 0.92] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: idx * 0.4,
            }}
          />
        ))}

        {/* Wrist MPU6050 IMU */}
        <rect
          x="136"
          y="162"
          width="34"
          height="20"
          fill="#0B0D0B"
          stroke="#F4F4EF"
          strokeWidth="1.2"
        />
        <text x="153" y="175" textAnchor="middle" fill="#F4F4EF" fontSize="7.5" fontFamily="monospace">
          IMU
        </text>

        {/* Technical Wire Callouts */}
        <line x1="175" y1="60" x2="232" y2="50" stroke="#292F29" strokeWidth="1" />
        <text x="236" y="53" fill="#F4F4EF" fontSize="8.5" fontFamily="monospace">
          5× FLEX CHANNELS
        </text>

        <line x1="172" y1="134" x2="232" y2="122" stroke="#292F29" strokeWidth="1" />
        <text x="236" y="125" fill="#617B61" fontSize="8.5" fontFamily="monospace">
          HAPTIC FEEDBACK
        </text>

        <line x1="170" y1="172" x2="232" y2="172" stroke="#292F29" strokeWidth="1" />
        <text x="236" y="175" fill="#A5AAA2" fontSize="8.5" fontFamily="monospace">
          MPU6050 6-AXIS
        </text>

        <text x="22" y="142" fill="#A5AAA2" fontSize="8" fontFamily="monospace">
          ASL POSTURE
        </text>
        <text x="22" y="154" fill="#617B61" fontSize="8" fontFamily="monospace">
          CLASSIFIER
        </text>
      </svg>
    </BlueprintFrame>
  );
}

function VeyraWireframe({ compact }: { compact: boolean }) {
  return (
    <BlueprintFrame
      label="ESP32-S3 Offline Node"
      tag="VEYRA-01 // 192.168.4.1"
    >
      <svg
        viewBox="0 0 360 220"
        className={`h-auto w-full ${compact ? "max-h-[220px]" : "max-h-[340px]"}`}
        role="img"
        aria-label="Animated hardware wireframe for VEYRA Health offline wearable ESP32-S3 system"
      >
        {/* Wearable Watch / Strap Wireframe */}
        <path
          d="M 88 26 H 146 L 142 58 H 92 Z M 92 162 H 142 L 146 194 H 88 Z"
          fill="#121512"
          stroke="#292F29"
          strokeWidth="1.2"
        />
        <rect
          x="74"
          y="58"
          width="86"
          height="104"
          rx="10"
          fill="#121512"
          stroke="#617B61"
          strokeWidth="1.6"
        />
        {/* OLED Viewport */}
        <rect
          x="86"
          y="72"
          width="62"
          height="42"
          fill="#0B0D0B"
          stroke="#292F29"
          strokeWidth="1"
        />
        <text x="117" y="88" textAnchor="middle" fill="#617B61" fontSize="8" fontFamily="monospace">
          VEYRA-01
        </text>
        <text x="117" y="102" textAnchor="middle" fill="#F4F4EF" fontSize="8.5" fontFamily="monospace">
          STATUS: OK
        </text>

        {/* PPG Pulse Waveform */}
        <motion.path
          d="M 88 138 H 100 L 106 126 L 112 146 L 118 132 L 124 138 H 144"
          fill="none"
          stroke="#617B61"
          strokeWidth="1.5"
          animate={{ pathLength: [0.2, 1, 0.2] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Local Wi-Fi Hotspot Broadcast Arcs */}
        {[16, 28, 40].map((r, i) => (
          <motion.path
            key={r}
            d={`M ${176} ${110 - r} A ${r} ${r} 0 0 1 ${176} ${110 + r}`}
            fill="none"
            stroke="#617B61"
            strokeWidth="1.3"
            animate={{ opacity: [0.15, 0.9, 0.15] }}
            transition={{
              duration: 2.1,
              repeat: Infinity,
              delay: i * 0.35,
            }}
          />
        ))}

        {/* Subsystems Block List */}
        {[
          { y: 58, title: "MAX3010x · PULSE & SpO2" },
          { y: 94, title: "TMP117 / BME680 TEMP" },
          { y: 130, title: "OFFLINE AP · 192.168.4.1" },
          { y: 166, title: "SHA-256 PDF REPORT" },
        ].map((item) => (
          <g key={item.title} transform={`translate(226, ${item.y - 14})`}>
            <rect
              x="0"
              y="0"
              width="122"
              height="24"
              fill="#121512"
              stroke="#292F29"
              strokeWidth="1"
            />
            <text x="8" y="15" fill="#A5AAA2" fontSize="7.5" fontFamily="monospace">
              {item.title}
            </text>
          </g>
        ))}
      </svg>
    </BlueprintFrame>
  );
}
