# Sidechain

A survivors-style game where your build is a 16-step drum machine. Written in Rust with
[macroquad](https://macroquad.rs); every sound is synthesized in `src/synth.rs` at startup.

- `src/sim.rs`: the rules (instruments, enemies, bosses, cards, the sequencer). No drawing or audio,
  so it runs headless. Its tests include a balance report: bots that dodge, wander, or pick cards at
  random play full runs.
- `src/main.rs`: rendering, audio playback, menus and the step editor.
- `src/synth.rs`: kick, snare, hat, clap, 808, chord stabs, pads, scratch and effects, written to WAV in memory.

## Build

```sh
rustup target add wasm32-unknown-unknown
cargo build --release --target wasm32-unknown-unknown
cp target/wasm32-unknown-unknown/release/sidechain.wasm ../
```

`.cargo/config.toml` passes `--allow-undefined` to the wasm linker, which newer Rust needs for
macroquad's JavaScript imports. `../mq_js_bundle.js` is macroquad 0.4.16's bundle with its unused
networking plugin removed.

Balance report: `cargo test --release --lib --no-default-features balance -- --nocapture`

Screenshot build that starts mid-run: `SC_START=176 cargo build --release --target wasm32-unknown-unknown`

## Fonts

Instrument Serif and Space Mono, both under the SIL Open Font License (see `assets/OFL-*.txt`).
