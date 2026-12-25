# Stable dependency maintenance — 2026-12-14 JST

## 日本語

既存の未コミット依存更新に加え、StoryAgent UI、locale、sample AI関連などの作業中変更を保持した。全Bun workspace、デスクトップとstory-graphのRust workspace、vendorを隔離コピーで調査し、公式registryと上流変更履歴を照合。内部workspace/file/path依存とプレリリースは対象外。

🟢 [Done] Hono 4.13.23 → 5.0.2へメジャー移行。公式ガイドに従い、削除されたhono/bun exportをstable @hono/bun 1.0.1へ分離し、getConnInfo importを更新した。最初のbuildで検出された旧importの解決失敗を修正。実loopbackテストで、偽のForwarded/X-Forwarded-Forではなくsocket peerを取得することを確認した。

🟢 [Done] HonoのESM化・error/body/query/JSON/wildcard変更を既存APIと照合し、認証・CORS・body上限・routing・error回帰を維持。Hono署名cookie/JSXは未使用で、既存session形式の変更は不要。Bun 1.4.0とNode 22.12の既存要件を維持する。

🟢 [Done] Tauri 2.13.1と要求されるruntime-wry 2.14.0を協調更新。runtimeのmain-thread dispatch/public Message API変更を確認し、直接連携するInputBridgeが削除variantを使わないことを確認した。Tauri 2、Rust側Document/State/Renderer、wgpu描画、大容量dataをRust/GPUに保持する設計と日英中対応を維持する。

🟢 [Done] Vite 8.4.2、Playwright 1.66.0、i18next 27.2.12、ProseMirror view 1.44.3、Nodemailer 10.6.7、AWS SDK、Unicode segmentation 1.14.0等をstableへ更新。既存の空文字翻訳保持・TLS・SHA-256 wire形式・PDF/text回帰を維持。Nodemailerは不正な複数mailbox入力の拒否が厳格化されるため、アプリ側のメールschemaと通知testsを照合した。

🟠 [Next] Zod 4.6.7は既知の日時・UTF-16長に関するRust/JS契約不一致があるためexact 4.4.3を継続。共有corpusと複数packageの境界を揃えて再検証する。wgpu 31.0.1はSurface/pipeline/Metal alpha/default_queue等の段階移行とpackaged native dock検証後に採用する。

🔴 [Later] rfd 0.18.0はnativeファイル選択QA後、pdf-writer 0.15.0はsvg2pdf 0.13.0の0.12系列依存との整合後に更新する。rustlsがring providerの非推奨表示を持つため、暗号providerの移行は既存WebPKI信頼範囲とredirect禁止を保持して別途比較・検証する。

⭕️ [Pending] PostgreSQL統合25件、実SMTP/S3/AI/OAuth、他OS、packaged WebKit/dock/float・native dialog、Rust最小版そのものの実行は未検証。通常suiteでignoredのfixture/benchmarkを成功扱いにしない。UNGEの既存ローカル修正とMIT/Apache-2.0を保持し、記録された上流パス不在のため新snapshot比較は保留。見つかったSynth内UNGEは別のadapted referenceであり差し替えに使わない。Git widgetの明示的上流ライセンス未確認も継続する。

## English

🟢 [Done] Migrated Hono 4 to stable 5.0.2 with @hono/bun 1.0.1 and a real socket-peer regression. Coordinated Tauri 2.13.1/runtime-wry 2.14 and updated stable tooling, editor, mail, AWS and Unicode dependencies. Preserved current uncommitted UI/locale/AI work, Rust ownership/rendering and three locales; no session-format or architecture change.
🟠 [Next] Coordinate Zod contracts and staged wgpu/native migration.
🔴 [Later] Native rfd QA and coordinated pdf-writer/svg2pdf migration.
⭕️ [Pending] External services, other platforms, packaged native/WebKit QA, minimum Rust execution and unavailable upstream/vendor license comparisons.

## 简体中文

🟢 [Done] 将 Hono 4 迁移至稳定版 5.0.2，使用 @hono/bun 1.0.1，并通过真实 socket peer 回归验证。配套更新 Tauri 2.13.1/runtime-wry 2.14，以及工具、编辑器、邮件、AWS 和 Unicode 依赖。保留原有未提交的 UI/语言/AI 修改、Rust 所有权/渲染和三种语言；未改变 session 格式及架构。
🟠 [Next] 协调 Zod 数据契约及分阶段 wgpu/原生迁移。
🔴 [Later] rfd 原生 QA 及 pdf-writer/svg2pdf 配套升级。
⭕️ [Pending] 外部服务、其他平台、打包后的原生/WebKit QA、最低 Rust 执行及缺失的上游/vendor 许可证比较。

## Selected actual lock changes

| Lockfile | Dependency | Before | After |
|---|---|---|---|
| bun.lock | @aws-sdk/client-s3 | 3.1185.0 | 3.1189.0 |
| bun.lock | @aws-sdk/s3-request-presigner | 3.1185.0 | 3.1189.0 |
| bun.lock | @hono/bun | — | 1.0.1 |
| bun.lock | @playwright/test | 1.65.2 | 1.66.0 |
| bun.lock | @tauri-apps/cli | 2.13.0 | 2.13.1 |
| bun.lock | hono | 4.13.23 | 5.0.2 |
| bun.lock | i18next | 27.2.11 | 27.2.12 |
| bun.lock | nodemailer | 10.6.4 | 10.6.7 |
| bun.lock | prosemirror-view | 1.44.1 | 1.44.3 |
| bun.lock | vite | 8.4.1 | 8.4.2 |
| apps/desktop/src-tauri/Cargo.lock | chrono | 0.4.45 | — |
| apps/desktop/src-tauri/Cargo.lock | serde | 1.0.229 | 1.0.230 |
| apps/desktop/src-tauri/Cargo.lock | serde_json | 1.0.156 | 1.0.157 |
| apps/desktop/src-tauri/Cargo.lock | tauri | 2.13.0 | 2.13.1 |
| apps/desktop/src-tauri/Cargo.lock | tauri-build | 2.8.0 | 2.8.1 |
| apps/desktop/src-tauri/Cargo.lock | tauri-runtime | 2.13.0 | 2.13.1 |
| apps/desktop/src-tauri/Cargo.lock | tauri-runtime-wry | 2.13.0 | 2.14.0 |
| apps/desktop/src-tauri/Cargo.lock | tokio | 1.54.1 | 1.54.2 |
| apps/desktop/src-tauri/Cargo.lock | unicode-segmentation | 1.13.3 | 1.14.0 |
| samples/story-graph/Cargo.lock | chrono | 0.4.45 | 0.4.46 |
| samples/story-graph/Cargo.lock | rustls | 0.23.48 | 0.23.49 |
| samples/story-graph/Cargo.lock | serde | 1.0.229 | 1.0.230 |
| samples/story-graph/Cargo.lock | serde_json | 1.0.156 | 1.0.157 |
| samples/story-graph/Cargo.lock | tauri | 2.13.0 | 2.13.1 |
| samples/story-graph/Cargo.lock | tauri-build | 2.8.0 | 2.8.1 |
| samples/story-graph/Cargo.lock | tauri-runtime | 2.13.0 | 2.13.1 |
| samples/story-graph/Cargo.lock | tauri-runtime-wry | 2.13.0 | 2.14.0 |
| samples/story-graph/Cargo.lock | tokio | 1.54.1 | 1.54.2 |
| samples/story-graph/Cargo.lock | unicode-segmentation | 1.13.3 | 1.14.0 |

## Evidence

- [Official registry candidates](2026-12-14-candidates.json), [all actual lock changes](2026-12-14-lock-changes.json), [upstream review](2026-12-14-upstream-review.json), [validation](2026-12-14-validation.json).
- [Hono 5 migration guide](https://github.com/honojs/hono/blob/v5.0.2/docs/MIGRATION.md), [Hono 5.0.2 release](https://github.com/honojs/hono/releases/tag/v5.0.2), [Bun adapter 1.0.1 metadata](https://registry.npmjs.org/@hono/bun/1.0.1).
- [Tauri 2.13.1](https://github.com/tauri-apps/tauri/releases/tag/tauri-v2.13.1), [runtime-wry 2.14.0](https://github.com/tauri-apps/tauri/releases/tag/tauri-runtime-wry-v2.14.0), [Nodemailer 10.6.7](https://github.com/nodemailer/nodemailer/releases/tag/v10.6.7), [Vite 8.4.2](https://github.com/vitejs/vite/releases/tag/v8.4.2).

## Validation

- Bun 1.4.4: 687 passed / 25 skipped / 0 failed; check and build passed. New real-loopback Bun adapter regression passed.
- Project-pinned Bun 1.4.0: official temporary binary SHA-512 verified; frozen install, 687 tests, check/build, sample build and 73 JS tests passed. Global toolchain and project runtime pin unchanged.
- Desktop cargo check/test --locked passed: 89 passed / 0 failed / 1 benchmark ignored.
- story-graph bun run check passed: build, 73 JS tests and Rust workspace 232 passed / 0 failed / 21 ignored. Includes six TLS transport tests and SHA-256 wire/PDF/text regressions. Existing user-added AI regression retained.
- Explicit native GPU: three passed, including English/Japanese/Simplified Chinese clipping/text at 1x/2x density. Benchmarks excluded.
- Chrome E2E: 60 passed using isolated port 1442. Renderer ACL tests: 10 passed; generated ACL manifest has no semantic changes.
- Complete npm/Cargo lock graph: zero prereleases, excluding Cargo build metadata. Temporary shared Cargo target used five jobs, no debug symbols/incremental and a 5 GiB free-space guard; the guard did not trigger.
- Existing bundle-size/dynamic-import and block 0.1.6 future-Rust warnings remain. rustls ring provider has a deprecation notice since 0.23.48 about unsupported post-quantum algorithms; the explicit tested crypto/trust policy is retained, with a later provider review recorded.
- Environment: Bun 1.4.4 / Node 26.12.1 / Rust 1.99.1. Minimum-toolchain, other-platform and packaged native compatibility are Pending.
- All original KOMYAKU/Symbio hashes matched before application. Only reviewed dependency declarations/locks, the Bun adapter import, its loopback regression and dated records were applied. Post-application hashes confirmed unrelated sources and prior UI/locale/AI work remained unchanged and adopted files matched the tested snapshot. Original-tree frozen install and 687 tests passed (25 skipped); git diff --check passed. No commit, push, publication or deployment.
