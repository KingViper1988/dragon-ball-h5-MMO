import { useEffect, useRef, useState } from 'react';
import { CharacterStage } from '../pixi/CharacterStage';
import type { AnimationName, CharacterBuild } from '../types/character';

interface PreviewCanvasProps {
  build: CharacterBuild;
  animation: AnimationName;
  assetBaseUrl: string;
  isPlaying: boolean;
}

export function PreviewCanvas({ build, animation, assetBaseUrl, isPlaying }: PreviewCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<CharacterStage | null>(null);
  const [assetError, setAssetError] = useState<string | null>(null);

  useEffect(() => {
    if (!hostRef.current) return undefined;

    const pixiStage = new CharacterStage({ view: hostRef.current, assetBaseUrl, onAssetError: setAssetError });
    stageRef.current = pixiStage;
    pixiStage.setBuild(build);
    pixiStage.setAnimation(animation);
    pixiStage.setPlaying(isPlaying);

    return () => {
      pixiStage.destroy();
      stageRef.current = null;
    };
  }, []);

  useEffect(() => {
    stageRef.current?.setBuild(build);
  }, [build]);

  useEffect(() => {
    stageRef.current?.setAnimation(animation);
  }, [animation]);

  useEffect(() => {
    setAssetError(null);
    stageRef.current?.setAssetBaseUrl(assetBaseUrl);
  }, [assetBaseUrl]);

  useEffect(() => {
    stageRef.current?.setPlaying(isPlaying);
  }, [isPlaying]);

  return (
    <section className="preview-shell panel">
      <div className="preview-header">
        <div>
          <span className="eyebrow">PixiJS preview</span>
          <h2>Xem trước nhân vật</h2>
        </div>
        <span className="status-dot">Đang ghép part</span>
      </div>
      <div className="canvas-host" ref={hostRef} />
      {assetError && <p className="asset-warning">{assetError}</p>}
      <p className="hint">
        Thứ tự render mặc định: quần → đầu → áo, tương thích cách ghép sprite hiện tại của game.
      </p>
    </section>
  );
}
