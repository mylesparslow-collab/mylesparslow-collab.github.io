# Sidechain

A survivors-style game where your build is a 16-step drum machine. Written in Rust with
[macroquad](https://macroquad.rs); every sound is synthesized in `src/synth.rs` at startup.

- `src/sim.rs`: the rules (instruments, enemies, bosses, cards, the sequencer). No drawing or audio,
  so it runs headless. Its tests include a balance report: bots that dodge, wander, or pick cards at
  random play full runs.
- `src/main.rs`: rendering, audio playback, menus and the step editor.
- `src/synth.rs`: kick, snare, hat, clap, 808, chord stabs, pads, scratch and effects, written to WAV in memory.
- `src/art.rs`: loads the rendered art from `../art/` and draws it, with an additive blend for light.
- `art/build_art.py`: models, lights and renders every sprite, the vinyl floor, the label, the card
  icons and the title turntable in Blender (Cycles). `art/pack.py` packs the renders into
  `../art/atlas.png` and writes `src/atlas.rs`.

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

## Art

```sh
blender -b -P art/build_art.py -- art/out          # about 15 minutes on 4 CPU cores
python3 art/pack.py art/out ../art src/atlas.rs
```

Built with Blender 4.0. Pass names after the output folder to render only some, e.g. `-- art/out hiss player`.

## Fonts

Instrument Serif and Space Mono, both under the SIL Open Font License (see `assets/OFL-*.txt`).
