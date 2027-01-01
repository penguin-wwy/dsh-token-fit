import type { ExerciseModeId, LocaleId, PostureId, PostureVariant, RankTier } from './types.js';

export const ZH_UI = {
  __lang: 'zh',
  tabTitle: 'TokenFit',
  tabTitleStealth: '[SysMon] Telemetry',
  guideTitle: 'TokenFit 工位微运动',
  guideDesc:
    '趁 Agent 思考顺便微运动：提肛 / 提踵 / 腿部拉伸 / 肩颈放松，支持坐姿与站姿、多主题皮肤融合与极客防窥模式',
  launcherTitle: 'TokenFit · 打开右侧边栏「{name}」',
  launcherTitleStealth: '{title} · 打开右侧监控面板',

  // Top 4-button bar
  btnTheme: '主题',
  btnPosture: '姿态',
  btnStealth: '防窥',
  btnSound: '音效',
  btnThemeTooltip: '点击循环切换外观主题（当前：{label}）',
  btnPostureTooltip: '切换坐姿工位 / 站姿升降桌（快捷键 P）',
  btnStealthTooltip: '切换极客防窥监控皮肤（快捷键 S）',
  btnSoundTooltip: '开关节拍提示音（快捷键 M）',
  stateOn: '已开启',
  stateOff: '已关闭',
  stateMuted: '静音',

  // Themes
  themeAuto: '随皮肤',
  themeAurora: '极光暗',
  themeDaylight: '清透白',
  themeMidnight: '霓虹夜',
  themeSectionTitle: '面板外观主题',
  themeModeAuto: '自适应 DSH 皮肤',
  themeModeFixed: '固定主题',

  // Postures
  postureSeated: '坐姿',
  postureStanding: '站姿',
  postureSeatedFull: '坐姿工位',
  postureStandingFull: '站姿升降桌',
  postureSectionTitle: '选择工位姿态',
  postureSectionHint: '适配普通桌 / 升降桌',

  // Companion banner
  bannerAgentAuto: 'Agent 执行中 · 完成后自动结算',
  bannerAgentPinned: 'Agent 并发执行中（已固定）',
  bannerPin: '保持展开',

  // Stats
  statTotalReps: '今日总次数',
  statTotalMins: '累计活跃',
  statStreak: '连续打卡',
  todayCount: '今日 {count} 次',

  // Mode selector & config
  modeSectionTitle: '选择运动模式',
  modeSectionHint: '支持跟练中热切',
  configTitle: '节奏配置 · {bpm} BPM',
  dur1m: '1 分钟',
  dur2m: '2 分钟',
  dur3m: '3 分钟',
  startCta: '开始「{posture} · {name}」',
  autoCompanionLabel: 'Agent 等待自动伴随跟练',
  stealthLabel: '极客防窥皮肤（SysMon Telemetry）',
  legendTitle: '「{posture} · {name}」说明',

  // Active training
  elapsed: '已坚持',
  surpass: '超越',
  thisSession: '本次',
  hitLine: '判定线',
  holdRemain: '保持 {sec}s',
  phaseWarmup: '{posture} · {bpm} BPM 热身',
  phaseSteady: '{posture} · {bpm} BPM 标准',
  phasePeak: '{posture} · {bpm} BPM 加强',
  pausedTitle: '已暂停',
  pausedHint: '按 Space 或点击下方继续',
  rankWarmup: '热身学徒',

  // Footer
  pause: '暂停',
  resume: '继续',
  finish: '结算',
  switchMode: '切模式',
  kbdPosture: '姿',
  kbdBossKey: '老板键',

  // Summary
  summaryHeader: '{icon} {posture} · {name} 结算',
  summaryDetail: '坚持 {sec}s · 完成{unit} {reps} 次',
  summaryTokenTitle: '算力与健康联动',
  summaryTokenBody: '本次消耗 {tokens} Tokens，同步完成 {reps} 次{unit}。',
  summaryBreakdownTitle: '今日各模式打卡分布',
  summaryRepsUnit: '{count} 次',
  restartBtn: '再来一轮',
  backLobbyBtn: '切换姿态或其他模式',
} as const;

export type UiMessageKey = keyof typeof ZH_UI;

export const EN_UI: Record<UiMessageKey, string> = {
  __lang: 'en',
  tabTitle: 'TokenFit',
  tabTitleStealth: '[SysMon] Telemetry',
  guideTitle: 'TokenFit Desk Workouts',
  guideDesc:
    'Turn Agent wait time into rhythm micro-workouts: Kegel, calf raises, leg stretches & neck relief across seated/standing postures with stealth mode.',
  launcherTitle: 'TokenFit · Open "{name}" in right sidebar',
  launcherTitleStealth: '{title} · Open right sidebar telemetry',

  btnTheme: 'Theme',
  btnPosture: 'Pose',
  btnStealth: 'Stealth',
  btnSound: 'Audio',
  btnThemeTooltip: 'Cycle surface theme (current: {label})',
  btnPostureTooltip: 'Toggle Seated / Standing posture (Shortcut: P)',
  btnStealthTooltip: 'Toggle SysMon stealth telemetry skin (Shortcut: S)',
  btnSoundTooltip: 'Toggle beat audio cue (Shortcut: M)',
  stateOn: 'ON',
  stateOff: 'OFF',
  stateMuted: 'Muted',

  themeAuto: 'Auto Skin',
  themeAurora: 'Aurora',
  themeDaylight: 'Daylight',
  themeMidnight: 'Midnight',
  themeSectionTitle: 'Surface Theme',
  themeModeAuto: 'Follows DSH Skin',
  themeModeFixed: 'Fixed Theme',

  postureSeated: 'Seated',
  postureStanding: 'Standing',
  postureSeatedFull: 'Seated Desk',
  postureStandingFull: 'Standing Desk',
  postureSectionTitle: 'Desk Posture',
  postureSectionHint: 'Seated or Standing desk',

  bannerAgentAuto: 'Agent running · Auto-settle when done',
  bannerAgentPinned: 'Agent running concurrently (Pinned)',
  bannerPin: 'Keep Open',

  statTotalReps: 'Today Reps',
  statTotalMins: 'Active Time',
  statStreak: 'Streak',
  todayCount: '{count} today',

  modeSectionTitle: 'Workout Mode',
  modeSectionHint: 'Hot-swap anytime',
  configTitle: 'Rhythm · {bpm} BPM',
  dur1m: '1 min',
  dur2m: '2 min',
  dur3m: '3 min',
  startCta: 'Start {posture} · {name}',
  autoCompanionLabel: 'Auto-companion on long Agent waits',
  stealthLabel: 'Geek Stealth Skin (SysMon Telemetry)',
  legendTitle: '{posture} · {name} Guide',

  elapsed: 'Elapsed',
  surpass: 'Top',
  thisSession: 'Reps',
  hitLine: 'HIT LINE',
  holdRemain: '{sec}s left',
  phaseWarmup: '{posture} · {bpm} BPM Warmup',
  phaseSteady: '{posture} · {bpm} BPM Steady',
  phasePeak: '{posture} · {bpm} BPM Peak',
  pausedTitle: 'Paused',
  pausedHint: 'Press Space or click Resume below',
  rankWarmup: 'Warmup',

  pause: 'Pause',
  resume: 'Resume',
  finish: 'Finish',
  switchMode: 'Modes',
  kbdPosture: 'Pose',
  kbdBossKey: 'Boss Key',

  summaryHeader: '{icon} {posture} · {name} Complete',
  summaryDetail: '{sec}s elapsed · {reps} {unit} reps',
  summaryTokenTitle: 'Compute × Health Sync',
  summaryTokenBody: 'Used {tokens} Tokens while completing {reps} {unit} reps.',
  summaryBreakdownTitle: 'Today Breakdown by Mode',
  summaryRepsUnit: '{count} reps',
  restartBtn: 'Run Another Round',
  backLobbyBtn: 'Switch Posture or Mode',
};

export interface EnglishModePack {
  shortName: string;
  unitLabel: string;
  postureVariant: Record<PostureId, PostureVariant>;
  ranks: RankTier[];
}

export const EN_MODES: Record<ExerciseModeId, EnglishModePack> = {
  kegel: {
    shortName: 'Kegel',
    unitLabel: 'Kegel',
    postureVariant: {
      seated: {
        name: 'Stealth Kegel',
        stealthStars: 'Stealth ★★★★★',
        tag: 'Seated Pelvic Core',
        desc: 'Phased training: 3s warmup, crisp 0.4s pulses & 5s lifts',
        legend: {
          short: 'Short block: Quick Pulse (0.4s) — snappy fast-twitch contractions',
          long: 'Long bar: Deep Lift (3–5s) — sustained upward lift while breathing',
          rest: 'Blank gap: Relax — fully release tension between sets',
        },
        cues: {
          short: {
            title: 'Quick Pulse!',
            sub: 'Keep posture still, contract briskly & release',
            stealthTitle: 'MINOR_GC',
            stealthSub: 'gc_pause: 1.1ms · sync ok',
          },
          long: {
            title: 'Hold & Lift',
            sub: 'Sustain upward lift with steady breathing',
            stealthTitle: 'MEM_HOLD',
            stealthSub: 'heap_lock: active · 79%',
          },
          rest: {
            title: 'Relax',
            sub: 'Fully release pelvic floor, prep for next beat',
            stealthTitle: 'IDLE',
            stealthSub: 'heap_idle · pressure 21%',
          },
        },
        noteShort: 'Pulse',
        noteLong: 'Hold & Lift',
      },
      standing: {
        name: 'Standing Kegel',
        stealthStars: 'Stealth ★★★★★',
        tag: 'Standing Core + Pelvic',
        desc: 'Subtle core brace & pelvic lift at standing desk',
        legend: {
          short: 'Short block: Standing Pulse — feet shoulder-width, brisk upward lift',
          long: 'Long bar: Core Lift — gentle tailbone tuck & 2.5s lift, soft knees',
          rest: 'Blank gap: Stand Easy — balanced weight, relaxed breath',
        },
        cues: {
          short: {
            title: 'Stand Pulse!',
            sub: 'Brace lower core gently, keep knees soft',
            stealthTitle: 'MINOR_GC',
            stealthSub: 'gc_pause: 1.0ms · stand ok',
          },
          long: {
            title: 'Core Lift',
            sub: 'Gentle tailbone tuck & lift, keep breathing',
            stealthTitle: 'MEM_HOLD',
            stealthSub: 'heap_lock: active · 81%',
          },
          rest: {
            title: 'Stand Easy',
            sub: 'Weight even on both feet, release fully',
            stealthTitle: 'IDLE',
            stealthSub: 'heap_idle · pressure 19%',
          },
        },
        noteShort: 'Pulse',
        noteLong: 'Core Lift',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: 'Bronze', name: 'Desk Bronze' },
      { sec: 48, pct: 72, short: 'Silver', name: 'Office Silver' },
      { sec: 72, pct: 86, short: 'Gold', name: 'Stealth Gold' },
      { sec: 96, pct: 95, short: 'Diamond', name: 'Core Diamond' },
      { sec: 112, pct: 99, short: 'Legend', name: 'Pelvic Legend' },
    ],
  },

  calf: {
    shortName: 'Calf',
    unitLabel: 'Calf Raise',
    postureVariant: {
      seated: {
        name: 'Seated Calf Raise',
        stealthStars: 'Stealth ★★★★☆',
        tag: 'Under-Desk Soleus Pump',
        desc: 'Steady 10-rep pump sets + 4s peak soleus squeeze',
        legend: {
          short: 'Short block: Pump Set (×10) — continuous rhythmic heel lifts',
          long: 'Long bar: Peak Hold (4s) — squeeze calves at highest tiptoe',
          rest: 'Blank gap: Shake Out — feet flat between pump sets',
        },
        cues: {
          short: {
            title: 'Heel Lift!',
            sub: 'Lift heels smoothly off floor, then lower',
            stealthTitle: 'IO_BURST',
            stealthSub: 'iops: 4.8k · latency 0.9ms',
          },
          long: {
            title: 'Peak Hold',
            sub: 'Hold at highest tiptoe, squeeze calves steadily',
            stealthTitle: 'DMA_HOLD',
            stealthSub: 'dma_stream: locked · 82%',
          },
          rest: {
            title: 'Heels Down',
            sub: 'Feet flat on floor, release lower legs',
            stealthTitle: 'BUS_IDLE',
            stealthSub: 'queue_depth: 0 · idle',
          },
        },
        noteShort: 'Heel Lift',
        noteLong: 'Peak Hold',
      },
      standing: {
        name: 'Standing Calf Raise',
        stealthStars: 'Stealth ★★★★☆',
        tag: 'Bodyweight Calf Power',
        desc: 'Controlled 8-rep bodyweight raises + 5s peak pause',
        legend: {
          short: 'Short block: Controlled Raise (×8) — slow eccentric bodyweight lifts',
          long: 'Long bar: Top Pause (5s) — isometric balance at peak tiptoe',
          rest: 'Blank gap: Recover — lower heels softly and loosen ankles',
        },
        cues: {
          short: {
            title: 'Stand Raise!',
            sub: 'Steady hands on desk, push straight up on toes',
            stealthTitle: 'IO_BURST',
            stealthSub: 'iops: 6.2k · peak flush',
          },
          long: {
            title: 'Top Pause',
            sub: 'Keep ankles neutral and hold peak height',
            stealthTitle: 'DMA_HOLD',
            stealthSub: 'dma_stream: high · 88%',
          },
          rest: {
            title: 'Slow Lower',
            sub: 'Lower heels softly and relax both legs',
            stealthTitle: 'BUS_IDLE',
            stealthSub: 'queue_depth: 0 · idle',
          },
        },
        noteShort: 'Stand Raise',
        noteLong: 'Top Pause',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: 'Rookie', name: 'Calf Rookie' },
      { sec: 48, pct: 72, short: 'Pumper', name: 'Desk Pumper' },
      { sec: 72, pct: 86, short: 'Soleus', name: 'Soleus Pro' },
      { sec: 96, pct: 95, short: 'Engine', name: 'Leg Engine' },
      { sec: 112, pct: 99, short: 'King', name: 'Calf Pump King' },
    ],
  },

  stretch: {
    shortName: 'Stretch',
    unitLabel: 'Stretch',
    postureVariant: {
      seated: {
        name: 'Seated Leg Stretch',
        stealthStars: 'Stealth ★★★☆☆',
        tag: 'Hamstring & Ankle Relief',
        desc: 'Calm 8–10s alternating straight-leg static stretches',
        legend: {
          short: 'Short block: Ankle Warmup — gentle opening ankle pumps',
          long: 'Long bar: Static Stretch (8–10s) — slow left/right leg extend & flex',
          rest: 'Blank gap: Switch Sides (3.5s) — lower leg calmly & breathe',
        },
        cues: {
          short: {
            title: 'Ankle Pump!',
            sub: 'Pull toes back firmly to mobilize ankles',
            stealthTitle: 'TLB_SYNC',
            stealthSub: 'tlb_flush: ok · 0.4ms',
          },
          long: {
            title: 'Extend & Flex',
            sub: 'Straighten knee and flex toes to stretch hamstrings',
            stealthTitle: 'VM_DEFRAG',
            stealthSub: 'page_compact: running · 74%',
          },
          rest: {
            title: 'Relax Legs',
            sub: 'Lower foot smoothly and loosen thighs',
            stealthTitle: 'MEM_WAIT',
            stealthSub: 'vm_pressure: low · 18%',
          },
        },
        noteShort: 'Ankle Pump',
        noteLongLeft: 'Left Leg Extend',
        noteLongRight: 'Right Leg Extend',
      },
      standing: {
        name: 'Standing Leg Stretch',
        stealthStars: 'Stealth ★★★☆☆',
        tag: 'Standing Quad & Hip',
        desc: 'Slow 8–10s alternating standing quad-curl stretches',
        legend: {
          short: 'Short block: Hip Warmup — gentle opening knee raises',
          long: 'Long bar: Quad Stretch (8–10s) — hold heel toward glute per side',
          rest: 'Blank gap: Switch Sides (3.5s) — plant feet & shake out legs',
        },
        cues: {
          short: {
            title: 'Knee Raise!',
            sub: 'Stand tall and lift one knee to open hips',
            stealthTitle: 'TLB_SYNC',
            stealthSub: 'tlb_flush: stand · 0.5ms',
          },
          long: {
            title: 'Quad Curl',
            sub: 'Hold desk steady, curl heel back to stretch quads',
            stealthTitle: 'VM_DEFRAG',
            stealthSub: 'page_compact: active · 76%',
          },
          rest: {
            title: 'Stand Easy',
            sub: 'Place foot down gently before switching sides',
            stealthTitle: 'MEM_WAIT',
            stealthSub: 'vm_pressure: low · 16%',
          },
        },
        noteShort: 'Knee Raise',
        noteLongLeft: 'Left Quad Curl',
        noteLongRight: 'Right Quad Curl',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: 'Thaw', name: 'Thawed Coder' },
      { sec: 48, pct: 72, short: 'Limber', name: 'Desk Stretcher' },
      { sec: 72, pct: 86, short: 'Flex', name: 'Fascia Unlocker' },
      { sec: 96, pct: 95, short: 'Fluid', name: 'Pain-Free Dev' },
      { sec: 112, pct: 99, short: 'Master', name: 'Flex Master' },
    ],
  },

  neck: {
    shortName: 'Neck',
    unitLabel: 'Neck Relief',
    postureVariant: {
      seated: {
        name: 'Seated Neck & Traps',
        stealthStars: 'Stealth ★★★☆☆',
        tag: 'Trapezius Tension Relief',
        desc: 'Breath-paced 2.5s inhale shrugs + 6s chin-tuck holds',
        legend: {
          short: 'Short block: Inhale Shrug (2.5s) — slow breath-in lift, then drop',
          long: 'Long bar: Chin Tuck (6s) — depress shoulders & pinch blades gently',
          rest: 'Blank gap: Long Exhale (4s) — let shoulders melt heavy',
        },
        cues: {
          short: {
            title: 'Shrug & Drop!',
            sub: 'Lift shoulders on inhale, drop tension on exhale',
            stealthTitle: 'IRQ_PULSE',
            stealthSub: 'irq_balance: ok · 0.6ms',
          },
          long: {
            title: 'Chin Tuck',
            sub: 'Draw chin back & pinch shoulder blades gently',
            stealthTitle: 'CORE_COOL',
            stealthSub: 'thermal_throttle: -6°C',
          },
          rest: {
            title: 'Relax Shoulders',
            sub: 'Exhale and let shoulders melt downward',
            stealthTitle: 'SCHED_IDLE',
            stealthSub: 'cpu_load: 0.14 · idle',
          },
        },
        noteShort: 'Shrug',
        noteLong: 'Chin Tuck',
      },
      standing: {
        name: 'Standing Chest Open',
        stealthStars: 'Stealth ★★★☆☆',
        tag: 'Posture & Chest Opener',
        desc: 'Breath-paced 2.5s shrugs + 6s standing chest opener',
        legend: {
          short: 'Short block: Inhale Shrug (2.5s) — slow lift on inhale, drop clean',
          long: 'Long bar: Chest Open (6s) — draw arms back & open rounded chest',
          rest: 'Blank gap: Long Exhale (4s) — arms loose, tall neutral spine',
        },
        cues: {
          short: {
            title: 'Stand Shrug!',
            sub: 'Lift shoulders toward ears then release fully',
            stealthTitle: 'IRQ_PULSE',
            stealthSub: 'irq_balance: stand · 0.5ms',
          },
          long: {
            title: 'Chest Open',
            sub: 'Draw arms back, open chest & undo rounded shoulders',
            stealthTitle: 'CORE_COOL',
            stealthSub: 'thermal_throttle: -8°C',
          },
          rest: {
            title: 'Arms Loose',
            sub: 'Exhale naturally, keep crown of head tall',
            stealthTitle: 'SCHED_IDLE',
            stealthSub: 'cpu_load: 0.11 · idle',
          },
        },
        noteShort: 'Stand Shrug',
        noteLong: 'Chest Open',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: 'Untie', name: 'Trap Untier' },
      { sec: 48, pct: 72, short: 'Tall', name: 'Upright Dev' },
      { sec: 72, pct: 86, short: 'Calm', name: 'Tension Buster' },
      { sec: 96, pct: 95, short: 'Spine', name: 'Spine Guardian' },
      { sec: 112, pct: 99, short: 'Swan', name: 'Swan Legend' },
    ],
  },
};

export function normalizeLocale(raw?: string | null): LocaleId {
  if (!raw) return 'zh';
  return raw.toLowerCase().startsWith('en') ? 'en' : 'zh';
}

export function detectBrowserLocale(): LocaleId {
  if (typeof document !== 'undefined' && document.documentElement?.lang) {
    return normalizeLocale(document.documentElement.lang);
  }
  if (typeof navigator !== 'undefined' && navigator.language) {
    return normalizeLocale(navigator.language);
  }
  return 'zh';
}

export function t(
  locale: LocaleId,
  key: UiMessageKey,
  vars?: Record<string, string | number>,
): string {
  const dict = locale === 'en' ? EN_UI : ZH_UI;
  let msg: string = dict[key] ?? ZH_UI[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      msg = msg.replaceAll(`{${k}}`, String(v));
    }
  }
  return msg;
}
