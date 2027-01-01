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
    scrollSpeed: 1.12,
    unitLabel: '提肛',
    stealthTitle: '[SysMon] Heap & GC',
    stealthIcon: 'GC',
    stealthSub: 'gc_worker · 120Hz',
    stealthLegend: {
      short: 'MINOR_GC — 0.4s 高频脉冲回收',
      long: 'FULL_GC_LOCK — 3~5s 深度堆锁定',
      rest: 'HEAP_IDLE — 空闲基线窗口',
    },
    postureVariant: {
      seated: {
        name: '隐形提肛',
        stealthStars: '隐蔽 ★★★★★',
        tag: '快慢肌分段激活',
        desc: '3s 热身 → 0.4s 高频快收 → 5s 慢肌提拉',
        legend: {
          short: '短块：快收脉冲 (0.4s) — 连续 6 拍高频快收快放',
          long: '长条：慢肌提拉 (3~5s) — 持续向上提拉，保持均匀呼吸',
          rest: '空白区：彻底放松 — 组间骨盆回中立位恢复',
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
      // Phased Kegel physiology:
      // Phase 1 (0–24s): Warmup slow activation (3s holds + 3s rest)
      // Phase 2 (24–64s): Fast-twitch burst sets (6x snappy 0.4s pulses every 0.9s + 2.4s rest)
      // Phase 3 (64s+): Slow-twitch endurance (5s deep lifts + 3.5s relax, punctuated by 4-pulse flutter)
      const out: ChartNote[] = [];
      let t = 1.8;

      // Phase 1: Warmup holds
      const p1End = Math.min(24, dur * 0.25);
      while (t < p1End - 3 && t < dur - 3.5) {
        out.push({
          start: t,
          dur: 3.0,
          type: 'long',
          label: variant.noteLong ?? '收紧提拉',
          stealthLabel: 'FULL_GC_LOCK',
          counted: false,
        });
        t += 6.0;
      }

      // Phase 2: Crisp fast-twitch pulse sets
      const p2End = Math.min(64, dur * 0.58);
      while (t < p2End - 2 && t < dur - 2.5) {
        for (let i = 0; i < 6 && t < dur - 2; i++) {
          out.push({
            start: t,
            dur: 0.4,
            type: 'short',
            label: variant.noteShort,
            stealthLabel: 'MINOR_GC',
            counted: false,
          });
          t += 0.9;
        }
        t += 2.4;
      }

      // Phase 3: Deep 5s endurance lifts + finishing quick bursts
      let cycle = 0;
      while (t < dur - 2.5) {
        if (cycle % 3 !== 2 && t < dur - 5.5) {
          out.push({
            start: t,
            dur: 5.0,
            type: 'long',
            label: variant.noteLong ?? '收紧提拉',
            stealthLabel: 'FULL_GC_LOCK',
            counted: false,
          });
          t += 8.5;
        } else {
          for (let i = 0; i < 4 && t < dur - 2; i++) {
            out.push({
              start: t,
              dur: 0.4,
              type: 'short',
              label: variant.noteShort,
              stealthLabel: 'MINOR_GC',
              counted: false,
            });
            t += 0.9;
          }
          t += 2.6;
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
    bpm: 92,
    bpmByPosture: { seated: 92, standing: 76 },
    scrollSpeed: 0.92,
    unitLabel: '提踵',
    stealthTitle: '[SysMon] I/O Pump',
    stealthIcon: 'IO',
    stealthSub: 'io_flush · 92Hz',
    stealthLegend: {
      short: 'IO_BURST — 8~10 连发泵血吞吐',
      long: 'DMA_HOLD — 4~5s 峰值通道锁定',
      rest: 'BUS_IDLE — 组间总线恢复窗口',
    },
    postureVariant: {
      seated: {
        name: '坐姿提踵',
        stealthStars: '隐蔽 ★★★★☆',
        tag: '10 连组泵血节奏',
        desc: '10 次稳定连组踮脚 + 4s 顶峰保持',
        legend: {
          short: '短块：连组踮脚 (×10) — 1.6s/拍稳定节奏促静脉回流',
          long: '长条：顶峰保持 (4s) — 组末抬至最高点静力收紧',
          rest: '空白区：落地抖松 — 组间双脚平放 3s 放松小腿',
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
        tag: '8 连组慢速自重',
        desc: '8 次控速自重提踵 + 5s 顶峰悬停',
        legend: {
          short: '短块：控速提踵 (×8) — 2.2s/拍快起慢落强化腓肠肌',
          long: '长条：最高点悬停 (5s) — 组末踮脚顶峰稳住感受泵感',
          rest: '空白区：慢落恢复 — 脚跟轻落回地 3.5s 抖松脚踝',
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
      // Calf raises = continuous rhythmic rep sets + end-of-set isometric peak burn hold
      // Seated (lighter): 10 steady reps (0.85s lift / 1.6s cadence) + 4s peak hold
      // Standing (bodyweight): 8 slower controlled reps (1.1s lift / 2.2s cadence) + 5s isometric hold
      const out: ChartNote[] = [];
      let t = 1.8;
      const isStanding = postureId === 'standing';
      const repsPerSet = isStanding ? 8 : 10;
      const repDur = isStanding ? 1.1 : 0.85;
      const repStep = isStanding ? 2.2 : 1.6;
      const holdDur = isStanding ? 5.0 : 4.0;
      const setRest = isStanding ? 3.5 : 3.0;

      while (t < dur - 3) {
        for (let i = 0; i < repsPerSet && t < dur - 2.5; i++) {
          out.push({
            start: t,
            dur: repDur,
            type: 'short',
            label: variant.noteShort,
            stealthLabel: 'IO_BURST',
            counted: false,
          });
          t += repStep;
        }
        t += 0.8;
        if (t < dur - holdDur - 0.5) {
          out.push({
            start: t,
            dur: holdDur,
            type: 'long',
            label: variant.noteLong ?? '顶峰保持',
            stealthLabel: 'DMA_HOLD',
            counted: false,
          });
          t += holdDur + setRest;
        } else {
          t += setRest;
        }
      }
      return out;
    },
  },

  stretch: {
    id: 'stretch',
    shortName: '拉伸',
    icon: '🦵',
    cmd: '/stretch',
    bpm: 60,
    scrollSpeed: 0.42,
    unitLabel: '拉伸',
    stealthTitle: '[SysMon] Page Align',
    stealthIcon: 'PG',
    stealthSub: 'vm_defrag · 60Hz',
    stealthLegend: {
      short: 'TLB_SYNC — 开场预热页对齐',
      long: 'VM_DEFRAG — 8~10s 慢速连续整理',
      rest: 'MEM_WAIT — 3.5s 换边缓冲窗口',
    },
    postureVariant: {
      seated: {
        name: '坐姿腿部拉伸',
        stealthStars: '隐蔽 ★★★☆☆',
        tag: '慢速 8~10s 静态拉伸',
        desc: '60 BPM 舒缓节奏：左右腿交替 8~10s 伸直勾脚',
        legend: {
          short: '短块：开场踝泵 — 仅开场 4 次轻缓勾脚激活关节',
          long: '长条：静态拉伸 (8~10s) — 左右腿交替水平伸直勾脚深呼吸',
          rest: '空白区：缓慢换边 (3.5s) — 收腿放松再换另一侧',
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
        tag: '慢速 8~10s 股四拉伸',
        desc: '60 BPM 慢节奏：左右腿交替 8~10s 后勾静态拉伸',
        legend: {
          short: '短块：开场提膝 — 仅开场 4 次轻缓提膝活动髋部',
          long: '长条：后勾静态拉伸 (8~10s) — 扶桌单侧脚跟向臀后保持',
          rest: '空白区：缓慢换边 (3.5s) — 双脚站稳放松再切换',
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
      // Static leg stretching = calm 60 BPM: brief opening joint mobilizer (4 slow pumps),
      // then alternating long 8s -> 10s static holds per leg with 3.5s unhurried side-switches.
      const out: ChartNote[] = [];
      let t = 2.0;

      // Opening mobilizer (only once at the beginning)
      for (let i = 0; i < 4 && t < Math.min(14, dur - 12); i++) {
        out.push({
          start: t,
          dur: 1.2,
          type: 'short',
          label: variant.noteShort,
          stealthLabel: 'TLB_SYNC',
          counted: false,
        });
        t += 2.4;
      }
      t += 1.4;

      // Alternating static holds (8s first round, 10s deeper rounds)
      let sideIdx = 0;
      while (t < dur - 7) {
        const isLeft = sideIdx % 2 === 0;
        const holdDur = sideIdx < 2 ? 8.0 : 10.0;
        const actualDur = Math.min(holdDur, dur - t - 1.5);
        if (actualDur < 6.0) break;
        const side = isLeft
          ? (variant.noteLongLeft ?? '左腿拉伸')
          : (variant.noteLongRight ?? '右腿拉伸');
        out.push({
          start: t,
          dur: actualDur,
          type: 'long',
          label: side,
          stealthLabel: isLeft ? 'VM_DEFRAG_L' : 'VM_DEFRAG_R',
          customCue: side,
          counted: false,
        });
        t += actualDur + 3.5;
        sideIdx++;
      }
      return out;
    },
  },

  neck: {
    id: 'neck',
    shortName: '肩颈',
    icon: '🧘',
    cmd: '/neck',
    bpm: 56,
    scrollSpeed: 0.52,
    unitLabel: '肩颈放松',
    stealthTitle: '[SysMon] CPU Yield',
    stealthIcon: 'CY',
    stealthSub: 'sched_idle · 56Hz',
    stealthLegend: {
      short: 'IRQ_PULSE — 2.5s 慢吸气释压',
      long: 'CORE_COOL — 6.0s 深度散热保持',
      rest: 'SCHED_IDLE — 4.0s 长呼气松弛',
    },
    postureVariant: {
      seated: {
        name: '坐姿肩颈放松',
        stealthStars: '隐蔽 ★★★☆☆',
        tag: '56 BPM 呼吸舒压节律',
        desc: '2.5s 慢吸耸肩 + 6s 沉肩收下巴 + 4s 深呼气',
        legend: {
          short: '短块：慢吸耸肩 (2.5s) — 随吸气轻耸双肩再干脆松落',
          long: '长条：沉肩收下巴 (6s) — 挺胸夹肩胛保持 6s 矫正圆肩',
          rest: '空白区：深长呼气 (3.5~4.5s) — 双肩彻底下沉融化僵硬',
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
        tag: '56 BPM 深呼吸展胸',
        desc: '2.5s 慢吸耸肩 + 6s 双臂后展扩胸 + 4s 深呼气',
        legend: {
          short: '短块：慢吸耸肩 (2.5s) — 站直随吸气轻耸，呼气瞬间松落',
          long: '长条：扩胸后展 (6s) — 双臂后展打开胸腔、微收下巴保持',
          rest: '空白区：垂臂深呼 (3.5~4.5s) — 感受肩背温热与脊柱延展',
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
      // Mindful breathing pace (56 BPM):
      // 3x slow inhale-shrugs (2.5s inhale lift + 3.5s exhale drop) ->
      // 2x deep 6.0s posture holds (chin tuck / chest open) with 4.5s long exhale recovery.
      const out: ChartNote[] = [];
      let t = 2.0;
      let cycle = 0;
      while (t < dur - 4) {
        if (cycle % 2 === 0) {
          for (let i = 0; i < 3 && t < dur - 4; i++) {
            out.push({
              start: t,
              dur: 2.5,
              type: 'short',
              label: variant.noteShort,
              stealthLabel: 'IRQ_PULSE',
              counted: false,
            });
            t += 6.0;
          }
          t += 1.0;
        } else {
          for (let i = 0; i < 2 && t < dur - 6.5; i++) {
            out.push({
              start: t,
              dur: 6.0,
              type: 'long',
              label: variant.noteLong ?? '沉肩收下巴',
              stealthLabel: 'CORE_COOL',
              counted: false,
            });
            t += 10.5;
          }
        }
        cycle++;
      }
      return out;
    },
  },
};

export function getEffectiveBpm(modeId: ExerciseModeId, postureId: PostureId): number {
  const mode = MODES[modeId];
  return mode.bpmByPosture?.[postureId] ?? mode.bpm;
}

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
