# Stable dependency maintenance — 2026-12-07 JST

## 日本語

11月23日・30日からの未コミット変更を保持し、全Bun workspace、両Rust workspaceとvendoredコードを隔離コピーで調査・更新した。公式npm/crates.ioと上流の変更履歴を確認し、内部workspace/file/path依存とプレリリースは対象外。Tauri 2、Rust側Document/State/Renderer、wgpuでの重量処理、英語・日本語・简体中文を維持する。

🟢 [Done] 前回まで保留していたSQLxを0.8.6 → 0.9.1へ移行。新公開のTauri SQL plugin 2.7.0が0.9に対応したため、JS/Rust pluginとSQLite native依存を同時更新した。SQLiteはlibsqlite3-sys 0.40.0へ一本化し、native links競合を解消。Rust最小版の宣言・READMEを1.94へ合わせた。

🟢 [Done] SQLx 0.9のSqlSafeStr対応として、ソース内の固定table/columnリストと固定障害注入fixtureから組み立てるSQLだけを確認しAssertSqlSafeで明示。IPC由来の識別子は追加せず、値のbind・旧DB移行・原子的transaction・rollbackを保持した。最初のcheck/testで検出された動的SQLのコンパイルエラーを修正し再検証した。

🟢 [Done] Vite 8.4.1、React plugin 6.3.1、Playwright 1.65.2、i18next 27.2.11、ProseMirror history/view、Mermaid、フォント、Nodemailer、AWS SDK等を更新。lopdf 0.48.0は既存PDF検証用dev依存として採用。UNGEのsha2を0.10 → 0.11.3へ移行。digest全体のLowerHex廃止によるコンパイル失敗をbyteごとの2桁hexで修正し、既知ベクトルでwire hashのprefix・小文字hexを確認する回帰を追加した。独自描画・snapshot・ライセンスは保持。

🟠 [Next] Zod最新4.6.7は既知のRust/JS日時・UTF-16長契約不一致が解消していないためexact 4.4.3を維持。複数packageの境界と共通corpusを一括移行して再検証する。wgpu最新31.0.1は27からの段階的移行が必要で保留。31のMetal premultiplied alpha、DeviceDescriptor/default_queue、texture swizzle、lock機構の変更を含め、Surface/pipelineとnative dockを確認して再開する。

🔴 [Later] rfd 0.18.0はnativeファイル選択の実機確認後、pdf-writer 0.15.0はsvg2pdf 0.13.0の0.12系列依存と整合後に更新する。

⭕️ [Pending] PostgreSQL統合25件、実SMTP/S3/AI/OAuth、他OS、パッケージ実機のdock/float、Rust 1.94そのものの実行は未検証。通常suiteの手動fixture/benchmark除外を成功扱いにしない。UNGEの記録されたローカル上流パスが存在しないため新snapshot比較を保留し、Git widgetは上流の明示ライセンス未確認のため差し替えない。

## English

🟢 [Done] Resolved the SQLx blocker by upgrading JS/Rust SQL plugin to 2.7 and SQLx to 0.9.1 together. Raised the desktop Rust floor to 1.94 and adapted only audited constant-identifier SQL to SqlSafeStr, preserving bound values, migrations and atomic transactions. Updated stable frontend/tooling/PDF test dependencies and vendored sha2; added independent SHA-256 wire vectors. Prior uncommitted work, Rust ownership and three locales are retained.
🟠 [Next] Zod contract alignment and staged wgpu 31 Surface/pipeline/native migration.
🔴 [Later] Native rfd QA and coordinated pdf-writer/svg2pdf migration.
⭕️ [Pending] External services, other platforms, packaged docking, minimum Rust execution and missing local UNGE upstream comparison.

## 简体中文

🟢 [Done] 配套更新 JS/Rust SQL plugin 2.7 与 SQLx 0.9.1，解决旧版本阻塞。桌面端 Rust 最低要求调整为 1.94，仅为已审查的固定标识符 SQL 适配 SqlSafeStr，保留参数绑定、旧数据库迁移及原子事务。更新前端/工具/PDF 测试依赖及 vendor sha2，并增加独立 SHA-256 wire 向量验证。保留原有未提交修改、Rust 所有权和三种语言。
🟠 [Next] 协调 Zod 数据契约及 wgpu 31 Surface/pipeline/原生迁移。
🔴 [Later] rfd 原生验证及 pdf-writer/svg2pdf 配套升级。
⭕️ [Pending] 外部服务、其他平台、打包后的停靠/浮动、最低 Rust 执行及缺失的本地 UNGE 上游比较。

## Selected actual lock changes

| Lockfile | Dependency | Before | After |
|---|---|---|---|
| bun.lock | @aws-sdk/client-s3 | 3.1180.0 | 3.1185.0 |
| bun.lock | @aws-sdk/s3-request-presigner | 3.1180.0 | 3.1185.0 |
| bun.lock | @fontsource-variable/newsreader | 5.3.0 | 5.3.1 |
| bun.lock | @fontsource/ibm-plex-sans | 5.3.0 | 5.3.1 |
| bun.lock | @playwright/test | 1.65.1 | 1.65.2 |
| bun.lock | @tauri-apps/plugin-sql | 2.6.0 | 2.7.0 |
| bun.lock | @vitejs/plugin-react | 6.3.0 | 6.3.1 |
| bun.lock | i18next | 27.2.10 | 27.2.11 |
| bun.lock | mermaid | 12.4.0 | 12.4.1 |
| bun.lock | nodemailer | 10.6.1 | 10.6.4 |
| bun.lock | prosemirror-history | 1.5.2 | 1.5.3 |
| bun.lock | prosemirror-view | 1.44.0 | 1.44.1 |
| bun.lock | vite | 8.4.0 | 8.4.1 |
| apps/desktop/src-tauri/Cargo.lock | libsqlite3-sys | 0.30.1 | 0.40.0 |
| apps/desktop/src-tauri/Cargo.lock | serde_json | 1.0.154 | 1.0.156 |
| apps/desktop/src-tauri/Cargo.lock | sha2 | 0.10.9, 0.11.2 | 0.10.9, 0.11.3 |
| apps/desktop/src-tauri/Cargo.lock | sqlx | 0.8.6 | 0.9.1 |
| apps/desktop/src-tauri/Cargo.lock | tauri-plugin-sql | 2.6.0 | 2.7.0 |
| samples/story-graph/Cargo.lock | lopdf | 0.47.0 | 0.48.0 |
| samples/story-graph/Cargo.lock | rustls | 0.23.46 | 0.23.48 |
| samples/story-graph/Cargo.lock | serde_json | 1.0.154 | 1.0.156 |
| samples/story-graph/Cargo.lock | sha2 | 0.10.9, 0.11.2 | 0.11.3 |

## Evidence

- [Registry candidates](2026-12-07-candidates.json), [all actual lock changes](2026-12-07-lock-changes.json), [upstream compatibility review](2026-12-07-upstream-review.json), [validation](2026-12-07-validation.json).
- [SQL plugin 2.7 official release](https://github.com/tauri-apps/plugins-workspace/releases/tag/sql-v2.7.0) and [SQLx 0.9.1 publisher changelog](https://docs.rs/crate/sqlx/0.9.1/source/CHANGELOG.md).
- [Vite 8.4.1](https://github.com/vitejs/vite/releases/tag/v8.4.1), [i18next 27.2.11](https://github.com/i18next/i18next/releases/tag/v27.2.11), [lopdf 0.48.0](https://github.com/J-F-Liu/lopdf/releases/tag/v0.48.0), [wgpu 31 migration](https://github.com/gfx-rs/wgpu/releases/tag/v31.0.0).

## Validation

- Bun 1.4.4: 686 passed / 25 skipped / 0 failed; check and build passed. Repeated Bun tests after SQLx source migration passed.
- Pinned Bun 1.4.0: official temporary binary SHA-512 verified; frozen install, 686 tests, check/build and sample build/73 JS tests passed. Final post-migration 686 tests also passed. No global runtime or project Bun pin change.
- Desktop cargo check/test --locked passed: 89 passed / 0 failed / 1 benchmark ignored. Existing old-database migration, atomic save/rollback/retry, file reopening and Rust/JS contract regressions retained.
- story-graph bun run check passed: build, 73 JS tests and Rust workspace 231 passed / 0 failed / 21 ignored. Includes new independent hash wire test, PDF text/export tests and six TLS transport tests.
- Explicit native GPU: three passed, including English/Japanese/Simplified Chinese clipping/text at 1x/2x density. Benchmarks excluded.
- Chrome E2E: 60 passed using isolated port 1442. Renderer ACL tests: 10 passed; generated ACL manifest has no semantic changes.
- npm/Cargo lock graph has zero prereleases, excluding Cargo build metadata. Shared temporary Cargo target used five jobs, no debug symbols/incremental and a 5 GiB free-space guard; the guard did not trigger.
- Existing bundle-size/dynamic-import and block 0.1.6 future-Rust warnings remain. Environment: Bun 1.4.4, Node 26.13.0, Rust 1.99.1; minimum-toolchain and other-platform execution not claimed.
- Before application, KOMYAKU source hashes and the referenced symbio-core/Cargo dependency closure matched the tested snapshot. Concurrent unrelated Symbio UI/docs edits were detected and left untouched. After application, unrelated KOMYAKU sources remained unchanged and adopted files matched the snapshot. Original-tree frozen install and 686 tests passed (25 skipped); git diff --check passed. No commit, push, publication or deployment.
