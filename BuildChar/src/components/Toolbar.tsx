import { ANIMATION_LABEL, DEFAULT_ANIMATIONS } from '../data/animation';
import type { AnimationName, CharacterExport } from '../types/character';

interface ToolbarProps {
  animation: AnimationName;
  assetBaseUrl: string;
  isPlaying: boolean;
  exportData: CharacterExport;
  onAnimationChange: (animation: AnimationName) => void;
  onAssetBaseUrlChange: (value: string) => void;
  onTogglePlaying: () => void;
}

export function Toolbar({
  animation,
  assetBaseUrl,
  isPlaying,
  exportData,
  onAnimationChange,
  onAssetBaseUrlChange,
  onTogglePlaying
}: ToolbarProps) {
  return (
    <section className="panel toolbar" aria-label="Cấu hình hoạt ảnh">
      <label>
        Hoạt ảnh
        <select value={animation} onChange={(event) => onAnimationChange(event.target.value as AnimationName)}>
          {DEFAULT_ANIMATIONS.map((item) => (
            <option key={item} value={item}>
              {ANIMATION_LABEL[item]}
            </option>
          ))}
        </select>
      </label>

      <label>
        Đường dẫn asset
        <input
          value={assetBaseUrl}
          onChange={(event) => onAssetBaseUrlChange(event.target.value)}
          placeholder="/assets hoặc ../assets"
        />
      </label>

      <button className="primary" onClick={onTogglePlaying} type="button">
        {isPlaying ? 'Tạm dừng' : 'Phát hoạt ảnh'}
      </button>

      <details>
        <summary>JSON xuất cấu hình</summary>
        <pre>{JSON.stringify(exportData, null, 2)}</pre>
      </details>
    </section>
  );
}
