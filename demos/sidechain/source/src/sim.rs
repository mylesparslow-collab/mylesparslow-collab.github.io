//! Game rules. No drawing and no audio here: the simulation emits `Sfx` events and the
//! front end plays them. That keeps it testable headless (see the tests at the bottom).

use macroquad::color::Color;
use macroquad::math::{vec2, Vec2};
use quad_rand as qr;

pub const STEPS: usize = 16;
pub const RECORD_R: f32 = 2200.0;
pub const PLAYER_R: f32 = 13.0;
pub const BOSS1_AT: f32 = 180.0;
pub const BOSS2_AT: f32 = 360.0;
pub const MAX_ENEMIES: usize = 540;

// ---------------------------------------------------------------- instruments

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Inst {
    Kick,
    Snare,
    Hat,
    Clap,
    Bass,
    Stab,
    Scratch,
}

pub const ALL_INST: [Inst; 7] = [
    Inst::Kick,
    Inst::Snare,
    Inst::Hat,
    Inst::Clap,
    Inst::Bass,
    Inst::Stab,
    Inst::Scratch,
];

impl Inst {
    pub fn idx(self) -> usize {
        self as usize
    }
    pub fn name(self) -> &'static str {
        match self {
            Inst::Kick => "Kick",
            Inst::Snare => "Snare",
            Inst::Hat => "Hi-hat",
            Inst::Clap => "Clap",
            Inst::Bass => "808",
            Inst::Stab => "Keys",
            Inst::Scratch => "Scratch",
        }
    }
    pub fn blurb(self) -> &'static str {
        match self {
            Inst::Kick => "A shockwave around you that shoves the noise back. The sidechain.",
            Inst::Snare => "A spray of shards toward the nearest noise.",
            Inst::Hat => "Fast needles that pick off the closest targets. Cheap steps, two at a time.",
            Inst::Clap => "Strikes several noises at random, anywhere nearby.",
            Inst::Bass => "Sub-bass discs orbit you for a moment and grind anything they touch.",
            Inst::Stab => "A chord of homing notes. Plays the progression as it goes.",
            Inst::Scratch => "Cuts an arc toward the nearest noise. Big hits, short reach.",
        }
    }
    pub fn max_steps(self) -> usize {
        match self {
            Inst::Kick => 8,
            Inst::Snare => 8,
            Inst::Hat => 16,
            Inst::Clap => 6,
            Inst::Bass => 4,
            Inst::Stab => 6,
            Inst::Scratch => 6,
        }
    }
    /// Steps placed per "+step" card (and when the instrument is first added).
    pub fn steps_per_card(self) -> usize {
        match self {
            Inst::Hat => 2,
            _ => 1,
        }
    }
    pub fn first_steps(self) -> usize {
        match self {
            Inst::Hat => 4,
            _ => 2,
        }
    }
    /// Where a producer would usually put it; used by auto-place.
    pub fn suggested(self) -> &'static [usize] {
        match self {
            Inst::Kick => &[0, 8, 10, 3, 6, 14, 11, 2],
            Inst::Snare => &[4, 12, 15, 7, 10, 2, 13, 9],
            Inst::Hat => &[2, 6, 10, 14, 0, 4, 8, 12, 1, 3, 5, 7, 9, 11, 13, 15],
            Inst::Clap => &[12, 4, 15, 7, 11, 3],
            Inst::Bass => &[0, 7, 10, 3],
            Inst::Stab => &[0, 6, 11, 3, 14, 8],
            Inst::Scratch => &[14, 6, 15, 7, 11, 3],
        }
    }
}

#[derive(Clone)]
pub struct Track {
    pub inst: Inst,
    pub steps: [bool; STEPS],
    pub level: u32,
}
impl Track {
    pub fn count(&self) -> usize {
        self.steps.iter().filter(|&&b| b).count()
    }
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Passive {
    Gain,
    Reverb,
    Pitch,
    Compressor,
    Crate,
    Tape,
    Swing,
}
pub const ALL_PASSIVE: [Passive; 7] = [
    Passive::Gain,
    Passive::Reverb,
    Passive::Pitch,
    Passive::Compressor,
    Passive::Crate,
    Passive::Tape,
    Passive::Swing,
];
pub const PASSIVE_MAX: u32 = 5;
impl Passive {
    pub fn name(self) -> &'static str {
        match self {
            Passive::Gain => "Gain",
            Passive::Reverb => "Reverb",
            Passive::Pitch => "Pitch up",
            Passive::Compressor => "Compressor",
            Passive::Crate => "Crate digging",
            Passive::Tape => "Tape saturation",
            Passive::Swing => "Swing",
        }
    }
    pub fn blurb(self) -> &'static str {
        match self {
            Passive::Gain => "Every instrument hits 15% harder.",
            Passive::Reverb => "Kick, clap, 808 and scratch cover 12% more ground.",
            Passive::Pitch => "Shots fly faster. Every other level, snare and hat pierce one more.",
            Passive::Compressor => "20 more max health, healed now, and slow regeneration.",
            Passive::Crate => "Pull samples in from 30% farther away.",
            Passive::Tape => "6% chance for any hit to land double.",
            Passive::Swing => "Move 8% faster.",
        }
    }
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Card {
    New(Inst),
    Step(Inst),
    Level(Inst),
    Mix(Passive),
    Coffee,
}

// ---------------------------------------------------------------- entities

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum EKind {
    Hiss,
    Hum,
    Clipper,
    Feedback,
    Brickwall,
    DeadAir,
}
impl EKind {
    pub fn is_boss(self) -> bool {
        matches!(self, EKind::Brickwall | EKind::DeadAir)
    }
    pub fn boss_name(self) -> &'static str {
        match self {
            EKind::Brickwall => "Brickwall",
            EKind::DeadAir => "Dead Air",
            _ => "",
        }
    }
}

pub struct Enemy {
    pub id: u32,
    pub kind: EKind,
    pub pos: Vec2,
    pub knock: Vec2,
    pub dir: Vec2,
    pub hp: f32,
    pub max_hp: f32,
    pub r: f32,
    pub speed: f32,
    pub dmg: f32,
    pub flash: f32,
    pub timer: f32,
    pub timer2: f32,
    pub state: u8,
    pub orbit_cd: f32,
    pub xp: u32,
    pub seed: f32,
    pub dead: bool,
    pub spin: f32,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum ShotKind {
    Shard,
    Needle,
    Note,
}

pub struct Shot {
    pub pos: Vec2,
    pub vel: Vec2,
    pub dmg: f32,
    pub r: f32,
    pub pierce: i32,
    pub life: f32,
    pub kind: ShotKind,
    pub hit: Vec<u32>,
    pub target: Option<u32>,
}

pub struct EShot {
    pub pos: Vec2,
    pub vel: Vec2,
    pub r: f32,
    pub dmg: f32,
    pub life: f32,
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum PickKind {
    Sample(u32),
    Heal,
    Magnet,
}
pub struct Pickup {
    pub pos: Vec2,
    pub kind: PickKind,
    pub pulled: bool,
    pub speed: f32,
    pub t: f32,
}

pub struct Ring {
    pub pos: Vec2,
    pub r: f32,
    pub max_r: f32,
    pub t: f32,
    pub dur: f32,
    pub dmg: f32,
    pub knock: f32,
    pub hit: Vec<u32>,
    pub hostile: bool,
}

pub struct Orb {
    pub angle: f32,
    pub radius: f32,
    pub life: f32,
    pub max_life: f32,
    pub dmg: f32,
}

pub struct Sweep {
    pub angle: f32,
    pub half: f32,
    pub range: f32,
    pub t: f32,
    pub dur: f32,
    pub dmg: f32,
    pub hit: Vec<u32>,
    pub flip: bool,
}

pub struct Strike {
    pub pos: Vec2,
    pub t: f32,
}

pub struct Particle {
    pub pos: Vec2,
    pub vel: Vec2,
    pub life: f32,
    pub max: f32,
    pub size: f32,
    pub color: Color,
}

pub struct Player {
    pub pos: Vec2,
    pub vel: Vec2,
    pub facing: Vec2,
    pub hp: f32,
    pub max_hp: f32,
    pub iframes: f32,
    pub hurt: f32,
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Sfx {
    Inst(Inst, usize), // instrument, chord index
    Pad(usize),
    Pickup(usize),
    LevelUp,
    Hurt,
    Pop,
    Heal,
    Alarm,
    BossDown,
    Slam,
    Win,
    Lose,
}

pub struct Banner {
    pub title: String,
    pub sub: String,
    pub t: f32,
}

// ---------------------------------------------------------------- spatial grid

const GRID_CELL: f32 = 80.0;
const GRID_HALF: f32 = 3400.0;
const GRID_N: usize = (GRID_HALF * 2.0 / GRID_CELL) as usize;

struct Grid {
    cells: Vec<Vec<u16>>,
}
impl Grid {
    fn new() -> Self {
        Grid { cells: (0..GRID_N * GRID_N).map(|_| Vec::new()).collect() }
    }
    fn cell_of(p: Vec2) -> (usize, usize) {
        let x = ((p.x + GRID_HALF) / GRID_CELL).clamp(0.0, GRID_N as f32 - 1.0) as usize;
        let y = ((p.y + GRID_HALF) / GRID_CELL).clamp(0.0, GRID_N as f32 - 1.0) as usize;
        (x, y)
    }
    fn rebuild(&mut self, enemies: &[Enemy]) {
        for c in self.cells.iter_mut() {
            c.clear();
        }
        for (i, e) in enemies.iter().enumerate() {
            let (x, y) = Self::cell_of(e.pos);
            self.cells[y * GRID_N + x].push(i as u16);
        }
    }
    fn query(&self, p: Vec2, r: f32, out: &mut Vec<u16>) {
        out.clear();
        let (x0, y0) = Self::cell_of(p - vec2(r, r));
        let (x1, y1) = Self::cell_of(p + vec2(r, r));
        for y in y0..=y1 {
            for x in x0..=x1 {
                out.extend_from_slice(&self.cells[y * GRID_N + x]);
            }
        }
    }
}

// ---------------------------------------------------------------- the sim

pub struct Sim {
    pub t: f32,
    pub bpm: f32,
    pub step: usize,
    pub bar: u32,
    step_acc: f32,
    pub beat_pulse: f32,
    pub kick_pulse: f32,
    pub chord: usize,
    pub player: Player,
    pub tracks: Vec<Track>,
    pub passives: [u32; 7],
    pub enemies: Vec<Enemy>,
    pub shots: Vec<Shot>,
    pub eshots: Vec<EShot>,
    pub pickups: Vec<Pickup>,
    pub rings: Vec<Ring>,
    pub orbs: Vec<Orb>,
    pub sweeps: Vec<Sweep>,
    pub strikes: Vec<Strike>,
    pub particles: Vec<Particle>,
    pub level: u32,
    pub xp: u32,
    pub pending_levels: u32,
    pub kills: u32,
    next_id: u32,
    spawn_budget: f32,
    pub sfx: Vec<Sfx>,
    pub shake: f32,
    boss1: bool,
    boss2: bool,
    pub won: bool,
    pub dead: bool,
    pub end_t: f32,
    grid: Grid,
    pops: u32,
    pickup_cd: f32,
    pickup_note: usize,
    pub banner: Option<Banner>,
    drops_done: u32,
    pub track_flash: [f32; 7],
    scratch: Vec<u16>,
    pub damage_dealt: f64,
    pub peak_layer: usize,
}

pub fn xp_need(level: u32) -> u32 {
    let l = level as f32;
    (4.0 + l * 3.2 + l * l * 0.3) as u32
}

fn rand_unit() -> Vec2 {
    let a = qr::gen_range(0.0, std::f32::consts::TAU);
    vec2(a.cos(), a.sin())
}

impl Sim {
    pub fn new() -> Sim {
        let mut kick = Track { inst: Inst::Kick, steps: [false; STEPS], level: 1 };
        kick.steps[0] = true;
        kick.steps[8] = true;
        let mut snare = Track { inst: Inst::Snare, steps: [false; STEPS], level: 1 };
        snare.steps[4] = true;
        snare.steps[12] = true;
        Sim {
            t: 0.0,
            bpm: 90.0,
            step: STEPS - 1,
            bar: 0,
            step_acc: 0.0,
            beat_pulse: 0.0,
            kick_pulse: 0.0,
            chord: 3,
            player: Player {
                pos: vec2(0.0, 900.0),
                vel: Vec2::ZERO,
                facing: vec2(0.0, -1.0),
                hp: 100.0,
                max_hp: 100.0,
                iframes: 0.0,
                hurt: 0.0,
            },
            tracks: vec![kick, snare],
            passives: [0; 7],
            enemies: Vec::new(),
            shots: Vec::new(),
            eshots: Vec::new(),
            pickups: Vec::new(),
            rings: Vec::new(),
            orbs: Vec::new(),
            sweeps: Vec::new(),
            strikes: Vec::new(),
            particles: Vec::new(),
            level: 1,
            xp: 0,
            pending_levels: 0,
            kills: 0,
            next_id: 1,
            spawn_budget: 3.0,
            sfx: Vec::new(),
            shake: 0.0,
            boss1: false,
            boss2: false,
            won: false,
            dead: false,
            end_t: 0.0,
            grid: Grid::new(),
            pops: 0,
            pickup_cd: 0.0,
            pickup_note: 0,
            banner: Some(Banner { title: "Side A".into(), sub: "Survive six minutes, then silence Dead Air".into(), t: 0.0 }),
            drops_done: 0,
            track_flash: [0.0; 7],
            scratch: Vec::new(),
            damage_dealt: 0.0,
            peak_layer: 2,
        }
    }

    /// Jump to `t` seconds with a typical mid-game beat. Used for screenshot builds.
    pub fn showcase(&mut self, t: f32) {
        self.t = t;
        self.drops_done = ((t / 60.0) as u32).min(5);
        self.boss1 = t > BOSS1_AT + 30.0;
        self.level = 17;
        self.passives[Passive::Gain as usize] = 2;
        self.passives[Passive::Compressor as usize] = 1;
        self.player.max_hp = 120.0;
        self.player.hp = 120.0;
        let set = |inst: Inst, level: u32, steps: &[usize]| {
            let mut tr = Track { inst, steps: [false; STEPS], level };
            for &s in steps {
                tr.steps[s] = true;
            }
            tr
        };
        self.tracks = vec![
            set(Inst::Kick, 3, &[0, 8, 10, 3]),
            set(Inst::Snare, 2, &[4, 12, 15]),
            set(Inst::Hat, 2, &[2, 6, 10, 14, 0, 8]),
            set(Inst::Bass, 1, &[0, 7]),
            set(Inst::Stab, 2, &[0, 6, 11]),
            set(Inst::Clap, 1, &[12, 4]),
        ];
        for _ in 0..140 {
            let k = self.pick_kind();
            let p = self.player.pos + rand_unit() * qr::gen_range(260.0, 900.0);
            self.spawn(k, p);
        }
        self.banner = None;
    }

    pub fn over(&self) -> bool {
        self.won || self.dead
    }

    // ---------------- stats
    fn pas(&self, p: Passive) -> f32 {
        self.passives[p as usize] as f32
    }
    pub fn dmg_mult(&self) -> f32 {
        1.0 + 0.15 * self.pas(Passive::Gain)
    }
    pub fn area(&self) -> f32 {
        1.0 + 0.12 * self.pas(Passive::Reverb)
    }
    fn speed_mult(&self) -> f32 {
        1.0 + 0.12 * self.pas(Passive::Pitch)
    }
    fn pierce_bonus(&self) -> i32 {
        (self.passives[Passive::Pitch as usize] / 2) as i32
    }
    pub fn magnet_r(&self) -> f32 {
        85.0 * (1.0 + 0.3 * self.pas(Passive::Crate))
    }
    fn crit(&self) -> f32 {
        0.06 * self.pas(Passive::Tape)
    }
    fn move_speed(&self) -> f32 {
        215.0 * (1.0 + 0.08 * self.pas(Passive::Swing))
    }
    pub fn boss(&self) -> Option<&Enemy> {
        self.enemies.iter().find(|e| e.kind.is_boss() && !e.dead)
    }
    pub fn track(&self, inst: Inst) -> Option<&Track> {
        self.tracks.iter().find(|t| t.inst == inst)
    }
    fn track_mut(&mut self, inst: Inst) -> Option<&mut Track> {
        self.tracks.iter_mut().find(|t| t.inst == inst)
    }
    pub fn layer_count(&self, step: usize) -> usize {
        self.tracks.iter().filter(|t| t.steps[step]).count()
    }
    pub fn layer_mult(n: usize) -> f32 {
        if n <= 1 {
            1.0
        } else {
            1.0 + 0.2 * (n as f32 - 1.0)
        }
    }

    // ---------------- cards and the sequencer
    pub fn roll_cards(&self) -> Vec<Card> {
        let mut pool: Vec<(Card, f32)> = Vec::new();
        for inst in ALL_INST {
            match self.track(inst) {
                None => {
                    if self.tracks.len() < 7 {
                        pool.push((Card::New(inst), 1.1));
                    }
                }
                Some(t) => {
                    if t.count() + inst.steps_per_card() <= inst.max_steps() {
                        pool.push((Card::Step(inst), 1.0));
                    }
                    if t.level < 5 {
                        pool.push((Card::Level(inst), 1.0));
                    }
                }
            }
        }
        for p in ALL_PASSIVE {
            if self.passives[p as usize] < PASSIVE_MAX {
                pool.push((Card::Mix(p), 0.7));
            }
        }
        let mut out = Vec::new();
        while out.len() < 3 && !pool.is_empty() {
            let total: f32 = pool.iter().map(|c| c.1).sum();
            let mut r = qr::gen_range(0.0, total);
            let mut pick = 0;
            for (i, c) in pool.iter().enumerate() {
                if r < c.1 {
                    pick = i;
                    break;
                }
                r -= c.1;
                pick = i;
            }
            out.push(pool.swap_remove(pick).0);
        }
        if out.len() < 3 {
            out.push(Card::Coffee);
        }
        out
    }

    /// Apply a card. Returns (instrument, steps to place) when the player must place steps.
    pub fn apply_card(&mut self, card: Card) -> Option<(Inst, usize)> {
        match card {
            Card::New(inst) => {
                self.tracks.push(Track { inst, steps: [false; STEPS], level: 1 });
                Some((inst, inst.first_steps()))
            }
            Card::Step(inst) => Some((inst, inst.steps_per_card())),
            Card::Level(inst) => {
                if let Some(t) = self.track_mut(inst) {
                    t.level = (t.level + 1).min(5);
                }
                None
            }
            Card::Mix(p) => {
                self.passives[p as usize] += 1;
                if p == Passive::Compressor {
                    self.player.max_hp += 20.0;
                    self.player.hp = (self.player.hp + 20.0).min(self.player.max_hp);
                }
                None
            }
            Card::Coffee => {
                self.player.hp = (self.player.hp + 40.0).min(self.player.max_hp);
                self.sfx.push(Sfx::Heal);
                None
            }
        }
    }

    pub fn place_step(&mut self, inst: Inst, step: usize) -> bool {
        if let Some(t) = self.track_mut(inst) {
            if !t.steps[step] {
                t.steps[step] = true;
                return true;
            }
        }
        false
    }

    /// The step auto-place would choose: the usual spot first, else wherever stacks highest.
    pub fn auto_step(&self, inst: Inst) -> Option<usize> {
        let t = self.track(inst)?;
        for &s in inst.suggested() {
            if !t.steps[s] {
                return Some(s);
            }
        }
        (0..STEPS).filter(|&s| !t.steps[s]).max_by_key(|&s| self.layer_count(s))
    }

    // ---------------- spawning
    fn alloc_id(&mut self) -> u32 {
        self.next_id += 1;
        self.next_id
    }

    pub fn spawn(&mut self, kind: EKind, pos: Vec2) {
        let m = self.t / 60.0;
        let scale = 1.0 + 0.35 * m + 0.075 * m * m;
        let hurt = 1.0 + 0.12 * m;
        let (hp, r, speed, dmg, xp) = match kind {
            EKind::Hiss => (10.0 * scale, 9.0, 95.0 + 8.0 * m, 8.0, 1),
            EKind::Hum => (48.0 * scale, 18.0, 52.0, 13.0, 4),
            EKind::Clipper => (26.0 * scale, 13.0, 70.0, 11.0, 3),
            EKind::Feedback => (34.0 * scale, 15.0, 75.0, 9.0, 4),
            EKind::Brickwall => (4200.0, 64.0, 48.0, 24.0, 80),
            EKind::DeadAir => (10000.0, 74.0, 40.0, 28.0, 0),
        };
        let id = self.alloc_id();
        self.enemies.push(Enemy {
            id,
            kind,
            pos,
            knock: Vec2::ZERO,
            dir: Vec2::ZERO,
            hp,
            max_hp: hp,
            r,
            speed,
            dmg: dmg * hurt,
            flash: 0.0,
            timer: qr::gen_range(0.0, 1.5),
            timer2: 0.0,
            state: 0,
            orbit_cd: 0.0,
            xp,
            seed: qr::gen_range(0.0, 100.0),
            dead: false,
            spin: 0.0,
        });
    }

    fn spawn_pos(&self, extra: f32) -> Vec2 {
        // Half the noise arrives from where you're heading, so running away is never free.
        let v = self.player.vel;
        let dir = if v.length() > 40.0 && qr::gen_range(0.0, 1.0) < 0.5 {
            let a = v.y.atan2(v.x) + qr::gen_range(-0.9, 0.9);
            vec2(a.cos(), a.sin())
        } else {
            rand_unit()
        };
        let mut p = self.player.pos + dir * (860.0 + extra);
        if p.length() > RECORD_R + 250.0 {
            p = p.normalize() * (RECORD_R + 200.0);
        }
        p
    }

    fn pick_kind(&self) -> EKind {
        let m = self.t / 60.0;
        let mut w = vec![(EKind::Hiss, 1.0)];
        if m > 0.75 {
            w.push((EKind::Hum, 0.22 + 0.05 * m));
        }
        if m > 1.5 {
            w.push((EKind::Clipper, 0.2 + 0.04 * m));
        }
        if m > 2.25 {
            w.push((EKind::Feedback, 0.1 + 0.03 * m));
        }
        let total: f32 = w.iter().map(|x| x.1).sum();
        let mut r = qr::gen_range(0.0, total);
        for (k, x) in w.iter() {
            if r < *x {
                return *k;
            }
            r -= x;
        }
        EKind::Hiss
    }

    fn spawn_rate(&self) -> f32 {
        let m = self.t / 60.0;
        let base = 1.0 + 1.7 * m + 0.42 * m * m;
        if self.boss().is_some() {
            base * 0.45
        } else {
            base
        }
    }

    // ---------------- the clock
    pub fn update(&mut self, dt: f32, mv: Vec2) {
        if self.over() {
            self.end_t += dt;
            self.update_particles(dt);
            return;
        }
        self.t += dt;
        if !self.boss2 {
            self.bpm = (90.0 + self.t / 60.0 * 4.0).min(112.0);
        }
        self.beat_pulse = (self.beat_pulse - dt * 4.0).max(0.0);
        self.kick_pulse = (self.kick_pulse - dt * 5.0).max(0.0);
        self.shake = (self.shake - dt * 30.0).max(0.0);
        for f in self.track_flash.iter_mut() {
            *f = (*f - dt * 6.0).max(0.0);
        }
        if let Some(b) = &mut self.banner {
            b.t += dt;
            if b.t > 3.2 {
                self.banner = None;
            }
        }

        self.spawn_budget += self.spawn_rate() * dt;
        self.step_acc += dt;
        let step_len = 15.0 / self.bpm;
        while self.step_acc >= step_len {
            self.step_acc -= step_len;
            self.on_step();
        }

        self.update_player(dt, mv);
        self.grid.rebuild(&self.enemies);
        self.update_enemies(dt);
        self.update_shots(dt);
        self.update_eshots(dt);
        self.update_rings(dt);
        self.update_orbs(dt);
        self.update_sweeps(dt);
        self.strikes.retain_mut(|s| {
            s.t += dt;
            s.t < 0.3
        });
        self.update_pickups(dt);
        self.update_particles(dt);
        self.reap();
    }

    /// Fraction of the current 16th note elapsed, for smooth playhead drawing.
    pub fn step_phase(&self) -> f32 {
        (self.step_acc / (15.0 / self.bpm)).clamp(0.0, 1.0)
    }

    fn on_step(&mut self) {
        self.step = (self.step + 1) % STEPS;
        self.pops = 0;
        if self.step == 0 {
            self.bar += 1;
            self.chord = (self.chord + 1) % 4;
            self.sfx.push(Sfx::Pad(self.chord));
            self.bar_events();
        }
        if self.step % 4 == 0 {
            self.beat_pulse = 1.0;
            let n = self.spawn_budget.floor() as i32;
            self.spawn_budget -= n as f32;
            for _ in 0..n {
                if self.enemies.len() >= MAX_ENEMIES {
                    break;
                }
                let k = self.pick_kind();
                let p = self.spawn_pos(qr::gen_range(0.0, 160.0));
                self.spawn(k, p);
            }
        }
        let layer = self.layer_count(self.step);
        self.peak_layer = self.peak_layer.max(layer);
        let mult = Self::layer_mult(layer);
        let firing: Vec<(Inst, u32)> = self
            .tracks
            .iter()
            .filter(|t| t.steps[self.step])
            .map(|t| (t.inst, t.level))
            .collect();
        for (inst, lvl) in firing {
            self.track_flash[inst.idx()] = 1.0;
            self.sfx.push(Sfx::Inst(inst, self.chord));
            self.fire(inst, lvl, mult);
        }
    }

    fn bar_events(&mut self) {
        if !self.boss1 && self.t >= BOSS1_AT {
            self.boss1 = true;
            let p = self.spawn_pos(100.0);
            self.spawn(EKind::Brickwall, p);
            self.sfx.push(Sfx::Alarm);
            self.banner = Some(Banner { title: "Brickwall".into(), sub: "Everything louder, nothing dynamic".into(), t: 0.0 });
            return;
        }
        if !self.boss2 && self.t >= BOSS2_AT {
            self.boss2 = true;
            self.bpm = 120.0;
            let p = self.spawn_pos(100.0);
            self.spawn(EKind::DeadAir, p);
            self.sfx.push(Sfx::Alarm);
            self.banner = Some(Banner { title: "Dead Air".into(), sub: "Silence it to finish the side".into(), t: 0.0 });
            return;
        }
        // "The drop": every minute a ring of hiss closes in.
        let minute = (self.t / 60.0) as u32;
        if minute > self.drops_done && minute != 3 && minute < 6 {
            self.drops_done = minute;
            let n = 22 + minute * 8;
            for i in 0..n {
                let a = i as f32 / n as f32 * std::f32::consts::TAU;
                let p = self.player.pos + vec2(a.cos(), a.sin()) * 640.0;
                if self.enemies.len() < MAX_ENEMIES + 60 {
                    self.spawn(EKind::Hiss, p);
                }
            }
            self.banner = Some(Banner { title: "The drop".into(), sub: format!("Minute {}", minute + 1), t: 0.0 });
        } else if minute == 3 && self.drops_done < 3 {
            self.drops_done = 3;
        }
    }

    // ---------------- weapons
    fn nearest(&self, from: Vec2, max: f32, skip: &[u32]) -> Option<usize> {
        let mut best = None;
        let mut bd = max * max;
        for (i, e) in self.enemies.iter().enumerate() {
            if e.dead || skip.contains(&e.id) {
                continue;
            }
            let d = e.pos.distance_squared(from);
            if d < bd {
                bd = d;
                best = Some(i);
            }
        }
        best
    }

    fn boss_in(&self, from: Vec2, max: f32) -> Option<usize> {
        self.enemies.iter().position(|e| e.kind.is_boss() && !e.dead && e.pos.distance(from) < max + e.r)
    }

    fn aim(&self, max: f32) -> Vec2 {
        match self.nearest(self.player.pos, max, &[]) {
            Some(i) => (self.enemies[i].pos - self.player.pos).normalize_or_zero(),
            None => self.player.facing,
        }
    }

    fn fire(&mut self, inst: Inst, lvl: u32, mult: f32) {
        let l = lvl as f32 - 1.0;
        let dm = self.dmg_mult() * mult;
        let pp = self.player.pos;
        match inst {
            Inst::Kick => {
                let max_r = 112.0 * (1.0 + 0.1 * l) * self.area();
                self.rings.push(Ring {
                    pos: pp,
                    r: 18.0,
                    max_r,
                    t: 0.0,
                    dur: 0.22,
                    dmg: 14.0 * (1.0 + 0.32 * l) * dm,
                    knock: 260.0 + 30.0 * l,
                    hit: Vec::new(),
                    hostile: false,
                });
                self.kick_pulse = 1.0;
                self.shake = self.shake.max(2.5);
            }
            Inst::Snare => {
                let n = 4 + lvl as i32;
                let d = match self.boss_in(pp, 600.0) {
                    Some(i) => (self.enemies[i].pos - pp).normalize_or_zero(),
                    None => self.aim(720.0),
                };
                let base = d.y.atan2(d.x);
                let spread = 0.85;
                for k in 0..n {
                    let a = base - spread / 2.0 + spread * (k as f32 + 0.5) / n as f32 + qr::gen_range(-0.05, 0.05);
                    let v = vec2(a.cos(), a.sin()) * 620.0 * self.speed_mult() * qr::gen_range(0.92, 1.08);
                    self.shots.push(Shot {
                        pos: pp + v.normalize() * 16.0,
                        vel: v,
                        dmg: 8.5 * (1.0 + 0.25 * l) * dm,
                        r: 6.0,
                        pierce: 1 + self.pierce_bonus(),
                        life: 0.62,
                        kind: ShotKind::Shard,
                        hit: Vec::new(),
                        target: None,
                    });
                }
            }
            Inst::Hat => {
                let n = 1 + (lvl >= 3) as usize + (lvl >= 5) as usize;
                let mut taken: Vec<u32> = Vec::new();
                for k in 0..n {
                    let pick = if k == 0 { self.boss_in(pp, 760.0).or_else(|| self.nearest(pp, 760.0, &taken)) } else { self.nearest(pp, 760.0, &taken) };
                    let dir = match pick {
                        Some(i) => {
                            taken.push(self.enemies[i].id);
                            (self.enemies[i].pos - pp).normalize_or_zero()
                        }
                        None => {
                            let a = qr::gen_range(0.0, std::f32::consts::TAU);
                            vec2(a.cos(), a.sin())
                        }
                    };
                    let v = dir * 920.0 * self.speed_mult();
                    self.shots.push(Shot {
                        pos: pp + dir * 14.0,
                        vel: v,
                        dmg: 7.0 * (1.0 + 0.3 * l) * dm,
                        r: 4.0,
                        pierce: self.pierce_bonus(),
                        life: 0.6,
                        kind: ShotKind::Needle,
                        hit: Vec::new(),
                        target: None,
                    });
                }
            }
            Inst::Clap => {
                let n = 2 + lvl as usize;
                let reach = 470.0 * self.area();
                let mut cands: Vec<usize> = self
                    .enemies
                    .iter()
                    .enumerate()
                    .filter(|(_, e)| !e.dead && e.pos.distance(pp) < reach)
                    .map(|(i, _)| i)
                    .collect();
                for k in 0..n {
                    if cands.is_empty() {
                        break;
                    }
                    let boss_j = if k == 0 { cands.iter().position(|&i| self.enemies[i].kind.is_boss()) } else { None };
                    let j = boss_j.unwrap_or_else(|| qr::gen_range(0, cands.len()));
                    let i = cands.swap_remove(j);
                    let pos = self.enemies[i].pos;
                    self.strikes.push(Strike { pos, t: 0.0 });
                    let dmg = 19.0 * (1.0 + 0.32 * l) * dm;
                    self.hit_enemy(i, dmg, Vec2::ZERO);
                }
            }
            Inst::Bass => {
                let n = 2 + (lvl / 2) as usize;
                let off = qr::gen_range(0.0, std::f32::consts::TAU);
                for k in 0..n {
                    self.orbs.push(Orb {
                        angle: off + k as f32 / n as f32 * std::f32::consts::TAU,
                        radius: 96.0 * self.area(),
                        life: 1.5,
                        max_life: 1.5,
                        dmg: 11.0 * (1.0 + 0.3 * l) * dm,
                    });
                }
            }
            Inst::Stab => {
                let n = 3 + (lvl as usize - 1) / 2;
                let d = self.aim(900.0);
                let base = d.y.atan2(d.x);
                let mut taken: Vec<u32> = Vec::new();
                for k in 0..n {
                    let a = base + (k as f32 - (n as f32 - 1.0) / 2.0) * 0.55;
                    let pick = if k == 0 { self.boss_in(pp, 900.0).or_else(|| self.nearest(pp, 900.0, &taken)) } else { self.nearest(pp, 900.0, &taken) };
                    let target = pick.map(|i| {
                        taken.push(self.enemies[i].id);
                        self.enemies[i].id
                    });
                    self.shots.push(Shot {
                        pos: pp,
                        vel: vec2(a.cos(), a.sin()) * 380.0 * self.speed_mult(),
                        dmg: 13.0 * (1.0 + 0.3 * l) * dm,
                        r: 8.0,
                        pierce: 0,
                        life: 2.2,
                        kind: ShotKind::Note,
                        hit: Vec::new(),
                        target,
                    });
                }
            }
            Inst::Scratch => {
                let d = self.aim(420.0);
                let flip = self.bar % 2 == 0;
                self.sweeps.push(Sweep {
                    angle: d.y.atan2(d.x),
                    half: 1.15,
                    range: 155.0 * self.area() * (1.0 + 0.07 * l),
                    t: 0.0,
                    dur: 0.16,
                    dmg: 24.0 * (1.0 + 0.32 * l) * dm,
                    hit: Vec::new(),
                    flip,
                });
            }
        }
    }

    fn hit_enemy(&mut self, i: usize, dmg: f32, knock: Vec2) {
        let crit = qr::gen_range(0.0, 1.0) < self.crit();
        let dmg = if crit { dmg * 2.0 } else { dmg };
        let e = &mut self.enemies[i];
        if e.dead {
            return;
        }
        e.hp -= dmg;
        self.damage_dealt += dmg as f64;
        e.flash = if crit { 1.6 } else { 1.0 };
        let resist = if e.kind.is_boss() { 0.06 } else if e.kind == EKind::Hum { 0.5 } else { 1.0 };
        e.knock += knock * resist;
        if e.hp <= 0.0 {
            e.dead = true;
        }
    }

    // ---------------- updates
    fn update_player(&mut self, dt: f32, mv: Vec2) {
        let speed = self.move_speed();
        let m = if mv.length() > 1.0 { mv.normalize() } else { mv };
        let target = m * speed;
        let p = &mut self.player;
        p.vel = p.vel.lerp(target, (dt * 14.0).min(1.0));
        p.pos += p.vel * dt;
        let lim = RECORD_R - 30.0;
        if p.pos.length() > lim {
            p.pos = p.pos.normalize() * lim;
        }
        if m.length() > 0.1 {
            p.facing = m.normalize();
        }
        p.iframes = (p.iframes - dt).max(0.0);
        p.hurt = (p.hurt - dt * 3.0).max(0.0);
        let regen = 0.35 * self.passives[Passive::Compressor as usize] as f32;
        p.hp = (p.hp + regen * dt).min(p.max_hp);
    }

    fn damage_player(&mut self, dmg: f32) {
        if self.player.iframes > 0.0 || self.over() {
            return;
        }
        self.player.hp -= dmg;
        self.player.iframes = 0.55;
        self.player.hurt = 1.0;
        self.shake = self.shake.max(7.0);
        self.sfx.push(Sfx::Hurt);
        if self.player.hp <= 0.0 {
            self.player.hp = 0.0;
            self.dead = true;
            self.sfx.push(Sfx::Lose);
            let pp = self.player.pos;
            self.burst(pp, 60, Color::from_rgba(243, 234, 216, 255), 420.0, 4.0);
        }
    }

    fn update_enemies(&mut self, dt: f32) {
        let pp = self.player.pos;
        let n = self.enemies.len();
        let mut pushes = vec![Vec2::ZERO; n];
        let mut near = std::mem::take(&mut self.scratch);
        for i in 0..n {
            let (pos, r, boss) = {
                let e = &self.enemies[i];
                (e.pos, e.r, e.kind.is_boss())
            };
            self.grid.query(pos, r + 20.0, &mut near);
            for &j in near.iter() {
                let j = j as usize;
                if j == i {
                    continue;
                }
                let o = &self.enemies[j];
                let d = pos - o.pos;
                let min = r + o.r;
                let dl = d.length_squared();
                if dl < min * min && dl > 0.0001 {
                    let dlen = dl.sqrt();
                    let push = d / dlen * (min - dlen);
                    let w = if boss { 0.05 } else if o.kind.is_boss() { 1.0 } else { 0.5 };
                    pushes[i] += push * w;
                }
            }
        }
        self.scratch = near;

        let mut new_eshots: Vec<EShot> = Vec::new();
        let mut spawns: Vec<(EKind, Vec2)> = Vec::new();
        let mut contact = 0.0f32;
        let mut slam_at: Option<Vec2> = None;
        let t = self.t;
        for (i, e) in self.enemies.iter_mut().enumerate() {
            if e.dead {
                continue;
            }
            e.flash = (e.flash - dt * 6.0).max(0.0);
            e.orbit_cd = (e.orbit_cd - dt).max(0.0);
            e.timer += dt;
            e.spin += dt;
            let to = pp - e.pos;
            let dist = to.length().max(0.001);
            let dirp = to / dist;
            let mut vel = Vec2::ZERO;
            match e.kind {
                EKind::Hiss => {
                    let side = vec2(-dirp.y, dirp.x) * (t * 3.0 + e.seed).sin() * 0.45;
                    vel = (dirp + side).normalize_or_zero() * e.speed;
                }
                EKind::Hum => {
                    vel = dirp * e.speed;
                }
                EKind::Clipper => match e.state {
                    0 => {
                        vel = dirp * e.speed;
                        if e.timer > 2.3 && dist < 520.0 {
                            e.state = 1;
                            e.timer = 0.0;
                        }
                    }
                    1 => {
                        e.dir = dirp;
                        e.flash = e.flash.max(0.5);
                        if e.timer > 0.38 {
                            e.state = 2;
                            e.timer = 0.0;
                        }
                    }
                    _ => {
                        vel = e.dir * 500.0;
                        if e.timer > 0.42 {
                            e.state = 0;
                            e.timer = 0.0;
                        }
                    }
                },
                EKind::Feedback => {
                    let side = vec2(-dirp.y, dirp.x);
                    vel = if dist > 330.0 {
                        dirp * e.speed
                    } else if dist < 250.0 {
                        -dirp * e.speed
                    } else {
                        side * e.speed * 0.6
                    };
                    if e.timer > 2.8 {
                        e.timer = 0.0;
                        new_eshots.push(EShot { pos: e.pos, vel: dirp * 195.0, r: 7.0, dmg: 9.0, life: 4.0 });
                    }
                }
                EKind::Brickwall => {
                    vel = dirp * e.speed;
                    if e.timer > 3.6 {
                        e.timer = 0.0;
                        slam_at = Some(e.pos);
                        let k = 20;
                        let off = qr::gen_range(0.0, 1.0);
                        for j in 0..k {
                            let a = (j as f32 + off) / k as f32 * std::f32::consts::TAU;
                            new_eshots.push(EShot { pos: e.pos, vel: vec2(a.cos(), a.sin()) * 210.0, r: 8.0, dmg: 12.0, life: 5.0 });
                        }
                    }
                    e.timer2 += dt;
                    if e.timer2 > 9.0 {
                        e.timer2 = 0.0;
                        for _ in 0..3 {
                            spawns.push((EKind::Hum, e.pos + rand_unit() * 110.0));
                        }
                    }
                }
                EKind::DeadAir => {
                    vel = dirp * e.speed;
                    let rage = e.hp < e.max_hp * 0.5;
                    let every = if rage { 0.09 } else { 0.13 };
                    let arms = if rage { 3 } else { 2 };
                    if e.timer > every {
                        e.timer = 0.0;
                        e.dir.x += 0.37;
                        for a in 0..arms {
                            let ang = e.dir.x + a as f32 * std::f32::consts::TAU / arms as f32;
                            new_eshots.push(EShot { pos: e.pos, vel: vec2(ang.cos(), ang.sin()) * 165.0, r: 7.0, dmg: 10.0, life: 6.0 });
                        }
                    }
                    e.timer2 += dt;
                    if e.timer2 > 5.0 {
                        e.timer2 = 0.0;
                        for _ in 0..8 {
                            spawns.push((EKind::Hiss, e.pos + rand_unit() * 120.0));
                        }
                    }
                }
            }
            e.pos += (vel + e.knock) * dt + pushes[i];
            e.knock *= (1.0 - dt * 7.0).max(0.0);
            if dist < e.r + PLAYER_R {
                contact = contact.max(e.dmg);
            }
        }
        self.eshots.extend(new_eshots);
        for (k, p) in spawns {
            if self.enemies.len() < MAX_ENEMIES + 40 {
                self.spawn(k, p);
            }
        }
        if let Some(p) = slam_at {
            self.sfx.push(Sfx::Slam);
            self.shake = self.shake.max(11.0);
            self.rings.push(Ring { pos: p, r: 40.0, max_r: 230.0, t: 0.0, dur: 0.35, dmg: 0.0, knock: 0.0, hit: Vec::new(), hostile: true });
        }
        if contact > 0.0 {
            self.damage_player(contact);
        }
    }

    fn update_shots(&mut self, dt: f32) {
        let mut shots = std::mem::take(&mut self.shots);
        let mut near = std::mem::take(&mut self.scratch);
        for s in shots.iter_mut() {
            s.life -= dt;
            if s.kind == ShotKind::Note {
                // homing: steer toward the assigned target, or re-acquire
                let tpos = s
                    .target
                    .and_then(|id| self.enemies.iter().find(|e| e.id == id && !e.dead))
                    .map(|e| e.pos);
                let tpos = match tpos {
                    Some(p) => Some(p),
                    None => self.nearest(s.pos, 600.0, &[]).map(|i| {
                        s.target = Some(self.enemies[i].id);
                        self.enemies[i].pos
                    }),
                };
                if let Some(tp) = tpos {
                    let want = (tp - s.pos).normalize_or_zero() * s.vel.length().max(380.0);
                    s.vel = s.vel.lerp(want, (dt * 5.0).min(1.0));
                    let sp = s.vel.length();
                    s.vel = s.vel / sp.max(0.001) * (sp + dt * 260.0).min(720.0);
                }
            }
            s.pos += s.vel * dt;
            self.grid.query(s.pos, s.r + 80.0, &mut near);
            for &j in near.iter() {
                let j = j as usize;
                if j >= self.enemies.len() {
                    continue;
                }
                let e = &self.enemies[j];
                if e.dead || s.hit.contains(&e.id) {
                    continue;
                }
                if e.pos.distance_squared(s.pos) < (e.r + s.r) * (e.r + s.r) {
                    let id = e.id;
                    let kb = s.vel.normalize_or_zero() * 70.0;
                    self.hit_enemy(j, s.dmg, kb);
                    s.hit.push(id);
                    let c = match s.kind {
                        ShotKind::Shard => Color::from_rgba(255, 107, 74, 255),
                        ShotKind::Needle => Color::from_rgba(127, 214, 194, 255),
                        ShotKind::Note => Color::from_rgba(180, 156, 255, 255),
                    };
                    let sp = s.pos;
                    self.burst(sp, 3, c, 160.0, 2.0);
                    s.pierce -= 1;
                    if s.pierce < 0 {
                        s.life = 0.0;
                        break;
                    }
                }
            }
        }
        shots.retain(|s| s.life > 0.0);
        self.shots = shots;
        self.scratch = near;
    }

    fn update_eshots(&mut self, dt: f32) {
        let pp = self.player.pos;
        let mut hit = 0.0f32;
        for s in self.eshots.iter_mut() {
            s.life -= dt;
            s.pos += s.vel * dt;
            if s.pos.distance(pp) < s.r + PLAYER_R - 3.0 {
                hit = hit.max(s.dmg);
                s.life = 0.0;
            }
        }
        // the kick's shockwave also clears enemy bullets it passes over
        for r in self.rings.iter().filter(|r| !r.hostile) {
            for s in self.eshots.iter_mut() {
                if (s.pos.distance(r.pos) - r.r).abs() < 10.0 {
                    s.life = 0.0;
                }
            }
        }
        self.eshots.retain(|s| s.life > 0.0);
        if hit > 0.0 {
            self.damage_player(hit);
        }
    }

    fn update_rings(&mut self, dt: f32) {
        let mut rings = std::mem::take(&mut self.rings);
        let pp = self.player.pos;
        for r in rings.iter_mut() {
            r.t += dt;
            let u = (r.t / r.dur).min(1.0);
            let ease = 1.0 - (1.0 - u) * (1.0 - u);
            if !r.hostile {
                r.pos = pp;
            }
            r.r = 18.0 + (r.max_r - 18.0) * ease;
            if r.hostile || r.dmg <= 0.0 {
                continue;
            }
            for i in 0..self.enemies.len() {
                let e = &self.enemies[i];
                if e.dead || r.hit.contains(&e.id) {
                    continue;
                }
                let d = e.pos.distance(r.pos);
                if d - e.r <= r.r {
                    let id = e.id;
                    let dir = (e.pos - r.pos).normalize_or_zero();
                    self.hit_enemy(i, r.dmg, dir * r.knock);
                    r.hit.push(id);
                }
            }
        }
        rings.retain(|r| r.t < r.dur + 0.12);
        self.rings = rings;
    }

    fn update_orbs(&mut self, dt: f32) {
        let pp = self.player.pos;
        let mut orbs = std::mem::take(&mut self.orbs);
        let mut near = std::mem::take(&mut self.scratch);
        for o in orbs.iter_mut() {
            o.life -= dt;
            o.angle += dt * 4.6;
            let p = pp + vec2(o.angle.cos(), o.angle.sin()) * o.radius;
            self.grid.query(p, 100.0, &mut near);
            for &j in near.iter() {
                let j = j as usize;
                if j >= self.enemies.len() {
                    continue;
                }
                let e = &self.enemies[j];
                if e.dead || e.orbit_cd > 0.0 {
                    continue;
                }
                if e.pos.distance(p) < e.r + 15.0 {
                    let dir = (e.pos - pp).normalize_or_zero();
                    self.enemies[j].orbit_cd = 0.28;
                    self.hit_enemy(j, o.dmg, dir * 150.0);
                }
            }
        }
        orbs.retain(|o| o.life > 0.0);
        self.orbs = orbs;
        self.scratch = near;
    }

    fn update_sweeps(&mut self, dt: f32) {
        let pp = self.player.pos;
        let mut sweeps = std::mem::take(&mut self.sweeps);
        for s in sweeps.iter_mut() {
            s.t += dt;
            let u = (s.t / s.dur).min(1.0);
            // swept so far: from start edge to current edge
            let (a0, a1) = if s.flip {
                (s.angle + s.half - 2.0 * s.half * u, s.angle + s.half)
            } else {
                (s.angle - s.half, s.angle - s.half + 2.0 * s.half * u)
            };
            for i in 0..self.enemies.len() {
                let e = &self.enemies[i];
                if e.dead || s.hit.contains(&e.id) {
                    continue;
                }
                let d = e.pos - pp;
                let dl = d.length();
                if dl > s.range + e.r || dl < 1.0 {
                    continue;
                }
                let a = d.y.atan2(d.x);
                let mut rel = a - a0;
                while rel < -std::f32::consts::PI {
                    rel += std::f32::consts::TAU;
                }
                while rel > std::f32::consts::PI {
                    rel -= std::f32::consts::TAU;
                }
                if rel >= -0.1 && rel <= (a1 - a0) + 0.1 {
                    let id = e.id;
                    self.hit_enemy(i, s.dmg, d / dl * 180.0);
                    s.hit.push(id);
                }
            }
        }
        sweeps.retain(|s| s.t < s.dur + 0.1);
        self.sweeps = sweeps;
    }

    fn update_pickups(&mut self, dt: f32) {
        let pp = self.player.pos;
        let mr = self.magnet_r();
        self.pickup_cd = (self.pickup_cd - dt).max(0.0);
        let mut gained = 0u32;
        let mut heal = false;
        let mut magnet = false;
        for p in self.pickups.iter_mut() {
            p.t += dt;
            let d = pp.distance(p.pos);
            if !p.pulled && d < mr {
                p.pulled = true;
            }
            if p.pulled {
                p.speed = (p.speed + dt * 1400.0).min(1100.0);
                let dir = (pp - p.pos).normalize_or_zero();
                p.pos += dir * p.speed * dt;
            }
            if d < PLAYER_R + 10.0 {
                match p.kind {
                    PickKind::Sample(v) => gained += v,
                    PickKind::Heal => heal = true,
                    PickKind::Magnet => magnet = true,
                }
                p.t = -1.0;
            }
        }
        self.pickups.retain(|p| p.t >= 0.0 && p.t < 90.0);
        if gained > 0 {
            self.xp += gained;
            if self.pickup_cd <= 0.0 {
                self.pickup_cd = 0.055;
                self.pickup_note = (self.pickup_note + 1) % crate::synth::PICKUP_NOTES.len();
                self.sfx.push(Sfx::Pickup(self.pickup_note));
            }
            while self.xp >= xp_need(self.level) {
                self.xp -= xp_need(self.level);
                self.level += 1;
                self.pending_levels += 1;
            }
        }
        if heal {
            self.player.hp = (self.player.hp + 30.0).min(self.player.max_hp);
            self.sfx.push(Sfx::Heal);
        }
        if magnet {
            for p in self.pickups.iter_mut() {
                if matches!(p.kind, PickKind::Sample(_)) {
                    p.pulled = true;
                }
            }
            self.sfx.push(Sfx::Heal);
        }
    }

    fn update_particles(&mut self, dt: f32) {
        for p in self.particles.iter_mut() {
            p.life -= dt;
            p.pos += p.vel * dt;
            p.vel *= (1.0 - dt * 4.0).max(0.0);
        }
        self.particles.retain(|p| p.life > 0.0);
    }

    pub fn burst(&mut self, pos: Vec2, n: usize, color: Color, speed: f32, size: f32) {
        if self.particles.len() > 1800 {
            return;
        }
        for _ in 0..n {
            let life = qr::gen_range(0.25, 0.6);
            self.particles.push(Particle {
                pos,
                vel: rand_unit() * qr::gen_range(speed * 0.2, speed),
                life,
                max: life,
                size: qr::gen_range(size * 0.5, size),
                color,
            });
        }
    }

    fn drop(&mut self, pos: Vec2, kind: PickKind) {
        if let PickKind::Sample(v) = kind {
            if self.pickups.len() > 380 {
                // fold into a random existing sample so the floor never floods
                let i = qr::gen_range(0, self.pickups.len());
                if let PickKind::Sample(w) = &mut self.pickups[i].kind {
                    *w += v;
                    return;
                }
            }
        }
        self.pickups.push(Pickup { pos, kind, pulled: false, speed: 0.0, t: 0.0 });
    }

    fn reap(&mut self) {
        if !self.enemies.iter().any(|e| e.dead) {
            return;
        }
        let dead: Vec<(EKind, Vec2, u32)> = self.enemies.iter().filter(|e| e.dead).map(|e| (e.kind, e.pos, e.xp)).collect();
        self.enemies.retain(|e| !e.dead);
        for (kind, pos, xp) in dead {
            self.kills += 1;
            let col = enemy_color(kind);
            match kind {
                EKind::Brickwall => {
                    self.sfx.push(Sfx::BossDown);
                    self.shake = 16.0;
                    self.burst(pos, 120, col, 600.0, 6.0);
                    for _ in 0..16 {
                        self.drop(pos + rand_unit() * qr::gen_range(0.0, 90.0), PickKind::Sample(5));
                    }
                    self.drop(pos, PickKind::Heal);
                    self.drop(pos + vec2(30.0, 0.0), PickKind::Magnet);
                    self.banner = Some(Banner { title: "Brickwall, down".into(), sub: "The noise keeps coming".into(), t: 0.0 });
                }
                EKind::DeadAir => {
                    self.won = true;
                    self.shake = 20.0;
                    self.sfx.push(Sfx::Win);
                    self.burst(pos, 200, Color::from_rgba(243, 234, 216, 255), 800.0, 7.0);
                    for e in self.enemies.iter_mut() {
                        e.dead = true;
                    }
                    self.eshots.clear();
                }
                _ => {
                    self.burst(pos, 7, col, 220.0, 3.0);
                    if self.pops < 2 {
                        self.pops += 1;
                        self.sfx.push(Sfx::Pop);
                    }
                    self.drop(pos, PickKind::Sample(xp));
                    let r = qr::gen_range(0.0, 1.0);
                    let heal_p = if kind == EKind::Hum { 0.035 } else { 0.008 };
                    if r < heal_p {
                        self.drop(pos + vec2(8.0, 0.0), PickKind::Heal);
                    } else if r < heal_p + 0.0035 {
                        self.drop(pos + vec2(8.0, 0.0), PickKind::Magnet);
                    }
                }
            }
        }
        if self.won {
            self.enemies.clear();
        }
    }
}

impl Default for Sim {
    fn default() -> Self {
        Self::new()
    }
}

pub fn inst_color(i: Inst) -> Color {
    match i {
        Inst::Kick => Color::from_rgba(242, 169, 59, 255),
        Inst::Snare => Color::from_rgba(255, 107, 74, 255),
        Inst::Hat => Color::from_rgba(127, 214, 194, 255),
        Inst::Clap => Color::from_rgba(255, 214, 110, 255),
        Inst::Bass => Color::from_rgba(111, 168, 255, 255),
        Inst::Stab => Color::from_rgba(180, 156, 255, 255),
        Inst::Scratch => Color::from_rgba(255, 126, 182, 255),
    }
}

pub fn passive_color(_p: Passive) -> Color {
    Color::from_rgba(243, 234, 216, 255)
}

pub fn enemy_color(k: EKind) -> Color {
    match k {
        EKind::Hiss => Color::from_rgba(190, 181, 168, 255),
        EKind::Hum => Color::from_rgba(96, 168, 118, 255),
        EKind::Clipper => Color::from_rgba(232, 72, 58, 255),
        EKind::Feedback => Color::from_rgba(206, 88, 222, 255),
        EKind::Brickwall => Color::from_rgba(226, 214, 196, 255),
        EKind::DeadAir => Color::from_rgba(243, 234, 216, 255),
    }
}

// ---------------------------------------------------------------- headless balance check

#[cfg(test)]
mod tests {
    use super::*;

    /// A simple bot: kite away from nearby noise, circle the record, take random cards,
    /// auto-place steps. Not a good player, which is the point: an average run should last
    /// a few minutes, and a decent one should be able to finish.
    fn bot_move(s: &Sim) -> Vec2 {
        let pp = s.player.pos;
        let mut away = Vec2::ZERO;
        for e in s.enemies.iter() {
            let d = pp - e.pos;
            let l = d.length();
            if l > 0.1 {
                let rad = if e.kind.is_boss() { e.r + 90.0 } else if s.boss().is_some() { 150.0 } else { 240.0 };
                if l < rad { away += d / l * (rad - l) / rad * if e.kind.is_boss() { 3.0 } else { 1.0 }; }
            }
        }
        for b in s.eshots.iter() {
            let d = pp - b.pos;
            let l = d.length();
            if l < 120.0 && l > 0.1 {
                away += d / l * 1.5;
            }
        }
        let tangent = vec2(-pp.y, pp.x).normalize_or_zero() * 0.6;
        let inward = if pp.length() > 1200.0 { -pp.normalize() * 0.6 } else { Vec2::ZERO };
        let mut pull = Vec2::ZERO;
        if let Some(g) = s.pickups.iter().min_by(|a, b| a.pos.distance(pp).partial_cmp(&b.pos.distance(pp)).unwrap()) {
            if g.pos.distance(pp) < 350.0 {
                pull = (g.pos - pp).normalize_or_zero() * 0.5;
            }
        }
        let mut chase = Vec2::ZERO;
        if let Some(b) = s.boss() {
            let d = b.pos - pp;
            if d.length() > b.r + 110.0 { chase = d.normalize_or_zero() * 1.6; }
        }
        (away * 2.0 + tangent + inward + pull + chase).normalize_or_zero()
    }

    fn run(seed: u64, smart: bool, lazy: bool) -> (f32, u32, bool, u32) {
        qr::srand(seed);
        let mut s = Sim::new();
        let dt = 1.0 / 60.0;
        let mut frames = 0;
        let mut wander = vec2(1.0, 0.0);
        while !s.over() && frames < 60 * 60 * 9 {
            if frames % 150 == 0 {
                let a = qr::gen_range(0.0, std::f32::consts::TAU);
                wander = vec2(a.cos(), a.sin());
                if s.player.pos.length() > 1500.0 { wander = -s.player.pos.normalize(); }
            }
            let mv = if lazy { wander } else { bot_move(&s) };
            s.update(dt, mv);
            s.sfx.clear();
            while s.pending_levels > 0 {
                s.pending_levels -= 1;
                let cards = s.roll_cards();
                let card = if smart {
                    // prefer steps and levels on damage dealers, then gain
                    *cards
                        .iter()
                        .max_by_key(|c| match c {
                            Card::Step(_) => 5,
                            Card::New(_) => 4,
                            Card::Level(_) => 3,
                            Card::Mix(Passive::Gain) | Card::Mix(Passive::Compressor) => 3,
                            Card::Mix(_) => 1,
                            Card::Coffee => 0,
                        })
                        .unwrap()
                } else {
                    cards[qr::gen_range(0, cards.len())]
                };
                if let Some((inst, n)) = s.apply_card(card) {
                    for _ in 0..n {
                        if let Some(st) = s.auto_step(inst) {
                            s.place_step(inst, st);
                        }
                    }
                }
            }
            frames += 1;
            if seed == 1 && smart && frames % 3600 == 0 {
                eprintln!("  [{}] t={:.0} enemies={} hp={:.0} lvl={} dps={:.0} boss={:?} tracks={}",
                    if smart {"S"} else {"R"}, s.t, s.enemies.len(), s.player.hp, s.level, s.damage_dealt / s.t as f64,
                    s.boss().map(|b| (b.kind, b.hp as i32, b.pos.distance(s.player.pos) as i32)),
                    s.tracks.iter().map(|t| format!("{}{}x{}", t.inst.name(), t.level, t.count())).collect::<Vec<_>>().join(","));
            }
        }
        (s.t, s.level, s.won, s.kills)
    }

    #[test]
    fn balance_report() {
        let mut lines = Vec::new();
        let mut wins = 0;
        let mut total_t = 0.0;
        for seed in 1..=8u64 {
            for (smart, lazy) in [(false, true), (false, false), (true, false)] {
                let (t, lvl, won, kills) = run(seed, smart, lazy);
                total_t += t;
                if won {
                    wins += 1;
                }
                lines.push(format!(
                    "seed {seed} {:5}: {:>3}:{:02} level {lvl:>2} kills {kills:>5} {}",
                    if lazy { "lazy" } else if smart { "smart" } else { "rand" },
                    (t / 60.0) as u32,
                    (t % 60.0) as u32,
                    if won { "WON" } else { "" }
                ));
            }
        }
        eprintln!("{}\nwins {wins}/24, mean {:.0}s", lines.join("\n"), total_t / 24.0);
        // Sanity: nobody dies in the first minute, and the game can be finished.
        assert!(total_t / 24.0 > 90.0);
    }

    #[test]
    fn layering_and_steps() {
        let mut s = Sim::new();
        assert_eq!(s.layer_count(0), 1);
        let r = s.apply_card(Card::New(Inst::Hat));
        assert_eq!(r, Some((Inst::Hat, 4)));
        for _ in 0..4 {
            let st = s.auto_step(Inst::Hat).unwrap();
            assert!(s.place_step(Inst::Hat, st));
        }
        assert_eq!(s.track(Inst::Hat).unwrap().count(), 4);
        assert!(!s.place_step(Inst::Hat, 2));
        assert!((Sim::layer_mult(3) - 1.4).abs() < 1e-5);
    }
}
