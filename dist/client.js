/* dsh-token-fit v0.1.0 — DeepSeek Harness Web Client Bundle */
(function () {
  var factory = function (require) {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  HeaderLauncher: () => HeaderLauncher,
  LOCALE_NS: () => LOCALE_NS,
  TAB_ID: () => TAB_ID,
  TAB_KIND: () => TAB_KIND,
  TokenFitClientStore: () => TokenFitClientStore,
  TokenFitPanel: () => TokenFitPanel,
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var import_react4 = __toESM(require("react"), 1);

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

// src/client/components/HeaderLauncher.tsx
var import_react = __toESM(require("react"), 1);
var HeaderLauncher = ({ store, onOpen }) => {
  const snap = (0, import_react.useSyncExternalStore)(store.subscribe, store.getSnapshot, store.getSnapshot);
  const mode = getMode(snap.prefs.modeId);
  const variant = getPostureVariant(snap.prefs.modeId, snap.prefs.postureId, snap.locale);
  const stealth = snap.prefs.stealth;
  return /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: `dsh-tf-launcher${stealth ? " stealth" : ""}`,
      onClick: onOpen,
      title: stealth ? t(snap.locale, "launcherTitleStealth", { title: mode.stealthTitle }) : t(snap.locale, "launcherTitle", { name: variant.name })
    },
    snap.running && /* @__PURE__ */ import_react.default.createElement("span", { className: "dsh-tf-launcher-dot" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, stealth ? mode.stealthIcon : mode.icon),
    /* @__PURE__ */ import_react.default.createElement("span", null, stealth ? "SysMon" : "TokenFit"),
    snap.stats.totalReps > 0 && /* @__PURE__ */ import_react.default.createElement("span", { style: { opacity: 0.75, fontSize: 10.5 } }, "(", snap.stats.totalReps, ")")
  );
};

// src/client/components/TokenFitPanel.tsx
var import_react3 = __toESM(require("react"), 1);

// src/client/components/StickmanFigure.tsx
var import_react2 = __toESM(require("react"), 1);
var StickmanFigure = ({
  modeId,
  postureId,
  activeNote,
  stealth,
  telemetryPoints
}) => {
  if (stealth) {
    const pts = telemetryPoints.map((y, idx) => `${4 + idx * 7.8},${y.toFixed(1)}`).join(" ");
    return /* @__PURE__ */ import_react2.default.createElement("svg", { viewBox: "0 0 144 64", width: "140", height: "60", "aria-label": "Telemetry sparkline" }, /* @__PURE__ */ import_react2.default.createElement("line", { x1: "4", y1: "20", x2: "140", y2: "20", stroke: "var(--tf-border)", strokeDasharray: "2,2" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "4", y1: "42", x2: "140", y2: "42", stroke: "var(--tf-border)", strokeDasharray: "2,2" }), /* @__PURE__ */ import_react2.default.createElement(
      "polyline",
      {
        fill: "none",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        points: pts
      }
    ));
  }
  const isAct = Boolean(activeNote);
  const isLong = activeNote?.type === "long";
  const isRightSide = activeNote?.stealthLabel === "VM_DEFRAG_R";
  const renderFrontView = () => {
    const cx = 200;
    if (postureId === "seated") {
      let headCy2 = 24;
      let shoulderY2 = 39;
      let leftArm2 = `${cx - 16},39 ${cx - 22},55 ${cx - 18},66`;
      let rightArm2 = `${cx + 16},39 ${cx + 22},55 ${cx + 18},66`;
      let leftLeg2 = `${cx - 11},68 ${cx - 12},87 ${cx - 12},104 ${cx - 16},104`;
      let rightLeg2 = `${cx + 11},68 ${cx + 12},87 ${cx + 12},104 ${cx + 16},104`;
      let arrowPath2 = `M${cx - 4},71 L${cx},64 L${cx + 4},71`;
      if (modeId === "calf") {
        if (isAct) {
          const lift2 = isLong ? 7 : 5;
          leftLeg2 = `${cx - 11},68 ${cx - 12},${85 - lift2 / 2} ${cx - 12},${100 - lift2} ${cx - 15},104`;
          rightLeg2 = `${cx + 11},68 ${cx + 12},${85 - lift2 / 2} ${cx + 12},${100 - lift2} ${cx + 15},104`;
        }
        arrowPath2 = `M${cx - 16},92 L${cx - 12},85 L${cx - 8},92 M${cx + 8},92 L${cx + 12},85 L${cx + 16},92`;
      } else if (modeId === "stretch") {
        if (isLong) {
          if (isRightSide) {
            rightLeg2 = `${cx + 11},68 ${cx + 14},76 ${cx + 17},84 ${cx + 21},80`;
            arrowPath2 = `M${cx + 13},82 L${cx + 17},75 L${cx + 21},82`;
          } else {
            leftLeg2 = `${cx - 11},68 ${cx - 14},76 ${cx - 17},84 ${cx - 21},80`;
            arrowPath2 = `M${cx - 21},82 L${cx - 17},75 L${cx - 13},82`;
          }
        } else if (isAct) {
          leftLeg2 = `${cx - 11},68 ${cx - 12},86 ${cx - 12},100 ${cx - 17},96`;
          rightLeg2 = `${cx + 11},68 ${cx + 12},86 ${cx + 12},100 ${cx + 17},96`;
          arrowPath2 = `M${cx - 16},96 L${cx - 12},90 L${cx - 8},96 M${cx + 8},96 L${cx + 12},90 L${cx + 16},96`;
        } else {
          arrowPath2 = `M${cx - 4},88 L${cx},82 L${cx + 4},88`;
        }
      } else if (modeId === "neck") {
        if (isAct && !isLong) {
          headCy2 = 26;
          shoulderY2 = 32;
          leftArm2 = `${cx - 16},32 ${cx - 23},49 ${cx - 18},62`;
          rightArm2 = `${cx + 16},32 ${cx + 23},49 ${cx + 18},62`;
          arrowPath2 = `M${cx - 20},31 L${cx - 16},25 L${cx - 12},31 M${cx + 12},31 L${cx + 16},25 L${cx + 20},31`;
        } else if (isLong) {
          headCy2 = 21;
          shoulderY2 = 43;
          leftArm2 = `${cx - 18},43 ${cx - 25},57 ${cx - 21},67`;
          rightArm2 = `${cx + 18},43 ${cx + 25},57 ${cx + 21},67`;
          arrowPath2 = `M${cx - 20},40 L${cx - 16},46 L${cx - 12},40 M${cx + 12},40 L${cx + 16},46 L${cx + 20},40`;
        } else {
          arrowPath2 = `M${cx - 4},38 L${cx},32 L${cx + 4},38`;
        }
      }
      return /* @__PURE__ */ import_react2.default.createElement("g", { "aria-label": "Front seated view" }, /* @__PURE__ */ import_react2.default.createElement(
        "rect",
        {
          x: cx - 20,
          y: "42",
          width: "40",
          height: "30",
          rx: "4",
          fill: "none",
          stroke: "var(--tf-border)",
          strokeWidth: "1.6"
        }
      ), /* @__PURE__ */ import_react2.default.createElement("line", { x1: cx - 18, y1: "72", x2: cx - 18, y2: "106", stroke: "var(--tf-border)", strokeWidth: "2" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: cx + 18, y1: "72", x2: cx + 18, y2: "106", stroke: "var(--tf-border)", strokeWidth: "2" }), modeId === "kegel" && /* @__PURE__ */ import_react2.default.createElement(
        "circle",
        {
          className: "dsh-tf-svg-anim",
          cx,
          cy: "68",
          r: isAct ? 9 : 13,
          fill: isAct ? "var(--tf-accent-dim-strong)" : "var(--tf-accent-dim)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.8"
        }
      ), modeId === "calf" && /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(
        "ellipse",
        {
          className: "dsh-tf-svg-anim",
          cx: cx - 12,
          cy: "95",
          rx: "7",
          ry: "10",
          fill: "var(--tf-accent-dim-strong)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.4",
          opacity: isAct ? 0.92 : 0.16
        }
      ), /* @__PURE__ */ import_react2.default.createElement(
        "ellipse",
        {
          className: "dsh-tf-svg-anim",
          cx: cx + 12,
          cy: "95",
          rx: "7",
          ry: "10",
          fill: "var(--tf-accent-dim-strong)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.4",
          opacity: isAct ? 0.92 : 0.16
        }
      )), modeId === "stretch" && /* @__PURE__ */ import_react2.default.createElement(
        "ellipse",
        {
          className: "dsh-tf-svg-anim",
          cx: isLong ? isRightSide ? cx + 15 : cx - 15 : cx,
          cy: isLong ? 80 : 96,
          rx: isLong ? 11 : 18,
          ry: "10",
          fill: "var(--tf-accent-dim-strong)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.5",
          opacity: isAct ? 0.92 : 0.16
        }
      ), modeId === "neck" && /* @__PURE__ */ import_react2.default.createElement(
        "ellipse",
        {
          className: "dsh-tf-svg-anim",
          cx,
          cy: shoulderY2,
          rx: "22",
          ry: "9",
          fill: "var(--tf-accent-dim-strong)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.5",
          opacity: isAct ? 0.92 : 0.16
        }
      ), /* @__PURE__ */ import_react2.default.createElement("circle", { className: "dsh-tf-svg-anim", cx, cy: headCy2, r: "8", fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.3" }), /* @__PURE__ */ import_react2.default.createElement("line", { className: "dsh-tf-svg-anim", x1: cx, y1: headCy2 + 8, x2: cx, y2: "68", stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("line", { className: "dsh-tf-svg-anim", x1: cx - 16, y1: shoulderY2, x2: cx + 16, y2: shoulderY2, stroke: "var(--tf-text)", strokeWidth: "2.4", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: leftArm2, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: rightArm2, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: cx - 11, y1: "68", x2: cx + 11, y2: "68", stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: leftLeg2, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: rightLeg2, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("path", { className: "dsh-tf-svg-anim", d: arrowPath2, fill: "none", stroke: "var(--tf-accent)", strokeWidth: "2.1", strokeLinecap: "round", opacity: isAct ? 1 : 0.25 }));
    }
    const lift = modeId === "calf" && isAct ? isLong ? 7 : 5 : 0;
    let headCy = 18 - lift;
    let shoulderY = 35 - lift;
    const hipY = 62 - lift;
    let leftArm = `${cx - 16},${shoulderY} ${cx - 22},${52 - lift} ${cx - 21},${66 - lift}`;
    let rightArm = `${cx + 16},${shoulderY} ${cx + 22},${52 - lift} ${cx + 21},${66 - lift}`;
    let leftLeg = `${cx - 10},${hipY} ${cx - 11},${83 - lift} ${cx - 11},${104 - lift / 2} ${cx - 15},104`;
    let rightLeg = `${cx + 10},${hipY} ${cx + 11},${83 - lift} ${cx + 11},${104 - lift / 2} ${cx + 15},104`;
    let arrowPath = `M${cx - 4},65 L${cx},58 L${cx + 4},65`;
    if (modeId === "calf") {
      arrowPath = `M${cx - 15},92 L${cx - 11},85 L${cx - 7},92 M${cx + 7},92 L${cx + 11},85 L${cx + 15},92`;
    } else if (modeId === "stretch") {
      if (isLong) {
        if (isRightSide) {
          rightLeg = `${cx + 10},62 ${cx + 15},78 ${cx + 19},68`;
          rightArm = `${cx + 16},35 ${cx + 24},52 ${cx + 20},66`;
          arrowPath = `M${cx + 14},79 L${cx + 18},72 L${cx + 22},79`;
        } else {
          leftLeg = `${cx - 10},62 ${cx - 15},78 ${cx - 19},68`;
          leftArm = `${cx - 16},35 ${cx - 24},52 ${cx - 20},66`;
          arrowPath = `M${cx - 22},79 L${cx - 18},72 L${cx - 14},79`;
        }
      } else if (isAct) {
        leftLeg = `${cx - 10},62 ${cx - 16},74 ${cx - 14},89`;
        arrowPath = `M${cx - 19},70 L${cx - 15},63 L${cx - 11},70`;
      } else {
        arrowPath = `M${cx - 4},80 L${cx},73 L${cx + 4},80`;
      }
    } else if (modeId === "neck") {
      if (isAct && !isLong) {
        headCy = 20;
        shoulderY = 29;
        leftArm = `${cx - 16},29 ${cx - 22},47 ${cx - 21},61`;
        rightArm = `${cx + 16},29 ${cx + 22},47 ${cx + 21},61`;
        arrowPath = `M${cx - 20},28 L${cx - 16},22 L${cx - 12},28 M${cx + 12},28 L${cx + 16},22 L${cx + 20},28`;
      } else if (isLong) {
        headCy = 16;
        shoulderY = 37;
        leftArm = `${cx - 16},37 ${cx - 30},43 ${cx - 35},30`;
        rightArm = `${cx + 16},37 ${cx + 30},43 ${cx + 35},30`;
        arrowPath = `M${cx - 26},36 L${cx - 32},39 L${cx - 26},43 M${cx + 26},36 L${cx + 32},39 L${cx + 26},43`;
      } else {
        arrowPath = `M${cx - 4},34 L${cx},28 L${cx + 4},34`;
      }
    }
    return /* @__PURE__ */ import_react2.default.createElement("g", { "aria-label": "Front standing view" }, modeId === "kegel" && /* @__PURE__ */ import_react2.default.createElement(
      "circle",
      {
        className: "dsh-tf-svg-anim",
        cx,
        cy: hipY,
        r: isAct ? 9 : 13,
        fill: isAct ? "var(--tf-accent-dim-strong)" : "var(--tf-accent-dim)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.8"
      }
    ), modeId === "calf" && /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(
      "ellipse",
      {
        className: "dsh-tf-svg-anim",
        cx: cx - 11,
        cy: "92",
        rx: "7",
        ry: "11",
        fill: "var(--tf-accent-dim-strong)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.4",
        opacity: isAct ? 0.92 : 0.16
      }
    ), /* @__PURE__ */ import_react2.default.createElement(
      "ellipse",
      {
        className: "dsh-tf-svg-anim",
        cx: cx + 11,
        cy: "92",
        rx: "7",
        ry: "11",
        fill: "var(--tf-accent-dim-strong)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.4",
        opacity: isAct ? 0.92 : 0.16
      }
    )), modeId === "stretch" && /* @__PURE__ */ import_react2.default.createElement(
      "ellipse",
      {
        className: "dsh-tf-svg-anim",
        cx: isLong ? isRightSide ? cx + 15 : cx - 15 : cx - 13,
        cy: "74",
        rx: "11",
        ry: "13",
        fill: "var(--tf-accent-dim-strong)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.5",
        opacity: isAct ? 0.92 : 0.16
      }
    ), modeId === "neck" && /* @__PURE__ */ import_react2.default.createElement(
      "ellipse",
      {
        className: "dsh-tf-svg-anim",
        cx,
        cy: shoulderY,
        rx: isLong ? 28 : 21,
        ry: "10",
        fill: "var(--tf-accent-dim-strong)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.5",
        opacity: isAct ? 0.92 : 0.16
      }
    ), /* @__PURE__ */ import_react2.default.createElement("circle", { className: "dsh-tf-svg-anim", cx, cy: headCy, r: "7.5", fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.3" }), /* @__PURE__ */ import_react2.default.createElement("line", { className: "dsh-tf-svg-anim", x1: cx, y1: headCy + 7.5, x2: cx, y2: hipY, stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("line", { className: "dsh-tf-svg-anim", x1: cx - 16, y1: shoulderY, x2: cx + 16, y2: shoulderY, stroke: "var(--tf-text)", strokeWidth: "2.4", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: leftArm, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: rightArm, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("line", { className: "dsh-tf-svg-anim", x1: cx - 10, y1: hipY, x2: cx + 10, y2: hipY, stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: leftLeg, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: rightLeg, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("path", { className: "dsh-tf-svg-anim", d: arrowPath, fill: "none", stroke: "var(--tf-accent)", strokeWidth: "2.1", strokeLinecap: "round", opacity: isAct ? 1 : 0.25 }));
  };
  const renderSideView = () => {
    if (postureId === "seated") {
      let headCy2 = 24;
      let arms = "96,46 78,56 62,56";
      let leg = "96,74 72,74 72,104 62,104";
      let arrow2 = "M92,76 L96,69 L100,76";
      if (modeId === "calf") {
        if (isAct) leg = isLong ? "96,74 72,70 70,96 61,104" : "96,74 72,71 71,98 61,104";
        arrow2 = "M66,94 L70,87 L74,94";
      } else if (modeId === "stretch") {
        if (isLong) {
          leg = "96,74 66,74 38,74 35,65";
          arrow2 = "M44,66 L37,66 L42,71";
        } else if (isAct) {
          leg = "96,74 72,74 68,101 59,95";
          arrow2 = "M58,92 L63,86 L68,92";
        } else {
          arrow2 = "M44,66 L37,66 L42,71";
        }
      } else if (modeId === "neck") {
        if (isAct && !isLong) {
          headCy2 = 26;
          arms = "96,40 78,50 62,54";
          arrow2 = "M92,39 L96,33 L100,39";
        } else if (isLong) {
          headCy2 = 21;
          arms = "96,50 80,58 62,57";
          arrow2 = "M92,49 L96,55 L100,49";
        } else {
          arrow2 = "M92,43 L96,37 L100,43";
        }
      }
      return /* @__PURE__ */ import_react2.default.createElement("g", { "aria-label": "Side seated view" }, /* @__PURE__ */ import_react2.default.createElement("line", { x1: "14", y1: "62", x2: "64", y2: "62", stroke: "var(--tf-border-strong)", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "26", y1: "62", x2: "26", y2: "106", stroke: "var(--tf-border)", strokeWidth: "2.4" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "38,60 56,60 50,46", fill: "none", stroke: "var(--tf-muted)", strokeWidth: "2.4", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "118", y1: "44", x2: "118", y2: "106", stroke: "var(--tf-border)", strokeWidth: "2.4" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "84", y1: "78", x2: "118", y2: "78", stroke: "var(--tf-border)", strokeWidth: "2.4" }), modeId === "kegel" && /* @__PURE__ */ import_react2.default.createElement(
        "circle",
        {
          className: "dsh-tf-svg-anim",
          cx: "96",
          cy: "74",
          r: isAct ? 11 : 15,
          fill: isAct ? "var(--tf-accent-dim-strong)" : "var(--tf-accent-dim)",
          stroke: "var(--tf-accent)",
          strokeWidth: "2"
        }
      ), modeId === "calf" && /* @__PURE__ */ import_react2.default.createElement(
        "ellipse",
        {
          className: "dsh-tf-svg-anim",
          cx: "70",
          cy: "94",
          rx: "13",
          ry: "11",
          fill: "var(--tf-accent-dim-strong)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.6",
          opacity: isAct ? 0.92 : 0.16
        }
      ), modeId === "stretch" && /* @__PURE__ */ import_react2.default.createElement(
        "ellipse",
        {
          className: "dsh-tf-svg-anim",
          cx: "54",
          cy: "74",
          rx: "22",
          ry: "10",
          fill: "var(--tf-accent-dim-strong)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.6",
          opacity: isAct ? 0.92 : 0.16
        }
      ), modeId === "neck" && /* @__PURE__ */ import_react2.default.createElement(
        "ellipse",
        {
          className: "dsh-tf-svg-anim",
          cx: "96",
          cy: "40",
          rx: "16",
          ry: "10",
          fill: "var(--tf-accent-dim-strong)",
          stroke: "var(--tf-accent)",
          strokeWidth: "1.6",
          opacity: isAct ? 0.92 : 0.16
        }
      ), /* @__PURE__ */ import_react2.default.createElement("circle", { className: "dsh-tf-svg-anim", cx: "96", cy: headCy2, r: "9", fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.5" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "96", y1: "33", x2: "96", y2: "74", stroke: "var(--tf-text)", strokeWidth: "2.8", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: arms, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: leg, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.8", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("path", { className: "dsh-tf-svg-anim", d: arrow2, fill: "none", stroke: "var(--tf-accent)", strokeWidth: "2.4", strokeLinecap: "round", opacity: isAct ? 1 : 0.25 }));
    }
    let headCy = 18;
    let torsoY1 = 26;
    let torsoY2 = 63;
    let armFront = "100,37 82,51 62,51";
    let armBack = "100,37 106,50 104,60";
    let legBack = "100,63 104,84 104,104 97,104";
    let legFront = "100,63 94,84 94,104 85,104";
    let arrow = "M96,64 L100,57 L104,64";
    if (modeId === "calf") {
      if (isAct) {
        const lift = isLong ? 7 : 5;
        headCy = 18 - lift;
        torsoY1 = 26 - lift;
        torsoY2 = 63 - lift;
        armFront = `100,${37 - lift} 82,${49 - Math.round(lift / 2)} 62,51`;
        armBack = `100,${37 - lift} 107,${50 - lift} 105,${60 - lift}`;
        legBack = `100,${63 - lift} 104,${82 - lift} 101,${98 - lift / 2} 95,104`;
        legFront = `100,${63 - lift} 94,${82 - lift} 92,${98 - lift / 2} 86,104`;
      }
      arrow = "M112,92 L116,84 L120,92";
    } else if (modeId === "stretch") {
      if (isLong) {
        legFront = "100,63 108,83 124,72 129,67";
        armBack = "100,37 114,54 123,69";
        arrow = "M122,79 L128,72 L132,79";
      } else if (isAct) {
        legFront = "100,63 79,65 79,88 72,88";
        arrow = "M74,61 L79,55 L84,61";
      } else {
        arrow = "M122,79 L128,72 L132,79";
      }
    } else if (modeId === "neck") {
      if (isAct && !isLong) {
        headCy = 20;
        armFront = "100,31 82,46 62,51";
        armBack = "100,31 108,44 106,55";
        arrow = "M96,32 L100,26 L104,32";
      } else if (isLong) {
        headCy = 16;
        armFront = "100,39 120,48 134,40";
        armBack = "100,39 118,52 130,47";
        arrow = "M126,36 L134,39 L128,45";
      } else {
        arrow = "M96,34 L100,28 L104,34";
      }
    }
    return /* @__PURE__ */ import_react2.default.createElement("g", { "aria-label": "Side standing view" }, /* @__PURE__ */ import_react2.default.createElement("line", { x1: "14", y1: "54", x2: "64", y2: "54", stroke: "var(--tf-border-strong)", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "26", y1: "54", x2: "26", y2: "106", stroke: "var(--tf-border)", strokeWidth: "2.8" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "18", y1: "105", x2: "38", y2: "105", stroke: "var(--tf-border)", strokeWidth: "2.8", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "38,52 56,52 50,38", fill: "none", stroke: "var(--tf-muted)", strokeWidth: "2.4", strokeLinejoin: "round" }), modeId === "kegel" && /* @__PURE__ */ import_react2.default.createElement(
      "circle",
      {
        className: "dsh-tf-svg-anim",
        cx: "100",
        cy: "62",
        r: isAct ? 10 : 14,
        fill: isAct ? "var(--tf-accent-dim-strong)" : "var(--tf-accent-dim)",
        stroke: "var(--tf-accent)",
        strokeWidth: "2"
      }
    ), modeId === "calf" && /* @__PURE__ */ import_react2.default.createElement(
      "ellipse",
      {
        className: "dsh-tf-svg-anim",
        cx: "98",
        cy: "92",
        rx: "16",
        ry: "11",
        fill: "var(--tf-accent-dim-strong)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.6",
        opacity: isAct ? 0.92 : 0.16
      }
    ), modeId === "stretch" && /* @__PURE__ */ import_react2.default.createElement(
      "ellipse",
      {
        className: "dsh-tf-svg-anim",
        cx: "114",
        cy: "76",
        rx: "20",
        ry: "12",
        fill: "var(--tf-accent-dim-strong)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.6",
        opacity: isAct ? 0.92 : 0.16
      }
    ), modeId === "neck" && /* @__PURE__ */ import_react2.default.createElement(
      "ellipse",
      {
        className: "dsh-tf-svg-anim",
        cx: "102",
        cy: "36",
        rx: "18",
        ry: "11",
        fill: "var(--tf-accent-dim-strong)",
        stroke: "var(--tf-accent)",
        strokeWidth: "1.6",
        opacity: isAct ? 0.92 : 0.16
      }
    ), /* @__PURE__ */ import_react2.default.createElement("circle", { className: "dsh-tf-svg-anim", cx: "100", cy: headCy, r: "8", fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.5" }), /* @__PURE__ */ import_react2.default.createElement("line", { className: "dsh-tf-svg-anim", x1: "100", y1: torsoY1, x2: "100", y2: torsoY2, stroke: "var(--tf-text)", strokeWidth: "2.8", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: armFront, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: armBack, fill: "none", stroke: "var(--tf-text-dim)", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", opacity: "0.65" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: legBack, fill: "none", stroke: "var(--tf-text-dim)", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { className: "dsh-tf-svg-anim", points: legFront, fill: "none", stroke: "var(--tf-text)", strokeWidth: "2.8", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ import_react2.default.createElement("path", { className: "dsh-tf-svg-anim", d: arrow, fill: "none", stroke: "var(--tf-accent)", strokeWidth: "2.4", strokeLinecap: "round", opacity: isAct ? 1 : 0.25 }));
  };
  return /* @__PURE__ */ import_react2.default.createElement("svg", { viewBox: "0 0 246 116", width: "144", height: "68", "aria-label": "Dual side and front exercise posture" }, /* @__PURE__ */ import_react2.default.createElement("line", { x1: "10", y1: "106", x2: "144", y2: "106", stroke: "var(--tf-border)", strokeWidth: "1.5" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "158", y1: "106", x2: "238", y2: "106", stroke: "var(--tf-border)", strokeWidth: "1.5" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "151", y1: "10", x2: "151", y2: "106", stroke: "var(--tf-border)", strokeDasharray: "2,3" }), renderSideView(), renderFrontView());
};

// src/client/components/TokenFitPanel.tsx
var DURATION_OPTIONS = [
  { sec: 60, key: "dur1m" },
  { sec: 120, key: "dur2m" },
  { sec: 180, key: "dur3m" }
];
var THEME_OPTIONS = [
  { id: "auto", key: "themeAuto", dot: "linear-gradient(135deg, #38bdf8, #34d399)" },
  { id: "aurora", key: "themeAurora", dot: "#10b981" },
  { id: "daylight", key: "themeDaylight", dot: "#f1f5f9" },
  { id: "midnight", key: "themeMidnight", dot: "#818cf8" }
];
var TokenFitPanel = ({ store }) => {
  const snap = (0, import_react3.useSyncExternalStore)(store.subscribe, store.getSnapshot, store.getSnapshot);
  const trackRef = (0, import_react3.useRef)(null);
  const [stageHeight, setStageHeight] = (0, import_react3.useState)(220);
  const { prefs, stats, locale } = snap;
  const mode = getMode(prefs.modeId);
  const effectiveBpm = getEffectiveBpm(prefs.modeId, prefs.postureId);
  const posture = getPosture(prefs.postureId);
  const postureLabel = getPostureLabel(prefs.postureId, locale);
  const variant = getPostureVariant(prefs.modeId, prefs.postureId, locale);
  const stealth = prefs.stealth;
  (0, import_react3.useEffect)(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientHeight > 40) setStageHeight(el.clientHeight);
    };
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [snap.view]);
  (0, import_react3.useEffect)(() => {
    const onKeyDown = (e) => {
      const target = e.target;
      const isEditable = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (e.key === "Escape") {
        if (snap.running) store.bossHide();
        return;
      }
      if (isEditable) return;
      const lower = e.key.toLowerCase();
      if (lower === "p") {
        store.togglePosture();
      } else if (lower === "s") {
        store.toggleStealth();
      } else if (lower === "m") {
        store.toggleSound();
      } else if (e.code === "Space" && snap.running) {
        e.preventDefault();
        store.togglePause();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [snap.running, store]);
  const hitY = Math.round(stageHeight * 0.78);
  const pxPerSec = Math.max(26, Math.round(stageHeight * 0.3 * mode.scrollSpeed));
  const visibleNotes = snap.view === "active" ? snap.notes.filter((n) => {
    const yBottom = hitY - (n.start - snap.elapsedSec) * pxPerSec;
    const h = Math.max(22, n.dur * pxPerSec);
    const yTop = yBottom - h;
    return yBottom >= -24 && yTop <= stageHeight + 24;
  }) : [];
  const activeCue = snap.activeNote ? snap.activeNote.type === "short" ? variant.cues.short : variant.cues.long : variant.cues.rest;
  const baseCueTitle = snap.activeNote ? stealth ? snap.activeNote.stealthLabel || activeCue.stealthTitle : snap.activeNote.customCue || activeCue.title : stealth ? activeCue.stealthTitle : activeCue.title;
  const showHoldCountdown = Boolean(snap.activeNote && snap.activeNote.dur >= 2.5);
  const cueTitle = showHoldCountdown ? `${baseCueTitle} \xB7 ${stealth ? `${snap.noteRemainSec.toFixed(1)}s` : t(locale, "holdRemain", { sec: snap.noteRemainSec.toFixed(1) })}` : baseCueTitle;
  const cueSub = stealth ? activeCue.stealthSub : activeCue.sub;
  const ranks = getRanks(prefs.modeId, stealth, locale);
  let currentRankIdx = -1;
  for (let i = 0; i < ranks.length; i++) {
    const tier = ranks[i];
    if (tier && snap.elapsedSec >= tier.sec) currentRankIdx = i;
  }
  const phaseText = snap.elapsedSec < 24 ? stealth ? `${effectiveBpm}Hz \xB7 ${posture.stealthLabel}` : t(locale, "phaseWarmup", { posture: postureLabel, bpm: effectiveBpm }) : snap.elapsedSec < 72 ? stealth ? `${effectiveBpm}Hz \xB7 STEADY` : t(locale, "phaseSteady", { posture: postureLabel, bpm: effectiveBpm }) : stealth ? `${effectiveBpm}Hz \xB7 PEAK` : t(locale, "phasePeak", { posture: postureLabel, bpm: effectiveBpm });
  const legend = stealth ? mode.stealthLegend : variant.legend;
  const currentThemeOpt = THEME_OPTIONS.find((item) => item.id === prefs.themeId) ?? THEME_OPTIONS[0];
  const currentThemeLabel = t(locale, currentThemeOpt ? currentThemeOpt.key : "themeAuto");
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: `dsh-tf-root${stealth ? " dsh-tf-stealth" : ""}`,
      "data-tf-theme": prefs.themeId
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-header-wrap" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-header-top" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-title" }, stealth ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-title-accent" }, mode.stealthTitle, " (", posture.stealthLabel, ")") : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("span", null, mode.icon), /* @__PURE__ */ import_react3.default.createElement("span", null, variant.name), /* @__PURE__ */ import_react3.default.createElement("span", { style: { opacity: 0.45 } }, "\xB7"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-title-accent" }, postureLabel))), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-bpm-chip" }, stealth ? `${effectiveBpm}Hz` : `${effectiveBpm} BPM`)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-quick-bar" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-quick-btn${prefs.themeId !== "auto" ? " on" : ""}`,
        onClick: store.cycleTheme,
        title: t(locale, "btnThemeTooltip", { label: currentThemeLabel })
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-main" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-ico" }, "\u{1F3A8}"), /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Theme" : t(locale, "btnTheme"))),
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-sub" }, currentThemeLabel)
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-quick-btn${prefs.postureId === "standing" ? " on" : ""}`,
        onClick: store.togglePosture,
        title: t(locale, "btnPostureTooltip")
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-main" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-ico" }, stealth ? prefs.postureId === "seated" ? "S0" : "S1" : posture.icon), /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Env" : t(locale, "btnPosture"))),
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-sub" }, stealth ? `${posture.stealthLabel.replace("ENV_", "")} (P)` : `${postureLabel} (P)`)
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-quick-btn${stealth ? " on" : ""}`,
        onClick: store.toggleStealth,
        title: t(locale, "btnStealthTooltip")
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-main" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-ico" }, stealth ? "\u{1F6E1}\uFE0F" : "\u{1F441}\uFE0F"), /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Mask" : t(locale, "btnStealth"))),
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-sub" }, stealth ? `${t(locale, "stateOn")} (S)` : `${t(locale, "stateOff")} (S)`)
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-quick-btn${prefs.soundOn ? " on" : ""}`,
        onClick: store.toggleSound,
        title: t(locale, "btnSoundTooltip")
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-main" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-ico" }, prefs.soundOn ? "\u{1F50A}" : "\u{1F507}"), /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Beep" : t(locale, "btnSound"))),
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-quick-sub" }, prefs.soundOn ? `${t(locale, "stateOn")} (M)` : `${t(locale, "stateMuted")} (M)`)
    ))),
    snap.agentBusy && snap.running && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-banner" }, /* @__PURE__ */ import_react3.default.createElement("span", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-pulse" }), stealth ? "bg_task active \xB7 auto-detach on exit" : snap.autoOpenedByAgent ? t(locale, "bannerAgentAuto") : t(locale, "bannerAgentPinned")), snap.autoOpenedByAgent && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "dsh-tf-btn", onClick: store.pinSession }, t(locale, "bannerPin"))),
    snap.view === "ready" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-body" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-grid" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-val" }, stats.totalReps), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-lbl" }, stealth ? "Total Cycles" : t(locale, "statTotalReps"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-val" }, Math.floor(stats.totalSec / 60), "m"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-lbl" }, stealth ? "Uptime" : t(locale, "statTotalMins"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-val" }, stats.streakDays, "d"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-stat-lbl" }, stealth ? "Nodes" : t(locale, "statStreak")))), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-section-head" }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Runtime Context" : t(locale, "postureSectionTitle")), /* @__PURE__ */ import_react3.default.createElement("span", { style: { color: "var(--tf-accent)" } }, stealth ? "hot-toggle (P)" : t(locale, "postureSectionHint"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-posture-seg" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-posture-btn${prefs.postureId === "seated" ? " active" : ""}`,
        onClick: () => store.setPosture("seated")
      },
      stealth ? "ENV_SIT" : `\u{1FA91} ${t(locale, "postureSeatedFull")}`
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-posture-btn${prefs.postureId === "standing" ? " active" : ""}`,
        onClick: () => store.setPosture("standing")
      },
      stealth ? "ENV_STAND" : `\u{1F9CD} ${t(locale, "postureStandingFull")}`
    ))), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-section-head" }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Select Telemetry Profile" : t(locale, "modeSectionTitle")), /* @__PURE__ */ import_react3.default.createElement("span", { style: { color: "var(--tf-accent)" } }, stealth ? "hot-swap enabled" : t(locale, "modeSectionHint"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-mode-grid" }, MODE_ORDER.map((id) => {
      const m = MODES[id];
      const v = getPostureVariant(id, prefs.postureId, locale);
      const selected = id === prefs.modeId;
      const count = stats.byMode[id] || 0;
      return /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: id,
          type: "button",
          className: `dsh-tf-mode-card${selected ? " selected" : ""}`,
          onClick: () => store.setMode(id)
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-mode-top" }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? m.stealthTitle.replace("[SysMon] ", "") : `${m.icon} ${v.name}`), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-badge" }, stealth ? `cnt:${count}` : v.stealthStars)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-mode-desc" }, stealth ? `profile: ${id}_${prefs.postureId}` : v.desc),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-mode-meta" }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? `${getEffectiveBpm(id, prefs.postureId)}Hz` : `${getEffectiveBpm(id, prefs.postureId)} BPM`), /* @__PURE__ */ import_react3.default.createElement("span", null, t(locale, "todayCount", { count })))
      );
    }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-section-head", style: { marginBottom: 0 } }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? `Telemetry \xB7 ${effectiveBpm}Hz` : t(locale, "configTitle", { bpm: effectiveBpm })), /* @__PURE__ */ import_react3.default.createElement("span", { style: { color: "var(--tf-accent)" } }, stealth ? mode.stealthSub : variant.tag)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-dur-pills" }, DURATION_OPTIONS.map((opt) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: opt.sec,
        type: "button",
        className: `dsh-tf-dur-pill${prefs.durationSec === opt.sec ? " selected" : ""}`,
        onClick: () => store.setDuration(opt.sec)
      },
      t(locale, opt.key)
    ))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: "dsh-tf-cta",
        onClick: () => store.start(prefs.durationSec, false)
      },
      stealth ? `Attach ${mode.stealthTitle} [${posture.stealthLabel}]` : t(locale, "startCta", { posture: postureLabel, name: variant.name })
    ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-toggle-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "bg_task auto-attach" : t(locale, "autoCompanionLabel")), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-switch${prefs.autoCompanion ? " on" : ""}`,
        "aria-pressed": prefs.autoCompanion,
        onClick: store.toggleAutoCompanion
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-toggle-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, t(locale, "stealthLabel")), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-switch${stealth ? " on" : ""}`,
        "aria-pressed": stealth,
        onClick: store.toggleStealth
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-section-head", style: { marginBottom: 4 } }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Surface Theme" : t(locale, "themeSectionTitle")), /* @__PURE__ */ import_react3.default.createElement("span", { style: { color: "var(--tf-accent)" } }, prefs.themeId === "auto" ? t(locale, "themeModeAuto") : t(locale, "themeModeFixed"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-theme-row" }, THEME_OPTIONS.map((item) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: item.id,
        type: "button",
        className: `dsh-tf-theme-pill${prefs.themeId === item.id ? " active" : ""}`,
        onClick: () => store.setTheme(item.id)
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-theme-dot", style: { background: item.dot } }),
      /* @__PURE__ */ import_react3.default.createElement("span", null, t(locale, item.key))
    ))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-section-head", style: { marginBottom: 0 } }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "Pipeline Signal Legend" : t(locale, "legendTitle", { posture: postureLabel, name: variant.name }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-legend" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-legend-row" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-swatch short" }), /* @__PURE__ */ import_react3.default.createElement("span", null, legend.short)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-legend-row" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-swatch long" }), /* @__PURE__ */ import_react3.default.createElement("span", null, legend.long)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-legend-row" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-swatch rest" }), /* @__PURE__ */ import_react3.default.createElement("span", null, legend.rest))))),
    snap.view === "active" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-body" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-posture-seg compact" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-posture-btn${prefs.postureId === "seated" ? " active" : ""}`,
        onClick: () => store.setPosture("seated")
      },
      stealth ? "ENV_SIT" : `\u{1FA91} ${t(locale, "postureSeated")}`
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: `dsh-tf-posture-btn${prefs.postureId === "standing" ? " active" : ""}`,
        onClick: () => store.setPosture("standing")
      },
      stealth ? "ENV_STAND" : `\u{1F9CD} ${t(locale, "postureStanding")}`
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-mode-tabs" }, MODE_ORDER.map((id) => {
      const m = MODES[id];
      return /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: id,
          type: "button",
          className: `dsh-tf-mode-tab${id === prefs.modeId ? " active" : ""}`,
          onClick: () => store.setMode(id)
        },
        stealth ? m.stealthIcon : `${m.icon} ${getModeShortName(id, locale)}`
      );
    })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-metrics" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-metrics-top" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-timer" }, formatClock(snap.remainSec)), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-rank-pill" }, snap.rank)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-progress" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-progress-fill", style: { width: `${snap.progressPct}%` } })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-sub-metrics" }, /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "UPTIME" : t(locale, "elapsed"), " ", /* @__PURE__ */ import_react3.default.createElement("b", null, formatClock(snap.elapsedSec))), /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "P-RANK" : t(locale, "surpass"), " ", /* @__PURE__ */ import_react3.default.createElement("b", null, snap.surpassPct, "%")), /* @__PURE__ */ import_react3.default.createElement("span", null, stealth ? "CYCLES" : t(locale, "thisSession"), " ", /* @__PURE__ */ import_react3.default.createElement("b", null, snap.sessionReps)))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-track", ref: trackRef }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-track-bg" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-track-tag left" }, phaseText), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-track-tag right" }, stealth ? `CYC ${snap.sessionReps}` : `REPS ${snap.sessionReps}`), /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: `dsh-tf-hit-glow${snap.activeNote ? " active" : ""}`,
        style: { top: `${hitY - 14}px` }
      }
    ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-hit-line", style: { top: `${hitY}px` } }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-hit-label", style: { top: `${hitY - 17}px` } }, stealth ? "EXEC_LINE" : t(locale, "hitLine")), visibleNotes.map((n) => {
      const yBottom = hitY - (n.start - snap.elapsedSec) * pxPerSec;
      const h = Math.max(22, n.dur * pxPerSec);
      const yTop = yBottom - h;
      return /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          key: `${n.start}-${n.type}`,
          className: `dsh-tf-note ${n.type}`,
          style: { top: `${yTop.toFixed(1)}px`, height: `${h.toFixed(1)}px` }
        },
        stealth ? n.stealthLabel : n.label
      );
    }), snap.paused && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-pause-mask" }, /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontSize: 15, fontWeight: 700, color: "var(--tf-text)" } }, stealth ? "FROZEN" : t(locale, "pausedTitle")), /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontSize: 11, color: "var(--tf-text-dim)" } }, t(locale, "pausedHint")))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-cue" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-cue-visual" }, /* @__PURE__ */ import_react3.default.createElement(
      StickmanFigure,
      {
        modeId: prefs.modeId,
        postureId: prefs.postureId,
        activeNote: snap.activeNote,
        stealth,
        telemetryPoints: snap.telemetryPoints
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `dsh-tf-cue-action${snap.activeNote ? " active" : ""}` }, cueTitle), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-cue-sub" }, cueSub))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-ranks" }, ranks.map((r, i) => {
      const cls = i === currentRankIdx ? "current" : snap.elapsedSec >= r.sec ? "reached" : "";
      return /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          key: r.short,
          className: `dsh-tf-rank-chip ${cls}`,
          title: `${r.name} (${formatClock(r.sec)})`
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontFamily: "var(--tf-mono)", fontSize: 9.5 } }, r.pct, "%"),
        /* @__PURE__ */ import_react3.default.createElement("div", null, r.short)
      );
    }))),
    snap.view === "summary" && snap.summary && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-body" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-summary-hero" }, /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontFamily: "var(--tf-mono)", fontSize: 11, color: "var(--tf-text-dim)" } }, stealth ? `SESSION DETACHED (${posture.stealthLabel})` : t(locale, "summaryHeader", {
      icon: posture.icon,
      posture: postureLabel,
      name: variant.name
    })), /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        style: {
          fontSize: 19,
          fontWeight: 700,
          color: "var(--tf-accent)",
          margin: "4px 0"
        }
      },
      snap.summary.rank
    ), /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontFamily: "var(--tf-mono)", fontSize: 11.5, color: "var(--tf-text-dim)" } }, stealth ? `uptime ${Math.floor(snap.summary.elapsedSec)}s \xB7 cycles ${snap.summary.reps}` : t(locale, "summaryDetail", {
      sec: Math.floor(snap.summary.elapsedSec),
      unit: getModeUnitLabel(prefs.modeId, locale),
      reps: snap.summary.reps
    }))), snap.summary.tokensUsed && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-section-head", style: { marginBottom: 0 } }, /* @__PURE__ */ import_react3.default.createElement("span", null, t(locale, "summaryTokenTitle"))), /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontFamily: "var(--tf-mono)", fontSize: 12 } }, t(locale, "summaryTokenBody", {
      tokens: snap.summary.tokensUsed,
      reps: snap.summary.reps,
      unit: getModeUnitLabel(prefs.modeId, locale)
    }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-section-head", style: { marginBottom: 0 } }, /* @__PURE__ */ import_react3.default.createElement("span", null, t(locale, "summaryBreakdownTitle"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-breakdown" }, MODE_ORDER.map((id) => {
      const m = MODES[id];
      return /* @__PURE__ */ import_react3.default.createElement("div", { key: id, className: "dsh-tf-breakdown-item" }, /* @__PURE__ */ import_react3.default.createElement("span", null, m.icon, " ", getModeShortName(id, locale)), /* @__PURE__ */ import_react3.default.createElement("b", null, t(locale, "summaryRepsUnit", { count: stats.byMode[id] || 0 })));
    }))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: "dsh-tf-cta",
        onClick: () => store.start(prefs.durationSec, false)
      },
      t(locale, "restartBtn")
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: "dsh-tf-btn",
        style: { width: "100%", padding: "7px 10px" },
        onClick: () => store.setView("ready")
      },
      t(locale, "backLobbyBtn")
    )),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "dsh-tf-footer" }, /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", gap: 6 } }, snap.view === "active" && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "dsh-tf-btn", onClick: store.togglePause }, snap.paused ? stealth ? "Resume" : t(locale, "resume") : stealth ? "Freeze" : t(locale, "pause")), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: "dsh-tf-btn",
        onClick: () => store.finish({ showSummary: true })
      },
      stealth ? "Detach" : t(locale, "finish")
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        className: "dsh-tf-btn",
        onClick: () => store.finish({ showSummary: false })
      },
      stealth ? "Profiles" : t(locale, "switchMode")
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontFamily: "var(--tf-mono)", fontSize: 10.5, color: "var(--tf-muted)" } }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-kbd" }, "P"), t(locale, "kbdPosture"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dsh-tf-kbd", style: { marginLeft: 6 } }, "Esc"), stealth ? "Detach" : t(locale, "kbdBossKey")))
  );
};

// src/core/audio.ts
var sharedAudioCtx = null;
var MODE_PITCH = {
  kegel: { short: 680, long: 440, decayS: 0.08, decayL: 0.16, gain: 0.045 },
  calf: { short: 520, long: 360, decayS: 0.09, decayL: 0.18, gain: 0.045 },
  stretch: { short: 392, long: 330, decayS: 0.14, decayL: 0.28, gain: 0.036 },
  neck: { short: 432, long: 294, decayS: 0.16, decayL: 0.3, gain: 0.035 }
};
function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {
    });
  }
  return sharedAudioCtx;
}
function playBeatCue(type, enabled, modeId = "kegel") {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const profile = MODE_PITCH[modeId] ?? MODE_PITCH.kegel;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = type === "short" ? profile.short : profile.long;
    const now = ctx.currentTime;
    const decay = type === "short" ? profile.decayS : profile.decayL;
    gain.gain.setValueAtTime(profile.gain, now);
    gain.gain.exponentialRampToValueAtTime(1e-4, now + decay);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.02);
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

// src/client/store.ts
var TokenFitClientStore = class {
  engine = new TokenFitEngine();
  listeners = /* @__PURE__ */ new Set();
  snapshot;
  rafId = null;
  lastFrameTs = null;
  lastTelemetryTick = 0;
  autoTriggerTimer = null;
  config;
  onRequestOpenSidebar;
  onRequestCloseSidebar;
  constructor(config, hooks) {
    this.config = config;
    this.onRequestOpenSidebar = hooks?.onRequestOpenSidebar;
    this.onRequestCloseSidebar = hooks?.onRequestCloseSidebar;
    const initialLocale = hooks?.initialLocale ?? detectBrowserLocale();
    const prefs = loadBrowserPrefs(config);
    const stats = loadBrowserStats();
    this.engine.locale = initialLocale;
    this.snapshot = {
      view: "ready",
      locale: initialLocale,
      running: false,
      paused: false,
      agentBusy: false,
      autoOpenedByAgent: false,
      prefs,
      stats,
      elapsedSec: 0,
      remainSec: prefs.durationSec,
      progressPct: 0,
      surpassPct: 0,
      sessionReps: 0,
      rank: prefs.stealth ? "L0 INIT" : t(initialLocale, "rankWarmup"),
      activeNote: null,
      noteRemainSec: 0,
      notes: [],
      summary: null,
      telemetryPoints: Array(18).fill(52)
    };
  }
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  getSnapshot = () => this.snapshot;
  emit(patch) {
    this.snapshot = { ...this.snapshot, ...patch };
    for (const listener of this.listeners) {
      listener();
    }
  }
  updatePrefs(patch) {
    const nextPrefs = { ...this.snapshot.prefs, ...patch };
    saveBrowserPrefs(nextPrefs);
    this.emit({ prefs: nextPrefs });
  }
  setLocale = (nextLocale) => {
    if (nextLocale === this.snapshot.locale) return;
    this.engine.setLocale(nextLocale);
    const { prefs } = this.snapshot;
    const rank = getCurrentRank(prefs.modeId, this.snapshot.elapsedSec, prefs.stealth, nextLocale);
    this.emit({
      locale: nextLocale,
      rank,
      notes: this.engine.running ? [...this.engine.notes] : this.snapshot.notes
    });
  };
  setMode = (modeId) => {
    this.updatePrefs({ modeId });
    if (this.engine.running) {
      this.start(this.snapshot.prefs.durationSec, this.snapshot.autoOpenedByAgent);
    }
  };
  setPosture = (postureId) => {
    if (postureId === this.snapshot.prefs.postureId) return;
    this.updatePrefs({ postureId });
    if (this.engine.running) {
      this.engine.setPosture(postureId);
      this.emit({ notes: [...this.engine.notes] });
    }
  };
  togglePosture = () => {
    this.setPosture(this.snapshot.prefs.postureId === "seated" ? "standing" : "seated");
  };
  setTheme = (themeId) => {
    if (themeId === this.snapshot.prefs.themeId) return;
    this.updatePrefs({ themeId });
  };
  cycleTheme = () => {
    const idx = THEME_ORDER.indexOf(this.snapshot.prefs.themeId);
    const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length] ?? "auto";
    this.setTheme(next);
  };
  setDuration = (durationSec) => {
    this.updatePrefs({ durationSec });
    if (!this.engine.running) {
      this.emit({ remainSec: durationSec });
    }
  };
  toggleStealth = () => {
    this.updatePrefs({ stealth: !this.snapshot.prefs.stealth });
  };
  toggleSound = () => {
    this.updatePrefs({ soundOn: !this.snapshot.prefs.soundOn });
  };
  toggleAutoCompanion = () => {
    this.updatePrefs({ autoCompanion: !this.snapshot.prefs.autoCompanion });
  };
  pinSession = () => {
    this.emit({ autoOpenedByAgent: false });
  };
  setView = (view) => {
    this.emit({ view });
  };
  start = (durationSec, fromAgent = false) => {
    const dur = durationSec ?? this.snapshot.prefs.durationSec;
    const { modeId, postureId, stealth } = this.snapshot.prefs;
    const locale = this.snapshot.locale;
    this.engine.start({ modeId, postureId, durationSec: dur, locale });
    this.lastFrameTs = null;
    this.emit({
      view: "active",
      running: true,
      paused: false,
      autoOpenedByAgent: fromAgent,
      elapsedSec: 0,
      remainSec: dur,
      progressPct: 0,
      surpassPct: 0,
      sessionReps: 0,
      rank: stealth ? "L0 INIT" : t(locale, "rankWarmup"),
      activeNote: null,
      noteRemainSec: 0,
      notes: [...this.engine.notes],
      summary: null
    });
    this.ensureLoop();
  };
  togglePause = () => {
    if (!this.engine.running) return;
    const paused = this.engine.togglePause();
    this.emit({ paused });
  };
  finish = (opts) => {
    const showSummary = opts?.showSummary ?? true;
    const tokensUsed = opts?.tokensUsed ?? null;
    this.stopLoop();
    const summary = this.engine.stop(this.snapshot.prefs.stealth, tokensUsed);
    let nextStats = this.snapshot.stats;
    if (summary && summary.elapsedSec >= 2) {
      nextStats = recordDuration(nextStats, summary.elapsedSec);
      saveBrowserStats(nextStats);
    }
    this.emit({
      running: false,
      paused: false,
      autoOpenedByAgent: false,
      activeNote: null,
      noteRemainSec: 0,
      stats: nextStats,
      summary: showSummary && summary && summary.elapsedSec >= 2 ? summary : null,
      view: showSummary && summary && summary.elapsedSec >= 2 ? "summary" : "ready"
    });
  };
  bossHide = () => {
    this.clearAutoTrigger();
    this.finish({ showSummary: false });
    this.onRequestCloseSidebar?.();
  };
  notifyAgentStatus = (busy, tokensUsed) => {
    this.emit({ agentBusy: busy });
    this.clearAutoTrigger();
    if (busy) {
      if (this.snapshot.prefs.autoCompanion && !this.engine.running) {
        const delayMs = Math.max(1e3, this.config.autoTriggerDelaySec * 1e3);
        this.autoTriggerTimer = setTimeout(() => {
          if (this.snapshot.agentBusy && !this.engine.running) {
            this.onRequestOpenSidebar?.();
            this.start(this.snapshot.prefs.durationSec, true);
          }
        }, delayMs);
      }
    } else if (this.engine.running && this.snapshot.autoOpenedByAgent) {
      this.finish({ showSummary: true, tokensUsed: tokensUsed ?? null });
    }
  };
  dispose() {
    this.clearAutoTrigger();
    this.stopLoop();
    this.listeners.clear();
  }
  clearAutoTrigger() {
    if (this.autoTriggerTimer) {
      clearTimeout(this.autoTriggerTimer);
      this.autoTriggerTimer = null;
    }
  }
  stopLoop() {
    if (this.rafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(this.rafId);
    }
    this.rafId = null;
    this.lastFrameTs = null;
  }
  ensureLoop() {
    if (this.rafId !== null || typeof requestAnimationFrame !== "function") return;
    const step = (ts) => {
      if (!this.engine.running) {
        this.rafId = null;
        return;
      }
      if (this.lastFrameTs === null) this.lastFrameTs = ts;
      const dt = (ts - this.lastFrameTs) / 1e3;
      this.lastFrameTs = ts;
      const { prefs } = this.snapshot;
      const res = this.engine.tick(dt, prefs.stealth);
      let nextStats = this.snapshot.stats;
      if (res.newlyHitNote) {
        nextStats = recordRep(nextStats, prefs.modeId, prefs.postureId);
        saveBrowserStats(nextStats);
        playBeatCue(res.newlyHitNote.type, prefs.soundOn, prefs.modeId);
      }
      let nextTelemetry = this.snapshot.telemetryPoints;
      if (prefs.stealth && ts - this.lastTelemetryTick > 130) {
        this.lastTelemetryTick = ts;
        const targetY = res.activeNote ? res.activeNote.type === "short" ? 12 : 18 : 50;
        const jitter = (Math.random() - 0.5) * 8;
        const clamped = Math.max(8, Math.min(58, targetY + jitter));
        nextTelemetry = [...nextTelemetry.slice(1), clamped];
      }
      if (res.completed) {
        this.emit({ stats: nextStats, telemetryPoints: nextTelemetry });
        this.finish({ showSummary: true });
        return;
      }
      this.emit({
        elapsedSec: res.elapsedSec,
        remainSec: res.remainSec,
        progressPct: res.progressPct,
        surpassPct: res.surpassPct,
        sessionReps: res.sessionReps,
        rank: res.rank,
        activeNote: res.activeNote,
        noteRemainSec: res.noteRemainSec,
        stats: nextStats,
        telemetryPoints: nextTelemetry
      });
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }
};

// src/client/styles.ts
var STYLE_ELEMENT_ID = "dsh-token-fit-styles";
var SKIN_SELECTOR = ":where([data-dsh-skin], [data-dsh-custom-theme], [data-dsh-backdrop-active], [data-we-wallpaper])";
var STYLES_CSS = `
/* ===== Base: Auto Theme (Inherits DSH Light / Dark / Custom Skins) ===== */
.dsh-tf-root {
  --tf-bg: var(--dsw-alias-bg-base, transparent);
  --tf-surface: var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, 0.08));
  --tf-surface-2: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.14));
  --tf-surface-inset: color-mix(in srgb, var(--dsw-alias-bg-layer-2, #0b1017) 70%, transparent);
  --tf-border: var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22));
  --tf-border-strong: var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.34));
  --tf-text: var(--dsw-alias-label-primary, #e2e8f0);
  --tf-text-dim: var(--dsw-alias-label-secondary, #94a3b8);
  --tf-muted: var(--dsw-alias-label-tertiary, #64748b);
  --tf-accent: var(--dsw-alias-brand-primary, #10b981);
  --tf-accent-strong: color-mix(in srgb, var(--tf-accent) 82%, white);
  --tf-accent-dim: color-mix(in srgb, var(--tf-accent) 14%, transparent);
  --tf-accent-dim-strong: color-mix(in srgb, var(--tf-accent) 26%, transparent);
  --tf-accent-glow: color-mix(in srgb, var(--tf-accent) 36%, transparent);
  --tf-accent-fg: var(--dsw-alias-label-primary-foreground, #ffffff);
  --tf-track-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1, #090d14) 84%, var(--tf-text) 3%);
  --tf-track-grid: color-mix(in srgb, var(--tf-text) 5%, transparent);
  --tf-card-shadow: 0 2px 10px color-mix(in srgb, black 6%, transparent);
  --tf-blur: 0px;
  --tf-radius: var(--dsw-radius-md, 10px);
  --tf-mono: var(--ds-font-family-code, "JetBrains Mono", "Fira Code", "SFMono-Regular", Consolas, Menlo, monospace);
  --tf-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: var(--tf-bg);
  color: var(--tf-text);
  font-family: var(--tf-sans);
  font-size: 13px;
  line-height: 1.45;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
}

/* ===== Skin-Center / Custom Backdrop Frosted Glass Adaptation ===== */
${SKIN_SELECTOR} .dsh-tf-root[data-tf-theme="auto"] {
  --tf-blur: var(--dsh-skin-bubble-blur, 14px);
  --tf-bg: transparent;
  --tf-surface: color-mix(in srgb, var(--dsw-alias-bg-layer-1, Canvas) 68%, transparent);
  --tf-surface-2: color-mix(in srgb, var(--dsw-alias-bg-layer-2, Canvas) 78%, transparent);
  --tf-surface-inset: color-mix(in srgb, var(--dsw-alias-bg-layer-1, Canvas) 52%, transparent);
  --tf-track-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1, Canvas) 64%, transparent);
  --tf-border: color-mix(in srgb, var(--tf-text) 16%, transparent);
  --tf-border-strong: color-mix(in srgb, var(--tf-text) 26%, transparent);
  --tf-card-shadow: 0 4px 18px color-mix(in srgb, black 12%, transparent);
}

@supports (color: rgb(from red r g b / 1)) {
  ${SKIN_SELECTOR} .dsh-tf-root[data-tf-theme="auto"] {
    --tf-surface: rgb(from var(--dsw-specific-bubble, var(--dsw-alias-bg-layer-1, Canvas)) r g b / var(--dsh-skin-bubble-alpha, 0.72));
    --tf-surface-2: rgb(from var(--dsw-alias-bg-layer-2, Canvas) r g b / clamp(0.74, var(--dsh-skin-bubble-alpha, 0.8), 0.9));
    --tf-track-bg: rgb(from var(--dsw-alias-bg-layer-1, Canvas) r g b / clamp(0.58, var(--dsh-skin-bubble-alpha, 0.68), 0.84));
  }
}

/* ===== Preset Theme: Aurora (Emerald Dark) ===== */
.dsh-tf-root[data-tf-theme="aurora"] {
  --tf-bg: radial-gradient(120% 55% at 50% 0%, rgba(52, 211, 153, 0.14) 0%, #0b1017 58%);
  --tf-surface: rgba(18, 26, 38, 0.86);
  --tf-surface-2: rgba(25, 36, 52, 0.92);
  --tf-surface-inset: rgba(9, 13, 20, 0.75);
  --tf-track-bg: linear-gradient(180deg, rgba(7, 11, 17, 0.92), rgba(11, 18, 28, 0.96));
  --tf-border: rgba(148, 163, 184, 0.16);
  --tf-border-strong: rgba(148, 163, 184, 0.28);
  --tf-text: #e2edf8;
  --tf-text-dim: #9ab0c8;
  --tf-muted: #687f99;
  --tf-accent: #10b981;
  --tf-accent-strong: #6ee7b7;
  --tf-accent-dim: rgba(16, 185, 129, 0.16);
  --tf-accent-dim-strong: rgba(16, 185, 129, 0.30);
  --tf-accent-glow: rgba(52, 211, 153, 0.38);
  --tf-accent-fg: #032016;
  --tf-track-grid: rgba(255, 255, 255, 0.035);
  --tf-card-shadow: 0 4px 16px rgba(0, 0, 0, 0.26);
  --tf-blur: 10px;
}

/* ===== Preset Theme: Daylight (Clean Soft Light) ===== */
.dsh-tf-root[data-tf-theme="daylight"] {
  --tf-bg: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  --tf-surface: rgba(255, 255, 255, 0.92);
  --tf-surface-2: #f8fafc;
  --tf-surface-inset: #eef2f6;
  --tf-track-bg: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);
  --tf-border: rgba(15, 23, 42, 0.09);
  --tf-border-strong: rgba(15, 23, 42, 0.17);
  --tf-text: #0f172a;
  --tf-text-dim: #475569;
  --tf-muted: #64748b;
  --tf-accent: #059669;
  --tf-accent-strong: #047857;
  --tf-accent-dim: rgba(5, 150, 105, 0.11);
  --tf-accent-dim-strong: rgba(5, 150, 105, 0.22);
  --tf-accent-glow: rgba(16, 185, 129, 0.28);
  --tf-accent-fg: #ffffff;
  --tf-track-grid: rgba(15, 23, 42, 0.045);
  --tf-card-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);
  --tf-blur: 8px;
}

/* ===== Preset Theme: Midnight (Neon Arcade) ===== */
.dsh-tf-root[data-tf-theme="midnight"] {
  --tf-bg: radial-gradient(110% 50% at 50% 0%, rgba(129, 140, 248, 0.2) 0%, #0b0d19 60%);
  --tf-surface: rgba(20, 22, 42, 0.86);
  --tf-surface-2: rgba(29, 32, 58, 0.92);
  --tf-surface-inset: rgba(11, 13, 25, 0.78);
  --tf-track-bg: linear-gradient(180deg, rgba(10, 11, 24, 0.94), rgba(17, 19, 38, 0.96));
  --tf-border: rgba(165, 180, 252, 0.18);
  --tf-border-strong: rgba(165, 180, 252, 0.32);
  --tf-text: #eef2ff;
  --tf-text-dim: #a5b4fc;
  --tf-muted: #7683b8;
  --tf-accent: #818cf8;
  --tf-accent-strong: #38bdf8;
  --tf-accent-dim: rgba(129, 140, 248, 0.17);
  --tf-accent-dim-strong: rgba(56, 189, 248, 0.28);
  --tf-accent-glow: rgba(129, 140, 248, 0.42);
  --tf-accent-fg: #080b1c;
  --tf-track-grid: rgba(165, 180, 252, 0.05);
  --tf-card-shadow: 0 4px 18px rgba(4, 6, 18, 0.35);
  --tf-blur: 10px;
}

/* ===== Geek Stealth Mode Overlay (Preserves Host Surface Light/Dark/Skin!) ===== */
.dsh-tf-root.dsh-tf-stealth {
  --tf-accent: #3b82f6;
  --tf-accent-strong: #60a5fa;
  --tf-accent-dim: rgba(59, 130, 246, 0.14);
  --tf-accent-dim-strong: rgba(59, 130, 246, 0.26);
  --tf-accent-glow: rgba(59, 130, 246, 0.34);
  --tf-accent-fg: #ffffff;
}

.dsh-tf-root *,
.dsh-tf-root *::before,
.dsh-tf-root *::after {
  box-sizing: border-box;
}

/* ===== Header & Prominent 4-Toggle Control Bar ===== */
.dsh-tf-header-wrap {
  border-bottom: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  padding: 9px 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
}

.dsh-tf-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-tf-title {
  font-family: var(--tf-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--tf-text);
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-tf-title-accent {
  color: var(--tf-accent);
}

.dsh-tf-bpm-chip {
  font-family: var(--tf-mono);
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--tf-accent-dim);
  border: 1px solid color-mix(in srgb, var(--tf-accent) 35%, transparent);
  color: var(--tf-accent);
  white-space: nowrap;
  flex-shrink: 0;
}

.dsh-tf-quick-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.dsh-tf-quick-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 6px 4px;
  border-radius: 9px;
  border: 1px solid var(--tf-border-strong);
  background: var(--tf-surface-2);
  color: var(--tf-text);
  cursor: pointer;
  box-shadow: 0 1px 4px color-mix(in srgb, black 8%, transparent);
  transition: transform 0.14s ease, border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
}

.dsh-tf-quick-btn:hover {
  transform: translateY(-1px);
  border-color: var(--tf-accent);
  background: color-mix(in srgb, var(--tf-accent) 10%, var(--tf-surface-2));
  box-shadow: 0 3px 10px var(--tf-accent-dim);
}

.dsh-tf-quick-btn:active {
  transform: translateY(0);
}

.dsh-tf-quick-btn.on {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  box-shadow: 0 0 0 1px var(--tf-accent-dim), 0 3px 10px var(--tf-accent-dim);
}

.dsh-tf-quick-main {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 650;
  line-height: 1.2;
  white-space: nowrap;
}

.dsh-tf-quick-ico {
  font-size: 15px;
  line-height: 1;
}

.dsh-tf-quick-btn.on .dsh-tf-quick-main {
  color: var(--tf-accent);
}

.dsh-tf-quick-sub {
  font-family: var(--tf-mono);
  font-size: 10px;
  color: var(--tf-text-dim);
  line-height: 1.15;
  white-space: nowrap;
}

.dsh-tf-quick-btn.on .dsh-tf-quick-sub {
  color: var(--tf-accent);
  font-weight: 600;
}

/* ===== Companion Banner ===== */
.dsh-tf-banner {
  padding: 6px 12px;
  background: var(--tf-accent-dim);
  border-bottom: 1px solid color-mix(in srgb, var(--tf-accent) 30%, transparent);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  font-family: var(--tf-mono);
  font-size: 11px;
  color: var(--tf-text);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-shrink: 0;
}

.dsh-tf-pulse {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tf-accent);
  margin-right: 6px;
  animation: dshTfPulse 1.2s infinite;
}

/* ===== Body ===== */
.dsh-tf-body {
  flex: 1;
  min-height: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  scrollbar-width: thin;
}

/* ===== Stats Grid ===== */
.dsh-tf-stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.dsh-tf-stat-card {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 9px 6px;
  text-align: center;
  box-shadow: var(--tf-card-shadow);
}

.dsh-tf-stat-val {
  font-family: var(--tf-mono);
  font-variant-numeric: tabular-nums;
  font-size: 17px;
  font-weight: 750;
  color: var(--tf-accent);
  line-height: 1.2;
}

.dsh-tf-stat-lbl {
  font-size: 10.5px;
  color: var(--tf-muted);
  margin-top: 2px;
}

/* ===== Section Head ===== */
.dsh-tf-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--tf-mono);
  font-size: 10.5px;
  color: var(--tf-muted);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  margin-bottom: 6px;
}

/* ===== Theme Swatch Picker ===== */
.dsh-tf-theme-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
}

.dsh-tf-theme-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 4px;
  border-radius: 8px;
  border: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  color: var(--tf-text-dim);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}

.dsh-tf-theme-pill:hover {
  border-color: var(--tf-border-strong);
  color: var(--tf-text);
}

.dsh-tf-theme-pill.active {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-text);
  font-weight: 650;
}

.dsh-tf-theme-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1px solid rgba(127, 127, 127, 0.35);
}

/* ===== Posture Segmented Control ===== */
.dsh-tf-posture-seg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  background: var(--tf-surface-inset);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 3px;
}

.dsh-tf-posture-seg.compact {
  padding: 2px;
}

.dsh-tf-posture-btn {
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--tf-muted);
  padding: 6px 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.dsh-tf-posture-seg.compact .dsh-tf-posture-btn {
  padding: 4px 6px;
  font-size: 11px;
}

.dsh-tf-posture-btn:hover {
  color: var(--tf-text);
}

.dsh-tf-posture-btn.active {
  background: var(--tf-surface);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  box-shadow: 0 1px 6px var(--tf-accent-dim);
}

/* ===== Mode Grid (2x2) ===== */
.dsh-tf-mode-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.dsh-tf-mode-card {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 9px 10px;
  text-align: left;
  color: var(--tf-text);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: var(--tf-card-shadow);
  transition: transform 0.15s ease, border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
}

.dsh-tf-mode-card:hover {
  transform: translateY(-1px);
  border-color: var(--tf-border-strong);
  background: var(--tf-surface-2);
}

.dsh-tf-mode-card.selected {
  background: color-mix(in srgb, var(--tf-accent) 12%, var(--tf-surface));
  border-color: var(--tf-accent);
  box-shadow: 0 0 0 1px var(--tf-accent-dim), 0 4px 14px var(--tf-accent-dim);
}

.dsh-tf-mode-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 650;
  gap: 4px;
}

.dsh-tf-mode-card.selected .dsh-tf-mode-top {
  color: var(--tf-accent);
}

.dsh-tf-badge {
  font-size: 9px;
  padding: 1px 5px;
  border-radius: 999px;
  background: var(--tf-surface-inset);
  border: 1px solid var(--tf-border);
  color: var(--tf-text-dim);
  white-space: nowrap;
}

.dsh-tf-mode-desc {
  font-size: 10.5px;
  color: var(--tf-text-dim);
  line-height: 1.35;
}

.dsh-tf-mode-meta {
  font-family: var(--tf-mono);
  font-size: 10px;
  color: var(--tf-muted);
  display: flex;
  justify-content: space-between;
  margin-top: 2px;
}

/* ===== Cards & Controls ===== */
.dsh-tf-card {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: var(--tf-card-shadow);
}

.dsh-tf-dur-pills {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.dsh-tf-dur-pill {
  padding: 6px;
  border-radius: 8px;
  border: 1px solid var(--tf-border);
  background: var(--tf-surface-inset);
  color: var(--tf-text-dim);
  font-family: var(--tf-mono);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.dsh-tf-dur-pill:hover {
  border-color: var(--tf-accent);
  color: var(--tf-text);
}

.dsh-tf-dur-pill.selected {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  font-weight: 700;
}

.dsh-tf-cta {
  width: 100%;
  padding: 10px 14px;
  border-radius: 9px;
  border: none;
  background: linear-gradient(135deg, var(--tf-accent) 0%, var(--tf-accent-strong) 100%);
  color: var(--tf-accent-fg);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.2px;
  cursor: pointer;
  box-shadow: 0 4px 14px var(--tf-accent-glow);
  transition: transform 0.12s ease, filter 0.15s ease, box-shadow 0.15s ease;
}

.dsh-tf-cta:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px var(--tf-accent-glow);
}

.dsh-tf-cta:active {
  transform: translateY(0);
}

.dsh-tf-btn {
  padding: 4px 10px;
  border-radius: 7px;
  border: 1px solid var(--tf-border-strong);
  background: var(--tf-surface-2);
  color: var(--tf-text);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.dsh-tf-btn:hover {
  border-color: var(--tf-accent);
  color: var(--tf-accent);
}

.dsh-tf-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--tf-text-dim);
  gap: 8px;
}

.dsh-tf-switch {
  position: relative;
  width: 34px;
  height: 19px;
  background: var(--tf-border-strong);
  border-radius: 999px;
  border: none;
  padding: 0;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.18s ease;
}

.dsh-tf-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: transform 0.18s ease;
}

.dsh-tf-switch.on {
  background: var(--tf-accent);
}

.dsh-tf-switch.on::after {
  transform: translateX(15px);
}

.dsh-tf-legend {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
  color: var(--tf-text-dim);
}

.dsh-tf-legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-tf-swatch {
  width: 24px;
  height: 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.dsh-tf-swatch.short {
  background: linear-gradient(90deg, var(--tf-accent), var(--tf-accent-strong));
}

.dsh-tf-swatch.long {
  background: var(--tf-accent-dim-strong);
  border: 1px solid var(--tf-accent);
}

.dsh-tf-swatch.rest {
  background: var(--tf-surface-inset);
  border: 1px dashed var(--tf-border-strong);
}

/* ===== Active Rhythm View ===== */
.dsh-tf-mode-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
}

.dsh-tf-mode-tab {
  padding: 5px 2px;
  border-radius: 7px;
  border: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  color: var(--tf-muted);
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.dsh-tf-mode-tab:hover {
  color: var(--tf-text);
  border-color: var(--tf-border-strong);
}

.dsh-tf-mode-tab.active {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  font-weight: 650;
}

.dsh-tf-metrics {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-shadow: var(--tf-card-shadow);
  flex-shrink: 0;
}

.dsh-tf-metrics-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--tf-mono);
}

.dsh-tf-timer {
  font-size: 20px;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  color: var(--tf-text);
  letter-spacing: 0.5px;
}

.dsh-tf-rank-pill {
  font-size: 11px;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--tf-accent-dim);
  color: var(--tf-accent);
  border: 1px solid color-mix(in srgb, var(--tf-accent) 45%, transparent);
  font-weight: 650;
}

.dsh-tf-progress {
  height: 6px;
  background: var(--tf-surface-inset);
  border-radius: 999px;
  overflow: hidden;
}

.dsh-tf-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--tf-accent), var(--tf-accent-strong));
  transition: width 0.16s linear;
}

.dsh-tf-sub-metrics {
  display: flex;
  justify-content: space-between;
  font-family: var(--tf-mono);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  color: var(--tf-muted);
}

.dsh-tf-sub-metrics b {
  color: var(--tf-text);
}

/* ===== Falling Track Stage ===== */
.dsh-tf-track {
  flex: 1;
  min-height: 180px;
  background: var(--tf-track-bg);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 1px 12px color-mix(in srgb, black 10%, transparent);
}

.dsh-tf-track-bg {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, transparent 14%, var(--tf-track-grid) 14%, var(--tf-track-grid) 86%, transparent 86%),
    repeating-linear-gradient(0deg, transparent, transparent 39px, var(--tf-track-grid) 40px);
}

.dsh-tf-track-tag {
  position: absolute;
  top: 8px;
  font-family: var(--tf-mono);
  font-size: 10px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--tf-surface);
  border: 1px solid var(--tf-border);
  z-index: 6;
}

.dsh-tf-track-tag.left { left: 10px; color: var(--tf-text-dim); }
.dsh-tf-track-tag.right { right: 10px; color: var(--tf-accent); font-weight: 600; }

.dsh-tf-hit-glow {
  position: absolute;
  left: 12%;
  right: 12%;
  height: 32px;
  border-radius: 999px;
  background: radial-gradient(ellipse at center, var(--tf-accent-dim-strong) 0%, transparent 72%);
  opacity: 0;
  transition: opacity 0.08s ease;
  z-index: 2;
}

.dsh-tf-hit-glow.active { opacity: 1; }

.dsh-tf-hit-line {
  position: absolute;
  left: 8%;
  right: 8%;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent 0%, var(--tf-accent) 18%, var(--tf-accent-strong) 50%, var(--tf-accent) 82%, transparent 100%);
  box-shadow: 0 0 14px var(--tf-accent-glow);
  z-index: 5;
}

.dsh-tf-hit-label {
  position: absolute;
  right: 10px;
  font-family: var(--tf-mono);
  font-size: 9.5px;
  color: var(--tf-muted);
  z-index: 6;
}

.dsh-tf-note {
  position: absolute;
  left: 18%;
  width: 64%;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--tf-mono);
  font-size: 11px;
  font-weight: 700;
  z-index: 4;
  user-select: none;
  padding: 0 6px;
}

.dsh-tf-note.short {
  background: linear-gradient(135deg, var(--tf-accent) 0%, var(--tf-accent-strong) 100%);
  color: var(--tf-accent-fg);
  box-shadow: 0 2px 12px var(--tf-accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.dsh-tf-note.long {
  background: linear-gradient(180deg, var(--tf-accent-dim) 0%, var(--tf-accent-dim-strong) 100%);
  border: 1.5px solid var(--tf-accent);
  color: var(--tf-text);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

.dsh-tf-pause-mask {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--tf-surface) 82%, transparent);
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  z-index: 8;
  font-family: var(--tf-mono);
}

/* ===== Action Cue & Stickman Card ===== */
.dsh-tf-cue {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: var(--tf-radius);
  padding: 8px 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--tf-card-shadow);
  flex-shrink: 0;
}

.dsh-tf-cue-visual {
  width: 148px;
  height: 72px;
  background: var(--tf-surface-inset);
  border: 1px solid var(--tf-border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.dsh-tf-cue-action {
  font-family: var(--tf-mono);
  font-size: 15.5px;
  font-weight: 750;
  color: var(--tf-muted);
  transition: color 0.12s ease;
}

.dsh-tf-cue-action.active {
  color: var(--tf-accent);
}

.dsh-tf-cue-sub {
  font-size: 11px;
  color: var(--tf-text-dim);
  margin-top: 2px;
  line-height: 1.35;
}

/* ===== Rank Milestones ===== */
.dsh-tf-ranks {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
  flex-shrink: 0;
}

.dsh-tf-rank-chip {
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-border);
  border-radius: 7px;
  padding: 4px 2px;
  text-align: center;
  font-size: 10px;
  color: var(--tf-muted);
  transition: all 0.16s ease;
}

.dsh-tf-rank-chip.reached {
  color: var(--tf-text-dim);
  border-color: var(--tf-border-strong);
}

.dsh-tf-rank-chip.current {
  background: var(--tf-accent-dim);
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  font-weight: 700;
}

/* ===== Footer ===== */
.dsh-tf-footer {
  padding: 8px 12px;
  border-top: 1px solid var(--tf-border);
  background: var(--tf-surface);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-shrink: 0;
}

.dsh-tf-kbd {
  display: inline-block;
  padding: 1px 5px;
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  background: var(--tf-surface-inset);
  color: var(--tf-text-dim);
  font-family: var(--tf-mono);
  font-size: 10px;
  margin-right: 3px;
}

/* ===== Summary View ===== */
.dsh-tf-summary-hero {
  background: linear-gradient(135deg, var(--tf-accent-dim) 0%, var(--tf-surface) 100%);
  -webkit-backdrop-filter: blur(var(--tf-blur));
  backdrop-filter: blur(var(--tf-blur));
  border: 1px solid var(--tf-accent);
  border-radius: 12px;
  padding: 16px 14px;
  text-align: center;
  box-shadow: 0 4px 16px var(--tf-accent-dim);
}

.dsh-tf-breakdown {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  font-family: var(--tf-mono);
  font-size: 11px;
}

.dsh-tf-breakdown-item {
  background: var(--tf-surface-inset);
  border: 1px solid var(--tf-border);
  border-radius: 7px;
  padding: 6px 8px;
  display: flex;
  justify-content: space-between;
  color: var(--tf-text-dim);
}

.dsh-tf-breakdown-item b {
  color: var(--tf-accent);
}

/* ===== Session Header Launcher Button (Native Host Styling) ===== */
.dsh-tf-launcher {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: var(--dsw-radius-sm, 7px);
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22));
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-size: 12px;
  font-weight: 500;
  font-family: var(--ds-font-family-code, monospace);
  cursor: pointer;
  position: relative;
  transition: all 0.16s ease;
}

.dsh-tf-launcher:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12));
  border-color: var(--dsw-alias-brand-primary, #10b981);
}

.dsh-tf-launcher.stealth:hover {
  border-color: #3b82f6;
}

.dsh-tf-launcher-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary, #10b981);
  animation: dshTfPulse 1.1s infinite;
}

.dsh-tf-launcher.stealth .dsh-tf-launcher-dot {
  background: #3b82f6;
}

.dsh-tf-svg-anim {
  transition: all 0.16s ease;
}

@keyframes dshTfPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.85); }
}
`;
var refCount = 0;
function mountTokenFitStyles() {
  if (typeof document === "undefined") return () => {
  };
  refCount += 1;
  if (!document.getElementById(STYLE_ELEMENT_ID)) {
    const styleEl = document.createElement("style");
    styleEl.id = STYLE_ELEMENT_ID;
    styleEl.textContent = STYLES_CSS;
    document.head.appendChild(styleEl);
  }
  return () => {
    refCount = Math.max(0, refCount - 1);
    if (refCount === 0) {
      document.getElementById(STYLE_ELEMENT_ID)?.remove();
    }
  };
}

// src/client/index.tsx
var name = "dsh-token-fit";
var TAB_ID = "dsh-token-fit/panel";
var TAB_KIND = "token-fit";
var LOCALE_NS = "dsh-token-fit";
var inject = ["slots"];
function safeGetService(ctx, key) {
  if (!ctx) return void 0;
  try {
    if (typeof ctx.get === "function") {
      const svc = ctx.get(key);
      if (svc !== void 0) return svc;
    }
  } catch {
  }
  try {
    return ctx[key];
  } catch {
    return void 0;
  }
}
function toDisposer(handle) {
  if (typeof handle === "function") return handle;
  if (handle && typeof handle === "object" && "dispose" in handle) {
    const dispose = handle.dispose;
    if (typeof dispose === "function") {
      return () => {
        dispose.call(handle);
      };
    }
  }
  return null;
}
function apply(ctx, rawConfig) {
  const config = normalizeConfig(rawConfig ?? ctx.config ?? DEFAULT_CONFIG);
  if (!config.enabled) return;
  const getSidebarRight = () => safeGetService(ctx, "sidebarRight");
  const getSidebarRightTabs = () => safeGetService(ctx, "sidebarRightTabs");
  const getSlots = () => safeGetService(ctx, "slots");
  const getLocaleService = () => safeGetService(ctx, "locale");
  const cleanupCallbacks = [];
  const trackDisposer = (handle) => {
    const fn = toDisposer(handle);
    if (fn) cleanupCallbacks.push(fn);
  };
  const localeService = getLocaleService();
  let boundLocale = null;
  if (localeService?.register) {
    try {
      trackDisposer(localeService.register(LOCALE_NS, { zh: ZH_UI, en: EN_UI }));
      if (typeof localeService.bind === "function") {
        boundLocale = localeService.bind(LOCALE_NS);
      }
    } catch (err) {
      console.warn("[dsh-token-fit] Failed to register locale dictionary:", err);
    }
  }
  const readCurrentLocale = () => {
    try {
      const fromBound = boundLocale?.("__lang");
      if (fromBound === "en" || fromBound === "zh") return fromBound;
      const snap = localeService?.getSnapshot?.();
      const fromSvc = snap?.active ?? snap?.locale ?? localeService?.getLocale?.() ?? localeService?.current ?? localeService?.locale;
      if (fromSvc) return normalizeLocale(fromSvc);
    } catch {
    }
    return detectBrowserLocale();
  };
  const openPanel = () => {
    try {
      const sidebarRight = getSidebarRight();
      sidebarRight?.openTab?.(TAB_KIND, { revealIfOpened: true });
      if (sidebarRight?.isExpanded && !sidebarRight.isExpanded()) {
        sidebarRight.setExpanded?.(true);
      }
    } catch (err) {
      console.warn("[dsh-token-fit] Failed to open right sidebar tab:", err);
    }
  };
  const closePanel = () => {
    try {
      const sidebarRight = getSidebarRight();
      if (sidebarRight?.isExpanded?.()) {
        sidebarRight.setExpanded?.(false);
      }
    } catch {
    }
  };
  const store = new TokenFitClientStore(config, {
    initialLocale: readCurrentLocale(),
    onRequestOpenSidebar: openPanel,
    onRequestCloseSidebar: closePanel
  });
  const syncLocale = () => {
    store.setLocale(readCurrentLocale());
  };
  try {
    if (localeService?.subscribe) {
      trackDisposer(localeService.subscribe(syncLocale));
    }
    if (localeService?.onChange) {
      trackDisposer(localeService.onChange(syncLocale));
    }
    if (typeof ctx.on === "function") {
      trackDisposer(ctx.on("locale/change", syncLocale));
      trackDisposer(ctx.on("locale/changed", syncLocale));
      trackDisposer(ctx.on("locale.change", syncLocale));
    }
  } catch (err) {
    console.warn("[dsh-token-fit] Locale subscription failed:", err);
  }
  try {
    if (typeof MutationObserver !== "undefined" && typeof document !== "undefined") {
      const observer = new MutationObserver(syncLocale);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
      cleanupCallbacks.push(() => observer.disconnect());
    }
    if (typeof window !== "undefined" && typeof window.setInterval === "function") {
      const timer = window.setInterval(syncLocale, 1e3);
      cleanupCallbacks.push(() => window.clearInterval(timer));
    }
  } catch {
  }
  const disposeStyles = mountTokenFitStyles();
  const PanelComponent = () => import_react4.default.createElement(TokenFitPanel, { store });
  const LauncherComponent = () => import_react4.default.createElement(HeaderLauncher, { store, onOpen: openPanel });
  const GuideIcon = () => import_react4.default.createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: 16,
      height: 16,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    import_react4.default.createElement("path", { d: "M3 13h4l3-7 4 12 3-5h4" })
  );
  const registerTabs = (targetCtx) => {
    try {
      const tabs = safeGetService(targetCtx, "sidebarRightTabs") ?? getSidebarRightTabs();
      if (!tabs?.register) return () => {
      };
      const disposeTab = tabs.register({
        id: TAB_ID,
        kind: TAB_KIND,
        priority: "extension",
        patterns: ["dsh-resource://token-fit/**"],
        title: () => {
          const snap = store.getSnapshot();
          return snap.prefs.stealth ? t(snap.locale, "tabTitleStealth") : t(snap.locale, "tabTitle");
        },
        guide: [
          {
            id: TAB_KIND,
            order: 420,
            title: () => t(readCurrentLocale(), "guideTitle"),
            description: () => t(readCurrentLocale(), "guideDesc"),
            icon: GuideIcon
          }
        ]
      });
      return toDisposer(disposeTab) ?? (() => {
      });
    } catch (err) {
      console.warn("[dsh-token-fit] Failed to register right-sidebar tab:", err);
      return () => {
      };
    }
  };
  const registerSlots = (targetCtx) => {
    const disposers = [];
    const slots = safeGetService(targetCtx, "slots") ?? getSlots();
    if (slots?.register) {
      try {
        const mountTabSlot = () => slots.register(
          { name: "sidebar.right.pane.tab", key: TAB_ID, order: 100 },
          PanelComponent
        );
        const disposeTabSlot = toDisposer(
          slots.inject ? slots.inject("sidebar.right.pane.tab", mountTabSlot) : mountTabSlot()
        );
        if (disposeTabSlot) disposers.push(disposeTabSlot);
      } catch (err) {
        console.warn("[dsh-token-fit] Failed to mount sidebar.right.pane.tab slot:", err);
      }
      try {
        const mountHeaderSlot = () => slots.register(
          {
            name: "conversation.session.header.utilities",
            id: "dsh-token-fit/launcher",
            order: 90
          },
          LauncherComponent
        );
        const disposeHeaderSlot = toDisposer(
          slots.inject ? slots.inject("conversation.session.header.utilities", mountHeaderSlot) : mountHeaderSlot()
        );
        if (disposeHeaderSlot) disposers.push(disposeHeaderSlot);
      } catch (err) {
        console.warn(
          "[dsh-token-fit] Failed to mount conversation.session.header.utilities slot:",
          err
        );
      }
    }
    return () => {
      for (const d of disposers) {
        try {
          d();
        } catch {
        }
      }
    };
  };
  const handleSessionStatus = (payload) => {
    if (!payload || typeof payload !== "object") return;
    const status = payload.status;
    if (status === "running" || status === "streaming" || status === "thinking") {
      store.notifyAgentStatus(true);
    } else if (status === "idle" || status === "completed" || status === "stopped") {
      const tokens = payload.tokensUsed ?? null;
      store.notifyAgentStatus(false, tokens);
    }
  };
  try {
    if (typeof ctx.on === "function") {
      trackDisposer(ctx.on("session.status", handleSessionStatus));
      trackDisposer(ctx.on("session/status", handleSessionStatus));
    }
  } catch {
  }
  cleanupCallbacks.push(registerSlots(ctx));
  if (typeof ctx.inject === "function") {
    trackDisposer(
      ctx.inject(["sidebarRightTabs"], (readyCtx) => {
        const disposeTab = registerTabs(readyCtx);
        if (typeof readyCtx.effect === "function") {
          readyCtx.effect(() => disposeTab, "dsh-token-fit: sidebar tab");
          return;
        }
        return disposeTab;
      })
    );
  } else {
    cleanupCallbacks.push(registerTabs(ctx));
  }
  const disposeAll = () => {
    for (const fn of cleanupCallbacks) {
      try {
        fn();
      } catch {
      }
    }
    store.dispose();
    disposeStyles();
  };
  if (typeof ctx.effect === "function") {
    ctx.effect(() => disposeAll, "dsh-token-fit client lifecycle");
  }
}

    return module.exports;
  };
  if (typeof window !== 'undefined' && window.__ModuleLoader__ && typeof window.__ModuleLoader__.load === 'function') {
    window.__ModuleLoader__.load({ id: "dsh-token-fit", factory: factory });
  } else if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory(typeof require === 'function' ? require : function () { return {}; });
  }
})();
