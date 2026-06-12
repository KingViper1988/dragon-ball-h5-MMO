import type { AnimationName, PartType } from '../types/character';

export const PART_LABEL: Record<PartType, string> = {
  dau: 'Đầu / tóc',
  ao: 'Áo / thân',
  quan: 'Quần / chân'
};

export const RENDER_ORDER: PartType[] = ['quan', 'dau', 'ao'];

export const ANIMATION_LABEL: Record<AnimationName, string> = {
  dungyen: 'Đứng yên',
  move: 'Di chuyển',
  fly: 'Bay',
  flymove: 'Bay di chuyển',
  baylen: 'Bay lên',
  choang: 'Choáng',
  gong: 'Gồng',
  dotay: 'Đỡ tay',
  kamejoko: 'Kamejoko',
  dam1: 'Đấm 1',
  dam2: 'Đấm 2',
  dam3: 'Đấm 3',
  dam4: 'Đấm 4',
  dam5: 'Đấm 5',
  dam6: 'Đấm 6',
  dap1: 'Đạp 1',
  dap2: 'Đạp 2',
  dap3: 'Đạp 3',
  troi: 'Trói',
  attack: 'Tấn công'
};

export const DEFAULT_ANIMATIONS: AnimationName[] = [
  'dungyen',
  'move',
  'flymove',
  'baylen',
  'gong',
  'kamejoko',
  'dam1',
  'dam2',
  'dam3',
  'dap1',
  'dap2',
  'dap3',
  'choang'
];
