// src/index.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

// src/core/i18n.ts
var ZH_UI = {
  __lang: "zh",
  tabTitle: "TokenFit",
  tabTitleStealth: "[SysMon] Telemetry",
  guideTitle: "TokenFit \u5DE5\u4F4D\u5FAE\u8FD0\u52A8",
  guideDesc: "\u8D81 Agent \u601D\u8003\u987A\u4FBF\u5FAE\u8FD0\u52A8\uFF1A\u63D0\u809B / \u63D0\u8E35 / \u817F\u90E8\u62C9\u4F38 / \u80A9\u9888\u653E\u677E\uFF0C\u652F\u6301\u5750\u59FF\u4E0E\u7AD9\u59FF\u3001\u591A\u4E3B\u9898\u76AE\u80A4\u878D\u5408\u4E0E\u6781\u5BA2\u9632\u7AA5\u6A21\u5F0F",
  launcherTitle: "TokenFit \xB7 \u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u300C{name}\u300D",
  launcherTitleStealth: "{title} \xB7 \u6253\u5F00\u53F3\u4FA7\u76D1\u63A7\u9762\u677F",
  // Top 4-button bar
  btnTheme: "\u4E3B\u9898",
  btnPosture: "\u59FF\u6001",
  btnStealth: "\u9632\u7AA5",
  btnSound: "\u97F3\u6548",
  btnThemeTooltip: "\u70B9\u51FB\u5FAA\u73AF\u5207\u6362\u5916\u89C2\u4E3B\u9898\uFF08\u5F53\u524D\uFF1A{label}\uFF09",
  btnPostureTooltip: "\u5207\u6362\u5750\u59FF\u5DE5\u4F4D / \u7AD9\u59FF\u5347\u964D\u684C\uFF08\u5FEB\u6377\u952E P\uFF09",
  btnStealthTooltip: "\u5207\u6362\u6781\u5BA2\u9632\u7AA5\u76D1\u63A7\u76AE\u80A4\uFF08\u5FEB\u6377\u952E S\uFF09",
  btnSoundTooltip: "\u5F00\u5173\u8282\u62CD\u63D0\u793A\u97F3\uFF08\u5FEB\u6377\u952E M\uFF09",
  stateOn: "\u5DF2\u5F00\u542F",
  stateOff: "\u5DF2\u5173\u95ED",
  stateMuted: "\u9759\u97F3",
  // Themes
  themeAuto: "\u968F\u76AE\u80A4",
  themeAurora: "\u6781\u5149\u6697",
  themeDaylight: "\u6E05\u900F\u767D",
  themeMidnight: "\u9713\u8679\u591C",
  themeSectionTitle: "\u9762\u677F\u5916\u89C2\u4E3B\u9898",
  themeModeAuto: "\u81EA\u9002\u5E94 DSH \u76AE\u80A4",
  themeModeFixed: "\u56FA\u5B9A\u4E3B\u9898",
  // Postures
  postureSeated: "\u5750\u59FF",
  postureStanding: "\u7AD9\u59FF",
  postureSeatedFull: "\u5750\u59FF\u5DE5\u4F4D",
  postureStandingFull: "\u7AD9\u59FF\u5347\u964D\u684C",
  postureSectionTitle: "\u9009\u62E9\u5DE5\u4F4D\u59FF\u6001",
  postureSectionHint: "\u9002\u914D\u666E\u901A\u684C / \u5347\u964D\u684C",
  // Companion banner
  bannerAgentAuto: "Agent \u6267\u884C\u4E2D \xB7 \u5B8C\u6210\u540E\u81EA\u52A8\u7ED3\u7B97",
  bannerAgentPinned: "Agent \u5E76\u53D1\u6267\u884C\u4E2D\uFF08\u5DF2\u56FA\u5B9A\uFF09",
  bannerPin: "\u4FDD\u6301\u5C55\u5F00",
  // Stats
  statTotalReps: "\u4ECA\u65E5\u603B\u6B21\u6570",
  statTotalMins: "\u7D2F\u8BA1\u6D3B\u8DC3",
  statStreak: "\u8FDE\u7EED\u6253\u5361",
  todayCount: "\u4ECA\u65E5 {count} \u6B21",
  // Mode selector & config
  modeSectionTitle: "\u9009\u62E9\u8FD0\u52A8\u6A21\u5F0F",
  modeSectionHint: "\u652F\u6301\u8DDF\u7EC3\u4E2D\u70ED\u5207",
  configTitle: "\u8282\u594F\u914D\u7F6E \xB7 {bpm} BPM",
  dur1m: "1 \u5206\u949F",
  dur2m: "2 \u5206\u949F",
  dur3m: "3 \u5206\u949F",
  startCta: "\u5F00\u59CB\u300C{posture} \xB7 {name}\u300D",
  autoCompanionLabel: "Agent \u7B49\u5F85\u81EA\u52A8\u4F34\u968F\u8DDF\u7EC3",
  stealthLabel: "\u6781\u5BA2\u9632\u7AA5\u76AE\u80A4\uFF08SysMon Telemetry\uFF09",
  legendTitle: "\u300C{posture} \xB7 {name}\u300D\u8BF4\u660E",
  // Active training
  elapsed: "\u5DF2\u575A\u6301",
  surpass: "\u8D85\u8D8A",
  thisSession: "\u672C\u6B21",
  hitLine: "\u5224\u5B9A\u7EBF",
  holdRemain: "\u4FDD\u6301 {sec}s",
  phaseWarmup: "{posture} \xB7 {bpm} BPM \u70ED\u8EAB",
  phaseSteady: "{posture} \xB7 {bpm} BPM \u6807\u51C6",
  phasePeak: "{posture} \xB7 {bpm} BPM \u52A0\u5F3A",
  pausedTitle: "\u5DF2\u6682\u505C",
  pausedHint: "\u6309 Space \u6216\u70B9\u51FB\u4E0B\u65B9\u7EE7\u7EED",
  rankWarmup: "\u70ED\u8EAB\u5B66\u5F92",
  // Footer
  pause: "\u6682\u505C",
  resume: "\u7EE7\u7EED",
  finish: "\u7ED3\u7B97",
  switchMode: "\u5207\u6A21\u5F0F",
  kbdPosture: "\u59FF",
  kbdBossKey: "\u8001\u677F\u952E",
  // Summary
  summaryHeader: "{icon} {posture} \xB7 {name} \u7ED3\u7B97",
  summaryDetail: "\u575A\u6301 {sec}s \xB7 \u5B8C\u6210{unit} {reps} \u6B21",
  summaryTokenTitle: "\u7B97\u529B\u4E0E\u5065\u5EB7\u8054\u52A8",
  summaryTokenBody: "\u672C\u6B21\u6D88\u8017 {tokens} Tokens\uFF0C\u540C\u6B65\u5B8C\u6210 {reps} \u6B21{unit}\u3002",
  summaryBreakdownTitle: "\u4ECA\u65E5\u5404\u6A21\u5F0F\u6253\u5361\u5206\u5E03",
  summaryRepsUnit: "{count} \u6B21",
  restartBtn: "\u518D\u6765\u4E00\u8F6E",
  backLobbyBtn: "\u5207\u6362\u59FF\u6001\u6216\u5176\u4ED6\u6A21\u5F0F"
};
var EN_UI = {
  __lang: "en",
  tabTitle: "TokenFit",
  tabTitleStealth: "[SysMon] Telemetry",
  guideTitle: "TokenFit Desk Workouts",
  guideDesc: "Turn Agent wait time into rhythm micro-workouts: Kegel, calf raises, leg stretches & neck relief across seated/standing postures with stealth mode.",
  launcherTitle: 'TokenFit \xB7 Open "{name}" in right sidebar',
  launcherTitleStealth: "{title} \xB7 Open right sidebar telemetry",
  btnTheme: "Theme",
  btnPosture: "Pose",
  btnStealth: "Stealth",
  btnSound: "Audio",
  btnThemeTooltip: "Cycle surface theme (current: {label})",
  btnPostureTooltip: "Toggle Seated / Standing posture (Shortcut: P)",
  btnStealthTooltip: "Toggle SysMon stealth telemetry skin (Shortcut: S)",
  btnSoundTooltip: "Toggle beat audio cue (Shortcut: M)",
  stateOn: "ON",
  stateOff: "OFF",
  stateMuted: "Muted",
  themeAuto: "Auto Skin",
  themeAurora: "Aurora",
  themeDaylight: "Daylight",
  themeMidnight: "Midnight",
  themeSectionTitle: "Surface Theme",
  themeModeAuto: "Follows DSH Skin",
  themeModeFixed: "Fixed Theme",
  postureSeated: "Seated",
  postureStanding: "Standing",
  postureSeatedFull: "Seated Desk",
  postureStandingFull: "Standing Desk",
  postureSectionTitle: "Desk Posture",
  postureSectionHint: "Seated or Standing desk",
  bannerAgentAuto: "Agent running \xB7 Auto-settle when done",
  bannerAgentPinned: "Agent running concurrently (Pinned)",
  bannerPin: "Keep Open",
  statTotalReps: "Today Reps",
  statTotalMins: "Active Time",
  statStreak: "Streak",
  todayCount: "{count} today",
  modeSectionTitle: "Workout Mode",
  modeSectionHint: "Hot-swap anytime",
  configTitle: "Rhythm \xB7 {bpm} BPM",
  dur1m: "1 min",
  dur2m: "2 min",
  dur3m: "3 min",
  startCta: "Start {posture} \xB7 {name}",
  autoCompanionLabel: "Auto-companion on long Agent waits",
  stealthLabel: "Geek Stealth Skin (SysMon Telemetry)",
  legendTitle: "{posture} \xB7 {name} Guide",
  elapsed: "Elapsed",
  surpass: "Top",
  thisSession: "Reps",
  hitLine: "HIT LINE",
  holdRemain: "{sec}s left",
  phaseWarmup: "{posture} \xB7 {bpm} BPM Warmup",
  phaseSteady: "{posture} \xB7 {bpm} BPM Steady",
  phasePeak: "{posture} \xB7 {bpm} BPM Peak",
  pausedTitle: "Paused",
  pausedHint: "Press Space or click Resume below",
  rankWarmup: "Warmup",
  pause: "Pause",
  resume: "Resume",
  finish: "Finish",
  switchMode: "Modes",
  kbdPosture: "Pose",
  kbdBossKey: "Boss Key",
  summaryHeader: "{icon} {posture} \xB7 {name} Complete",
  summaryDetail: "{sec}s elapsed \xB7 {reps} {unit} reps",
  summaryTokenTitle: "Compute \xD7 Health Sync",
  summaryTokenBody: "Used {tokens} Tokens while completing {reps} {unit} reps.",
  summaryBreakdownTitle: "Today Breakdown by Mode",
  summaryRepsUnit: "{count} reps",
  restartBtn: "Run Another Round",
  backLobbyBtn: "Switch Posture or Mode"
};
var EN_MODES = {
  kegel: {
    shortName: "Kegel",
    unitLabel: "Kegel",
    postureVariant: {
      seated: {
        name: "Stealth Kegel",
        stealthStars: "Stealth \u2605\u2605\u2605\u2605\u2605",
        tag: "Seated Pelvic Core",
        desc: "Phased training: 3s warmup, crisp 0.4s pulses & 5s lifts",
        legend: {
          short: "Short block: Quick Pulse (0.4s) \u2014 snappy fast-twitch contractions",
          long: "Long bar: Deep Lift (3\u20135s) \u2014 sustained upward lift while breathing",
          rest: "Blank gap: Relax \u2014 fully release tension between sets"
        },
        cues: {
          short: {
            title: "Quick Pulse!",
            sub: "Keep posture still, contract briskly & release",
            stealthTitle: "MINOR_GC",
            stealthSub: "gc_pause: 1.1ms \xB7 sync ok"
          },
          long: {
            title: "Hold & Lift",
            sub: "Sustain upward lift with steady breathing",
            stealthTitle: "MEM_HOLD",
            stealthSub: "heap_lock: active \xB7 79%"
          },
          rest: {
            title: "Relax",
            sub: "Fully release pelvic floor, prep for next beat",
            stealthTitle: "IDLE",
            stealthSub: "heap_idle \xB7 pressure 21%"
          }
        },
        noteShort: "Pulse",
        noteLong: "Hold & Lift"
      },
      standing: {
        name: "Standing Kegel",
        stealthStars: "Stealth \u2605\u2605\u2605\u2605\u2605",
        tag: "Standing Core + Pelvic",
        desc: "Subtle core brace & pelvic lift at standing desk",
        legend: {
          short: "Short block: Standing Pulse \u2014 feet shoulder-width, brisk upward lift",
          long: "Long bar: Core Lift \u2014 gentle tailbone tuck & 2.5s lift, soft knees",
          rest: "Blank gap: Stand Easy \u2014 balanced weight, relaxed breath"
        },
        cues: {
          short: {
            title: "Stand Pulse!",
            sub: "Brace lower core gently, keep knees soft",
            stealthTitle: "MINOR_GC",
            stealthSub: "gc_pause: 1.0ms \xB7 stand ok"
          },
          long: {
            title: "Core Lift",
            sub: "Gentle tailbone tuck & lift, keep breathing",
            stealthTitle: "MEM_HOLD",
            stealthSub: "heap_lock: active \xB7 81%"
          },
          rest: {
            title: "Stand Easy",
            sub: "Weight even on both feet, release fully",
            stealthTitle: "IDLE",
            stealthSub: "heap_idle \xB7 pressure 19%"
          }
        },
        noteShort: "Pulse",
        noteLong: "Core Lift"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "Bronze", name: "Desk Bronze" },
      { sec: 48, pct: 72, short: "Silver", name: "Office Silver" },
      { sec: 72, pct: 86, short: "Gold", name: "Stealth Gold" },
      { sec: 96, pct: 95, short: "Diamond", name: "Core Diamond" },
      { sec: 112, pct: 99, short: "Legend", name: "Pelvic Legend" }
    ]
  },
  calf: {
    shortName: "Calf",
    unitLabel: "Calf Raise",
    postureVariant: {
      seated: {
        name: "Seated Calf Raise",
        stealthStars: "Stealth \u2605\u2605\u2605\u2605\u2606",
        tag: "Under-Desk Soleus Pump",
        desc: "Steady 10-rep pump sets + 4s peak soleus squeeze",
        legend: {
          short: "Short block: Pump Set (\xD710) \u2014 continuous rhythmic heel lifts",
          long: "Long bar: Peak Hold (4s) \u2014 squeeze calves at highest tiptoe",
          rest: "Blank gap: Shake Out \u2014 feet flat between pump sets"
        },
        cues: {
          short: {
            title: "Heel Lift!",
            sub: "Lift heels smoothly off floor, then lower",
            stealthTitle: "IO_BURST",
            stealthSub: "iops: 4.8k \xB7 latency 0.9ms"
          },
          long: {
            title: "Peak Hold",
            sub: "Hold at highest tiptoe, squeeze calves steadily",
            stealthTitle: "DMA_HOLD",
            stealthSub: "dma_stream: locked \xB7 82%"
          },
          rest: {
            title: "Heels Down",
            sub: "Feet flat on floor, release lower legs",
            stealthTitle: "BUS_IDLE",
            stealthSub: "queue_depth: 0 \xB7 idle"
          }
        },
        noteShort: "Heel Lift",
        noteLong: "Peak Hold"
      },
      standing: {
        name: "Standing Calf Raise",
        stealthStars: "Stealth \u2605\u2605\u2605\u2605\u2606",
        tag: "Bodyweight Calf Power",
        desc: "Controlled 8-rep bodyweight raises + 5s peak pause",
        legend: {
          short: "Short block: Controlled Raise (\xD78) \u2014 slow eccentric bodyweight lifts",
          long: "Long bar: Top Pause (5s) \u2014 isometric balance at peak tiptoe",
          rest: "Blank gap: Recover \u2014 lower heels softly and loosen ankles"
        },
        cues: {
          short: {
            title: "Stand Raise!",
            sub: "Steady hands on desk, push straight up on toes",
            stealthTitle: "IO_BURST",
            stealthSub: "iops: 6.2k \xB7 peak flush"
          },
          long: {
            title: "Top Pause",
            sub: "Keep ankles neutral and hold peak height",
            stealthTitle: "DMA_HOLD",
            stealthSub: "dma_stream: high \xB7 88%"
          },
          rest: {
            title: "Slow Lower",
            sub: "Lower heels softly and relax both legs",
            stealthTitle: "BUS_IDLE",
            stealthSub: "queue_depth: 0 \xB7 idle"
          }
        },
        noteShort: "Stand Raise",
        noteLong: "Top Pause"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "Rookie", name: "Calf Rookie" },
      { sec: 48, pct: 72, short: "Pumper", name: "Desk Pumper" },
      { sec: 72, pct: 86, short: "Soleus", name: "Soleus Pro" },
      { sec: 96, pct: 95, short: "Engine", name: "Leg Engine" },
      { sec: 112, pct: 99, short: "King", name: "Calf Pump King" }
    ]
  },
  stretch: {
    shortName: "Stretch",
    unitLabel: "Stretch",
    postureVariant: {
      seated: {
        name: "Seated Leg Stretch",
        stealthStars: "Stealth \u2605\u2605\u2605\u2606\u2606",
        tag: "Hamstring & Ankle Relief",
        desc: "Calm 8\u201310s alternating straight-leg static stretches",
        legend: {
          short: "Short block: Ankle Warmup \u2014 gentle opening ankle pumps",
          long: "Long bar: Static Stretch (8\u201310s) \u2014 slow left/right leg extend & flex",
          rest: "Blank gap: Switch Sides (3.5s) \u2014 lower leg calmly & breathe"
        },
        cues: {
          short: {
            title: "Ankle Pump!",
            sub: "Pull toes back firmly to mobilize ankles",
            stealthTitle: "TLB_SYNC",
            stealthSub: "tlb_flush: ok \xB7 0.4ms"
          },
          long: {
            title: "Extend & Flex",
            sub: "Straighten knee and flex toes to stretch hamstrings",
            stealthTitle: "VM_DEFRAG",
            stealthSub: "page_compact: running \xB7 74%"
          },
          rest: {
            title: "Relax Legs",
            sub: "Lower foot smoothly and loosen thighs",
            stealthTitle: "MEM_WAIT",
            stealthSub: "vm_pressure: low \xB7 18%"
          }
        },
        noteShort: "Ankle Pump",
        noteLongLeft: "Left Leg Extend",
        noteLongRight: "Right Leg Extend"
      },
      standing: {
        name: "Standing Leg Stretch",
        stealthStars: "Stealth \u2605\u2605\u2605\u2606\u2606",
        tag: "Standing Quad & Hip",
        desc: "Slow 8\u201310s alternating standing quad-curl stretches",
        legend: {
          short: "Short block: Hip Warmup \u2014 gentle opening knee raises",
          long: "Long bar: Quad Stretch (8\u201310s) \u2014 hold heel toward glute per side",
          rest: "Blank gap: Switch Sides (3.5s) \u2014 plant feet & shake out legs"
        },
        cues: {
          short: {
            title: "Knee Raise!",
            sub: "Stand tall and lift one knee to open hips",
            stealthTitle: "TLB_SYNC",
            stealthSub: "tlb_flush: stand \xB7 0.5ms"
          },
          long: {
            title: "Quad Curl",
            sub: "Hold desk steady, curl heel back to stretch quads",
            stealthTitle: "VM_DEFRAG",
            stealthSub: "page_compact: active \xB7 76%"
          },
          rest: {
            title: "Stand Easy",
            sub: "Place foot down gently before switching sides",
            stealthTitle: "MEM_WAIT",
            stealthSub: "vm_pressure: low \xB7 16%"
          }
        },
        noteShort: "Knee Raise",
        noteLongLeft: "Left Quad Curl",
        noteLongRight: "Right Quad Curl"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "Thaw", name: "Thawed Coder" },
      { sec: 48, pct: 72, short: "Limber", name: "Desk Stretcher" },
      { sec: 72, pct: 86, short: "Flex", name: "Fascia Unlocker" },
      { sec: 96, pct: 95, short: "Fluid", name: "Pain-Free Dev" },
      { sec: 112, pct: 99, short: "Master", name: "Flex Master" }
    ]
  },
  neck: {
    shortName: "Neck",
    unitLabel: "Neck Relief",
    postureVariant: {
      seated: {
        name: "Seated Neck & Traps",
        stealthStars: "Stealth \u2605\u2605\u2605\u2606\u2606",
        tag: "Trapezius Tension Relief",
        desc: "Breath-paced 2.5s inhale shrugs + 6s chin-tuck holds",
        legend: {
          short: "Short block: Inhale Shrug (2.5s) \u2014 slow breath-in lift, then drop",
          long: "Long bar: Chin Tuck (6s) \u2014 depress shoulders & pinch blades gently",
          rest: "Blank gap: Long Exhale (4s) \u2014 let shoulders melt heavy"
        },
        cues: {
          short: {
            title: "Shrug & Drop!",
            sub: "Lift shoulders on inhale, drop tension on exhale",
            stealthTitle: "IRQ_PULSE",
            stealthSub: "irq_balance: ok \xB7 0.6ms"
          },
          long: {
            title: "Chin Tuck",
            sub: "Draw chin back & pinch shoulder blades gently",
            stealthTitle: "CORE_COOL",
            stealthSub: "thermal_throttle: -6\xB0C"
          },
          rest: {
            title: "Relax Shoulders",
            sub: "Exhale and let shoulders melt downward",
            stealthTitle: "SCHED_IDLE",
            stealthSub: "cpu_load: 0.14 \xB7 idle"
          }
        },
        noteShort: "Shrug",
        noteLong: "Chin Tuck"
      },
      standing: {
        name: "Standing Chest Open",
        stealthStars: "Stealth \u2605\u2605\u2605\u2606\u2606",
        tag: "Posture & Chest Opener",
        desc: "Breath-paced 2.5s shrugs + 6s standing chest opener",
        legend: {
          short: "Short block: Inhale Shrug (2.5s) \u2014 slow lift on inhale, drop clean",
          long: "Long bar: Chest Open (6s) \u2014 draw arms back & open rounded chest",
          rest: "Blank gap: Long Exhale (4s) \u2014 arms loose, tall neutral spine"
        },
        cues: {
          short: {
            title: "Stand Shrug!",
            sub: "Lift shoulders toward ears then release fully",
            stealthTitle: "IRQ_PULSE",
            stealthSub: "irq_balance: stand \xB7 0.5ms"
          },
          long: {
            title: "Chest Open",
            sub: "Draw arms back, open chest & undo rounded shoulders",
            stealthTitle: "CORE_COOL",
            stealthSub: "thermal_throttle: -8\xB0C"
          },
          rest: {
            title: "Arms Loose",
            sub: "Exhale naturally, keep crown of head tall",
            stealthTitle: "SCHED_IDLE",
            stealthSub: "cpu_load: 0.11 \xB7 idle"
          }
        },
        noteShort: "Stand Shrug",
        noteLong: "Chest Open"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "Untie", name: "Trap Untier" },
      { sec: 48, pct: 72, short: "Tall", name: "Upright Dev" },
      { sec: 72, pct: 86, short: "Calm", name: "Tension Buster" },
      { sec: 96, pct: 95, short: "Spine", name: "Spine Guardian" },
      { sec: 112, pct: 99, short: "Swan", name: "Swan Legend" }
    ]
  }
};
function normalizeLocale(raw) {
  if (!raw) return "zh";
  return raw.toLowerCase().startsWith("en") ? "en" : "zh";
}
function detectBrowserLocale() {
  if (typeof document !== "undefined" && document.documentElement?.lang) {
    return normalizeLocale(document.documentElement.lang);
  }
  if (typeof navigator !== "undefined" && navigator.language) {
    return normalizeLocale(navigator.language);
  }
  return "zh";
}
function t(locale, key, vars) {
  const dict = locale === "en" ? EN_UI : ZH_UI;
  let msg = dict[key] ?? ZH_UI[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      msg = msg.replaceAll(`{${k}}`, String(v));
    }
  }
  return msg;
}

// src/core/exercises.ts
var POSTURES = {
  seated: {
    id: "seated",
    icon: "\u{1FA91}",
    label: "\u5750\u59FF",
    fullLabel: "\u5750\u59FF\u5DE5\u4F4D",
    stealthLabel: "ENV_SIT"
  },
  standing: {
    id: "standing",
    icon: "\u{1F9CD}",
    label: "\u7AD9\u59FF",
    fullLabel: "\u7AD9\u59FF\u5347\u964D\u684C",
    stealthLabel: "ENV_STAND"
  }
};
var MODE_ORDER = ["kegel", "calf", "stretch", "neck"];
var STEALTH_RANKS = [
  { sec: 24, pct: 45, short: "L1", name: "L1 WARMUP_OK" },
  { sec: 48, pct: 72, short: "L2", name: "L2 PAGE_ALIGN" },
  { sec: 72, pct: 86, short: "L3", name: "L3 HEAP_STABLE" },
  { sec: 96, pct: 95, short: "L4", name: "L4 CORE_LOCKED" },
  { sec: 112, pct: 99, short: "L5", name: "L5 COMPACT_MAX" }
];
var MODES = {
  kegel: {
    id: "kegel",
    shortName: "\u63D0\u809B",
    icon: "\u{1F3B5}",
    cmd: "/kegel",
    bpm: 120,
    scrollSpeed: 1.12,
    unitLabel: "\u63D0\u809B",
    stealthTitle: "[SysMon] Heap & GC",
    stealthIcon: "GC",
    stealthSub: "gc_worker \xB7 120Hz",
    stealthLegend: {
      short: "MINOR_GC \u2014 0.4s \u9AD8\u9891\u8109\u51B2\u56DE\u6536",
      long: "FULL_GC_LOCK \u2014 3~5s \u6DF1\u5EA6\u5806\u9501\u5B9A",
      rest: "HEAP_IDLE \u2014 \u7A7A\u95F2\u57FA\u7EBF\u7A97\u53E3"
    },
    postureVariant: {
      seated: {
        name: "\u9690\u5F62\u63D0\u809B",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2605\u2605",
        tag: "\u5FEB\u6162\u808C\u5206\u6BB5\u6FC0\u6D3B",
        desc: "3s \u70ED\u8EAB \u2192 0.4s \u9AD8\u9891\u5FEB\u6536 \u2192 5s \u6162\u808C\u63D0\u62C9",
        legend: {
          short: "\u77ED\u5757\uFF1A\u5FEB\u6536\u8109\u51B2 (0.4s) \u2014 \u8FDE\u7EED 6 \u62CD\u9AD8\u9891\u5FEB\u6536\u5FEB\u653E",
          long: "\u957F\u6761\uFF1A\u6162\u808C\u63D0\u62C9 (3~5s) \u2014 \u6301\u7EED\u5411\u4E0A\u63D0\u62C9\uFF0C\u4FDD\u6301\u5747\u5300\u547C\u5438",
          rest: "\u7A7A\u767D\u533A\uFF1A\u5F7B\u5E95\u653E\u677E \u2014 \u7EC4\u95F4\u9AA8\u76C6\u56DE\u4E2D\u7ACB\u4F4D\u6062\u590D"
        },
        cues: {
          short: {
            title: "\u5FEB\u6536!",
            sub: "\u4FDD\u6301\u4E0A\u8EAB\u4E0D\u52A8\uFF0C\u5FEB\u901F\u6536\u7F29\u76C6\u5E95\u808C",
            stealthTitle: "MINOR_GC",
            stealthSub: "gc_pause: 1.1ms \xB7 sync ok"
          },
          long: {
            title: "\u6536\u7D27\u63D0\u62C9",
            sub: "\u6301\u7EED\u5411\u4E0A\u63D0\u62C9\uFF0C\u547C\u5438\u5E73\u7A33\u4E0D\u618B\u6C14",
            stealthTitle: "MEM_HOLD",
            stealthSub: "heap_lock: active \xB7 79%"
          },
          rest: {
            title: "\u653E\u677E",
            sub: "\u5B8C\u5168\u653E\u677E\u76C6\u5E95\u808C\uFF0C\u51C6\u5907\u4E0B\u4E00\u62CD",
            stealthTitle: "IDLE",
            stealthSub: "heap_idle \xB7 pressure 21%"
          }
        },
        noteShort: "\u5FEB\u6536",
        noteLong: "\u6536\u7D27\u63D0\u62C9"
      },
      standing: {
        name: "\u7AD9\u59FF\u63D0\u809B",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2605\u2605",
        tag: "\u7AD9\u59FF\u6838\u5FC3 + \u76C6\u5E95",
        desc: "\u5FAE\u6536\u8179\u63D0\u81C0\uFF0C\u7AD9\u7ACB\u6539\u5584\u9AA8\u76C6\u524D\u503E",
        legend: {
          short: "\u77ED\u5757\uFF1A\u7AD9\u59FF\u5FEB\u6536 \u2014 \u53CC\u811A\u4E0E\u80A9\u540C\u5BBD\uFF0C\u8F7B\u6536\u8179\u5FEB\u63D0",
          long: "\u957F\u6761\uFF1A\u6838\u5FC3\u63D0\u62C9 \u2014 \u5C3E\u9AA8\u5FAE\u5377\u5411\u4E0A\u63D0\u62C9 2.5s\uFF0C\u4E0D\u9501\u819D",
          rest: "\u7A7A\u767D\u533A\uFF1A\u7AD9\u7ACB\u653E\u677E \u2014 \u819D\u76D6\u5FAE\u677E\uFF0C\u81EA\u7136\u547C\u5438"
        },
        cues: {
          short: {
            title: "\u7AD9\u59FF\u5FEB\u6536!",
            sub: "\u5FAE\u6536\u5C0F\u8179\u4E0E\u76C6\u5E95\uFF0C\u819D\u76D6\u4E0D\u9501\u6B7B",
            stealthTitle: "MINOR_GC",
            stealthSub: "gc_pause: 1.0ms \xB7 stand ok"
          },
          long: {
            title: "\u6838\u5FC3\u63D0\u62C9",
            sub: "\u5C3E\u9AA8\u5FAE\u5377\u5411\u4E0A\u63D0\u62C9\uFF0C\u6539\u5584\u9AA8\u76C6\u524D\u503E",
            stealthTitle: "MEM_HOLD",
            stealthSub: "heap_lock: active \xB7 81%"
          },
          rest: {
            title: "\u7AD9\u7ACB\u653E\u677E",
            sub: "\u91CD\u5FC3\u5747\u5300\u843D\u5728\u53CC\u811A\uFF0C\u51C6\u5907\u4E0B\u4E00\u62CD",
            stealthTitle: "IDLE",
            stealthSub: "heap_idle \xB7 pressure 19%"
          }
        },
        noteShort: "\u5FEB\u6536",
        noteLong: "\u6838\u5FC3\u63D0\u62C9"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "\u9752\u94DC", name: "\u6478\u9C7C\u9752\u94DC" },
      { sec: 48, pct: 72, short: "\u767D\u94F6", name: "\u5DE5\u4F4D\u767D\u94F6" },
      { sec: 72, pct: 86, short: "\u9EC4\u91D1", name: "\u9690\u5F62\u9EC4\u91D1" },
      { sec: 96, pct: 95, short: "\u94BB\u77F3", name: "\u6838\u5FC3\u94BB\u77F3" },
      { sec: 112, pct: 99, short: "\u738B\u8005", name: "\u76C6\u5E95\u738B\u8005" }
    ],
    buildChart(dur, variant) {
      const out = [];
      let t2 = 1.8;
      const p1End = Math.min(24, dur * 0.25);
      while (t2 < p1End - 3 && t2 < dur - 3.5) {
        out.push({
          start: t2,
          dur: 3,
          type: "long",
          label: variant.noteLong ?? "\u6536\u7D27\u63D0\u62C9",
          stealthLabel: "FULL_GC_LOCK",
          counted: false
        });
        t2 += 6;
      }
      const p2End = Math.min(64, dur * 0.58);
      while (t2 < p2End - 2 && t2 < dur - 2.5) {
        for (let i = 0; i < 6 && t2 < dur - 2; i++) {
          out.push({
            start: t2,
            dur: 0.4,
            type: "short",
            label: variant.noteShort,
            stealthLabel: "MINOR_GC",
            counted: false
          });
          t2 += 0.9;
        }
        t2 += 2.4;
      }
      let cycle = 0;
      while (t2 < dur - 2.5) {
        if (cycle % 3 !== 2 && t2 < dur - 5.5) {
          out.push({
            start: t2,
            dur: 5,
            type: "long",
            label: variant.noteLong ?? "\u6536\u7D27\u63D0\u62C9",
            stealthLabel: "FULL_GC_LOCK",
            counted: false
          });
          t2 += 8.5;
        } else {
          for (let i = 0; i < 4 && t2 < dur - 2; i++) {
            out.push({
              start: t2,
              dur: 0.4,
              type: "short",
              label: variant.noteShort,
              stealthLabel: "MINOR_GC",
              counted: false
            });
            t2 += 0.9;
          }
          t2 += 2.6;
        }
        cycle++;
      }
      return out;
    }
  },
  calf: {
    id: "calf",
    shortName: "\u63D0\u8E35",
    icon: "\u{1F9B6}",
    cmd: "/calf",
    bpm: 92,
    bpmByPosture: { seated: 92, standing: 76 },
    scrollSpeed: 0.92,
    unitLabel: "\u63D0\u8E35",
    stealthTitle: "[SysMon] I/O Pump",
    stealthIcon: "IO",
    stealthSub: "io_flush \xB7 92Hz",
    stealthLegend: {
      short: "IO_BURST \u2014 8~10 \u8FDE\u53D1\u6CF5\u8840\u541E\u5410",
      long: "DMA_HOLD \u2014 4~5s \u5CF0\u503C\u901A\u9053\u9501\u5B9A",
      rest: "BUS_IDLE \u2014 \u7EC4\u95F4\u603B\u7EBF\u6062\u590D\u7A97\u53E3"
    },
    postureVariant: {
      seated: {
        name: "\u5750\u59FF\u63D0\u8E35",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2605\u2606",
        tag: "10 \u8FDE\u7EC4\u6CF5\u8840\u8282\u594F",
        desc: "10 \u6B21\u7A33\u5B9A\u8FDE\u7EC4\u8E2E\u811A + 4s \u9876\u5CF0\u4FDD\u6301",
        legend: {
          short: "\u77ED\u5757\uFF1A\u8FDE\u7EC4\u8E2E\u811A (\xD710) \u2014 1.6s/\u62CD\u7A33\u5B9A\u8282\u594F\u4FC3\u9759\u8109\u56DE\u6D41",
          long: "\u957F\u6761\uFF1A\u9876\u5CF0\u4FDD\u6301 (4s) \u2014 \u7EC4\u672B\u62AC\u81F3\u6700\u9AD8\u70B9\u9759\u529B\u6536\u7D27",
          rest: "\u7A7A\u767D\u533A\uFF1A\u843D\u5730\u6296\u677E \u2014 \u7EC4\u95F4\u53CC\u811A\u5E73\u653E 3s \u653E\u677E\u5C0F\u817F"
        },
        cues: {
          short: {
            title: "\u8E2E\u811A\u5FEB\u62AC!",
            sub: "\u811A\u8DDF\u79BB\u5730\u53D1\u529B\uFF0C\u8F7B\u843D\u56DE\u5730\u9762",
            stealthTitle: "IO_BURST",
            stealthSub: "iops: 4.8k \xB7 latency 0.9ms"
          },
          long: {
            title: "\u9876\u5CF0\u4FDD\u6301",
            sub: "\u811A\u8DDF\u63D0\u5230\u6700\u9AD8\uFF0C\u611F\u53D7\u5C0F\u817F\u6536\u7D27",
            stealthTitle: "DMA_HOLD",
            stealthSub: "dma_stream: locked \xB7 82%"
          },
          rest: {
            title: "\u811A\u8DDF\u56DE\u843D",
            sub: "\u53CC\u811A\u5E73\u653E\u653E\u677E\u5C0F\u817F\uFF0C\u51C6\u5907\u4E0B\u62CD",
            stealthTitle: "BUS_IDLE",
            stealthSub: "queue_depth: 0 \xB7 idle"
          }
        },
        noteShort: "\u8E2E\u811A\u62AC\u8DDF",
        noteLong: "\u9876\u5CF0\u4FDD\u6301"
      },
      standing: {
        name: "\u7AD9\u59FF\u63D0\u8E35",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2605\u2606",
        tag: "8 \u8FDE\u7EC4\u6162\u901F\u81EA\u91CD",
        desc: "8 \u6B21\u63A7\u901F\u81EA\u91CD\u63D0\u8E35 + 5s \u9876\u5CF0\u60AC\u505C",
        legend: {
          short: "\u77ED\u5757\uFF1A\u63A7\u901F\u63D0\u8E35 (\xD78) \u2014 2.2s/\u62CD\u5FEB\u8D77\u6162\u843D\u5F3A\u5316\u8153\u80A0\u808C",
          long: "\u957F\u6761\uFF1A\u6700\u9AD8\u70B9\u60AC\u505C (5s) \u2014 \u7EC4\u672B\u8E2E\u811A\u9876\u5CF0\u7A33\u4F4F\u611F\u53D7\u6CF5\u611F",
          rest: "\u7A7A\u767D\u533A\uFF1A\u6162\u843D\u6062\u590D \u2014 \u811A\u8DDF\u8F7B\u843D\u56DE\u5730 3.5s \u6296\u677E\u811A\u8E1D"
        },
        cues: {
          short: {
            title: "\u76F4\u7ACB\u63D0\u8E35!",
            sub: "\u8F7B\u6276\u5347\u964D\u684C\u4FDD\u6301\u5E73\u8861\uFF0C\u5782\u76F4\u5411\u4E0A\u9876\u8D77",
            stealthTitle: "IO_BURST",
            stealthSub: "iops: 6.2k \xB7 peak flush"
          },
          long: {
            title: "\u6700\u9AD8\u70B9\u60AC\u505C",
            sub: "\u811A\u8E1D\u7A33\u4F4F\u4E0D\u5916\u7FFB\uFF0C\u5C0F\u817F\u6301\u7EED\u53D1\u529B",
            stealthTitle: "DMA_HOLD",
            stealthSub: "dma_stream: high \xB7 88%"
          },
          rest: {
            title: "\u63A7\u5236\u6162\u843D",
            sub: "\u811A\u8DDF\u8F7B\u843D\u56DE\u5730\u9762\uFF0C\u5FAE\u5FAE\u653E\u677E\u53CC\u817F",
            stealthTitle: "BUS_IDLE",
            stealthSub: "queue_depth: 0 \xB7 idle"
          }
        },
        noteShort: "\u76F4\u7ACB\u63D0\u8E35",
        noteLong: "\u60AC\u505C\u4FDD\u6301"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "\u65B0\u624B", name: "\u6296\u817F\u65B0\u624B" },
      { sec: 48, pct: 72, short: "\u6CF5\u8840", name: "\u684C\u4E0B\u6CF5\u8840\u624B" },
      { sec: 72, pct: 86, short: "\u7A33\u5065", name: "\u6BD4\u76EE\u9C7C\u8FBE\u4EBA" },
      { sec: 96, pct: 95, short: "\u71C3\u8102", name: "\u4E0B\u80A2\u53D1\u52A8\u673A" },
      { sec: 112, pct: 99, short: "\u6CF5\u738B", name: "\u5C0F\u817F\u6CF5\u8840\u738B" }
    ],
    buildChart(dur, variant, postureId) {
      const out = [];
      let t2 = 1.8;
      const isStanding = postureId === "standing";
      const repsPerSet = isStanding ? 8 : 10;
      const repDur = isStanding ? 1.1 : 0.85;
      const repStep = isStanding ? 2.2 : 1.6;
      const holdDur = isStanding ? 5 : 4;
      const setRest = isStanding ? 3.5 : 3;
      while (t2 < dur - 3) {
        for (let i = 0; i < repsPerSet && t2 < dur - 2.5; i++) {
          out.push({
            start: t2,
            dur: repDur,
            type: "short",
            label: variant.noteShort,
            stealthLabel: "IO_BURST",
            counted: false
          });
          t2 += repStep;
        }
        t2 += 0.8;
        if (t2 < dur - holdDur - 0.5) {
          out.push({
            start: t2,
            dur: holdDur,
            type: "long",
            label: variant.noteLong ?? "\u9876\u5CF0\u4FDD\u6301",
            stealthLabel: "DMA_HOLD",
            counted: false
          });
          t2 += holdDur + setRest;
        } else {
          t2 += setRest;
        }
      }
      return out;
    }
  },
  stretch: {
    id: "stretch",
    shortName: "\u62C9\u4F38",
    icon: "\u{1F9B5}",
    cmd: "/stretch",
    bpm: 60,
    scrollSpeed: 0.42,
    unitLabel: "\u62C9\u4F38",
    stealthTitle: "[SysMon] Page Align",
    stealthIcon: "PG",
    stealthSub: "vm_defrag \xB7 60Hz",
    stealthLegend: {
      short: "TLB_SYNC \u2014 \u5F00\u573A\u9884\u70ED\u9875\u5BF9\u9F50",
      long: "VM_DEFRAG \u2014 8~10s \u6162\u901F\u8FDE\u7EED\u6574\u7406",
      rest: "MEM_WAIT \u2014 3.5s \u6362\u8FB9\u7F13\u51B2\u7A97\u53E3"
    },
    postureVariant: {
      seated: {
        name: "\u5750\u59FF\u817F\u90E8\u62C9\u4F38",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2606\u2606",
        tag: "\u6162\u901F 8~10s \u9759\u6001\u62C9\u4F38",
        desc: "60 BPM \u8212\u7F13\u8282\u594F\uFF1A\u5DE6\u53F3\u817F\u4EA4\u66FF 8~10s \u4F38\u76F4\u52FE\u811A",
        legend: {
          short: "\u77ED\u5757\uFF1A\u5F00\u573A\u8E1D\u6CF5 \u2014 \u4EC5\u5F00\u573A 4 \u6B21\u8F7B\u7F13\u52FE\u811A\u6FC0\u6D3B\u5173\u8282",
          long: "\u957F\u6761\uFF1A\u9759\u6001\u62C9\u4F38 (8~10s) \u2014 \u5DE6\u53F3\u817F\u4EA4\u66FF\u6C34\u5E73\u4F38\u76F4\u52FE\u811A\u6DF1\u547C\u5438",
          rest: "\u7A7A\u767D\u533A\uFF1A\u7F13\u6162\u6362\u8FB9 (3.5s) \u2014 \u6536\u817F\u653E\u677E\u518D\u6362\u53E6\u4E00\u4FA7"
        },
        cues: {
          short: {
            title: "\u8E1D\u6CF5\u52FE\u811A!",
            sub: "\u811A\u5C16\u7528\u529B\u5411\u56DE\u52FE\uFF0C\u6D3B\u52A8\u8E1D\u5173\u8282",
            stealthTitle: "TLB_SYNC",
            stealthSub: "tlb_flush: ok \xB7 0.4ms"
          },
          long: {
            title: "\u4F38\u76F4\u4FDD\u6301",
            sub: "\u819D\u76D6\u4F38\u76F4\u3001\u811A\u5C16\u56DE\u52FE\uFF0C\u611F\u53D7\u817F\u540E\u62C9\u4F38",
            stealthTitle: "VM_DEFRAG",
            stealthSub: "page_compact: running \xB7 74%"
          },
          rest: {
            title: "\u5C48\u819D\u653E\u677E",
            sub: "\u7F13\u6162\u653E\u4E0B\u817F\u90E8\uFF0C\u653E\u677E\u5927\u817F\u524D\u4FA7",
            stealthTitle: "MEM_WAIT",
            stealthSub: "vm_pressure: low \xB7 18%"
          }
        },
        noteShort: "\u8E1D\u6CF5\u52FE\u811A",
        noteLongLeft: "\u5DE6\u817F\u4F38\u76F4\u52FE\u811A",
        noteLongRight: "\u53F3\u817F\u4F38\u76F4\u52FE\u811A"
      },
      standing: {
        name: "\u7AD9\u59FF\u817F\u90E8\u62C9\u4F38",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2606\u2606",
        tag: "\u6162\u901F 8~10s \u80A1\u56DB\u62C9\u4F38",
        desc: "60 BPM \u6162\u8282\u594F\uFF1A\u5DE6\u53F3\u817F\u4EA4\u66FF 8~10s \u540E\u52FE\u9759\u6001\u62C9\u4F38",
        legend: {
          short: "\u77ED\u5757\uFF1A\u5F00\u573A\u63D0\u819D \u2014 \u4EC5\u5F00\u573A 4 \u6B21\u8F7B\u7F13\u63D0\u819D\u6D3B\u52A8\u9ACB\u90E8",
          long: "\u957F\u6761\uFF1A\u540E\u52FE\u9759\u6001\u62C9\u4F38 (8~10s) \u2014 \u6276\u684C\u5355\u4FA7\u811A\u8DDF\u5411\u81C0\u540E\u4FDD\u6301",
          rest: "\u7A7A\u767D\u533A\uFF1A\u7F13\u6162\u6362\u8FB9 (3.5s) \u2014 \u53CC\u811A\u7AD9\u7A33\u653E\u677E\u518D\u5207\u6362"
        },
        cues: {
          short: {
            title: "\u539F\u5730\u63D0\u819D!",
            sub: "\u4FDD\u6301\u8EAF\u5E72\u76F4\u7ACB\uFF0C\u5355\u4FA7\u5927\u817F\u8F7B\u62AC\u6FC0\u6D3B",
            stealthTitle: "TLB_SYNC",
            stealthSub: "tlb_flush: stand \xB7 0.5ms"
          },
          long: {
            title: "\u540E\u52FE\u817F\u62C9\u4F38",
            sub: "\u6276\u7A33\u684C\u9762\uFF0C\u811A\u8DDF\u5411\u81C0\u540E\u6536\u7D27\u62C9\u4F38\u5927\u817F\u524D\u4FA7",
            stealthTitle: "VM_DEFRAG",
            stealthSub: "page_compact: active \xB7 76%"
          },
          rest: {
            title: "\u7AD9\u7ACB\u653E\u677E",
            sub: "\u7F13\u6162\u653E\u56DE\u652F\u6491\u811A\uFF0C\u51C6\u5907\u5207\u6362\u53E6\u4E00\u4FA7",
            stealthTitle: "MEM_WAIT",
            stealthSub: "vm_pressure: low \xB7 16%"
          }
        },
        noteShort: "\u539F\u5730\u63D0\u819D",
        noteLongLeft: "\u5DE6\u817F\u540E\u52FE\u62C9\u4F38",
        noteLongRight: "\u53F3\u817F\u540E\u52FE\u62C9\u4F38"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "\u89E3\u51BB", name: "\u89E3\u51BB\u7801\u519C" },
      { sec: 48, pct: 72, short: "\u8212\u5C55", name: "\u5DE5\u4F4D\u8212\u5C55\u5E08" },
      { sec: 72, pct: 86, short: "\u67D4\u97E7", name: "\u7B4B\u819C\u677E\u89E3\u8005" },
      { sec: 96, pct: 95, short: "\u8F7B\u76C8", name: "\u65E0\u75DB\u4E45\u5750\u4FA0" },
      { sec: 112, pct: 99, short: "\u5927\u5E08", name: "\u67D4\u97E7\u5927\u5B97\u5E08" }
    ],
    buildChart(dur, variant) {
      const out = [];
      let t2 = 2;
      for (let i = 0; i < 4 && t2 < Math.min(14, dur - 12); i++) {
        out.push({
          start: t2,
          dur: 1.2,
          type: "short",
          label: variant.noteShort,
          stealthLabel: "TLB_SYNC",
          counted: false
        });
        t2 += 2.4;
      }
      t2 += 1.4;
      let sideIdx = 0;
      while (t2 < dur - 7) {
        const isLeft = sideIdx % 2 === 0;
        const holdDur = sideIdx < 2 ? 8 : 10;
        const actualDur = Math.min(holdDur, dur - t2 - 1.5);
        if (actualDur < 6) break;
        const side = isLeft ? variant.noteLongLeft ?? "\u5DE6\u817F\u62C9\u4F38" : variant.noteLongRight ?? "\u53F3\u817F\u62C9\u4F38";
        out.push({
          start: t2,
          dur: actualDur,
          type: "long",
          label: side,
          stealthLabel: isLeft ? "VM_DEFRAG_L" : "VM_DEFRAG_R",
          customCue: side,
          counted: false
        });
        t2 += actualDur + 3.5;
        sideIdx++;
      }
      return out;
    }
  },
  neck: {
    id: "neck",
    shortName: "\u80A9\u9888",
    icon: "\u{1F9D8}",
    cmd: "/neck",
    bpm: 56,
    scrollSpeed: 0.52,
    unitLabel: "\u80A9\u9888\u653E\u677E",
    stealthTitle: "[SysMon] CPU Yield",
    stealthIcon: "CY",
    stealthSub: "sched_idle \xB7 56Hz",
    stealthLegend: {
      short: "IRQ_PULSE \u2014 2.5s \u6162\u5438\u6C14\u91CA\u538B",
      long: "CORE_COOL \u2014 6.0s \u6DF1\u5EA6\u6563\u70ED\u4FDD\u6301",
      rest: "SCHED_IDLE \u2014 4.0s \u957F\u547C\u6C14\u677E\u5F1B"
    },
    postureVariant: {
      seated: {
        name: "\u5750\u59FF\u80A9\u9888\u653E\u677E",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2606\u2606",
        tag: "56 BPM \u547C\u5438\u8212\u538B\u8282\u5F8B",
        desc: "2.5s \u6162\u5438\u8038\u80A9 + 6s \u6C89\u80A9\u6536\u4E0B\u5DF4 + 4s \u6DF1\u547C\u6C14",
        legend: {
          short: "\u77ED\u5757\uFF1A\u6162\u5438\u8038\u80A9 (2.5s) \u2014 \u968F\u5438\u6C14\u8F7B\u8038\u53CC\u80A9\u518D\u5E72\u8106\u677E\u843D",
          long: "\u957F\u6761\uFF1A\u6C89\u80A9\u6536\u4E0B\u5DF4 (6s) \u2014 \u633A\u80F8\u5939\u80A9\u80DB\u4FDD\u6301 6s \u77EB\u6B63\u5706\u80A9",
          rest: "\u7A7A\u767D\u533A\uFF1A\u6DF1\u957F\u547C\u6C14 (3.5~4.5s) \u2014 \u53CC\u80A9\u5F7B\u5E95\u4E0B\u6C89\u878D\u5316\u50F5\u786C"
        },
        cues: {
          short: {
            title: "\u8038\u80A9\u91CA\u538B!",
            sub: "\u53CC\u80A9\u4E0A\u63D0\u5438\u6C14\uFF0C\u968F\u540E\u5E72\u8106\u653E\u4E0B",
            stealthTitle: "IRQ_PULSE",
            stealthSub: "irq_balance: ok \xB7 0.6ms"
          },
          long: {
            title: "\u6C89\u80A9\u6536\u4E0B\u5DF4",
            sub: "\u80A9\u80DB\u5411\u540E\u5FAE\u5939\uFF0C\u5934\u9876\u5411\u4E0A\u5EF6\u5C55",
            stealthTitle: "CORE_COOL",
            stealthSub: "thermal_throttle: -6\xB0C"
          },
          rest: {
            title: "\u81EA\u7136\u677E\u80A9",
            sub: "\u547C\u6C14\u8BA9\u53CC\u80A9\u5B8C\u5168\u6C89\u843D\u653E\u677E",
            stealthTitle: "SCHED_IDLE",
            stealthSub: "cpu_load: 0.14 \xB7 idle"
          }
        },
        noteShort: "\u8038\u80A9\u5438\u6C14",
        noteLong: "\u6C89\u80A9\u6536\u4E0B\u5DF4"
      },
      standing: {
        name: "\u7AD9\u59FF\u6269\u80F8\u5C55\u80A9",
        stealthStars: "\u9690\u853D \u2605\u2605\u2605\u2606\u2606",
        tag: "56 BPM \u6DF1\u547C\u5438\u5C55\u80F8",
        desc: "2.5s \u6162\u5438\u8038\u80A9 + 6s \u53CC\u81C2\u540E\u5C55\u6269\u80F8 + 4s \u6DF1\u547C\u6C14",
        legend: {
          short: "\u77ED\u5757\uFF1A\u6162\u5438\u8038\u80A9 (2.5s) \u2014 \u7AD9\u76F4\u968F\u5438\u6C14\u8F7B\u8038\uFF0C\u547C\u6C14\u77AC\u95F4\u677E\u843D",
          long: "\u957F\u6761\uFF1A\u6269\u80F8\u540E\u5C55 (6s) \u2014 \u53CC\u81C2\u540E\u5C55\u6253\u5F00\u80F8\u8154\u3001\u5FAE\u6536\u4E0B\u5DF4\u4FDD\u6301",
          rest: "\u7A7A\u767D\u533A\uFF1A\u5782\u81C2\u6DF1\u547C (3.5~4.5s) \u2014 \u611F\u53D7\u80A9\u80CC\u6E29\u70ED\u4E0E\u810A\u67F1\u5EF6\u5C55"
        },
        cues: {
          short: {
            title: "\u7AD9\u59FF\u8038\u80A9!",
            sub: "\u53CC\u80A9\u8D34\u8FD1\u8033\u5782\u5438\u6C14\uFF0C\u968F\u5373\u5F7B\u5E95\u677E\u843D",
            stealthTitle: "IRQ_PULSE",
            stealthSub: "irq_balance: stand \xB7 0.5ms"
          },
          long: {
            title: "\u6269\u80F8\u540E\u5C55",
            sub: "\u53CC\u81C2\u5411\u540E\u6253\u5F00\u3001\u5939\u7D27\u80A9\u80DB\u9AA8\uFF0C\u544A\u522B\u5706\u80A9",
            stealthTitle: "CORE_COOL",
            stealthSub: "thermal_throttle: -8\xB0C"
          },
          rest: {
            title: "\u5782\u81C2\u653E\u677E",
            sub: "\u547C\u6C14\u53CC\u81C2\u56DE\u5F52\u81EA\u7136\uFF0C\u4FDD\u6301\u810A\u67F1\u633A\u62D4",
            stealthTitle: "SCHED_IDLE",
            stealthSub: "cpu_load: 0.11 \xB7 idle"
          }
        },
        noteShort: "\u7AD9\u59FF\u8038\u80A9",
        noteLong: "\u6269\u80F8\u540E\u5C55"
      }
    },
    ranks: [
      { sec: 24, pct: 45, short: "\u677E\u7ED1", name: "\u80A9\u9888\u677E\u7ED1\u8005" },
      { sec: 48, pct: 72, short: "\u633A\u62D4", name: "\u5DE5\u4F4D\u633A\u62D4\u4FA0" },
      { sec: 72, pct: 86, short: "\u8212\u538B", name: "\u659C\u65B9\u808C\u514B\u661F" },
      { sec: 96, pct: 95, short: "\u4F18\u96C5", name: "\u9888\u690E\u5B88\u62A4\u795E" },
      { sec: 112, pct: 99, short: "\u5929\u9E45", name: "\u5929\u9E45\u9888\u738B\u8005" }
    ],
    buildChart(dur, variant) {
      const out = [];
      let t2 = 2;
      let cycle = 0;
      while (t2 < dur - 4) {
        if (cycle % 2 === 0) {
          for (let i = 0; i < 3 && t2 < dur - 4; i++) {
            out.push({
              start: t2,
              dur: 2.5,
              type: "short",
              label: variant.noteShort,
              stealthLabel: "IRQ_PULSE",
              counted: false
            });
            t2 += 6;
          }
          t2 += 1;
        } else {
          for (let i = 0; i < 2 && t2 < dur - 6.5; i++) {
            out.push({
              start: t2,
              dur: 6,
              type: "long",
              label: variant.noteLong ?? "\u6C89\u80A9\u6536\u4E0B\u5DF4",
              stealthLabel: "CORE_COOL",
              counted: false
            });
            t2 += 10.5;
          }
        }
        cycle++;
      }
      return out;
    }
  }
};
function getEffectiveBpm(modeId, postureId) {
  const mode = MODES[modeId];
  return mode.bpmByPosture?.[postureId] ?? mode.bpm;
}
function isExerciseModeId(value) {
  return typeof value === "string" && value in MODES;
}
function isPostureId(value) {
  return typeof value === "string" && value in POSTURES;
}
function getMode(modeId) {
  return MODES[modeId];
}
function getPosture(postureId) {
  return POSTURES[postureId];
}
function getPostureVariant(modeId, postureId, locale = "zh") {
  if (locale === "en") {
    return EN_MODES[modeId].postureVariant[postureId];
  }
  return MODES[modeId].postureVariant[postureId];
}
function getModeShortName(modeId, locale = "zh") {
  return locale === "en" ? EN_MODES[modeId].shortName : MODES[modeId].shortName;
}
function getModeUnitLabel(modeId, locale = "zh") {
  return locale === "en" ? EN_MODES[modeId].unitLabel : MODES[modeId].unitLabel;
}
function getPostureLabel(postureId, locale = "zh") {
  return postureId === "seated" ? t(locale, "postureSeated") : t(locale, "postureStanding");
}
function buildExerciseChart(modeId, postureId, durationSec, locale = "zh") {
  const mode = MODES[modeId];
  const variant = getPostureVariant(modeId, postureId, locale);
  return mode.buildChart(durationSec, variant, postureId);
}
function relabelUpcomingNotes(notes, elapsedSec, modeId, postureId, locale = "zh") {
  const variant = getPostureVariant(modeId, postureId, locale);
  let stretchIdx = 0;
  for (const note of notes) {
    if (note.start + note.dur < elapsedSec) continue;
    if (modeId === "stretch") {
      if (note.type === "short") {
        note.label = variant.noteShort;
      } else {
        const side = stretchIdx % 2 === 0 ? variant.noteLongLeft ?? (locale === "en" ? "Left Stretch" : "\u5DE6\u817F\u62C9\u4F38") : variant.noteLongRight ?? (locale === "en" ? "Right Stretch" : "\u53F3\u817F\u62C9\u4F38");
        note.label = side;
        note.customCue = side;
        stretchIdx++;
      }
    } else {
      note.label = note.type === "short" ? variant.noteShort : variant.noteLong ?? note.label;
    }
  }
}
function getRanks(modeId, stealth, locale = "zh") {
  if (stealth) return STEALTH_RANKS;
  return locale === "en" ? EN_MODES[modeId].ranks : MODES[modeId].ranks;
}
function getCurrentRank(modeId, elapsedSec, stealth, locale = "zh") {
  const ranks = getRanks(modeId, stealth, locale);
  let current = null;
  for (const tier of ranks) {
    if (elapsedSec >= tier.sec) current = tier;
  }
  return current ? current.name : stealth ? "L0 INIT" : t(locale, "rankWarmup");
}
function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const r = String(s % 60).padStart(2, "0");
  return `${m}:${r}`;
}
var SLASH_MODE_MAP = {
  "/tokenfit": "kegel",
  "/fit": "kegel",
  "/kegel": "kegel",
  "/calf": "calf",
  "/tizhong": "calf",
  "/stretch": "stretch",
  "/leg": "stretch",
  "/neck": "neck",
  "/shoulder": "neck"
};
function parseSlashCommand(input) {
  const trimmed = input.trim();
  if (!trimmed.startsWith("/")) return null;
  const lower = trimmed.toLowerCase();
  if (lower === "/fit help" || lower === "/tokenfit help") {
    return { kind: "help" };
  }
  if (lower === "/stand" || trimmed === "/\u7AD9") {
    return { kind: "posture", postureId: "standing" };
  }
  if (lower === "/sit" || trimmed === "/\u5750") {
    return { kind: "posture", postureId: "seated" };
  }
  if (lower === "/stealth") {
    return { kind: "stealth" };
  }
  const [head] = lower.split(/\s+/);
  if (!head || !(head in SLASH_MODE_MAP)) return null;
  const modeId = SLASH_MODE_MAP[head];
  let postureId;
  if (/\bstand\b|站/.test(trimmed)) postureId = "standing";
  else if (/\bsit\b|坐/.test(trimmed)) postureId = "seated";
  let durationSec;
  const durMatch = lower.match(/\b(\d+)\s*m\b/);
  if (durMatch && durMatch[1]) {
    const mins = Math.max(1, Math.min(10, Number(durMatch[1])));
    durationSec = mins * 60;
  }
  return { kind: "start", modeId, postureId, durationSec };
}

// src/core/config.ts
var THEME_ORDER = ["auto", "aurora", "daylight", "midnight"];
function isThemeId(value) {
  return typeof value === "string" && THEME_ORDER.includes(value);
}
var DEFAULT_CONFIG = {
  enabled: true,
  autoCompanion: true,
  autoTriggerDelaySec: 5,
  defaultMode: "kegel",
  defaultPosture: "seated",
  defaultTheme: "auto",
  defaultDurationSec: 120,
  stealthModeDefault: false,
  soundEnabled: false
};
function normalizeConfig(raw) {
  const src = raw ?? {};
  return {
    enabled: typeof src.enabled === "boolean" ? src.enabled : DEFAULT_CONFIG.enabled,
    autoCompanion: typeof src.autoCompanion === "boolean" ? src.autoCompanion : DEFAULT_CONFIG.autoCompanion,
    autoTriggerDelaySec: typeof src.autoTriggerDelaySec === "number" && src.autoTriggerDelaySec >= 1 ? src.autoTriggerDelaySec : DEFAULT_CONFIG.autoTriggerDelaySec,
    defaultMode: isExerciseModeId(src.defaultMode) ? src.defaultMode : DEFAULT_CONFIG.defaultMode,
    defaultPosture: isPostureId(src.defaultPosture) ? src.defaultPosture : DEFAULT_CONFIG.defaultPosture,
    defaultTheme: isThemeId(src.defaultTheme) ? src.defaultTheme : DEFAULT_CONFIG.defaultTheme,
    defaultDurationSec: typeof src.defaultDurationSec === "number" && src.defaultDurationSec >= 30 ? src.defaultDurationSec : DEFAULT_CONFIG.defaultDurationSec,
    stealthModeDefault: typeof src.stealthModeDefault === "boolean" ? src.stealthModeDefault : DEFAULT_CONFIG.stealthModeDefault,
    soundEnabled: typeof src.soundEnabled === "boolean" ? src.soundEnabled : DEFAULT_CONFIG.soundEnabled
  };
}

// src/core/storage.ts
var STATS_KEY = "dsh_token_fit_stats_v1";
var PREFS_KEY = "dsh_token_fit_prefs_v1";
function getTodayKey(now = /* @__PURE__ */ new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function getYesterdayKey(now = /* @__PURE__ */ new Date()) {
  const prev = new Date(now.getTime() - 864e5);
  return getTodayKey(prev);
}
function createEmptyStats(dateKey = getTodayKey(), streakDays = 1) {
  return {
    date: dateKey,
    totalReps: 0,
    totalSec: 0,
    streakDays,
    byMode: { kegel: 0, calf: 0, stretch: 0, neck: 0 },
    byPosture: { seated: 0, standing: 0 }
  };
}
function rolloverStatsIfNeeded(stats, now = /* @__PURE__ */ new Date()) {
  const today = getTodayKey(now);
  if (stats.date === today) return stats;
  const consecutive = stats.date === getYesterdayKey(now) && stats.totalReps > 0;
  return createEmptyStats(today, consecutive ? stats.streakDays + 1 : 1);
}
function loadBrowserStats(now = /* @__PURE__ */ new Date()) {
  try {
    if (typeof localStorage === "undefined") return createEmptyStats(getTodayKey(now));
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return createEmptyStats(getTodayKey(now));
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return createEmptyStats(getTodayKey(now));
    const normalized = {
      date: typeof parsed.date === "string" ? parsed.date : getTodayKey(now),
      totalReps: Number(parsed.totalReps) || 0,
      totalSec: Number(parsed.totalSec) || 0,
      streakDays: Math.max(1, Number(parsed.streakDays) || 1),
      byMode: {
        kegel: Number(parsed.byMode?.kegel) || 0,
        calf: Number(parsed.byMode?.calf) || 0,
        stretch: Number(parsed.byMode?.stretch) || 0,
        neck: Number(parsed.byMode?.neck) || 0
      },
      byPosture: {
        seated: Number(parsed.byPosture?.seated) || 0,
        standing: Number(parsed.byPosture?.standing) || 0
      }
    };
    return rolloverStatsIfNeeded(normalized, now);
  } catch {
    return createEmptyStats(getTodayKey(now));
  }
}
function saveBrowserStats(stats) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
  }
}
function recordRep(stats, modeId, postureId, now = /* @__PURE__ */ new Date()) {
  const fresh = rolloverStatsIfNeeded(stats, now);
  return {
    ...fresh,
    totalReps: fresh.totalReps + 1,
    byMode: {
      ...fresh.byMode,
      [modeId]: (fresh.byMode[modeId] || 0) + 1
    },
    byPosture: {
      ...fresh.byPosture,
      [postureId]: (fresh.byPosture[postureId] || 0) + 1
    }
  };
}
function recordDuration(stats, elapsedSec, now = /* @__PURE__ */ new Date()) {
  if (elapsedSec < 2) return stats;
  const fresh = rolloverStatsIfNeeded(stats, now);
  return {
    ...fresh,
    totalSec: Math.round(fresh.totalSec + elapsedSec)
  };
}
function loadBrowserPrefs(defaults) {
  const fallback = {
    modeId: defaults.defaultMode,
    postureId: defaults.defaultPosture,
    themeId: defaults.defaultTheme,
    durationSec: defaults.defaultDurationSec,
    autoCompanion: defaults.autoCompanion,
    stealth: defaults.stealthModeDefault,
    soundOn: defaults.soundEnabled
  };
  try {
    if (typeof localStorage === "undefined") return fallback;
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      modeId: isExerciseModeId(parsed.modeId) ? parsed.modeId : fallback.modeId,
      postureId: isPostureId(parsed.postureId) ? parsed.postureId : fallback.postureId,
      themeId: isThemeId(parsed.themeId) ? parsed.themeId : fallback.themeId,
      durationSec: typeof parsed.durationSec === "number" && parsed.durationSec >= 30 ? parsed.durationSec : fallback.durationSec,
      autoCompanion: typeof parsed.autoCompanion === "boolean" ? parsed.autoCompanion : fallback.autoCompanion,
      stealth: typeof parsed.stealth === "boolean" ? parsed.stealth : fallback.stealth,
      soundOn: typeof parsed.soundOn === "boolean" ? parsed.soundOn : fallback.soundOn
    };
  } catch {
    return fallback;
  }
}
function saveBrowserPrefs(prefs) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
  }
}

// src/core/engine.ts
var TokenFitEngine = class {
  running = false;
  paused = false;
  modeId = "kegel";
  postureId = "seated";
  locale = "zh";
  durationSec = 120;
  elapsedSec = 0;
  sessionReps = 0;
  notes = [];
  start(options) {
    this.modeId = options.modeId;
    this.postureId = options.postureId;
    this.locale = options.locale ?? this.locale;
    this.durationSec = Math.max(15, options.durationSec);
    this.elapsedSec = 0;
    this.sessionReps = 0;
    this.paused = false;
    this.running = true;
    this.notes = buildExerciseChart(this.modeId, this.postureId, this.durationSec, this.locale);
  }
  togglePause() {
    if (!this.running) return false;
    this.paused = !this.paused;
    return this.paused;
  }
  setPosture(nextPosture) {
    if (nextPosture === this.postureId) return;
    this.postureId = nextPosture;
    if (this.running) {
      relabelUpcomingNotes(this.notes, this.elapsedSec, this.modeId, this.postureId, this.locale);
    }
  }
  setLocale(nextLocale) {
    if (nextLocale === this.locale) return;
    this.locale = nextLocale;
    if (this.running) {
      relabelUpcomingNotes(this.notes, this.elapsedSec, this.modeId, this.postureId, this.locale);
    }
  }
  switchMode(nextMode) {
    this.modeId = nextMode;
    if (this.running) {
      this.start({
        modeId: this.modeId,
        postureId: this.postureId,
        durationSec: this.durationSec,
        locale: this.locale
      });
    }
  }
  tick(dtSec, stealth = false) {
    const safeDt = Math.max(0, Math.min(0.25, dtSec));
    let completed = false;
    if (this.running && !this.paused) {
      this.elapsedSec += safeDt;
      if (this.elapsedSec >= this.durationSec) {
        this.elapsedSec = this.durationSec;
        completed = true;
      }
    }
    let activeNote = null;
    let newlyHitNote = null;
    if (this.running) {
      for (const note of this.notes) {
        if (this.elapsedSec >= note.start && this.elapsedSec <= note.start + note.dur) {
          activeNote = note;
          if (!note.counted) {
            note.counted = true;
            this.sessionReps += 1;
            newlyHitNote = note;
          }
          break;
        }
      }
    }
    const remainSec = Math.max(0, this.durationSec - this.elapsedSec);
    const noteRemainSec = activeNote ? Math.max(0, activeNote.start + activeNote.dur - this.elapsedSec) : 0;
    const progressPct = Math.min(100, this.elapsedSec / this.durationSec * 100);
    const surpassPct = Math.min(99, Math.floor(this.elapsedSec / this.durationSec * 99));
    const rank = getCurrentRank(this.modeId, this.elapsedSec, stealth, this.locale);
    return {
      completed,
      activeNote,
      newlyHitNote,
      noteRemainSec,
      elapsedSec: this.elapsedSec,
      remainSec,
      progressPct,
      surpassPct,
      sessionReps: this.sessionReps,
      rank
    };
  }
  stop(stealth = false, tokensUsed = null) {
    if (!this.running) return null;
    const summary = {
      modeId: this.modeId,
      postureId: this.postureId,
      elapsedSec: this.elapsedSec,
      reps: this.sessionReps,
      rank: getCurrentRank(this.modeId, this.elapsedSec, stealth, this.locale),
      tokensUsed
    };
    this.running = false;
    this.paused = false;
    return summary;
  }
};

// src/index.ts
var name = "dsh-token-fit";
function getDefaultStatsFilePath() {
  const dshHome = process.env.DSH_HOME || join(homedir(), ".dsh");
  return join(dshHome, "plugins", "dsh-token-fit", "stats.json");
}
var HostStatsStore = class {
  filePath;
  constructor(filePath = getDefaultStatsFilePath()) {
    this.filePath = filePath;
  }
  read() {
    try {
      const raw = readFileSync(this.filePath, "utf8");
      const parsed = JSON.parse(raw);
      return rolloverStatsIfNeeded(parsed);
    } catch {
      return createEmptyStats();
    }
  }
  write(stats) {
    mkdirSync(dirname(this.filePath), { recursive: true });
    writeFileSync(this.filePath, `${JSON.stringify(stats, null, 2)}
`, "utf8");
  }
};
function apply(ctx, rawConfig) {
  const config = normalizeConfig(rawConfig ?? ctx.config);
  if (!config.enabled) return;
  const logger = ctx.logger?.(name);
  logger?.info(
    `Loaded dsh-token-fit (mode=${config.defaultMode}, posture=${config.defaultPosture}, autoCompanion=${config.autoCompanion})`
  );
  ctx.effect?.(() => {
    return () => {
      logger?.debug?.("Disposed dsh-token-fit host plugin");
    };
  }, "dsh-token-fit host lifecycle");
}
export {
  DEFAULT_CONFIG,
  EN_MODES,
  EN_UI,
  HostStatsStore,
  MODES,
  MODE_ORDER,
  POSTURES,
  STEALTH_RANKS,
  TokenFitEngine,
  ZH_UI,
  apply,
  buildExerciseChart,
  createEmptyStats,
  detectBrowserLocale,
  formatClock,
  getCurrentRank,
  getDefaultStatsFilePath,
  getEffectiveBpm,
  getMode,
  getModeShortName,
  getModeUnitLabel,
  getPosture,
  getPostureLabel,
  getPostureVariant,
  getRanks,
  getTodayKey,
  isExerciseModeId,
  isPostureId,
  loadBrowserPrefs,
  loadBrowserStats,
  name,
  normalizeConfig,
  normalizeLocale,
  parseSlashCommand,
  recordDuration,
  recordRep,
  relabelUpcomingNotes,
  rolloverStatsIfNeeded,
  saveBrowserPrefs,
  saveBrowserStats,
  t
};
//# sourceMappingURL=index.js.map
