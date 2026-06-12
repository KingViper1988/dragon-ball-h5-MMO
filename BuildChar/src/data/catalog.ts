import dau from './parts/dau.json';
import ao from './parts/ao.json';
import quan from './parts/quan.json';
import type { CharacterPart, PartType } from '../types/character';

const ensurePartType = (parts: CharacterPart[], type: PartType): CharacterPart[] =>
  parts.map((part) => ({ ...part, type }));

export const partCatalog: Record<PartType, CharacterPart[]> = {
  dau: ensurePartType(dau as CharacterPart[], 'dau'),
  ao: ensurePartType(ao as CharacterPart[], 'ao'),
  quan: ensurePartType(quan as CharacterPart[], 'quan')
};

export const defaultBuild = {
  dau: partCatalog.dau[0],
  ao: partCatalog.ao[0],
  quan: partCatalog.quan[0]
};
