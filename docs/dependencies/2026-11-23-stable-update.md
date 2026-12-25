# Stable dependency maintenance — 2026-11-23 JST

## 日本語

開始時の作業ツリーはclean。KOMYAKUとローカルSymbio path依存を隔離コピーし、全workspace manifest、両Rust workspace、vendorの出典・ローカル差分・ライセンスを確認した。公式npm/crates.ioの確認時点のstableを候補とし、内部workspace/file/path依存とプレリリースは対象外。

🟢 [Done] Tauri本体2.12.7、runtime-wry 2.12.5、build/macros 2.7.6を揃えて更新。JS API 2.12.5、CLI 2.12.6、i18next 27.2.4、react-i18next 18.0.3、ProseMirror各種、Hono、Nodemailer、AWS SDK等を更新。pollsterはhostとvendored renderer双方で1.0.3へ更新した。Tauri 2、Rust側Document/State/Renderer、wgpu描画と日英中対応を維持し、大容量frameのJS転送やウインドウ所有状態は追加していない。

🟢 [Done] React plugin 6.3.0はpeer要件Vite ^8.0.0を満たす既存Vite 8.3.6との組で採用した。最終npm/Cargo解決結果はプレリリース0件（Cargoの+spec/+wasi等のbuild metadataはstable）。i18nextの空文字保持、既存TLS信頼範囲とredirect禁止、ProseMirrorの既存入力rule呼び出しを維持した。

🟢 [Done] UNGE上流HEAD 23d089a7e71d2ed46b07683824e1bdff6275d6d8を確認。上流もwgpu 27/cosmic-text 0.19系を使用し、lock/docsに作業中の変更がある。独自の文字描画・画像export・atomic snapshot等とMIT/Apache-2.0ライセンスを保持し、vendorは依存宣言と更新履歴だけを変更した。

🟠 [Next] Vite最新8.3.8はRolldown ~1.2.18を要求し、該当する最新1.2.19のWASM bindingが@emnapi/core/runtime 2.0.0-beta.2を直接要求する。今週も公式metadataで再確認したため、Viteは8.3.6を維持する。WASM bindingを別versionへ強制overrideせず、対応範囲でstableだけに解決できる構成が公開されたら再開。

🟠 [Next] Zod最新4.6.7には既知の日時/UTF-16長のRust/JS契約不一致があり、4.4.3のexact pinを維持。複数パッケージの文字列境界と共通corpusの互換移行を段階的に行う必要がある。SQLx 0.9.1はTauri SQL plugin 2.6.0の^0.8要求とSQLite native linksの整合が必要。wgpu 30.0.2はSurface/pipeline/native docking移行を検証してから採用する。

🔴 [Later] rfd 0.18.0はnativeファイル選択の実機確認後に更新。pdf-writer 0.15.0はsvg2pdf 0.13.0の0.12系列依存と合わせて移行する。

⭕️ [Pending] PostgreSQL統合25件、実SMTP/S3/AI/OAuth、他OS、パッケージ実機のdock/floatは未検証。Git client部品は上流の明示ライセンス未確認とローカル変更があるため差し替え保留。通常テストから除外された手動fixture/benchmarkを成功扱いにしない。

## English

Updated coordinated Tauri 2, pollster and stable workspace libraries. Adopted React plugin 6.3 with the tested Vite 8.3.6 peer-compatible combination; newer Vite still resolves beta WASM dependencies and remains deferred. Preserved Rust-owned state/rendering, three locales, TLS/empty-string behavior, vendor changes and licenses. Standard checks plus three native GPU tests passed; external-service/platform checks remain Pending.

## 简体中文

已配套更新 Tauri 2、pollster 及 workspace 稳定版依赖。React plugin 6.3 与已验证的 Vite 8.3.6 兼容；新版 Vite 仍会引入 WASM beta 依赖，因此继续保留。维持 Rust 状态/渲染所有权、三种语言、TLS/空字符串行为及 vendor 修改和许可证。常规检查与三项原生 GPU 测试均通过；外部服务和其他平台验证仍为 Pending。

## Actual direct dependency changes

| Lockfile | Dependency | Before | After |
|---|---|---|---|
| apps/desktop/src-tauri/Cargo.lock | tauri | 2.12.5 | 2.12.7 |
| apps/desktop/src-tauri/Cargo.lock | tauri-build | 2.7.4 | 2.7.6 |
| apps/desktop/src-tauri/Cargo.lock | tauri-runtime-wry | 2.12.3 | 2.12.5 |
| apps/desktop/src-tauri/Cargo.lock | uuid | 1.29.2 | 1.29.3 |
| apps/desktop/src-tauri/Cargo.lock | wry | 0.57.2 | 0.57.3 |
| samples/story-graph/Cargo.lock | pollster | 0.4.0, 1.0.1 | 0.4.0, 1.0.3 |
| samples/story-graph/Cargo.lock | tauri | 2.12.5 | 2.12.7 |
| samples/story-graph/Cargo.lock | tauri-build | 2.7.4 | 2.7.6 |
| samples/story-graph/Cargo.lock | tauri-runtime-wry | 2.12.3 | 2.12.5 |
| samples/story-graph/Cargo.lock | uuid | 1.29.2 | 1.29.3 |
| samples/story-graph/Cargo.lock | wry | 0.57.2 | 0.57.3 |
| bun.lock | @aws-sdk/client-s3 | 3.1169.0 | 3.1175.0 |
| bun.lock | @aws-sdk/s3-request-presigner | 3.1169.0 | 3.1175.0 |
| bun.lock | @tauri-apps/api | 2.12.4 | 2.12.5 |
| bun.lock | @tauri-apps/cli | 2.12.4 | 2.12.6 |
| bun.lock | @vitejs/plugin-react | 6.2.1 | 6.3.0 |
| bun.lock | hono | 4.13.18 | 4.13.20 |
| bun.lock | i18next | 27.1.2 | 27.2.4 |
| bun.lock | nodemailer | 10.6.0 | 10.6.1 |
| bun.lock | prosemirror-history | 1.5.1 | 1.5.2 |
| bun.lock | prosemirror-inputrules | 1.6.0 | 1.7.0 |
| bun.lock | prosemirror-schema-list | 1.6.0 | 1.6.1 |
| bun.lock | prosemirror-view | 1.42.9 | 1.43.0 |
| bun.lock | react-i18next | 18.0.1 | 18.0.3 |

## Validation

- Final Bun tests: 686 passed / 25 skipped / 0 failed; check and build passed.
- Project-pinned Bun 1.4.0: frozen install unchanged, the same 686 tests passed, check/build passed, sample build and 73 JS tests passed. Official temporary binary SHA-512 verified; project runtime pin/global toolchain not changed.
- Desktop cargo check --locked passed; cargo test --locked: 89 passed / 0 failed / 1 explicit benchmark ignored.
- story-graph bun run check: build, 73 JS tests and Rust workspace 230 tests passed; 21 explicit fixtures/GPU/benchmarks ignored by the ordinary suite. Includes six TLS transport regression tests.
- Explicit GPU tests: three passed (portrait atlas refresh, rendered pixels/validation, English/Japanese/Simplified Chinese clipping/stacking at 1x/2x density). Benchmarks excluded.
- Final Chrome E2E with React plugin 6.3: 60 passed (4.8 minutes); temporary port 1442 preserved the existing server on 1420.
- After Tauri generation, renderer privilege-boundary tests: 10 passed. Generated ACL manifest has no semantic differences from baseline.
- Temporary shared Cargo target used no debug symbols/incremental, five build jobs and a 5 GiB free-space guard; guard did not trigger. Existing chunk-size/dynamic-import and block 0.1.6 future-Rust warnings remain.
- Installed test environment: Bun 1.4.4, Node 26.12.1, Rust/Cargo 1.99.1. Cross-platform/minimum-toolchain/package QA not claimed.
- Original KOMYAKU/Symbio source hashes matched the verified snapshot before application. Only dependency declarations/locks and the vendor provenance note were applied; final original-tree frozen install and 686 tests passed (25 skipped, 0 failed). Post-application hashes confirmed unrelated sources were preserved and adopted files match the tested snapshot. git diff --check passed.

## Evidence

- [Official registry candidates](2026-11-23-candidates.json)
- [Actual lock changes](2026-11-23-lock-changes.json)
- [Vite/Rolldown/WASM dependency probe](2026-11-23-vite-probe.json)
- [Tauri 2.12.7 release](https://github.com/tauri-apps/tauri/releases/tag/tauri-v2.12.7)
- [i18next 27.2.4 release](https://github.com/i18next/i18next/releases/tag/v27.2.4)
- [react-i18next publisher changelog](https://github.com/i18next/react-i18next/blob/master/CHANGELOG.md)
- [ProseMirror inputrules 1.7.0](https://registry.npmjs.org/prosemirror-inputrules/1.7.0) and [schema-list 1.6.1](https://registry.npmjs.org/prosemirror-schema-list/1.6.1): installed publisher CHANGELOG.md inspected.
