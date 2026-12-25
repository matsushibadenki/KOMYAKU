# Stable dependency maintenance — 2026-11-30 JST

## 日本語

既存の11月23日分の未コミット変更を保持し、KOMYAKUとローカルSymbioを隔離コピーして検証。全Bun workspace、デスクトップとstory-graphのCargo依存、vendoredコードの出典・独自変更・MIT/Apache-2.0ライセンスを確認した。内部workspace/file/path依存は更新対象外。

🟢 [Done] Tauri 2.13.0（Rust本体/runtime、JS API/CLI）、Vite 8.4.0、i18next 27.2.10、ProseMirror、AWS SDK等をstableへ更新。Tauri 2、Rust側Document/State/Renderer、wgpu描画と英語・日本語・简体中文を維持。ソースの互換修正は不要で、i18next空文字保持とTLS transportの既存回帰テストも通過。

🟢 [Done] 前回のVite保留を解消。Rolldown 1.3.4のWASM bindingがstableの@oxc-project/types 0.160.0のみを要求し、beta依存を導入せず8.4.0へ移行できた。overrideなし。最終npm/Cargo解決結果にプレリリースなし（Cargo build metadataは除外）。

🟢 [Done] Tauri生成schemaを更新。core:pathのexternal-binパス解決とtrayメニュー/アイコン操作が上流defaultへ追加されたことを確認。プロセス実行権限は追加せず、profile取得/削除はdefault対象外。mainのcore:defaultは上流仕様に追随し、Mermaid専用WebViewはevent-onlyのまま。assetProtocol未使用でLinuxの新asset機能は有効化していない。

🟠 [Next] Zod 4.6.7は既知のRust/JS日時・UTF-16長の契約不一致によりexact 4.4.3を維持。共有corpusと文字列/日時境界を一括移行して再検証する。SQLx 0.9.1はTauri SQL plugin 2.6.0の^0.8依存とSQLite linksの整合後に更新。wgpu 30.0.2はSurface/pipeline/native dock移行とGPU検証を段階的に実施する。

🔴 [Later] rfd 0.18.0はnativeファイル選択の実機確認後、pdf-writer 0.15.0はsvg2pdf 0.13.0の0.12系列要求との整合後に更新する。

⭕️ [Pending] PostgreSQL統合25件、実SMTP/S3/AI/OAuth、他OS、パッケージ実機のdock/floatは未検証。通常suiteでignoredの手動fixture/benchmarkを成功扱いにしない。vendorのローカル修正・ライセンスは保持。記録されたUNGE上流パスがこの環境に存在せず、新しい上流snapshotの比較は保留。Git client部品は明示的上流ライセンス未確認のため差し替えない。

## English

🟢 [Done] Updated coordinated Tauri 2.13, Vite 8.4 and stable workspace libraries while preserving prior uncommitted work, Rust state/rendering ownership and three locales. Vite's previous beta-WASM blocker is resolved by stable Rolldown 1.3.4. Reviewed generated path/tray defaults; the renderer remains event-only. No application source migration was required.
🟠 [Next] Zod contract alignment, SQLx/plugin alignment and staged wgpu migration remain necessary.
🔴 [Later] Native rfd QA and coordinated pdf-writer/svg2pdf migration.
⭕️ [Pending] External services, other platforms, packaged docking and unavailable local UNGE upstream comparisons.

## 简体中文

🟢 [Done] 已配套更新 Tauri 2.13、Vite 8.4 及 workspace 稳定依赖，并保留原有未提交修改、Rust 状态/渲染所有权和三种语言。稳定版 Rolldown 1.3.4 已消除此前的 WASM beta 阻塞。已检查生成的路径和托盘默认权限；渲染 WebView 仍仅有事件权限，无需修改应用源码。
🟠 [Next] 继续协调 Zod 数据契约、SQLx/plugin 版本及 wgpu 迁移。
🔴 [Later] rfd 原生验证及 pdf-writer/svg2pdf 配套迁移。
⭕️ [Pending] 外部服务、其他平台、打包后的浮动/停靠及缺失的本地 UNGE 上游比较。

## Actual selected lock changes

| Lockfile | Dependency | Before | After |
|---|---|---|---|
| bun.lock | @aws-sdk/client-s3 | 3.1175.0 | 3.1180.0 |
| bun.lock | @aws-sdk/s3-request-presigner | 3.1175.0 | 3.1180.0 |
| bun.lock | @rolldown/binding-wasm32-wasi | None | 1.3.4 |
| bun.lock | @tauri-apps/api | 2.12.5 | 2.13.0 |
| bun.lock | @tauri-apps/cli | 2.12.6 | 2.13.0 |
| bun.lock | hono | 4.13.20 | 4.13.23 |
| bun.lock | i18next | 27.2.4 | 27.2.10 |
| bun.lock | mermaid | 12.3.0 | 12.4.0 |
| bun.lock | prosemirror-view | 1.43.0 | 1.44.0 |
| bun.lock | rolldown | 1.2.16 | 1.3.4 |
| bun.lock | vite | 8.3.6 | 8.4.0 |
| apps/desktop/src-tauri/Cargo.lock | tauri | ['2.12.7'] | ['2.13.0'] |
| apps/desktop/src-tauri/Cargo.lock | tauri-build | ['2.7.6'] | ['2.8.0'] |
| apps/desktop/src-tauri/Cargo.lock | tauri-runtime-wry | ['2.12.5'] | ['2.13.0'] |
| apps/desktop/src-tauri/Cargo.lock | wry | ['0.57.3'] | ['0.58.2'] |
| samples/story-graph/Cargo.lock | tauri | ['2.12.7'] | ['2.13.0'] |
| samples/story-graph/Cargo.lock | tauri-build | ['2.7.6'] | ['2.8.0'] |
| samples/story-graph/Cargo.lock | tauri-runtime-wry | ['2.12.5'] | ['2.13.0'] |
| samples/story-graph/Cargo.lock | wry | ['0.57.3'] | ['0.58.2'] |

## Evidence

- [All registry candidates](2026-11-30-candidates.json), [all lock changes](2026-11-30-lock-changes.json), [Vite/WASM stable metadata](2026-11-30-vite-probe.json), [validation](2026-11-30-validation.json).
- [Tauri 2.13 official release](https://github.com/tauri-apps/tauri/releases/tag/tauri-v2.13.0).
- [Vite 8.4.0 official registry](https://registry.npmjs.org/vite/8.4.0), [Rolldown WASM 1.3.4](https://registry.npmjs.org/@rolldown/binding-wasm32-wasi/1.3.4).
- [i18next 27.2.10 release](https://github.com/i18next/i18next/releases/tag/v27.2.10).

## Validation

- Bun 1.4.4: test 686 passed / 25 skipped / 0 failed; check/build passed.
- Project-pinned Bun 1.4.0: SHA-512 verified official temporary binary; frozen install, 686 tests, check/build, sample build and 73 JS tests passed. Global toolchain and runtime pin unchanged.
- Desktop cargo check/test --locked passed: 89 tests passed, one benchmark ignored.
- story-graph check passed: build, 73 JS tests and 230 Rust workspace tests; 21 manual fixtures/GPU/benchmarks ignored in ordinary suite. Six TLS regression tests passed.
- Explicit native GPU: three passed, including English/Japanese/Simplified Chinese text at 1x/2x density. Benchmarks excluded.
- Chrome E2E: 60 passed on isolated port 1442. Renderer ACL boundary: 10 passed after code generation.
- Bun/Node/Rust environment: 1.4.4 / 26.12.1 / 1.99.1. Minimum-toolchain and other-platform compatibility remain Pending.
- Existing bundle-size/dynamic-import and block 0.1.6 future-Rust warnings remain.
- Before application, all original KOMYAKU/Symbio source hashes matched baseline. After application, unrelated sources remained unchanged and adopted files matched the tested snapshot. Final original-tree frozen install and 686 Bun tests passed (25 skipped); git diff --check passed. Prior uncommitted work was retained; no commit/push/deploy was performed.
