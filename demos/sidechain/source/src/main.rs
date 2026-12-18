//! Sidechain: front end. Rendering, audio playback, menus and the sequencer editor.
//! The rules live in `sim.rs`; every sound is synthesized in `synth.rs`.

use macroquad::prelude::*;
use sidechain::sim::*;
use sidechain::synth;

const BG: Color = Color::new(0.071, 0.059, 0.051, 1.0);
const VINYL: Color = Color::new(0.098, 0.082, 0.071, 1.0);
const INK: Color = Color::new(0.953, 0.918, 0.847, 1.0);
const MUTED: Color = Color::new(0.62, 0.58, 0.53, 1.0);
const AMBER: Color = Color::new(0.949, 0.663, 0.231, 1.0);
const CORAL: Color = Color::new(1.0, 0.42, 0.29, 1.0);
const MINT: Color = Color::new(0.498, 0.839, 0.761, 1.0);
const VIOLET: Color = Color::new(0.706, 0.612, 1.0, 1.0);
const LABEL_R: f32 = 330.0;

fn conf() -> Conf {
    Conf {
        window_title: "Sidechain".to_owned(),
        window_width: 1280,
        window_height: 800,
        high_dpi: true,
        sample_count: 4,
        window_resizable: true,
        ..Default::default()
    }
}

/// A circle with enough sides to stay round at any size (macroquad's default is 20).
fn disc(x: f32, y: f32, r: f32, c: Color) {
    let sides = (r * 0.5).clamp(20.0, 220.0) as u8;
    draw_poly(x, y, sides, r, 0.0, c);
}

fn with_a(c: Color, a: f32) -> Color {
    Color::new(c.r, c.g, c.b, c.a * a.clamp(0.0, 1.0))
}
fn mix(a: Color, b: Color, t: f32) -> Color {
    let t = t.clamp(0.0, 1.0);
    Color::new(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t, a.a + (b.a - a.a) * t)
}

// ---------------------------------------------------------------- text

struct Fonts {
    serif_i: Font,
    serif: Font,
    mono: Font,
    mono_b: Font,
}

fn text(font: &Font, s: &str, x: f32, y: f32, size: f32, c: Color) {
    let dpi = screen_dpi_scale();
    draw_text_ex(
        s,
        x,
        y,
        TextParams { font: Some(font), font_size: (size * dpi).round().max(1.0) as u16, font_scale: 1.0 / dpi, color: c, ..Default::default() },
    );
}
fn measure(font: &Font, s: &str, size: f32) -> f32 {
    let dpi = screen_dpi_scale();
    measure_text(s, Some(font), (size * dpi).round().max(1.0) as u16, 1.0 / dpi).width
}
fn text_c(font: &Font, s: &str, cx: f32, y: f32, size: f32, c: Color) {
    let w = measure(font, s, size);
    text(font, s, cx - w / 2.0, y, size, c);
}
fn text_r(font: &Font, s: &str, rx: f32, y: f32, size: f32, c: Color) {
    let w = measure(font, s, size);
    text(font, s, rx - w, y, size, c);
}
fn wrap(font: &Font, s: &str, size: f32, maxw: f32) -> Vec<String> {
    let mut lines = Vec::new();
    let mut cur = String::new();
    for word in s.split_whitespace() {
        let trial = if cur.is_empty() { word.to_string() } else { format!("{cur} {word}") };
        if measure(font, &trial, size) > maxw && !cur.is_empty() {
            lines.push(std::mem::take(&mut cur));
            cur = word.to_string();
        } else {
            cur = trial;
        }
    }
    if !cur.is_empty() {
        lines.push(cur);
    }
    lines
}
fn fmt_time(t: f32) -> String {
    format!("{}:{:02}", (t / 60.0) as u32, (t % 60.0) as u32)
}
fn thousands(n: u32) -> String {
    let s = n.to_string();
    let mut out = String::new();
    for (i, ch) in s.chars().enumerate() {
        if i > 0 && (s.len() - i) % 3 == 0 {
            out.push(',');
        }
        out.push(ch);
    }
    out
}

// ---------------------------------------------------------------- audio

#[cfg(feature = "sound")]
mod audio {
    use super::*;
    use macroquad::audio::{load_sound_from_bytes, play_sound, set_sound_volume, PlaySoundParams, Sound};

    pub struct Audio {
        kick: Sound,
        snare: Sound,
        hat: Sound,
        clap: Sound,
        scratch: Sound,
        sub: Vec<Sound>,
        stab: Vec<Sound>,
        pad: Vec<Sound>,
        pickup: Vec<Sound>,
        levelup: Sound,
        hurt: Sound,
        pop: Sound,
        heal: Sound,
        alarm: Sound,
        slam: Sound,
        win: Sound,
        lose: Sound,
        click: Sound,
        crackle: Sound,
        pub muted: bool,
        crackle_on: bool,
    }

    async fn load(v: Vec<f32>) -> Sound {
        load_sound_from_bytes(&synth::to_wav(&v)).await.expect("sound")
    }

    impl Audio {
        pub async fn new() -> Audio {
            let mut sub = Vec::new();
            let mut stab = Vec::new();
            let mut pad = Vec::new();
            for i in 0..4 {
                sub.push(load(synth::sub(synth::ROOTS[i])).await);
                stab.push(load(synth::stab(&synth::CHORDS[i])).await);
                pad.push(load(synth::pad(&synth::CHORDS[i])).await);
            }
            let mut pickup = Vec::new();
            for n in synth::PICKUP_NOTES {
                pickup.push(load(synth::blip(n)).await);
            }
            Audio {
                kick: load(synth::kick()).await,
                snare: load(synth::snare()).await,
                hat: load(synth::hat()).await,
                clap: load(synth::clap()).await,
                scratch: load(synth::scratch()).await,
                sub,
                stab,
                pad,
                pickup,
                levelup: load(synth::levelup()).await,
                hurt: load(synth::hurt()).await,
                pop: load(synth::pop()).await,
                heal: load(synth::heal()).await,
                alarm: load(synth::alarm()).await,
                slam: load(synth::slam()).await,
                win: load(synth::win()).await,
                lose: load(synth::lose()).await,
                click: load(synth::click()).await,
                crackle: load(synth::crackle()).await,
                muted: false,
                crackle_on: false,
            }
        }
        fn play(&self, s: &Sound, v: f32) {
            if !self.muted {
                play_sound(s, PlaySoundParams { looped: false, volume: v });
            }
        }
        pub fn start_ambience(&mut self) {
            if !self.crackle_on {
                self.crackle_on = true;
                play_sound(&self.crackle, PlaySoundParams { looped: true, volume: if self.muted { 0.0 } else { 0.5 } });
            }
        }
        pub fn toggle_mute(&mut self) {
            self.muted = !self.muted;
            set_sound_volume(&self.crackle, if self.muted { 0.0 } else { 0.5 });
        }
        pub fn inst(&self, i: Inst, chord: usize) {
            match i {
                Inst::Kick => self.play(&self.kick, 0.85),
                Inst::Snare => self.play(&self.snare, 0.5),
                Inst::Hat => self.play(&self.hat, 0.28),
                Inst::Clap => self.play(&self.clap, 0.45),
                Inst::Bass => self.play(&self.sub[chord % 4], 0.7),
                Inst::Stab => self.play(&self.stab[chord % 4], 0.36),
                Inst::Scratch => self.play(&self.scratch, 0.42),
            }
        }
        pub fn click(&self) {
            self.play(&self.click, 0.5);
        }
        pub fn sfx(&self, s: Sfx) {
            match s {
                Sfx::Inst(i, c) => self.inst(i, c),
                Sfx::Pad(c) => self.play(&self.pad[c % 4], 0.2),
                Sfx::Pickup(n) => self.play(&self.pickup[n % self.pickup.len()], 0.16),
                Sfx::LevelUp => self.play(&self.levelup, 0.5),
                Sfx::Hurt => self.play(&self.hurt, 0.55),
                Sfx::Pop => self.play(&self.pop, 0.13),
                Sfx::Heal => self.play(&self.heal, 0.45),
                Sfx::Alarm => self.play(&self.alarm, 0.45),
                Sfx::BossDown => {
                    self.play(&self.slam, 0.9);
                    self.play(&self.levelup, 0.5);
                }
                Sfx::Slam => self.play(&self.slam, 0.6),
                Sfx::Win => self.play(&self.win, 0.75),
                Sfx::Lose => self.play(&self.lose, 0.7),
            }
        }
    }
}

#[cfg(not(feature = "sound"))]
mod audio {
    use super::*;
    pub struct Audio {
        pub muted: bool,
    }
    impl Audio {
        pub async fn new() -> Audio {
            Audio { muted: true }
        }
        pub fn start_ambience(&mut self) {}
        pub fn toggle_mute(&mut self) {}
        pub fn inst(&self, _i: Inst, _c: usize) {}
        pub fn click(&self) {}
        pub fn sfx(&self, _s: Sfx) {}
    }
}
use audio::Audio;

// ---------------------------------------------------------------- the record

fn make_record() -> RenderTarget {
    let size = 2048;
    let rt = render_target(size, size);
    rt.texture.set_filter(FilterMode::Linear);
    let r = RECORD_R;
    let mut cam = Camera2D::from_display_rect(Rect::new(-r, -r, 2.0 * r, 2.0 * r));
    cam.render_target = Some(rt.clone());
    set_camera(&cam);
    clear_background(Color::new(0.0, 0.0, 0.0, 0.0));
    disc(0.0, 0.0, r, VINYL);
    // grooves, with three quiet gaps between "tracks"
    let gaps = [820.0, 1240.0, 1700.0];
    let mut rr = LABEL_R + 40.0;
    let mut k = 0;
    while rr < r - 40.0 {
        let in_gap = gaps.iter().any(|g| (rr - g).abs() < 16.0);
        if !in_gap {
            let a = if k % 3 == 0 { 0.032 } else { 0.018 };
            draw_poly_lines(0.0, 0.0, 200, rr, 0.0, 2.2, Color::new(1.0, 0.95, 0.88, a));
        }
        rr += 8.0;
        k += 1;
    }
    for g in gaps {
        draw_poly_lines(0.0, 0.0, 200, g, 0.0, 22.0, Color::new(0.0, 0.0, 0.0, 0.25));
    }
    // light catching the grooves: two opposing soft wedges
    for base in [0.55f32, 0.55 + std::f32::consts::PI] {
        let steps = 24;
        for i in 0..steps {
            let a0 = base + i as f32 * 0.02;
            let a1 = a0 + 0.02;
            let w = 1.0 - ((i as f32 / steps as f32) * 2.0 - 1.0).abs();
            let c = Color::new(1.0, 0.93, 0.82, 0.05 * w);
            draw_triangle(
                vec2(a0.cos(), a0.sin()) * (LABEL_R + 30.0),
                vec2(a0.cos(), a0.sin()) * (r - 30.0),
                vec2(a1.cos(), a1.sin()) * (r - 30.0),
                c,
            );
            draw_triangle(vec2(a0.cos(), a0.sin()) * (LABEL_R + 30.0), vec2(a1.cos(), a1.sin()) * (r - 30.0), vec2(a1.cos(), a1.sin()) * (LABEL_R + 30.0), c);
        }
    }
    draw_poly_lines(0.0, 0.0, 200, r - 4.0, 0.0, 8.0, Color::new(1.0, 0.95, 0.88, 0.08));
    set_default_camera();
    rt
}

/// The paper label at the middle of the record. `s` scales from world units.
fn draw_label(fonts: &Fonts, c: Vec2, s: f32, rot: f32, pulse: f32) {
    let r = LABEL_R * s;
    disc(c.x, c.y, r, Color::new(0.87, 0.6, 0.22, 1.0));
    draw_poly_lines(c.x, c.y, 120, r * 0.93, 0.0, 2.0 * s, Color::new(0.3, 0.18, 0.06, 0.35));
    draw_poly_lines(c.x, c.y, 120, r * (0.36 + 0.02 * pulse), 0.0, 1.5 * s, Color::new(0.3, 0.18, 0.06, 0.3));
    let rotp = |p: Vec2| c + vec2(p.x * rot.cos() - p.y * rot.sin(), p.x * rot.sin() + p.y * rot.cos()) * s;
    let dark = Color::new(0.17, 0.1, 0.04, 1.0);
    let lines: [(&Font, &str, f32, f32); 4] = [
        (&fonts.mono, "Side A", -150.0, 15.0),
        (&fonts.serif_i, "Sidechain", -40.0, 88.0),
        (&fonts.mono, "33 1/3 rpm  ·  Stereo", 110.0, 15.0),
        (&fonts.mono, "Mixed in Rust", 150.0, 15.0),
    ];
    let dpi = screen_dpi_scale();
    for (font, t, y, size) in lines {
        let px = size * s;
        let w = measure(font, t, px);
        let p = rotp(vec2(-w / 2.0 / s, y));
        draw_text_ex(
            t,
            p.x,
            p.y,
            TextParams { font: Some(font), font_size: (px * dpi).max(1.0) as u16, font_scale: 1.0 / dpi, rotation: rot, color: dark, ..Default::default() },
        );
    }
    draw_circle(c.x, c.y, 12.0 * s, BG);
}

// ---------------------------------------------------------------- app

#[derive(Clone)]
enum Screen {
    Title,
    Play,
    LevelUp { cards: Vec<Card>, t: f32 },
    Edit { inst: Inst, left: usize, cursor: usize, t: f32 },
    Paused,
    End,
}

struct App {
    sim: Sim,
    screen: Screen,
    fonts: Fonts,
    audio: Audio,
    record: RenderTarget,
    cam: Vec2,
    real_t: f32,
    joy: Option<Vec2>,
    best: f32,
    pressed_card: Option<usize>,
}

fn portrait() -> bool {
    screen_width() < screen_height() * 0.9
}

fn ui_scale() -> f32 {
    if portrait() {
        (screen_width() / 560.0).clamp(0.5, 1.7)
    } else {
        (screen_width() / 1280.0).min(screen_height() / 800.0).clamp(0.5, 1.7)
    }
}

fn world_zoom() -> f32 {
    let z = (screen_width() / 1400.0).min(screen_height() / 875.0);
    if portrait() {
        z.max(screen_width() / 760.0)
    } else {
        z
    }
}

/// Largest cell size up to `want` so a 16-step sequencer fits the screen width.
fn fit_cell(want: f32, label_w: f32) -> f32 {
    want.min((screen_width() - 36.0 - label_w) / 19.3)
}

/// Centered, wrapped paragraph. Returns the y after the last line.
fn para_c(font: &Font, s: &str, cx: f32, y: f32, size: f32, c: Color) -> f32 {
    let maxw = screen_width() - 40.0;
    let mut y = y;
    for l in wrap(font, s, size, maxw) {
        text_c(font, &l, cx, y, size, c);
        y += size * 1.55;
    }
    y
}

fn mouse() -> Vec2 {
    let (x, y) = mouse_position();
    vec2(x, y)
}

fn confirm_pressed() -> bool {
    is_key_pressed(KeyCode::Space) || is_key_pressed(KeyCode::Enter)
}

impl App {
    fn new(fonts: Fonts, audio: Audio) -> App {
        App {
            sim: Sim::new(),
            screen: Screen::Title,
            fonts,
            audio,
            record: make_record(),
            cam: vec2(0.0, 900.0),
            real_t: 0.0,
            joy: None,
            best: 0.0,
            pressed_card: None,
        }
    }

    fn start(&mut self) {
        qr::srand((self.real_t * 1000.0) as u64 ^ 0x5eed);
        self.sim = Sim::new();
        // Screenshot builds only: SC_START=<seconds> cargo build ... starts mid-run with a built-out beat.
        if let Some(t) = option_env!("SC_START").and_then(|v| v.parse::<f32>().ok()) {
            self.sim.showcase(t);
        }
        self.cam = self.sim.player.pos;
        self.screen = Screen::Play;
        self.audio.start_ambience();
        self.audio.click();
    }

    fn update(&mut self) {
        let dt = get_frame_time().min(1.0 / 30.0);
        self.real_t += dt;
        if is_key_pressed(KeyCode::M) {
            self.audio.toggle_mute();
        }
        let screen = self.screen.clone();
        match screen {
            Screen::Title => {
                if confirm_pressed() || is_mouse_button_pressed(MouseButton::Left) {
                    self.start();
                }
            }
            Screen::Play => self.update_play(dt),
            Screen::LevelUp { cards, t } => self.update_levelup(cards, t + dt),
            Screen::Edit { inst, left, cursor, t } => self.update_edit(inst, left, cursor, t + dt),
            Screen::Paused => {
                if is_key_pressed(KeyCode::Escape) || is_key_pressed(KeyCode::P) || confirm_pressed() {
                    self.screen = Screen::Play;
                } else if is_key_pressed(KeyCode::Q) {
                    self.screen = Screen::Title;
                } else if is_mouse_button_pressed(MouseButton::Left) {
                    self.screen = Screen::Play;
                }
            }
            Screen::End => {
                self.sim.update(dt, Vec2::ZERO);
                self.flush_sfx();
                if self.sim.end_t > 1.2 && (confirm_pressed() || is_mouse_button_pressed(MouseButton::Left)) {
                    self.start();
                }
                if is_key_pressed(KeyCode::Escape) {
                    self.screen = Screen::Title;
                }
            }
        }
    }

    fn move_input(&mut self) -> Vec2 {
        let mut v = Vec2::ZERO;
        if is_key_down(KeyCode::W) || is_key_down(KeyCode::Up) || is_key_down(KeyCode::Z) {
            v.y -= 1.0;
        }
        if is_key_down(KeyCode::S) || is_key_down(KeyCode::Down) {
            v.y += 1.0;
        }
        if is_key_down(KeyCode::A) || is_key_down(KeyCode::Left) || is_key_down(KeyCode::Q) {
            v.x -= 1.0;
        }
        if is_key_down(KeyCode::D) || is_key_down(KeyCode::Right) {
            v.x += 1.0;
        }
        if v != Vec2::ZERO {
            return v.normalize();
        }
        // drag anywhere to steer (mouse or touch)
        if is_mouse_button_pressed(MouseButton::Left) {
            self.joy = Some(mouse());
        }
        if !is_mouse_button_down(MouseButton::Left) {
            self.joy = None;
        }
        if let Some(o) = self.joy {
            let d = (mouse() - o) / (46.0 * ui_scale());
            if d.length() > 0.15 {
                return if d.length() > 1.0 { d.normalize() } else { d };
            }
        }
        Vec2::ZERO
    }

    fn flush_sfx(&mut self) {
        for s in self.sim.sfx.drain(..) {
            self.audio.sfx(s);
        }
    }

    fn update_play(&mut self, dt: f32) {
        if is_key_pressed(KeyCode::Escape) || is_key_pressed(KeyCode::P) {
            self.screen = Screen::Paused;
            self.joy = None;
            return;
        }
        let mv = self.move_input();
        self.sim.update(dt, mv);
        self.flush_sfx();
        self.cam = self.cam.lerp(self.sim.player.pos, (dt * 6.0).min(1.0));
        if self.sim.over() {
            self.best = self.best.max(self.sim.t);
            self.screen = Screen::End;
            self.joy = None;
        } else if self.sim.pending_levels > 0 {
            self.open_levelup();
        }
    }

    fn open_levelup(&mut self) {
        self.sim.pending_levels -= 1;
        self.audio.sfx(Sfx::LevelUp);
        self.joy = None;
        self.pressed_card = None;
        self.screen = Screen::LevelUp { cards: self.sim.roll_cards(), t: 0.0 };
    }

    fn after_card(&mut self) {
        if self.sim.pending_levels > 0 {
            self.open_levelup();
        } else {
            self.screen = Screen::Play;
        }
    }

    fn card_rects(n: usize) -> Vec<Rect> {
        let u = ui_scale();
        let (w, h, gap) = (290.0 * u, 236.0 * u, 22.0 * u);
        let total = w * n as f32 + gap * (n as f32 - 1.0);
        if total > screen_width() - 24.0 {
            let w = screen_width() - 40.0;
            let h = 172.0 * u;
            let gap = 12.0 * u;
            let tot = h * n as f32 + gap * (n as f32 - 1.0);
            let y0 = screen_height() * 0.46 - tot / 2.0;
            return (0..n).map(|i| Rect::new(20.0, y0 + i as f32 * (h + gap), w, h)).collect();
        }
        let x0 = screen_width() / 2.0 - total / 2.0;
        let y = screen_height() * 0.5 - h * 0.62;
        (0..n).map(|i| Rect::new(x0 + i as f32 * (w + gap), y, w, h)).collect()
    }

    fn update_levelup(&mut self, cards: Vec<Card>, t: f32) {
        let mut choice = None;
        for (i, key) in [KeyCode::Key1, KeyCode::Key2, KeyCode::Key3].iter().enumerate() {
            if is_key_pressed(*key) && i < cards.len() {
                choice = Some(i);
            }
        }
        let rects = Self::card_rects(cards.len());
        if t > 0.35 {
            // require press and release on the same card, so a held drag can't pick by accident
            if is_mouse_button_pressed(MouseButton::Left) {
                self.pressed_card = rects.iter().position(|r| r.contains(mouse()));
            }
            if is_mouse_button_released(MouseButton::Left) {
                if let Some(p) = self.pressed_card.take() {
                    if rects[p].contains(mouse()) {
                        choice = Some(p);
                    }
                }
            }
        }
        if let Some(i) = choice {
            self.audio.click();
            match self.sim.apply_card(cards[i]) {
                Some((inst, n)) => {
                    let cursor = self.sim.auto_step(inst).unwrap_or(0);
                    self.screen = Screen::Edit { inst, left: n, cursor, t: 0.0 };
                }
                None => self.after_card(),
            }
            self.flush_sfx();
            return;
        }
        self.screen = Screen::LevelUp { cards, t };
    }

    /// Geometry of the big editor sequencer: (x, y, cell, gap, label_w).
    fn edit_geom(&self) -> (f32, f32, f32, f32, f32) {
        let u = ui_scale();
        let label_w = if portrait() { 80.0 * u } else { 120.0 * u };
        let cell = fit_cell(34.0 * u, label_w);
        let gap = cell * 0.15;
        let w = seq_width(cell, gap, label_w);
        let rows = self.sim.tracks.len() as f32;
        let h = rows * (cell + gap);
        (screen_width() / 2.0 - w / 2.0, screen_height() * 0.52 - h / 2.0, cell, gap, label_w)
    }

    fn update_edit(&mut self, inst: Inst, mut left: usize, mut cursor: usize, t: f32) {
        let (x, y, cell, gap, label_w) = self.edit_geom();
        let free = |sim: &Sim, s: usize| sim.track(inst).map(|tr| !tr.steps[s]).unwrap_or(false);
        if is_key_pressed(KeyCode::Left) {
            for k in 1..=STEPS {
                let s = (cursor + STEPS - k) % STEPS;
                if free(&self.sim, s) {
                    cursor = s;
                    break;
                }
            }
        }
        if is_key_pressed(KeyCode::Right) {
            for k in 1..=STEPS {
                let s = (cursor + k) % STEPS;
                if free(&self.sim, s) {
                    cursor = s;
                    break;
                }
            }
        }
        // mouse hover picks the column, whatever row it is over
        let m = mouse();
        let rows = self.sim.tracks.len() as f32;
        let mut clicked = None;
        if m.y > y - cell * 1.5 && m.y < y + rows * (cell + gap) + cell * 1.5 && m.x > x + label_w - cell {
            // the column under the pointer, or the nearest free one (a tap on a filled column still counts)
            let under = (0..STEPS).min_by(|&a, &b| {
                let da = (step_x(x, a, cell, gap, label_w) + cell / 2.0 - m.x).abs();
                let db = (step_x(x, b, cell, gap, label_w) + cell / 2.0 - m.x).abs();
                da.partial_cmp(&db).unwrap()
            });
            let target = under.and_then(|u0| {
                (0..STEPS).filter(|&s| free(&self.sim, s)).min_by_key(|&s| (s as i32 - u0 as i32).abs())
            });
            if let Some(s) = target {
                cursor = s;
                if t > 0.25 && is_mouse_button_pressed(MouseButton::Left) {
                    clicked = Some(s);
                }
            }
        }
        let mut place = None;
        if confirm_pressed() {
            place = Some(cursor);
        }
        if let Some(s) = clicked {
            place = Some(s);
        }
        if is_key_pressed(KeyCode::A) || is_key_pressed(KeyCode::Tab) {
            place = self.sim.auto_step(inst);
        }
        if let Some(s) = place {
            if self.sim.place_step(inst, s) {
                self.audio.inst(inst, self.sim.chord);
                left -= 1;
                if left == 0 {
                    self.after_card();
                    return;
                }
                cursor = self.sim.auto_step(inst).unwrap_or(cursor);
            }
        }
        self.screen = Screen::Edit { inst, left, cursor, t };
    }

    // ------------------------------------------------------------ drawing

    fn draw(&self) {
        clear_background(BG);
        match &self.screen {
            Screen::Title => self.draw_title(),
            _ => {
                self.draw_world();
                self.draw_hud();
                match &self.screen {
                    Screen::LevelUp { cards, t } => self.draw_levelup(cards, *t),
                    Screen::Edit { inst, left, cursor, t } => self.draw_edit(*inst, *left, *cursor, *t),
                    Screen::Paused => self.draw_paused(),
                    Screen::End => self.draw_end(),
                    _ => {}
                }
            }
        }
    }

    fn draw_record_at(&self, c: Vec2, scale: f32, rot: f32, pulse: f32) {
        let r = RECORD_R * scale;
        draw_texture_ex(&self.record.texture, c.x - r, c.y - r, WHITE, DrawTextureParams { dest_size: Some(vec2(2.0 * r, 2.0 * r)), ..Default::default() });
        draw_label(&self.fonts, c, scale, rot, pulse);
    }

    fn draw_world(&self) {
        let s = &self.sim;
        let z = world_zoom();
        let vw = screen_width() / z;
        let vh = screen_height() / z;
        let shake = if s.shake > 0.0 { vec2(qr::gen_range(-1.0, 1.0), qr::gen_range(-1.0, 1.0)) * s.shake } else { Vec2::ZERO };
        let c = self.cam + shake;
        // y grows downward on screen, same as the sim
        let cam = Camera2D { target: c, zoom: vec2(2.0 / vw, 2.0 / vh), ..Default::default() };
        set_camera(&cam);

        self.draw_record_at(Vec2::ZERO, 1.0, self.real_t * 0.22, s.beat_pulse);
        // beat pulse: a faint glow under the player on every quarter note
        let pp = s.player.pos;
        disc(pp.x, pp.y, 150.0 + 40.0 * s.beat_pulse, with_a(AMBER, 0.025 * s.beat_pulse));

        let view = Rect::new(c.x - vw / 2.0 - 80.0, c.y - vh / 2.0 - 80.0, vw + 160.0, vh + 160.0);
        let t = self.real_t;

        // pickups
        for p in s.pickups.iter() {
            if !view.contains(p.pos) {
                continue;
            }
            let bob = (t * 4.0 + p.pos.x * 0.01).sin() * 1.5;
            match p.kind {
                PickKind::Sample(v) => {
                    let size = 3.6 + (v as f32).min(20.0) * 0.4;
                    let col = if v >= 5 { CORAL } else if v >= 3 { AMBER } else { with_a(INK, 0.85) };
                    draw_poly(p.pos.x, p.pos.y + bob, 4, size * 1.9, 0.0, with_a(col, 0.1));
                    draw_poly(p.pos.x, p.pos.y + bob, 4, size, 0.0, col);
                }
                PickKind::Heal => {
                    draw_circle(p.pos.x, p.pos.y, 16.0, with_a(MINT, 0.15));
                    draw_rectangle(p.pos.x - 9.0, p.pos.y - 3.0 + bob, 18.0, 6.0, MINT);
                    draw_rectangle(p.pos.x - 3.0, p.pos.y - 9.0 + bob, 6.0, 18.0, MINT);
                }
                PickKind::Magnet => {
                    draw_circle(p.pos.x, p.pos.y, 18.0, with_a(VIOLET, 0.15));
                    draw_poly_lines(p.pos.x, p.pos.y + bob, 24, 10.0, 0.0, 3.0, VIOLET);
                    draw_circle(p.pos.x, p.pos.y + bob, 3.0, VIOLET);
                }
            }
        }

        // the kick's shockwave and hostile slams
        for r in s.rings.iter() {
            let u = (r.t / (r.dur + 0.12)).min(1.0);
            let a = 1.0 - u;
            let col = if r.hostile { CORAL } else { inst_color(Inst::Kick) };
            disc(r.pos.x, r.pos.y, r.r, with_a(col, 0.07 * a));
            draw_poly_lines(r.pos.x, r.pos.y, 72, r.r, 0.0, 1.5 + 5.0 * a, with_a(col, 0.85 * a));
        }
        // 808 orbs
        for o in s.orbs.iter() {
            let p = pp + vec2(o.angle.cos(), o.angle.sin()) * o.radius;
            let a = (o.life / o.max_life * 3.0).min(1.0);
            let col = inst_color(Inst::Bass);
            for k in 1..5 {
                let ta = o.angle - k as f32 * 0.09;
                let tp = pp + vec2(ta.cos(), ta.sin()) * o.radius;
                draw_circle(tp.x, tp.y, 11.0 - k as f32 * 1.8, with_a(col, 0.18 * a));
            }
            draw_circle(p.x, p.y, 22.0, with_a(col, 0.14 * a));
            draw_circle(p.x, p.y, 12.0, with_a(col, a));
            draw_circle(p.x, p.y, 4.0, with_a(BG, a));
        }
        // scratch arcs
        for w in s.sweeps.iter() {
            let u = (w.t / w.dur).min(1.0);
            let fade = 1.0 - ((w.t - w.dur) / 0.1).clamp(0.0, 1.0);
            let (a0, a1) = if w.flip { (w.angle + w.half - 2.0 * w.half * u, w.angle + w.half) } else { (w.angle - w.half, w.angle - w.half + 2.0 * w.half * u) };
            let col = inst_color(Inst::Scratch);
            let n = 18;
            for i in 0..n {
                let b0 = a0 + (a1 - a0) * i as f32 / n as f32;
                let b1 = a0 + (a1 - a0) * (i + 1) as f32 / n as f32;
                let inner = w.range * 0.35;
                let v0 = vec2(b0.cos(), b0.sin());
                let v1 = vec2(b1.cos(), b1.sin());
                draw_triangle(pp + v0 * inner, pp + v0 * w.range, pp + v1 * w.range, with_a(col, 0.22 * fade));
                draw_triangle(pp + v0 * inner, pp + v1 * w.range, pp + v1 * inner, with_a(col, 0.22 * fade));
            }
            let edge = if w.flip { a0 } else { a1 };
            let ev = vec2(edge.cos(), edge.sin());
            draw_line(pp.x + ev.x * w.range * 0.3, pp.y + ev.y * w.range * 0.3, pp.x + ev.x * w.range, pp.y + ev.y * w.range, 4.0, with_a(col, fade));
        }

        // enemies
        for e in s.enemies.iter() {
            if !view.contains(e.pos) && !e.kind.is_boss() {
                continue;
            }
            self.draw_enemy(e, t);
        }

        // enemy bullets
        for b in s.eshots.iter() {
            draw_circle(b.pos.x, b.pos.y, b.r * 2.0, with_a(CORAL, 0.12));
            draw_circle(b.pos.x, b.pos.y, b.r, CORAL);
            draw_circle(b.pos.x, b.pos.y, b.r * 0.45, Color::new(1.0, 0.85, 0.75, 1.0));
        }

        // player shots
        for sh in s.shots.iter() {
            let d = sh.vel.normalize_or_zero();
            match sh.kind {
                ShotKind::Shard => {
                    let col = inst_color(Inst::Snare);
                    draw_line(sh.pos.x - d.x * 12.0, sh.pos.y - d.y * 12.0, sh.pos.x, sh.pos.y, 3.5, col);
                }
                ShotKind::Needle => {
                    let col = inst_color(Inst::Hat);
                    draw_line(sh.pos.x - d.x * 18.0, sh.pos.y - d.y * 18.0, sh.pos.x, sh.pos.y, 2.0, col);
                }
                ShotKind::Note => {
                    let col = inst_color(Inst::Stab);
                    let p = sh.pos;
                    draw_circle(p.x, p.y, 14.0, with_a(col, 0.12));
                    draw_ellipse(p.x, p.y, 7.0, 5.2, -20.0, col);
                    draw_line(p.x + 6.0, p.y - 1.0, p.x + 6.0, p.y - 19.0, 2.0, col);
                    draw_line(p.x + 6.0, p.y - 19.0, p.x + 12.0, p.y - 13.0, 2.0, col);
                }
            }
        }

        // claps: a strike from above
        for st in s.strikes.iter() {
            let u = st.t / 0.3;
            let a = 1.0 - u;
            let col = inst_color(Inst::Clap);
            draw_line(st.pos.x, st.pos.y - 260.0 * a, st.pos.x, st.pos.y, 6.0 * a + 1.0, with_a(col, a));
            draw_poly_lines(st.pos.x, st.pos.y, 32, 8.0 + 40.0 * u, 0.0, 3.0 * a + 0.5, with_a(col, a));
            draw_circle(st.pos.x, st.pos.y, 22.0 * a, with_a(col, 0.25 * a));
        }

        // player
        if !s.dead {
            let p = &s.player;
            let blink = p.iframes > 0.0 && (t * 30.0).sin() > 0.0;
            let body = mix(INK, CORAL, p.hurt);
            let a = if blink { 0.45 } else { 1.0 };
            draw_circle(pp.x, pp.y, 28.0 + 12.0 * s.kick_pulse, with_a(AMBER, 0.08 + 0.1 * s.kick_pulse));
            draw_poly_lines(pp.x, pp.y, 40, 20.0 + 6.0 * s.kick_pulse, 0.0, 1.5, with_a(AMBER, 0.35 + 0.5 * s.kick_pulse));
            draw_circle(pp.x, pp.y, PLAYER_R, with_a(body, a));
            draw_circle(pp.x, pp.y, 6.5, with_a(BG, a));
            draw_circle(pp.x, pp.y, 3.0, with_a(AMBER, a));
            let f = p.facing;
            let side = vec2(-f.y, f.x);
            let tip = pp + f * 24.0;
            draw_triangle(tip, pp + f * 17.0 + side * 5.0, pp + f * 17.0 - side * 5.0, with_a(INK, a * 0.9));
            if p.hp < p.max_hp {
                let w = 40.0;
                draw_rectangle(pp.x - w / 2.0, pp.y + 24.0, w, 4.0, with_a(INK, 0.15));
                draw_rectangle(pp.x - w / 2.0, pp.y + 24.0, w * (p.hp / p.max_hp), 4.0, if p.hp / p.max_hp < 0.35 { CORAL } else { MINT });
            }
        }

        // particles
        for p in s.particles.iter() {
            let k = p.life / p.max;
            draw_circle(p.pos.x, p.pos.y, p.size * (0.4 + 0.6 * k), with_a(p.color, k));
        }

        set_default_camera();
    }

    fn draw_enemy(&self, e: &Enemy, t: f32) {
        let base = enemy_color(e.kind);
        let col = mix(base, WHITE, e.flash.min(1.0));
        let p = e.pos;
        let to_player = (self.sim.player.pos - p).normalize_or_zero();
        match e.kind {
            EKind::Hiss => {
                // static: a dot that never quite holds still
                let j = vec2((t * 37.0 + e.seed).sin(), (t * 41.0 + e.seed * 1.7).cos()) * 1.5;
                draw_circle(p.x + j.x, p.y + j.y, e.r, with_a(col, 0.92));
                for k in 0..3 {
                    let a = e.seed + k as f32 * 2.1 + (t * 9.0 + e.seed).floor();
                    let q = p + vec2(a.cos(), a.sin()) * (e.r + 4.0);
                    draw_circle(q.x, q.y, 1.6, with_a(col, 0.7));
                }
            }
            EKind::Hum => {
                draw_circle(p.x, p.y, e.r * 1.6, with_a(base, 0.08));
                draw_poly(p.x, p.y, 4, e.r * 1.15, 45.0 + (e.spin * 30.0).sin() * 8.0, col);
                // a 60 Hz sine across its face
                let mut prev = vec2(p.x - e.r * 0.6, p.y);
                for i in 1..=10 {
                    let u = i as f32 / 10.0;
                    let q = vec2(p.x - e.r * 0.6 + u * e.r * 1.2, p.y + (u * 12.56 + t * 6.0).sin() * e.r * 0.25);
                    draw_line(prev.x, prev.y, q.x, q.y, 2.0, with_a(BG, 0.85));
                    prev = q;
                }
            }
            EKind::Clipper => {
                let d = if e.state == 2 { e.dir } else { to_player };
                let side = vec2(-d.y, d.x);
                let tip = p + d * e.r * 1.5;
                let back = p - d * e.r * 0.9;
                if e.state == 1 {
                    draw_circle(p.x, p.y, e.r * 2.2, with_a(base, 0.15));
                }
                draw_triangle(tip, back + side * e.r, back - side * e.r, col);
                draw_triangle(back + side * e.r * 0.45, back - side * e.r * 0.45, p, with_a(BG, 0.6));
            }
            EKind::Feedback => {
                let pulse = 1.0 + 0.12 * (t * 7.0 + e.seed).sin();
                draw_circle(p.x, p.y, e.r * 1.8, with_a(base, 0.08));
                draw_poly_lines(p.x, p.y, 28, e.r * pulse, 0.0, 3.0, col);
                draw_poly_lines(p.x, p.y, 28, e.r * 0.6 * pulse, 0.0, 2.0, with_a(col, 0.6));
                draw_circle(p.x, p.y, e.r * 0.25, col);
            }
            EKind::Brickwall => {
                let w = e.r * 2.2;
                let h = e.r * 1.7;
                draw_rectangle(p.x - w / 2.0 - 10.0, p.y - h / 2.0 - 10.0, w + 20.0, h + 20.0, with_a(CORAL, 0.08 + 0.1 * e.flash));
                draw_rectangle(p.x - w / 2.0, p.y - h / 2.0, w, h, col);
                let rows = 5;
                let bh = h / rows as f32;
                for r in 0..rows {
                    let y = p.y - h / 2.0 + r as f32 * bh;
                    draw_line(p.x - w / 2.0, y, p.x + w / 2.0, y, 2.0, with_a(BG, 0.7));
                    let off = if r % 2 == 0 { 0.0 } else { w / 8.0 };
                    let mut x = p.x - w / 2.0 + off;
                    while x < p.x + w / 2.0 {
                        draw_line(x, y, x, y + bh, 2.0, with_a(BG, 0.7));
                        x += w / 4.0;
                    }
                }
                // its "meter", pinned in the red
                draw_rectangle(p.x - w / 2.0, p.y - h / 2.0 - 16.0, w, 5.0, with_a(BG, 0.8));
                draw_rectangle(p.x - w / 2.0, p.y - h / 2.0 - 16.0, w * 0.97, 5.0, CORAL);
            }
            EKind::DeadAir => {
                let r = e.r;
                disc(p.x, p.y, r * 1.9, Color::new(0.0, 0.0, 0.0, 0.35));
                disc(p.x, p.y, r * 1.35, Color::new(0.0, 0.0, 0.0, 0.5));
                disc(p.x, p.y, r, Color::new(0.02, 0.016, 0.014, 1.0));
                draw_poly_lines(p.x, p.y, 64, r, 0.0, 2.0 + 3.0 * e.flash, col);
                for k in 0..12 {
                    let a = e.spin * 0.8 + k as f32 * std::f32::consts::TAU / 12.0;
                    let q0 = p + vec2(a.cos(), a.sin()) * (r + 10.0);
                    let q1 = p + vec2((a + 0.2).cos(), (a + 0.2).sin()) * (r + 10.0);
                    draw_line(q0.x, q0.y, q1.x, q1.y, 3.0, with_a(INK, 0.7));
                }
                let eye = 6.0 + 3.0 * (t * 3.0).sin();
                draw_circle(p.x, p.y, eye, with_a(INK, 0.85));
            }
        }
    }

    // ------------------------------------------------------------ HUD

    fn draw_hud(&self) {
        let s = &self.sim;
        let f = &self.fonts;
        let u = ui_scale();
        let sw = screen_width();
        let sh = screen_height();

        // XP bar
        let need = xp_need(s.level) as f32;
        draw_rectangle(0.0, 0.0, sw, 4.0 * u, with_a(INK, 0.08));
        draw_rectangle(0.0, 0.0, sw * (s.xp as f32 / need).min(1.0), 4.0 * u, AMBER);

        // clock
        text(&f.serif, &fmt_time(s.t), 26.0 * u, 62.0 * u, 50.0 * u, INK);
        let side = if s.t < BOSS2_AT { format!("{:.0} bpm  ·  level {}", s.bpm, s.level) } else { format!("{:.0} bpm  ·  level {}  ·  run-out groove", s.bpm, s.level) };
        text(&f.mono, &side, 28.0 * u, 86.0 * u, 13.0 * u, MUTED);

        // health and kills
        let p = &s.player;
        let bw = 200.0 * u;
        let rx = sw - 26.0 * u;
        text_r(&f.mono, &format!("{:.0} / {:.0}", p.hp.ceil(), p.max_hp), rx, 40.0 * u, 13.0 * u, MUTED);
        text(&f.mono, "Health", rx - bw, 40.0 * u, 13.0 * u, MUTED);
        draw_rectangle(rx - bw, 50.0 * u, bw, 8.0 * u, with_a(INK, 0.1));
        let frac = p.hp / p.max_hp;
        draw_rectangle(rx - bw, 50.0 * u, bw * frac, 8.0 * u, if frac < 0.35 { CORAL } else { MINT });
        text_r(&f.mono, &format!("{} noise cleared", thousands(s.kills)), rx, 80.0 * u, 13.0 * u, MUTED);

        // boss
        if let Some(b) = s.boss() {
            let w = 480.0 * u;
            let x = sw / 2.0 - w / 2.0;
            text_c(&f.serif_i, b.kind.boss_name(), sw / 2.0, 46.0 * u, 30.0 * u, INK);
            draw_rectangle(x, 58.0 * u, w, 7.0 * u, with_a(INK, 0.1));
            draw_rectangle(x, 58.0 * u, w * (b.hp / b.max_hp).max(0.0), 7.0 * u, CORAL);
        }

        // banner
        if let Some(b) = &s.banner {
            let a = (b.t / 0.35).min(1.0) * ((3.2 - b.t) / 0.6).clamp(0.0, 1.0);
            let y = sh * 0.3;
            text_c(&f.serif_i, &b.title, sw / 2.0, y, 68.0 * u, with_a(INK, a));
            para_c(&f.mono, &b.sub, sw / 2.0, y + 32.0 * u, 15.0 * u, with_a(MUTED, a));
        }

        // first-run hint
        if s.t < 9.0 && matches!(self.screen, Screen::Play) {
            let a = ((9.0 - s.t) / 1.5).min(1.0);
            let hint = if portrait() { "Drag anywhere to move. Your instruments fire by themselves." } else { "Move with WASD, arrows, or drag  ·  Your instruments fire by themselves  ·  Esc pauses  ·  M mutes" };
            para_c(&f.mono, hint, sw / 2.0, sh * 0.62, 13.0 * u, with_a(MUTED, a));
        }

        // touch stick
        if let Some(o) = self.joy {
            draw_poly_lines(o.x, o.y, 40, 46.0 * u, 0.0, 2.0, with_a(INK, 0.25));
            let m = mouse();
            let d = (m - o).clamp_length_max(46.0 * u);
            draw_circle(o.x + d.x, o.y + d.y, 14.0 * u, with_a(INK, 0.35));
        }

        // the sequencer
        if matches!(self.screen, Screen::Play) || matches!(self.screen, Screen::End) && s.end_t < 0.5 {
            let label_w = 76.0 * u;
            let cell = fit_cell(17.0 * u, label_w);
            let gap = cell * 0.17;
            let w = seq_width(cell, gap, label_w);
            let h = s.tracks.len() as f32 * (cell + gap);
            let x = sw / 2.0 - w / 2.0;
            let y = sh - h - 22.0 * u;
            draw_rectangle(x - 14.0 * u, y - 24.0 * u, w + 28.0 * u, h + 34.0 * u, with_a(BG, 0.78));
            draw_rectangle_lines(x - 14.0 * u, y - 24.0 * u, w + 28.0 * u, h + 34.0 * u, 1.0, with_a(INK, 0.08));
            self.draw_seq(x, y, cell, gap, label_w, None, None, true);
        }
    }

    /// Draws the drum machine. Returns nothing; geometry comes from `step_x`.
    #[allow(clippy::too_many_arguments)]
    fn draw_seq(&self, x: f32, y: f32, cell: f32, gap: f32, label_w: f32, focus: Option<Inst>, cursor: Option<usize>, live: bool) {
        let s = &self.sim;
        let f = &self.fonts;
        let rows = s.tracks.len();
        let h = rows as f32 * (cell + gap) - gap;
        // playhead
        if live {
            let px = step_x(x, s.step, cell, gap, label_w);
            draw_rectangle(px - gap / 2.0, y - gap, cell + gap, h + gap * 2.0, with_a(INK, 0.1));
        }
        // layer markers above each column
        for st in 0..STEPS {
            let n = s.layer_count(st) + if cursor == Some(st) { 1 } else { 0 };
            let cx = step_x(x, st, cell, gap, label_w) + cell / 2.0;
            let dots = n.saturating_sub(1).min(6);
            for d in 0..dots {
                let dx = (d as f32 - (dots as f32 - 1.0) / 2.0) * cell * 0.22;
                let col = if cursor == Some(st) && d == dots - 1 { focus.map(inst_color).unwrap_or(AMBER) } else { AMBER };
                draw_circle(cx + dx, y - cell * 0.42, cell * 0.08, col);
            }
        }
        for (ri, tr) in s.tracks.iter().enumerate() {
            let ry = y + ri as f32 * (cell + gap);
            let col = inst_color(tr.inst);
            let flash = s.track_flash[tr.inst.idx()];
            let is_focus = focus == Some(tr.inst);
            let label_col = if is_focus { col } else { mix(MUTED, col, flash) };
            let fs = (cell * 0.62).max(9.0);
            text(&f.mono, tr.inst.name(), x, ry + cell * 0.74, fs, label_col);
            // level pips
            for l in 0..tr.level {
                draw_circle(x + label_w - cell * 0.5 - l as f32 * cell * 0.24, ry + cell * 0.5, cell * 0.07, with_a(col, 0.8));
            }
            if is_focus {
                draw_rectangle(x - 6.0, ry - gap / 2.0, 3.0, cell + gap, col);
            }
            for st in 0..STEPS {
                let cx = step_x(x, st, cell, gap, label_w);
                let on = tr.steps[st];
                let playing = live && st == s.step && on;
                if on {
                    let c = if playing { mix(col, WHITE, 0.35) } else { with_a(col, 0.88) };
                    draw_rectangle(cx, ry, cell, cell, c);
                } else {
                    let a = if st % 4 == 0 { 0.11 } else { 0.06 };
                    draw_rectangle(cx, ry, cell, cell, with_a(INK, a));
                }
                if is_focus && cursor == Some(st) && !on {
                    let pulse = 0.5 + 0.5 * (self.real_t * 8.0).sin();
                    draw_rectangle(cx, ry, cell, cell, with_a(col, 0.3 + 0.3 * pulse));
                    draw_rectangle_lines(cx, ry, cell, cell, 2.0, col);
                }
            }
        }
    }

    fn dim(&self, a: f32) {
        draw_rectangle(0.0, 0.0, screen_width(), screen_height(), Color::new(0.04, 0.03, 0.025, a));
    }

    fn draw_levelup(&self, cards: &[Card], t: f32) {
        let f = &self.fonts;
        let u = ui_scale();
        let sw = screen_width();
        let a = (t / 0.2).min(1.0);
        self.dim(0.84 * a);
        let rects = Self::card_rects(cards.len());
        let top = rects[0].y;
        text_c(&f.serif_i, &format!("Level {}", self.sim.level), sw / 2.0, top - 54.0 * u, 58.0 * u, with_a(INK, a));
        let pick = if portrait() { "Tap a sound." } else { "Pick a sound. Click, or press 1, 2 or 3." };
        text_c(&f.mono, pick, sw / 2.0, top - 24.0 * u, 14.0 * u, with_a(MUTED, a));
        let m = mouse();
        for (i, (card, r)) in cards.iter().zip(rects.iter()).enumerate() {
            let hover = r.contains(m);
            let lift = if hover { 6.0 * u } else { 0.0 };
            let ry = r.y - lift + (1.0 - a) * 30.0 * u * (i as f32 + 1.0);
            let (col, kicker, title, body) = self.card_text(*card);
            draw_rectangle(r.x, ry, r.w, r.h, Color::new(0.11, 0.094, 0.082, 0.97 * a));
            draw_rectangle(r.x, ry, r.w, 4.0 * u, with_a(col, a));
            if hover {
                draw_rectangle_lines(r.x, ry, r.w, r.h, 2.0, with_a(col, a));
            } else {
                draw_rectangle_lines(r.x, ry, r.w, r.h, 1.0, with_a(INK, 0.1 * a));
            }
            let pad = 20.0 * u;
            text(&f.mono, &kicker, r.x + pad, ry + 34.0 * u, 12.5 * u, with_a(col, a));
            text(&f.serif, &title, r.x + pad, ry + 76.0 * u, 38.0 * u, with_a(INK, a));
            let lines = wrap(&f.mono, &body, 13.0 * u, r.w - pad * 2.0);
            for (k, l) in lines.iter().enumerate() {
                text(&f.mono, l, r.x + pad, ry + 108.0 * u + k as f32 * 19.0 * u, 13.0 * u, with_a(INK, 0.78 * a));
            }
            text_r(&f.mono_b, &format!("{}", i + 1), r.x + r.w - pad, ry + r.h - 18.0 * u, 14.0 * u, with_a(MUTED, a));
        }
        // the current beat, for planning
        let label_w = 70.0 * u;
        let cell = fit_cell(15.0 * u, label_w);
        let gap = cell * 0.2;
        let w = seq_width(cell, gap, label_w);
        let last = rects[rects.len() - 1];
        let y = last.y + last.h + 56.0 * u;
        text(&f.mono, "Your beat", sw / 2.0 - w / 2.0, y - 22.0 * u, 12.0 * u, with_a(MUTED, a));
        let focus = match cards.iter().zip(rects.iter()).find(|(_, r)| r.contains(m)).map(|(c, _)| *c) {
            Some(Card::Step(i)) | Some(Card::Level(i)) => Some(i),
            _ => None,
        };
        self.draw_seq(sw / 2.0 - w / 2.0, y, cell, gap, label_w, focus, None, false);
    }

    fn card_text(&self, card: Card) -> (Color, String, String, String) {
        match card {
            Card::New(i) => (inst_color(i), "New instrument".into(), i.name().into(), format!("{} You place its first {} steps.", i.blurb(), i.first_steps())),
            Card::Step(i) => {
                let n = i.steps_per_card();
                let have = self.sim.track(i).map(|t| t.count()).unwrap_or(0);
                (
                    inst_color(i),
                    if n == 1 { "One more step".into() } else { format!("{n} more steps") },
                    i.name().into(),
                    format!("It fires {} times a bar now, {} after this. You choose where in the loop.", have, have + n),
                )
            }
            Card::Level(i) => {
                let l = self.sim.track(i).map(|t| t.level).unwrap_or(1);
                let what = match i {
                    Inst::Kick => "Wider, harder shockwave.",
                    Inst::Snare => "One more shard, harder hits.",
                    Inst::Hat => "Harder needles; an extra needle at levels 3 and 5.",
                    Inst::Clap => "One more strike, harder hits.",
                    Inst::Bass => "Harder discs; an extra disc at levels 2 and 4.",
                    Inst::Stab => "Harder notes; an extra note at levels 3 and 5.",
                    Inst::Scratch => "Longer reach, harder cut.",
                };
                (inst_color(i), format!("Level {} to {}", l, l + 1), i.name().into(), what.into())
            }
            Card::Mix(p) => {
                let l = self.sim.passives[p as usize];
                (passive_color(p), format!("Mixer  ·  {} of {}", l + 1, PASSIVE_MAX), p.name().into(), p.blurb().into())
            }
            Card::Coffee => (MINT, "Break".into(), "Coffee".into(), "Heal 40. Nothing left to add; the beat is finished.".into()),
        }
    }

    fn draw_edit(&self, inst: Inst, left: usize, cursor: usize, t: f32) {
        let f = &self.fonts;
        let u = ui_scale();
        let sw = screen_width();
        let a = (t / 0.2).min(1.0);
        self.dim(0.88);
        let (x, y, cell, gap, label_w) = self.edit_geom();
        let col = inst_color(inst);
        let title = if left == 1 { format!("Place a {} step", inst.name()) } else { format!("Place {} {} steps", left, inst.name()) };
        text_c(&f.serif_i, &title, sw / 2.0, y - 112.0 * u, 52.0 * u, with_a(INK, a));
        let n = self.sim.layer_count(cursor) + 1;
        let bonus = if n > 1 { format!("Step {} would stack {} sounds: each hits {:.0}% harder.", cursor + 1, n, (Sim::layer_mult(n) - 1.0) * 100.0) } else { format!("Step {} would play alone. Stack sounds on one step to hit harder.", cursor + 1) };
        para_c(&f.mono, &bonus, sw / 2.0, y - 66.0 * u, 14.0 * u, with_a(col, a));
        // beat numbers
        for st in 0..STEPS {
            if st % 4 == 0 {
                let cx = step_x(x, st, cell, gap, label_w);
                text(&f.mono, &format!("{}", st / 4 + 1), cx, y + self.sim.tracks.len() as f32 * (cell + gap) + 22.0 * u, 12.0 * u, MUTED);
            }
        }
        self.draw_seq(x, y, cell, gap, label_w, Some(inst), Some(cursor), false);
        let hint = if portrait() { "Tap a column." } else { "Click a column, or use the arrow keys and Enter.  A places it where a producer would." };
        para_c(&f.mono, hint, sw / 2.0, y + self.sim.tracks.len() as f32 * (cell + gap) + 60.0 * u, 13.0 * u, with_a(MUTED, a));
    }

    fn draw_paused(&self) {
        let f = &self.fonts;
        let u = ui_scale();
        let sw = screen_width();
        let sh = screen_height();
        self.dim(0.88);
        text_c(&f.serif_i, "Paused", sw / 2.0, sh * 0.36, 72.0 * u, INK);
        let mute = if self.audio.muted { "M unmutes" } else { "M mutes" };
        para_c(&f.mono, &format!("Esc or click to resume  ·  {mute}  ·  Q quits to the title"), sw / 2.0, sh * 0.36 + 40.0 * u, 14.0 * u, MUTED);
        let label_w = 90.0 * u;
        let cell = fit_cell(22.0 * u, label_w);
        let gap = cell * 0.18;
        let w = seq_width(cell, gap, label_w);
        self.draw_seq(sw / 2.0 - w / 2.0, sh * 0.36 + 90.0 * u, cell, gap, label_w, None, None, false);
    }

    fn draw_end(&self) {
        let s = &self.sim;
        let f = &self.fonts;
        let u = ui_scale();
        let sw = screen_width();
        let sh = screen_height();
        let a = (s.end_t / 0.8).min(1.0);
        self.dim(0.9 * a);
        let (title, sub) = if s.won { ("Side A, complete.", "Dead Air is silenced. Flip the record and go again.") } else { ("The record skipped.", "The noise got to the needle.") };
        let y = sh * 0.3;
        text_c(&f.serif_i, title, sw / 2.0, y, 76.0 * u, with_a(INK, a));
        let y2 = para_c(&f.mono, sub, sw / 2.0, y + 38.0 * u, 15.0 * u, with_a(MUTED, a));
        let stats = format!(
            "{} on the clock  ·  level {}  ·  {} noise cleared  ·  {} sounds stacked at most",
            fmt_time(s.t),
            s.level,
            thousands(s.kills),
            s.peak_layer
        );
        let mut y3 = para_c(&f.mono, &stats, sw / 2.0, y2 + 18.0 * u, 14.0 * u, with_a(AMBER, a));
        if self.best > s.t + 0.5 && !s.won {
            y3 = para_c(&f.mono, &format!("Best this session: {}", fmt_time(self.best)), sw / 2.0, y3, 13.0 * u, with_a(MUTED, a));
        }
        let label_w = 90.0 * u;
        let cell = fit_cell(22.0 * u, label_w);
        let gap = cell * 0.18;
        let w = seq_width(cell, gap, label_w);
        let by = y3 + 50.0 * u;
        text(&f.mono, "The beat you built", sw / 2.0 - w / 2.0, by - 26.0 * u, 12.0 * u, with_a(MUTED, a));
        self.draw_seq(sw / 2.0 - w / 2.0, by, cell, gap, label_w, None, None, false);
        if s.end_t > 1.2 {
            let p = 0.6 + 0.4 * (self.real_t * 3.0).sin();
            let h = s.tracks.len() as f32 * (cell + gap);
            para_c(&f.mono_b, "Click or press Space to drop the needle again", sw / 2.0, by + h + 56.0 * u, 15.0 * u, with_a(INK, p * a));
        }
    }

    fn draw_title(&self) {
        let f = &self.fonts;
        let u = ui_scale();
        let sw = screen_width();
        let sh = screen_height();
        let narrow = sw < sh * 1.1;
        // the record, spinning, off to the right
        let scale = if narrow { sh * 0.42 / RECORD_R } else { sh * 0.62 / RECORD_R };
        let c = if narrow { vec2(sw * 0.5, sh * 0.98) } else { vec2(sw * 0.78, sh * 0.52) };
        let beat = (self.real_t * 90.0 / 60.0).fract();
        let pulse = (1.0 - beat).powf(3.0);
        disc(c.x, c.y, RECORD_R * scale * 1.04, with_a(AMBER, 0.03 + 0.02 * pulse));
        self.draw_record_at(c, scale, self.real_t * 0.5, pulse);

        let x = if narrow { 28.0 * u } else { sw * 0.07 };
        let mut y = if narrow { sh * 0.16 } else { sh * 0.3 };
        text(&f.mono, "A Rust game by Myles Parslow", x, y, 14.0 * u, MUTED);
        y += 112.0 * u;
        text(&f.serif_i, "Sidechain", x - 6.0 * u, y, 132.0 * u, INK);
        y += 50.0 * u;
        text(&f.serif, "Build the beat. The beat builds you.", x, y, 32.0 * u, AMBER);
        y += 46.0 * u;
        let maxw = if narrow { sw - 2.0 * x } else { (sw * 0.5).min(560.0 * u) };
        let body = "Every weapon is an instrument on a 16-step drum machine, and it only fires on its steps. Each level, add a sound or a step. Stack sounds on the same step and they hit harder. Survive six minutes of noise, then silence Dead Air.";
        for l in wrap(&f.mono, body, 14.5 * u, maxw) {
            text(&f.mono, &l, x, y, 14.5 * u, with_a(INK, 0.8));
            y += 23.0 * u;
        }
        y += 22.0 * u;
        // a little demo pattern: boom-bap
        let pattern: [(&str, Inst, [usize; 4]); 3] = [
            ("Kick", Inst::Kick, [0, 8, 10, 99]),
            ("Snare", Inst::Snare, [4, 12, 99, 99]),
            ("Hi-hat", Inst::Hat, [2, 6, 10, 14]),
        ];
        let cell = 15.0 * u;
        let gap = 3.0 * u;
        let label_w = 64.0 * u;
        let cur = ((self.real_t * 90.0 / 15.0) as usize) % STEPS;
        let px = step_x(x, cur, cell, gap, label_w);
        draw_rectangle(px - gap / 2.0, y - gap, cell + gap, 3.0 * (cell + gap) + gap, with_a(INK, 0.1));
        for (ri, (name, inst, steps)) in pattern.iter().enumerate() {
            let ry = y + ri as f32 * (cell + gap);
            let col = inst_color(*inst);
            let hit = steps.contains(&cur);
            text(&f.mono, name, x, ry + cell * 0.74, cell * 0.62, if hit { col } else { MUTED });
            for st in 0..STEPS {
                let cx = step_x(x, st, cell, gap, label_w);
                if steps.contains(&st) {
                    draw_rectangle(cx, ry, cell, cell, if st == cur { mix(col, WHITE, 0.35) } else { with_a(col, 0.88) });
                } else {
                    draw_rectangle(cx, ry, cell, cell, with_a(INK, if st % 4 == 0 { 0.11 } else { 0.06 }));
                }
            }
        }
        y += 3.0 * (cell + gap) + 48.0 * u;
        let p = 0.65 + 0.35 * (self.real_t * 3.0).sin();
        text(&f.mono_b, "Click or press Space to drop the needle", x, y, 16.0 * u, with_a(INK, p));
        y += 28.0 * u;
        text(&f.mono, "Move with WASD, arrows, or drag  ·  Esc pauses  ·  M mutes", x, y, 13.0 * u, MUTED);
    }
}

fn step_x(x: f32, st: usize, cell: f32, gap: f32, label_w: f32) -> f32 {
    x + label_w + st as f32 * (cell + gap) + (st / 4) as f32 * gap * 2.0
}
fn seq_width(cell: f32, gap: f32, label_w: f32) -> f32 {
    label_w + STEPS as f32 * (cell + gap) - gap + 3.0 * gap * 2.0
}

use quad_rand as qr;

#[macroquad::main(conf)]
async fn main() {
    let load = |b: &[u8]| {
        let f = load_ttf_font_from_bytes(b).expect("font");
        f
    };
    let fonts = Fonts {
        serif_i: load(include_bytes!("../assets/InstrumentSerif-Italic.ttf")),
        serif: load(include_bytes!("../assets/InstrumentSerif-Regular.ttf")),
        mono: load(include_bytes!("../assets/SpaceMono-Regular.ttf")),
        mono_b: load(include_bytes!("../assets/SpaceMono-Bold.ttf")),
    };
    // one frame of "loading" while the synthesizer renders every sound
    clear_background(BG);
    let u = ui_scale();
    text_c(&fonts.serif_i, "Sidechain", screen_width() / 2.0, screen_height() / 2.0, 72.0 * u, INK);
    text_c(&fonts.mono, "Pressing the record", screen_width() / 2.0, screen_height() / 2.0 + 36.0 * u, 14.0 * u, MUTED);
    next_frame().await;
    let audio = Audio::new().await;
    let mut app = App::new(fonts, audio);
    loop {
        app.update();
        app.draw();
        next_frame().await;
    }
}
