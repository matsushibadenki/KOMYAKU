# Stable dependency maintenance — 2026-12-21 JST

🟢 [Done] Mermaid 12.4.1 → 13.0.0。プラグイン分割された新しい描画基盤へのメジャー更新。全標準図種を含む配布版で既存の initialize/parse/render API を維持し、アプリの互換修正は不要だった。上流の新しい既定テーマとレイアウトにより図の見た目には差が出ることがある。Chrome で実際に描画し、サニタイズ後の図形とラベルを確認した（フロー、シーケンス、クラス、ステート、ER、円グラフ、既存200辺フロー）。日英中ラベル、隔離 WebView の権限、静的 SVG の許可リストと上限を維持。[公式リリース](https://github.com/mermaid-js/mermaid/releases/tag/mermaid%4013.0.0)、[移行・変更履歴](https://github.com/mermaid-js/mermaid/blob/mermaid%4013.0.0/packages/mermaid/CHANGELOG.md)。

🟢 [Done] Vite 8.4.2 → 8.4.4、Hono 5.0.2 → 5.0.3、Bun adapter 1.0.1 → 1.0.2、i18next 27.2.12 → 27.2.16、react-i18next 18.0.3 → 18.0.4、Playwright 1.66.0 → 1.66.1、Nodemailer 10.6.7 → 10.6.8、ProseMirror view 1.44.3 → 1.44.4、AWS S3 SDK 3.1189.0 → 3.1194.0。ソケット取得、翻訳空文字、認証・通知、エディタの既存回帰を確認。ロックにプレリリースなし。[Vite](https://github.com/vitejs/vite/releases/tag/v8.4.4)、[Hono](https://github.com/honojs/hono/releases/tag/v5.0.3)、[i18next](https://github.com/i18next/i18next/releases/tag/v27.2.16)、[Playwright](https://github.com/microsoft/playwright/releases/tag/v1.66.1)、[Nodemailer](https://github.com/nodemailer/nodemailer/releases/tag/v10.6.8)。

🟢 [Done] 両 Rust ロックで Tokio 1.54.2 → 1.55.0 と互換範囲内の推移依存を更新。Tokio の full feature 変更で影響する parking_lot 0.13 は解決結果に含まれず、両ロックとも 0.12.5 のまま。Tauri 2、Rust 側の Document/State/Renderer、wgpu による重量処理と日英中 UI を維持。内部 workspace/path 依存の宣言、アプリの実装、vendor ソースは変更していない。[Tokio の変更履歴](https://github.com/tokio-rs/tokio/releases/tag/tokio-1.55.0)。

🟠 [Next] Zod 4.6.7 は、既知の日時・UTF-16 長の Rust/JS 契約差分があるため 4.4.3 を維持。共有 corpus と境界を揃えて再開する。wgpu 31.0.1 は 27 系からの段階移行とネイティブ Surface・dock・GPU 回帰を確認してから採用。

🔴 [Later] pdf-writer 0.16.0 は [svg2pdf 0.13.0](https://docs.rs/crate/svg2pdf/0.13.0/source/Cargo.toml) が 0.12 を要求するため、PDF オブジェクト型を揃えられる上流更新後に再検討する。rfd 0.18.0 は実機ファイルダイアログ確認後に更新する。rustls provider の変更は既存の WebPKI 信頼範囲と redirect 禁止を保つ形で別途評価する。

⭕️ [Pending] パッケージ版 Mermaid の WebKit/IPC と再起動確認、他OS、最低 Rust 1.94、実 PostgreSQL・SMTP・S3・AI・OAuth は未検証。UNGE は由来、atomic snapshot・描画のローカル修正、MIT/Apache-2.0 を確認。記録された上流はローカルで確認不可のため、取得・差分照合できるまで更新保留。Git widget は出典とローカル適合を確認し、明示の上流ライセンスが判明するまで差し替えない。

**English.** Mermaid 13 retains the existing API and isolated static preview. Chrome verified six diagram types and the 200-edge case, including multilingual labels. Stable Bun and Rust lock updates retain the Tauri 2 and Rust/wgpu architecture. Packaged WebKit/IPC, other platforms, minimum Rust and live services remain [Pending].

**简体中文。** Mermaid 13 保留现有 API 与隔离静态预览。在 Chrome 中验证六类图表及 200 条边的用例，包含多语言标签。Bun 和 Rust 更新保留 Tauri 2 与 Rust/wgpu 架构。打包后的 WebKit/IPC、其他平台、最低 Rust 版本及外部服务仍为 [Pending]。

[候補一覧](2026-12-21-candidates.json) · [全ロック差分](2026-12-21-lock-changes.json) · [検証結果](2026-12-21-validation.json)

検証：Bun 687件成功・25件スキップ、check/build 成功。固定 Bun 1.4.0 でも同じチェックを通過。デスクトップ Rust check/test --locked は89件成功・1件 ignored。story-graph check は JS 73件、Rust ワークスペース232件成功・21件 ignored。明示的なネイティブ GPU 3件、Chrome E2E 60件、Mermaid の Chrome 描画7ケースが成功。既存の rustls ring provider 非推奨と block の警告は継続。反映先でもロック固定インストール、Bun 687件、git diff --check を確認し、既存ソース変更とローカル Symbio のハッシュを保持。push・公開・デプロイなし。
