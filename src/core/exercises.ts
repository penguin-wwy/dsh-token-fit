import { EN_MODES, t } from './i18n.js';
import type {
  ChartNote,
  ExerciseModeDef,
  ExerciseModeId,
  LocaleId,
  ParsedCommand,
  PostureDef,
  PostureId,
  PostureVariant,
  RankTier,
} from './types.js';

export const POSTURES: Record<PostureId, PostureDef> = {
  seated: {
    id: 'seated',
    icon: '🪑',
    label: '坐姿',
    fullLabel: '坐姿工位',
    stealthLabel: 'ENV_SIT',
  },
  standing: {
    id: 'standing',
    icon: '🧍',
    label: '站姿',
    fullLabel: '站姿升降桌',
    stealthLabel: 'ENV_STAND',
  },
};

export const MODE_ORDER: ExerciseModeId[] = ['kegel', 'calf', 'stretch', 'neck'];

export const STEALTH_RANKS: RankTier[] = [
  { sec: 24, pct: 45, short: 'L1', name: 'L1 WARMUP_OK' },
  { sec: 48, pct: 72, short: 'L2', name: 'L2 PAGE_ALIGN' },
  { sec: 72, pct: 86, short: 'L3', name: 'L3 HEAP_STABLE' },
  { sec: 96, pct: 95, short: 'L4', name: 'L4 CORE_LOCKED' },
  { sec: 112, pct: 99, short: 'L5', name: 'L5 COMPACT_MAX' },
];

export const MODES: Record<ExerciseModeId, ExerciseModeDef> = {
  kegel: {
    id: 'kegel',
    shortName: '提肛',
    icon: '🎵',
    cmd: '/kegel',
    bpm: 120,
    unitLabel: '提肛',
    stealthTitle: '[SysMon] Heap & GC',
    stealthIcon: 'GC',
    stealthSub: 'gc_worker · 120Hz',
    stealthLegend: {
      short: 'MINOR_GC — 短脉冲回收周期',
      long: 'FULL_GC_LOCK — 2.5s 堆锁定周期',
      rest: 'HEAP_IDLE — 空闲基线窗口',
    },
    postureVariant: {
      seated: {
        name: '隐形提肛',
        stealthStars: '隐蔽 ★★★★★',
        tag: '坐姿盆底激活',
        desc: '快收 + 2.5s 提拉，坐姿零破绽',
        legend: {
          short: '短块：快收 — 坐姿收紧盆底肌后立刻放松',
          long: '长条：收紧提拉 — 持续 2.5s 向上提拉，保持均匀呼吸',
          rest: '空白区：放松 — 骨盆回中立位，彻底放松',
        },
        cues: {
          short: {
            title: '快收!',
            sub: '保持上身不动，快速收缩盆底肌',
            stealthTitle: 'MINOR_GC',
            stealthSub: 'gc_pause: 1.1ms · sync ok',
          },
          long: {
            title: '收紧提拉',
            sub: '持续向上提拉，呼吸平稳不憋气',
            stealthTitle: 'MEM_HOLD',
            stealthSub: 'heap_lock: active · 79%',
          },
          rest: {
            title: '放松',
            sub: '完全放松盆底肌，准备下一拍',
            stealthTitle: 'IDLE',
            stealthSub: 'heap_idle · pressure 21%',
          },
        },
        noteShort: '快收',
        noteLong: '收紧提拉',
      },
      standing: {
        name: '站姿提肛',
        stealthStars: '隐蔽 ★★★★★',
        tag: '站姿核心 + 盆底',
        desc: '微收腹提臀，站立改善骨盆前倾',
        legend: {
          short: '短块：站姿快收 — 双脚与肩同宽，轻收腹快提',
          long: '长条：核心提拉 — 尾骨微卷向上提拉 2.5s，不锁膝',
          rest: '空白区：站立放松 — 膝盖微松，自然呼吸',
        },
        cues: {
          short: {
            title: '站姿快收!',
            sub: '微收小腹与盆底，膝盖不锁死',
            stealthTitle: 'MINOR_GC',
            stealthSub: 'gc_pause: 1.0ms · stand ok',
          },
          long: {
            title: '核心提拉',
            sub: '尾骨微卷向上提拉，改善骨盆前倾',
            stealthTitle: 'MEM_HOLD',
            stealthSub: 'heap_lock: active · 81%',
          },
          rest: {
            title: '站立放松',
            sub: '重心均匀落在双脚，准备下一拍',
            stealthTitle: 'IDLE',
            stealthSub: 'heap_idle · pressure 19%',
          },
        },
        noteShort: '快收',
        noteLong: '核心提拉',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: '青铜', name: '摸鱼青铜' },
      { sec: 48, pct: 72, short: '白银', name: '工位白银' },
      { sec: 72, pct: 86, short: '黄金', name: '隐形黄金' },
      { sec: 96, pct: 95, short: '钻石', name: '核心钻石' },
      { sec: 112, pct: 99, short: '王者', name: '盆底王者' },
    ],
    buildChart(dur, variant) {
      const out: ChartNote[] = [];
      let t = 1.8;
      let cycle = 0;
      while (t < dur - 2) {
        if (cycle % 2 === 0) {
          for (let i = 0; i < 4 && t < dur - 2; i++) {
            out.push({
              start: t,
              dur: 0.45,
              type: 'short',
              label: variant.noteShort,
              stealthLabel: 'MINOR_GC',
              counted: false,
            });
            t += 1.25;
          }
          t += 1.3;
        } else {
          for (let i = 0; i < 2 && t < dur - 3.5; i++) {
            out.push({
              start: t,
              dur: 2.5,
              type: 'long',
              label: variant.noteLong ?? '收紧提拉',
              stealthLabel: 'FULL_GC_LOCK',
              counted: false,
            });
            t += 4.2;
          }
          t += 1.0;
        }
        cycle++;
      }
      return out;
    },
  },

  calf: {
    id: 'calf',
    shortName: '提踵',
    icon: '🦶',
    cmd: '/calf',
    bpm: 110,
    unitLabel: '提踵',
    stealthTitle: '[SysMon] I/O Pump',
    stealthIcon: 'IO',
    stealthSub: 'io_flush · 110Hz',
    stealthLegend: {
      short: 'IO_BURST — 突发读写冲刷',
      long: 'DMA_HOLD — 持续通道吞吐',
      rest: 'BUS_IDLE — 总线低负载窗口',
    },
    postureVariant: {
      seated: {
        name: '坐姿提踵',
        stealthStars: '隐蔽 ★★★★☆',
        tag: '桌下比目鱼肌泵血',
        desc: '桌下静默踮脚，缓解久坐水肿',
        legend: {
          short: '短块：轻快踮脚 — 前脚掌发力抬起脚跟再轻落',
          long: '长条：顶峰保持 — 脚跟抬至最高静力保持 2.2s',
          rest: '空白区：脚跟落地 — 双脚平放地面放松小腿',
        },
        cues: {
          short: {
            title: '踮脚快抬!',
            sub: '脚跟离地发力，轻落回地面',
            stealthTitle: 'IO_BURST',
            stealthSub: 'iops: 4.8k · latency 0.9ms',
          },
          long: {
            title: '顶峰保持',
            sub: '脚跟提到最高，感受小腿收紧',
            stealthTitle: 'DMA_HOLD',
            stealthSub: 'dma_stream: locked · 82%',
          },
          rest: {
            title: '脚跟回落',
            sub: '双脚平放放松小腿，准备下拍',
            stealthTitle: 'BUS_IDLE',
            stealthSub: 'queue_depth: 0 · idle',
          },
        },
        noteShort: '踮脚抬跟',
        noteLong: '顶峰保持',
      },
      standing: {
        name: '站姿提踵',
        stealthStars: '隐蔽 ★★★★☆',
        tag: '自重强化腓肠肌',
        desc: '扶升降桌自重踮脚，燃脂促循环',
        legend: {
          short: '短块：直立提踵 — 轻扶桌面，前脚掌发力向上顶起',
          long: '长条：最高点悬停 — 踮脚最高点稳住 2.4s 感受泵感',
          rest: '空白区：慢落回地 — 有控制地放回脚跟，不猛砸',
        },
        cues: {
          short: {
            title: '直立提踵!',
            sub: '轻扶升降桌保持平衡，垂直向上顶起',
            stealthTitle: 'IO_BURST',
            stealthSub: 'iops: 6.2k · peak flush',
          },
          long: {
            title: '最高点悬停',
            sub: '脚踝稳住不外翻，小腿持续发力',
            stealthTitle: 'DMA_HOLD',
            stealthSub: 'dma_stream: high · 88%',
          },
          rest: {
            title: '控制慢落',
            sub: '脚跟轻落回地面，微微放松双腿',
            stealthTitle: 'BUS_IDLE',
            stealthSub: 'queue_depth: 0 · idle',
          },
        },
        noteShort: '直立提踵',
        noteLong: '悬停保持',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: '新手', name: '抖腿新手' },
      { sec: 48, pct: 72, short: '泵血', name: '桌下泵血手' },
      { sec: 72, pct: 86, short: '稳健', name: '比目鱼达人' },
      { sec: 96, pct: 95, short: '燃脂', name: '下肢发动机' },
      { sec: 112, pct: 99, short: '泵王', name: '小腿泵血王' },
    ],
    buildChart(dur, variant, postureId) {
      const out: ChartNote[] = [];
      let t = 1.8;
      let cycle = 0;
      const holdDur = postureId === 'standing' ? 2.4 : 2.2;
      while (t < dur - 2) {
        if (cycle % 2 === 0) {
          for (let i = 0; i < 6 && t < dur - 2; i++) {
            out.push({
              start: t,
              dur: 0.6,
              type: 'short',
              label: variant.noteShort,
              stealthLabel: 'IO_BURST',
              counted: false,
            });
            t += 1.25;
          }
          t += 1.4;
        } else {
          for (let i = 0; i < 2 && t < dur - 3.4; i++) {
            out.push({
              start: t,
              dur: holdDur,
              type: 'long',
              label: variant.noteLong ?? '顶峰保持',
              stealthLabel: 'DMA_HOLD',
              counted: false,
            });
            t += 3.9;
          }
          t += 1.1;
        }
        cycle++;
      }
      return out;
    },
  },

  stretch: {
    id: 'stretch',
    shortName: '拉伸',
    icon: '🦵',
    cmd: '/stretch',
    bpm: 90,
    unitLabel: '拉伸',
    stealthTitle: '[SysMon] Page Align',
    stealthIcon: 'PG',
    stealthSub: 'vm_defrag · 90Hz',
    stealthLegend: {
      short: 'TLB_SYNC — 页表快速对齐',
      long: 'VM_DEFRAG — 3.8s 连续内存整理',
      rest: 'MEM_WAIT — 缓冲等待窗口',
    },
    postureVariant: {
      seated: {
        name: '坐姿腿部拉伸',
        stealthStars: '隐蔽 ★★★☆☆',
        tag: '桌下舒缓腘绳肌',
        desc: '交替前伸勾脚 + 踝泵，告别腿僵',
        legend: {
          short: '短块：踝泵勾脚 — 脚尖用力回勾再绷直促循环',
          long: '长条：伸直保持 — 左右腿交替水平伸直勾脚 3.8s',
          rest: '空白区：屈膝放松 — 收回小腿，自然呼吸',
        },
        cues: {
          short: {
            title: '踝泵勾脚!',
            sub: '脚尖用力向回勾，活动踝关节',
            stealthTitle: 'TLB_SYNC',
            stealthSub: 'tlb_flush: ok · 0.4ms',
          },
          long: {
            title: '伸直保持',
            sub: '膝盖伸直、脚尖回勾，感受腿后拉伸',
            stealthTitle: 'VM_DEFRAG',
            stealthSub: 'page_compact: running · 74%',
          },
          rest: {
            title: '屈膝放松',
            sub: '缓慢放下腿部，放松大腿前侧',
            stealthTitle: 'MEM_WAIT',
            stealthSub: 'vm_pressure: low · 18%',
          },
        },
        noteShort: '踝泵勾脚',
        noteLongLeft: '左腿伸直勾脚',
        noteLongRight: '右腿伸直勾脚',
      },
      standing: {
        name: '站姿腿部拉伸',
        stealthStars: '隐蔽 ★★★☆☆',
        tag: '站姿拉伸股四头肌',
        desc: '原地提膝 + 扶桌后勾腿，打开髋腿',
        legend: {
          short: '短块：原地提膝 — 轻扶桌面单腿抬膝，激活髋屈肌',
          long: '长条：后勾腿拉伸 — 左右交替脚跟向臀部后勾保持 3.8s',
          rest: '空白区：双脚站稳 — 轻放回地面，晃动放松双腿',
        },
        cues: {
          short: {
            title: '原地提膝!',
            sub: '保持躯干直立，单侧大腿轻抬激活',
            stealthTitle: 'TLB_SYNC',
            stealthSub: 'tlb_flush: stand · 0.5ms',
          },
          long: {
            title: '后勾腿拉伸',
            sub: '扶稳桌面，脚跟向臀后收紧拉伸大腿前侧',
            stealthTitle: 'VM_DEFRAG',
            stealthSub: 'page_compact: active · 76%',
          },
          rest: {
            title: '站立放松',
            sub: '缓慢放回支撑脚，准备切换另一侧',
            stealthTitle: 'MEM_WAIT',
            stealthSub: 'vm_pressure: low · 16%',
          },
        },
        noteShort: '原地提膝',
        noteLongLeft: '左腿后勾拉伸',
        noteLongRight: '右腿后勾拉伸',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: '解冻', name: '解冻码农' },
      { sec: 48, pct: 72, short: '舒展', name: '工位舒展师' },
      { sec: 72, pct: 86, short: '柔韧', name: '筋膜松解者' },
      { sec: 96, pct: 95, short: '轻盈', name: '无痛久坐侠' },
      { sec: 112, pct: 99, short: '大师', name: '柔韧大宗师' },
    ],
    buildChart(dur, variant) {
      const out: ChartNote[] = [];
      let t = 1.8;
      let step = 0;
      while (t < dur - 2.5) {
        for (let i = 0; i < 2 && t < dur - 2.5; i++) {
          out.push({
            start: t,
            dur: 0.75,
            type: 'short',
            label: variant.noteShort,
            stealthLabel: 'TLB_SYNC',
            counted: false,
          });
          t += 1.45;
        }
        t += 0.6;
        if (t < dur - 4.2) {
          const isLeft = step % 2 === 0;
          const side = isLeft
            ? (variant.noteLongLeft ?? '左腿拉伸')
            : (variant.noteLongRight ?? '右腿拉伸');
          out.push({
            start: t,
            dur: 3.8,
            type: 'long',
            label: side,
            stealthLabel: isLeft ? 'VM_DEFRAG_L' : 'VM_DEFRAG_R',
            customCue: side,
            counted: false,
          });
          t += 5.4;
        }
        step++;
      }
      return out;
    },
  },

  neck: {
    id: 'neck',
    shortName: '肩颈',
    icon: '🧘',
    cmd: '/neck',
    bpm: 96,
    unitLabel: '肩颈放松',
    stealthTitle: '[SysMon] CPU Yield',
    stealthIcon: 'CY',
    stealthSub: 'sched_idle · 96Hz',
    stealthLegend: {
      short: 'IRQ_PULSE — 中断短释放',
      long: 'CORE_COOL — 3.2s 降频散热窗口',
      rest: 'SCHED_IDLE — 调度器空闲',
    },
    postureVariant: {
      seated: {
        name: '坐姿肩颈放松',
        stealthStars: '隐蔽 ★★★☆☆',
        tag: '拯救码农斜方肌',
        desc: '耸肩释压 + 沉肩收下巴，缓解僵硬',
        legend: {
          short: '短块：耸肩吸气 — 双肩向上轻耸后顺势沉落',
          long: '长条：沉肩后展 — 挺胸收下巴、肩胛后夹保持 3.2s',
          rest: '空白区：自然下垂 — 呼气松肩，颈部回中立位',
        },
        cues: {
          short: {
            title: '耸肩释压!',
            sub: '双肩上提吸气，随后干脆放下',
            stealthTitle: 'IRQ_PULSE',
            stealthSub: 'irq_balance: ok · 0.6ms',
          },
          long: {
            title: '沉肩收下巴',
            sub: '肩胛向后微夹，头顶向上延展',
            stealthTitle: 'CORE_COOL',
            stealthSub: 'thermal_throttle: -6°C',
          },
          rest: {
            title: '自然松肩',
            sub: '呼气让双肩完全沉落放松',
            stealthTitle: 'SCHED_IDLE',
            stealthSub: 'cpu_load: 0.14 · idle',
          },
        },
        noteShort: '耸肩吸气',
        noteLong: '沉肩收下巴',
      },
      standing: {
        name: '站姿扩胸展肩',
        stealthStars: '隐蔽 ★★★☆☆',
        tag: '站姿打开胸腔圆肩',
        desc: '耸肩释压 + 后展扩胸，彻底舒展脊柱',
        legend: {
          short: '短块：站姿耸肩 — 站直吸气双肩上提，瞬间松落',
          long: '长条：扩胸后展 — 双臂后展打开胸腔、收下巴 3.2s',
          rest: '空白区：垂臂呼气 — 双臂自然下垂，感受肩背温热',
        },
        cues: {
          short: {
            title: '站姿耸肩!',
            sub: '双肩贴近耳垂吸气，随即彻底松落',
            stealthTitle: 'IRQ_PULSE',
            stealthSub: 'irq_balance: stand · 0.5ms',
          },
          long: {
            title: '扩胸后展',
            sub: '双臂向后打开、夹紧肩胛骨，告别圆肩',
            stealthTitle: 'CORE_COOL',
            stealthSub: 'thermal_throttle: -8°C',
          },
          rest: {
            title: '垂臂放松',
            sub: '呼气双臂回归自然，保持脊柱挺拔',
            stealthTitle: 'SCHED_IDLE',
            stealthSub: 'cpu_load: 0.11 · idle',
          },
        },
        noteShort: '站姿耸肩',
        noteLong: '扩胸后展',
      },
    },
    ranks: [
      { sec: 24, pct: 45, short: '松绑', name: '肩颈松绑者' },
      { sec: 48, pct: 72, short: '挺拔', name: '工位挺拔侠' },
      { sec: 72, pct: 86, short: '舒压', name: '斜方肌克星' },
      { sec: 96, pct: 95, short: '优雅', name: '颈椎守护神' },
      { sec: 112, pct: 99, short: '天鹅', name: '天鹅颈王者' },
    ],
    buildChart(dur, variant) {
      const out: ChartNote[] = [];
      let t = 1.8;
      let cycle = 0;
      while (t < dur - 2.5) {
        if (cycle % 2 === 0) {
          for (let i = 0; i < 3 && t < dur - 2.5; i++) {
            out.push({
              start: t,
              dur: 0.8,
              type: 'short',
              label: variant.noteShort,
              stealthLabel: 'IRQ_PULSE',
              counted: false,
            });
            t += 1.65;
          }
          t += 1.1;
        } else {
          for (let i = 0; i < 2 && t < dur - 3.8; i++) {
            out.push({
              start: t,
              dur: 3.2,
              type: 'long',
              label: variant.noteLong ?? '沉肩收下巴',
              stealthLabel: 'CORE_COOL',
              counted: false,
            });
            t += 4.8;
          }
          t += 1.0;
        }
        cycle++;
      }
      return out;
    },
  },
};

export function isExerciseModeId(value: unknown): value is ExerciseModeId {
  return typeof value === 'string' && value in MODES;
}

export function isPostureId(value: unknown): value is PostureId {
  return typeof value === 'string' && value in POSTURES;
}

export function getMode(modeId: ExerciseModeId): ExerciseModeDef {
  return MODES[modeId];
}

export function getPosture(postureId: PostureId): PostureDef {
  return POSTURES[postureId];
}

export function getPostureVariant(
  modeId: ExerciseModeId,
  postureId: PostureId,
  locale: LocaleId = 'zh',
): PostureVariant {
  if (locale === 'en') {
    return EN_MODES[modeId].postureVariant[postureId];
  }
  return MODES[modeId].postureVariant[postureId];
}

export function getModeShortName(modeId: ExerciseModeId, locale: LocaleId = 'zh'): string {
  return locale === 'en' ? EN_MODES[modeId].shortName : MODES[modeId].shortName;
}

export function getModeUnitLabel(modeId: ExerciseModeId, locale: LocaleId = 'zh'): string {
  return locale === 'en' ? EN_MODES[modeId].unitLabel : MODES[modeId].unitLabel;
}

export function getPostureLabel(postureId: PostureId, locale: LocaleId = 'zh'): string {
  return postureId === 'seated'
    ? t(locale, 'postureSeated')
    : t(locale, 'postureStanding');
}

export function buildExerciseChart(
  modeId: ExerciseModeId,
  postureId: PostureId,
  durationSec: number,
  locale: LocaleId = 'zh',
): ChartNote[] {
  const mode = MODES[modeId];
  const variant = getPostureVariant(modeId, postureId, locale);
  return mode.buildChart(durationSec, variant, postureId);
}

export function relabelUpcomingNotes(
  notes: ChartNote[],
  elapsedSec: number,
  modeId: ExerciseModeId,
  postureId: PostureId,
  locale: LocaleId = 'zh',
): void {
  const variant = getPostureVariant(modeId, postureId, locale);
  let stretchIdx = 0;
  for (const note of notes) {
    if (note.start + note.dur < elapsedSec) continue;
    if (modeId === 'stretch') {
      if (note.type === 'short') {
        note.label = variant.noteShort;
      } else {
        const side = stretchIdx % 2 === 0
          ? (variant.noteLongLeft ?? (locale === 'en' ? 'Left Stretch' : '左腿拉伸'))
          : (variant.noteLongRight ?? (locale === 'en' ? 'Right Stretch' : '右腿拉伸'));
        note.label = side;
        note.customCue = side;
        stretchIdx++;
      }
    } else {
      note.label = note.type === 'short' ? variant.noteShort : (variant.noteLong ?? note.label);
    }
  }
}

export function getRanks(
  modeId: ExerciseModeId,
  stealth: boolean,
  locale: LocaleId = 'zh',
): RankTier[] {
  if (stealth) return STEALTH_RANKS;
  return locale === 'en' ? EN_MODES[modeId].ranks : MODES[modeId].ranks;
}

export function getCurrentRank(
  modeId: ExerciseModeId,
  elapsedSec: number,
  stealth: boolean,
  locale: LocaleId = 'zh',
): string {
  const ranks = getRanks(modeId, stealth, locale);
  let current: RankTier | null = null;
  for (const tier of ranks) {
    if (elapsedSec >= tier.sec) current = tier;
  }
  return current ? current.name : stealth ? 'L0 INIT' : t(locale, 'rankWarmup');
}

export function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

const SLASH_MODE_MAP: Record<string, ExerciseModeId> = {
  '/tokenfit': 'kegel',
  '/fit': 'kegel',
  '/kegel': 'kegel',
  '/calf': 'calf',
  '/tizhong': 'calf',
  '/stretch': 'stretch',
  '/leg': 'stretch',
  '/neck': 'neck',
  '/shoulder': 'neck',
};

export function parseSlashCommand(input: string): ParsedCommand | null {
  const trimmed = input.trim();
  if (!trimmed.startsWith('/')) return null;

  const lower = trimmed.toLowerCase();
  if (lower === '/fit help' || lower === '/tokenfit help') {
    return { kind: 'help' };
  }
  if (lower === '/stand' || trimmed === '/站') {
    return { kind: 'posture', postureId: 'standing' };
  }
  if (lower === '/sit' || trimmed === '/坐') {
    return { kind: 'posture', postureId: 'seated' };
  }
  if (lower === '/stealth') {
    return { kind: 'stealth' };
  }

  const [head] = lower.split(/\s+/);
  if (!head || !(head in SLASH_MODE_MAP)) return null;

  const modeId = SLASH_MODE_MAP[head];
  let postureId: PostureId | undefined;
  if (/\bstand\b|站/.test(trimmed)) postureId = 'standing';
  else if (/\bsit\b|坐/.test(trimmed)) postureId = 'seated';

  let durationSec: number | undefined;
  const durMatch = lower.match(/\b(\d+)\s*m\b/);
  if (durMatch && durMatch[1]) {
    const mins = Math.max(1, Math.min(10, Number(durMatch[1])));
    durationSec = mins * 60;
  }

  return { kind: 'start', modeId, postureId, durationSec };
}
