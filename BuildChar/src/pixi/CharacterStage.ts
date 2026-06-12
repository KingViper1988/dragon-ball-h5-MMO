import * as PIXI from 'pixi.js';
import { RENDER_ORDER } from '../data/animation';
import type { AnimationName, CharacterBuild, PartFrameConfig, PartType } from '../types/character';

interface CharacterStageOptions {
  view: HTMLDivElement;
  assetBaseUrl: string;
  onAssetError?: (message: string) => void;
}

export class CharacterStage {
  private readonly app: PIXI.Application<HTMLCanvasElement>;
  private readonly root = new PIXI.Container();
  private readonly sprites = new Map<PartType, PIXI.Sprite>();
  private readonly watchedTextureUrls = new Set<string>();
  private readonly options: CharacterStageOptions;
  private frameIndex = 0;
  private elapsed = 0;
  private animation: AnimationName = 'dungyen';
  private build?: CharacterBuild;
  private playing = true;

  constructor(options: CharacterStageOptions) {
    this.options = options;
    this.app = new PIXI.Application<HTMLCanvasElement>({
      width: 460,
      height: 420,
      backgroundAlpha: 0,
      antialias: false,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true
    });

    this.root.x = this.app.screen.width / 2;
    this.root.y = 260;
    this.root.scale.set(2.4);
    this.app.stage.addChild(this.root);
    this.app.ticker.add(this.tick);
    options.view.appendChild(this.app.view);
  }

  setBuild(build: CharacterBuild): void {
    this.build = build;
    this.frameIndex = 0;
    this.renderCurrentFrame();
  }

  setAnimation(animation: AnimationName): void {
    this.animation = animation;
    this.frameIndex = 0;
    this.renderCurrentFrame();
  }

  setAssetBaseUrl(assetBaseUrl: string): void {
    this.options.assetBaseUrl = assetBaseUrl.replace(/\/$/, '');
    this.renderCurrentFrame();
  }

  setPlaying(playing: boolean): void {
    this.playing = playing;
  }

  destroy(): void {
    this.app.ticker.remove(this.tick);
    this.root.destroy({ children: true });
    this.app.destroy(true, { children: true, texture: false, baseTexture: false });
  }

  private readonly tick = (deltaTime: number): void => {
    if (!this.playing || !this.build) return;

    this.elapsed += deltaTime * (1000 / 60);
    if (this.elapsed < 120) return;

    this.elapsed = 0;
    this.frameIndex += 1;
    this.renderCurrentFrame();
  };

  private renderCurrentFrame(): void {
    if (!this.build) return;

    for (const partType of RENDER_ORDER) {
      const part = this.build[partType];
      const animationConfig = part.farm[0]?.[this.animation] ?? part.farm[0]?.dungyen;
      if (!animationConfig) continue;

      const frameId = this.pickFrame(animationConfig);
      let sprite = this.sprites.get(partType);
      if (!sprite) {
        sprite = new PIXI.Sprite();
        sprite.anchor.set(0.5, 1);
        sprite.name = partType;
        this.sprites.set(partType, sprite);
        this.root.addChild(sprite);
      }

      sprite.visible = frameId !== 'none';
      if (frameId !== 'none') {
        const url = this.textureUrl(frameId);
        sprite.texture = PIXI.Texture.from(url);
        this.watchTextureError(url, frameId, sprite.texture);
      }

      sprite.scale.set(animationConfig.width, animationConfig.height);
      sprite.x = animationConfig.x;
      sprite.y = animationConfig.y;
    }
  }

  private watchTextureError(url: string, frameId: string, texture: PIXI.Texture): void {
    if (this.watchedTextureUrls.has(url)) return;

    this.watchedTextureUrls.add(url);
    texture.baseTexture.once('error', () => {
      this.options.onAssetError?.(`Không tải được frame ${frameId}. Hãy kiểm tra assetBaseUrl.`);
    });
  }

  private pickFrame(config: PartFrameConfig): string {
    const validFrames = config.farme.length > 0 ? config.farme : ['none'];
    return validFrames[this.frameIndex % validFrames.length];
  }

  private textureUrl(frameId: string): string {
    return `${this.options.assetBaseUrl.replace(/\/$/, '')}/char/${frameId}.png`;
  }
}
