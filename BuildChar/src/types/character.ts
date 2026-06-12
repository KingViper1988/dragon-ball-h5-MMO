export type PartType = 'dau' | 'ao' | 'quan';

export type AnimationName =
  | 'dungyen'
  | 'move'
  | 'fly'
  | 'flymove'
  | 'baylen'
  | 'choang'
  | 'gong'
  | 'dotay'
  | 'kamejoko'
  | 'dam1'
  | 'dam2'
  | 'dam3'
  | 'dam4'
  | 'dam5'
  | 'dam6'
  | 'dap1'
  | 'dap2'
  | 'dap3'
  | 'troi'
  | 'attack';

export interface PartFrameConfig {
  farme: string[];
  width: number;
  height: number;
  x: number;
  y: number;
}

export type PartAnimationMap = Partial<Record<AnimationName, PartFrameConfig>>;

export interface CharacterPart {
  id: string;
  name: string;
  type: PartType;
  he?: number;
  gioithieu?: string;
  farm: PartAnimationMap[];
}

export interface CharacterBuild {
  dau: CharacterPart;
  ao: CharacterPart;
  quan: CharacterPart;
}

export interface CharacterExport {
  version: 1;
  engine: 'pixi-character-parts';
  selectedAnimation: AnimationName;
  parts: Record<PartType, Pick<CharacterPart, 'id' | 'name' | 'type'>>;
  renderOrder: PartType[];
  assetBaseUrl: string;
}

export interface BuildCharTheme {
  accent: string;
  background: string;
  panel: string;
}
