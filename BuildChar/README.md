# BuildChar - Công cụ thiết kế nhân vật bằng part + PixiJS

BuildChar là một app web độc lập viết bằng **React + TypeScript + PixiJS** để thiết kế nhân vật theo cơ chế ghép nhiều part. Mục tiêu là tách riêng phần dựng nhân vật khỏi logic gameplay để có thể dùng lại cho game Dragon Ball H5 MMO hiện tại hoặc tái sử dụng trong game khác.

## 1. Ý tưởng tổng quan

Game hiện tại đang dựng nhân vật bằng cách ghép các phần:

- `dau`: đầu / tóc / mặt.
- `ao`: áo / thân / tay.
- `quan`: quần / chân.

Mỗi part có danh sách frame cho từng trạng thái hoạt ảnh như `dungyen`, `move`, `flymove`, `gong`, `dam1`, `dap1`... BuildChar đọc trực tiếp các gói dữ liệu JSON trong `assets/package/*.json`, sau đó PixiJS render sprite theo đúng frame, scale và tọa độ của từng part.

## 2. Cấu trúc thư mục

```text
BuildChar/
├── README.md
├── index.html
├── package.json
├── public/
│   └── assets/char/        # Thư mục để tự import frame PNG khi deploy
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── components/
    │   ├── PartPicker.tsx
    │   ├── PreviewCanvas.tsx
    │   └── Toolbar.tsx
    ├── data/
    │   ├── animation.ts
    │   ├── catalog.ts
    │   └── parts/          # JSON dau/ao/quan đã copy vào BuildChar
    ├── pixi/
    │   └── CharacterStage.ts
    ├── styles/
    │   └── app.css
    └── types/
        └── character.ts
```

## 3. Chạy app

Từ thư mục gốc repo:

```bash
cd BuildChar
npm install
npm run dev
```

Build production:

```bash
cd BuildChar
npm run build
```

Kiểm tra TypeScript:

```bash
cd BuildChar
npm run typecheck
```

## 4. Đường dẫn asset

BuildChar đã chứa sẵn các JSON part trong `src/data/parts/`, nhưng **không commit kèm file ảnh PNG**. Khi tách thư mục này sang repo mới hoặc deploy Vercel, hãy tự upload/import bộ frame mới vào `public/assets/char/` hoặc đổi `assetBaseUrl` sang CDN chứa ảnh.

App mặc định sử dụng `assetBaseUrl = /assets`, tức frame `198` sẽ được tải từ:

```text
/assets/char/198.png
```

Khi chạy bằng Vite hoặc build trên Vercel, giữ nguyên `/assets` nếu bạn đã đặt ảnh trong `public/assets/char/`; Vite sẽ copy thư mục `public/assets` ra web root. Nếu nhúng vào game khác và muốn dùng CDN riêng, chỉ cần đổi ô **Đường dẫn asset** sang URL CDN đó.

Khi đưa vào game khác, chỉ cần đảm bảo cấu trúc ảnh giống quy ước:

```text
{assetBaseUrl}/char/{frameId}.png
```

Ví dụ:

```text
/cdn/my-game/char/198.png
```


### Chuẩn bị ảnh khi tách repo

Không commit ảnh PNG trong module này để tránh khóa cứng bộ asset cũ và để bạn có thể import các frame mới. Trước khi deploy standalone, hãy copy hoặc upload ảnh theo cấu trúc:

```text
BuildChar/public/assets/char/198.png
BuildChar/public/assets/char/199.png
BuildChar/public/assets/char/{frameId}.png
```

Nếu dùng CDN riêng, không cần đặt ảnh trong `public/assets/char/`; chỉ cần nhập `assetBaseUrl` là URL CDN, ví dụ `https://cdn.example.com/nro-assets`. Renderer sẽ tải `${assetBaseUrl}/char/{frameId}.png`.

## 5. Schema dữ liệu part chuẩn hóa

BuildChar dùng interface chung để không phụ thuộc riêng vào game này:

```ts
type PartType = 'dau' | 'ao' | 'quan';

interface PartFrameConfig {
  farme: string[];
  width: number;
  height: number;
  x: number;
  y: number;
}

interface CharacterPart {
  id: string;
  name: string;
  type: PartType;
  he?: number;
  gioithieu?: string;
  farm: Array<Partial<Record<string, PartFrameConfig>>>;
}
```

> Lưu ý: thuộc tính `farme` được giữ nguyên theo dữ liệu hiện tại để tương thích ngược. Nếu làm game mới, có thể map `frame` hoặc `frames` về `farme` ở tầng adapter.

## 6. Quy trình render bằng PixiJS

`CharacterStage` là lớp PixiJS độc lập với React. React chỉ điều khiển state, còn PixiJS chịu trách nhiệm render.

Quy trình:

1. React chọn build hiện tại gồm `dau`, `ao`, `quan`.
2. React truyền build, animation và assetBaseUrl cho `CharacterStage`.
3. `CharacterStage` chọn frame theo animation hiện tại.
4. PixiJS tạo hoặc cập nhật sprite cho từng part.
5. Sprite được đặt `scale`, `x`, `y` theo dữ liệu JSON.
6. Ticker của PixiJS tăng frame để tạo hoạt ảnh.

Thứ tự render mặc định:

```ts
['quan', 'dau', 'ao']
```

Thứ tự này mô phỏng cách code game hiện tại add child cho nhân vật. Nếu game khác cần layer khác, chỉ cần đổi `RENDER_ORDER` trong `src/data/animation.ts`.

## 7. JSON xuất ra để dùng trong game

Toolbar có phần **JSON xuất cấu hình**. Cấu trúc mẫu:

```json
{
  "version": 1,
  "engine": "pixi-character-parts",
  "selectedAnimation": "move",
  "renderOrder": ["quan", "dau", "ao"],
  "assetBaseUrl": "/assets",
  "parts": {
    "dau": { "id": "mAcCo", "name": "BJokIHnCbz", "type": "dau" },
    "ao": { "id": "zDFTx", "name": "STHDKHJcHw", "type": "ao" },
    "quan": { "id": "DFdhs", "name": "IRWlmRfcXx", "type": "quan" }
  }
}
```

Game server có thể lưu `id` hoặc `name`. Khi client vào game, client chỉ cần map lại `id/name` sang part trong catalog và gọi renderer tương ứng.

## 8. Cách tích hợp vào game hiện tại

Game hiện tại có dữ liệu part gốc tại:

- `assets/package/dau.json`
- `assets/package/ao.json`
- `assets/package/quan.json`

Trong BuildChar, ba file JSON này đã được copy thành:

- `BuildChar/src/data/parts/dau.json`
- `BuildChar/src/data/parts/ao.json`
- `BuildChar/src/data/parts/quan.json`

Với client hiện tại, có thể tích hợp theo hướng an toàn:

1. Giữ nguyên renderer cũ để không ảnh hưởng gameplay.
2. Dùng BuildChar để thiết kế và xuất JSON nhân vật.
3. Lưu `parts.dau.id`, `parts.ao.id`, `parts.quan.id` vào dữ liệu tài khoản hoặc nhân vật.
4. Khi vào game, adapter tìm part trong `this.images` hoặc catalog JSON.
5. Renderer cũ hoặc renderer PixiJS mới đều có thể đọc cùng schema.

## 9. Dùng cho game khác

Để dùng BuildChar cho game khác, chỉ cần thay tầng dữ liệu:

- Tạo catalog JSON theo schema ở mục 5.
- Đặt ảnh frame theo `{assetBaseUrl}/char/{frameId}.png` hoặc sửa hàm `textureUrl()` trong `CharacterStage`.
- Cập nhật `PartType` nếu game có thêm layer như `weapon`, `wing`, `pet`, `effect`.
- Cập nhật `RENDER_ORDER` để điều chỉnh layer.
- Cập nhật `DEFAULT_ANIMATIONS` nếu game có bộ animation riêng.

Gợi ý mở rộng schema để dùng lâu dài:

```ts
type PartType = 'body' | 'head' | 'hair' | 'shirt' | 'pants' | 'weapon' | 'wing';
```

Khi thêm part mới, nên giữ nguyên nguyên tắc:

- Mỗi part tự khai báo frame, scale và offset.
- Renderer không hard-code tên asset cụ thể.
- UI chỉ đọc catalog và xuất JSON build.
- Game runtime chỉ cần adapter chuyển JSON build sang renderer.

## 10. Các điểm thiết kế để dễ tái sử dụng

- **Tách React khỏi PixiJS**: `CharacterStage` không import React nên có thể dùng trong app Vue, Svelte hoặc client game thuần PixiJS.
- **Schema rõ ràng**: TypeScript interface nằm trong `src/types/character.ts`.
- **Catalog tách riêng**: `src/data/catalog.ts` là nơi duy nhất import dữ liệu hiện tại của game.
- **Layer có cấu hình**: `RENDER_ORDER` nằm trong `src/data/animation.ts`.
- **Asset base URL động**: có thể trỏ tới local, CDN hoặc thư mục asset của game khác.
- **Export JSON ổn định**: có `version` để sau này migrate dữ liệu.

## 11. Hướng phát triển tiếp theo

- Thêm nút import JSON build đã lưu.
- Thêm preview nhiều hướng trái / phải.
- Thêm timeline để tinh chỉnh từng frame.
- Thêm layer phụ kiện như cải trang, cờ, vũ khí, aura.
- Thêm kiểm tra part bị thiếu animation và gợi ý fallback.
- Thêm adapter để xuất thẳng format `skin` của game hiện tại.
