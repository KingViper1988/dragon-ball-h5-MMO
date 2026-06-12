import { useMemo, useState } from 'react';
import { PartPicker } from './components/PartPicker';
import { PreviewCanvas } from './components/PreviewCanvas';
import { Toolbar } from './components/Toolbar';
import { partCatalog, defaultBuild } from './data/catalog';
import { RENDER_ORDER } from './data/animation';
import type { AnimationName, CharacterBuild, CharacterExport, CharacterPart, PartType } from './types/character';
import './styles/app.css';

const DEFAULT_ASSET_BASE_URL = '/assets';

function App() {
  const [build, setBuild] = useState<CharacterBuild>(defaultBuild);
  const [animation, setAnimation] = useState<AnimationName>('move');
  const [assetBaseUrl, setAssetBaseUrl] = useState(DEFAULT_ASSET_BASE_URL);
  const [isPlaying, setIsPlaying] = useState(true);

  const exportData = useMemo<CharacterExport>(() => ({
    version: 1,
    engine: 'pixi-character-parts',
    selectedAnimation: animation,
    renderOrder: RENDER_ORDER,
    assetBaseUrl,
    parts: {
      dau: pickExportPart(build.dau),
      ao: pickExportPart(build.ao),
      quan: pickExportPart(build.quan)
    }
  }), [animation, assetBaseUrl, build]);

  const handleSelectPart = (type: PartType, part: CharacterPart) => {
    setBuild((current) => ({ ...current, [type]: part }));
  };

  return (
    <main className="app-shell">
      <header className="hero">
        <span className="eyebrow">BuildChar module</span>
        <h1>Thiết kế nhân vật bằng part + PixiJS</h1>
        <p>
          Công cụ React TypeScript độc lập để import đầu, áo, quần từ dữ liệu JSON, ghép thành nhân vật
          có hoạt ảnh và xuất cấu hình dùng lại cho game này hoặc game khác.
        </p>
      </header>

      <div className="layout">
        <aside className="left-column">
          <Toolbar
            animation={animation}
            assetBaseUrl={assetBaseUrl}
            exportData={exportData}
            isPlaying={isPlaying}
            onAnimationChange={setAnimation}
            onAssetBaseUrlChange={setAssetBaseUrl}
            onTogglePlaying={() => setIsPlaying((value) => !value)}
          />
          {(Object.keys(partCatalog) as PartType[]).map((type) => (
            <PartPicker
              key={type}
              type={type}
              parts={partCatalog[type]}
              selectedId={build[type].id}
              onSelect={(part) => handleSelectPart(type, part)}
            />
          ))}
        </aside>

        <PreviewCanvas build={build} animation={animation} assetBaseUrl={assetBaseUrl} isPlaying={isPlaying} />
      </div>
    </main>
  );
}

function pickExportPart(part: CharacterPart) {
  return {
    id: part.id,
    name: part.name,
    type: part.type
  };
}

export default App;
