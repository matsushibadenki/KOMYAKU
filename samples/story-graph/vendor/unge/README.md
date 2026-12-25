# Vendored UNGE

Source: `../../UNGE`, local snapshot taken 2026-10-02 (HEAD `37a738f6050d81d25028f718e7930cde57de7e4e`; local upstream working tree included). MIT OR Apache-2.0.
Only source crates and licenses are copied; the symlink target is not modified.
Host-specific registry definitions live in `src-tauri/src/domain.rs`.
Local integration change: `Engine::snapshot_with_summary()` atomically captures the host document and revision.
Local renderer change: bounded `title` property is preferred over the type title.
Upstream generic DAG rules are unchanged. Character relationships use two inbound person ports on relationship nodes. Semantic cycles therefore do not create execution cycles.

Dependency maintenance (2026-10-19): local base64 requirement updated from 0.22 to 0.23.1 and pollster from 0.4 to 1.0.1. Source integration changes and both licenses are preserved; this is not a new upstream snapshot.

Dependency maintenance (2026-11-02): cosmic-text 0.15.0 → 0.19.0. Applied the lazy Buffer setter migration from the local upstream renderer (HEAD 364b729ba894bec23ca3f18552a1653971059f88) without replacing the upstream snapshot. Explicit shaping before glyph caching, local font weights, sRGB handling, clipping, image export, and both licenses are retained. Three native GPU tests, including English/Japanese/Simplified Chinese text at two pixel densities, passed.

Dependency maintenance (2026-11-23): pollster 1.0.1 → 1.0.3 in the host and renderer test dependency. The local UNGE upstream was inspected at HEAD 23d089a7e71d2ed46b07683824e1bdff6275d6d8; its source snapshot was not wholesale replaced. Local rendering changes, cosmic-text 0.19, wgpu 27 and both licenses are retained. The updated host passed three native GPU tests including English/Japanese/Simplified Chinese text at 1x/2x pixel density.

Dependency maintenance (2026-12-07): unge-acx sha2 0.10 → 0.11.3. Replaced the removed digest-wide LowerHex implementation with explicit two-digit byte formatting and independent known-vector tests. Retained the SHA-256 wire format, lifecycle authorization checks, local renderer/snapshot changes, and both licenses. This is a dependency migration, not a new upstream snapshot; the previously recorded upstream path is unavailable in this environment.
