import { PART_LABEL } from '../data/animation';
import type { CharacterPart, PartType } from '../types/character';

interface PartPickerProps {
  type: PartType;
  parts: CharacterPart[];
  selectedId: string;
  onSelect: (part: CharacterPart) => void;
}

export function PartPicker({ type, parts, selectedId, onSelect }: PartPickerProps) {
  return (
    <section className="panel part-picker" aria-labelledby={`part-${type}`}>
      <div className="panel-title">
        <span id={`part-${type}`}>{PART_LABEL[type]}</span>
        <small>{parts.length} part</small>
      </div>
      <div className="part-list">
        {parts.map((part) => (
          <button
            className={part.id === selectedId ? 'part-card active' : 'part-card'}
            key={`${part.type}-${part.id}-${part.name}`}
            onClick={() => onSelect(part)}
            type="button"
          >
            <strong>{part.gioithieu || part.name}</strong>
            <span>Mã part: {part.id}</span>
            <span>Hệ: {part.he ?? 'Dùng chung'}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
