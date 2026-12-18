//! Every sound in the game is synthesized here at startup and encoded as WAV bytes.
//! Pure Rust, no samples on disk.

use std::f32::consts::TAU;

pub const SR: f32 = 44100.0;

/// The four-bar progression: Fmaj9, Em7, Dm9, Cmaj7. Each bar of the loop moves one chord.
pub const CHORDS: [[f32; 5]; 4] = [
    [53.0, 57.0, 60.0, 64.0, 67.0], // F A C E G
    [52.0, 55.0, 59.0, 62.0, 66.0], // E G B D F#
    [50.0, 53.0, 57.0, 60.0, 64.0], // D F A C E
    [48.0, 52.0, 55.0, 59.0, 62.0], // C E G B D
];
pub const ROOTS: [f32; 4] = [41.0, 40.0, 38.0, 36.0]; // F2 E2 D2 C2
/// Pentatonic run used by pickups, so collecting a stream of samples plays a melody.
pub const PICKUP_NOTES: [f32; 6] = [72.0, 74.0, 76.0, 79.0, 81.0, 84.0];

pub fn midi(n: f32) -> f32 {
    440.0 * 2f32.powf((n - 69.0) / 12.0)
}

struct Noise(u32);
impl Noise {
    fn next(&mut self) -> f32 {
        let mut x = self.0;
        x ^= x << 13;
        x ^= x >> 17;
        x ^= x << 5;
        self.0 = x;
        (x as f32 / u32::MAX as f32) * 2.0 - 1.0
    }
}

fn buf(secs: f32) -> Vec<f32> {
    vec![0.0; (secs * SR) as usize]
}

fn lp_coef(fc: f32) -> f32 {
    1.0 - (-TAU * fc / SR).exp()
}

/// Chamberlin state-variable filter, returns band-pass output.
struct Svf {
    low: f32,
    band: f32,
}
impl Svf {
    fn new() -> Self {
        Svf { low: 0.0, band: 0.0 }
    }
    fn bp(&mut self, x: f32, fc: f32, q: f32) -> f32 {
        let f = 2.0 * (std::f32::consts::PI * fc.min(SR / 6.0) / SR).sin();
        self.low += f * self.band;
        let high = x - self.low - q * self.band;
        self.band += f * high;
        self.band
    }
}

fn normalize(mut v: Vec<f32>, peak: f32) -> Vec<f32> {
    let m = v.iter().fold(0.0f32, |a, &x| a.max(x.abs()));
    if m > 0.0 {
        let g = peak / m;
        for x in v.iter_mut() {
            *x *= g;
        }
    }
    // tiny fade-out to avoid clicks
    let n = v.len();
    let fade = (0.004 * SR) as usize;
    for i in 0..fade.min(n) {
        v[n - 1 - i] *= i as f32 / fade as f32;
    }
    v
}

pub fn kick() -> Vec<f32> {
    let mut v = buf(0.5);
    let mut ph = 0.0f32;
    let mut n = Noise(0x1234_5678);
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let f = 46.0 + 120.0 * (-t * 30.0).exp();
        ph += TAU * f / SR;
        let body = ph.sin() * (-t * 6.5).exp();
        let click = n.next() * (-t * 400.0).exp() * 0.35;
        *s = ((body + click) * 1.8).tanh();
    }
    normalize(v, 0.95)
}

pub fn snare() -> Vec<f32> {
    let mut v = buf(0.28);
    let mut n = Noise(0x9E37_79B9);
    let mut lp = 0.0;
    let a = lp_coef(1800.0);
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let tone = (TAU * 190.0 * t).sin() * (-t * 28.0).exp() * 0.55
            + (TAU * 330.0 * t).sin() * (-t * 40.0).exp() * 0.2;
        let x = n.next();
        lp += a * (x - lp);
        let hiss = (x - lp * 0.6) * (-t * 15.0).exp() * 0.75;
        *s = tone + hiss;
    }
    normalize(v, 0.9)
}

pub fn hat() -> Vec<f32> {
    let mut v = buf(0.08);
    let mut n = Noise(0xDEAD_BEEF);
    let mut lp = 0.0;
    let a = lp_coef(6500.0);
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let x = n.next();
        lp += a * (x - lp);
        *s = (x - lp) * (-t * 55.0).exp();
    }
    normalize(v, 0.8)
}

pub fn clap() -> Vec<f32> {
    let mut v = buf(0.32);
    let mut n = Noise(0x0BAD_F00D);
    let mut f = Svf::new();
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let mut env = 0.0;
        for k in 0..3 {
            let tk = k as f32 * 0.011;
            if t >= tk {
                env += (-(t - tk) * 190.0).exp();
            }
        }
        env += (-t * 16.0).exp() * 0.45;
        *s = f.bp(n.next(), 1300.0, 0.7) * env;
    }
    normalize(v, 0.85)
}

pub fn sub(root: f32) -> Vec<f32> {
    let mut v = buf(0.75);
    let base = midi(root + 12.0);
    let mut ph = 0.0f32;
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let f = base * (1.0 + 0.6 * (-t * 45.0).exp());
        ph += TAU * f / SR;
        let att = (t / 0.004).min(1.0);
        let env = att * (-t * 3.0).exp();
        let x = ph.sin() + 0.3 * (2.0 * ph).sin();
        *s = (x * 2.2).tanh() * env;
    }
    normalize(v, 0.9)
}

pub fn stab(chord: &[f32]) -> Vec<f32> {
    let mut v = buf(0.5);
    let mut phases = vec![0.0f32; chord.len() * 2];
    let mut lp1 = 0.0;
    let mut lp2 = 0.0;
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let mut x = 0.0;
        for (k, &n) in chord.iter().enumerate() {
            for d in 0..2 {
                let det = if d == 0 { 0.997 } else { 1.004 };
                let p = &mut phases[k * 2 + d];
                *p += midi(n + 12.0) * det / SR;
                *p -= p.floor();
                x += *p * 2.0 - 1.0;
            }
        }
        let fc = 350.0 + 3200.0 * (-t * 10.0).exp();
        let a = lp_coef(fc);
        lp1 += a * (x - lp1);
        lp2 += a * (lp1 - lp2);
        *s = lp2 * (-t * 5.5).exp() * (t / 0.003).min(1.0);
    }
    normalize(v, 0.8)
}

pub fn pad(chord: &[f32]) -> Vec<f32> {
    let len = 3.4;
    let mut v = buf(len);
    let mut lp = 0.0;
    let a = lp_coef(1400.0);
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let mut x = 0.0;
        for (k, &n) in chord.iter().enumerate() {
            let f = midi(n);
            // electric-piano-ish: sine with a little second harmonic, slight detune per voice
            let p = TAU * f * (1.0 + 0.0015 * k as f32) * t;
            x += p.sin() + 0.18 * (2.0 * p).sin() * (-t * 3.0).exp();
        }
        lp += a * (x - lp);
        let att = (t / 0.25).min(1.0);
        let rel = ((len - t) / 0.9).clamp(0.0, 1.0);
        let trem = 1.0 + 0.12 * (TAU * 4.2 * t).sin();
        *s = lp * att * rel * trem * (-t * 0.35).exp();
    }
    normalize(v, 0.7)
}

pub fn scratch() -> Vec<f32> {
    let len = 0.24;
    let mut v = buf(len);
    let mut n = Noise(0x5151_5151);
    let mut f = Svf::new();
    let mut ph = 0.0f32;
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let u = t / len;
        // record pushed forward then pulled back
        let speed = (u * std::f32::consts::PI * 2.0).sin();
        let fc = 500.0 + 2600.0 * speed.abs();
        ph += TAU * (220.0 + 500.0 * speed.abs()) / SR;
        let x = f.bp(n.next(), fc, 0.25) * 0.8 + ph.sin() * 0.25 * speed.abs();
        *s = x * (speed.abs().powf(0.5)) * (1.0 - u).powf(0.3);
    }
    normalize(v, 0.8)
}

pub fn blip(note: f32) -> Vec<f32> {
    let mut v = buf(0.12);
    let f = midi(note);
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let x = (TAU * f * t).sin() + 0.3 * (TAU * f * 2.0 * t).sin();
        *s = x * (-t * 38.0).exp() * (t / 0.002).min(1.0);
    }
    normalize(v, 0.6)
}

pub fn levelup() -> Vec<f32> {
    let mut v = buf(0.9);
    let notes = [69.0, 72.0, 76.0, 81.0];
    for (k, &n) in notes.iter().enumerate() {
        let start = k as f32 * 0.075;
        let f = midi(n);
        for (i, s) in v.iter_mut().enumerate() {
            let t = i as f32 / SR - start;
            if t < 0.0 {
                continue;
            }
            let x = (TAU * f * t).sin() + 0.25 * (TAU * f * 3.0 * t).sin() * (-t * 8.0).exp();
            *s += x * (-t * 4.5).exp() * (t / 0.003).min(1.0);
        }
    }
    normalize(v, 0.7)
}

pub fn hurt() -> Vec<f32> {
    let mut v = buf(0.3);
    let mut n = Noise(77);
    let mut ph = 0.0f32;
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let f = 140.0 * (-t * 5.0).exp() + 50.0;
        ph += f / SR;
        ph -= ph.floor();
        let sq = if ph < 0.5 { 1.0 } else { -1.0 };
        *s = (sq * 0.6 + n.next() * 0.4 * (-t * 20.0).exp()) * (-t * 10.0).exp();
    }
    normalize(v, 0.75)
}

pub fn pop() -> Vec<f32> {
    let mut v = buf(0.07);
    let mut n = Noise(4242);
    let mut ph = 0.0f32;
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        ph += TAU * (300.0 + 900.0 * (-t * 60.0).exp()) / SR;
        *s = (ph.sin() * 0.7 + n.next() * 0.3) * (-t * 60.0).exp();
    }
    normalize(v, 0.6)
}

pub fn slam() -> Vec<f32> {
    let mut v = buf(0.9);
    let mut n = Noise(999);
    let mut lp = 0.0;
    let a = lp_coef(700.0);
    let mut ph = 0.0f32;
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        ph += TAU * (32.0 + 80.0 * (-t * 18.0).exp()) / SR;
        let x = n.next();
        lp += a * (x - lp);
        *s = (ph.sin() * (-t * 4.0).exp() * 1.4 + lp * 2.5 * (-t * 5.0).exp()).tanh();
    }
    normalize(v, 0.95)
}

pub fn alarm() -> Vec<f32> {
    let len = 1.4;
    let mut v = buf(len);
    let mut ph = [0.0f32; 2];
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let f0 = 220.0 * (1.0 - 0.45 * t / len);
        let mut x = 0.0;
        for (k, p) in ph.iter_mut().enumerate() {
            *p += f0 * if k == 0 { 1.0 } else { 1.5 * 1.006 } / SR;
            *p -= p.floor();
            x += *p * 2.0 - 1.0;
        }
        let gate = if (t * 4.0).fract() < 0.7 { 1.0 } else { 0.25 };
        *s = (x * 0.8).tanh() * gate * ((len - t) / 0.3).clamp(0.0, 1.0) * (t / 0.01).min(1.0);
    }
    normalize(v, 0.6)
}

pub fn heal() -> Vec<f32> {
    let mut v = buf(0.5);
    for (k, n) in [76.0f32, 79.0, 84.0].iter().enumerate() {
        let f = midi(*n);
        let st = k as f32 * 0.05;
        for (i, s) in v.iter_mut().enumerate() {
            let t = i as f32 / SR - st;
            if t > 0.0 {
                *s += (TAU * f * t).sin() * (-t * 6.0).exp();
            }
        }
    }
    normalize(v, 0.6)
}

pub fn crackle() -> Vec<f32> {
    let mut v = buf(4.0);
    let mut n = Noise(31337);
    let mut lp = 0.0;
    let a = lp_coef(900.0);
    for s in v.iter_mut() {
        let x = n.next();
        lp += a * (x - lp);
        let mut y = lp * 0.08;
        let r = n.next();
        if r > 0.9994 {
            y += n.next() * 0.9;
        } else if r > 0.997 {
            y += n.next() * 0.25;
        }
        *s = y;
    }
    // no normalize fade: it loops. Keep it quiet.
    let m = v.iter().fold(0.0f32, |a, &x| a.max(x.abs()));
    v.iter_mut().for_each(|x| *x *= 0.5 / m);
    v
}

pub fn win() -> Vec<f32> {
    let mut chord = vec![48.0, 55.0, 59.0, 62.0, 64.0, 71.0];
    chord.iter_mut().for_each(|n| *n += 0.0);
    let mut p = pad(&chord);
    let s = levelup();
    for (i, x) in s.iter().enumerate() {
        if i < p.len() {
            p[i] += x * 0.5;
        }
    }
    normalize(p, 0.8)
}

/// Tape-stop: the chord slows to a halt.
pub fn lose() -> Vec<f32> {
    let len = 1.6;
    let mut v = buf(len);
    let chord = CHORDS[2];
    let mut ph = vec![0.0f32; chord.len()];
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        let speed = (1.0 - t / len).max(0.0).powf(1.6);
        let mut x = 0.0;
        for (k, &n) in chord.iter().enumerate() {
            ph[k] += TAU * midi(n) * speed / SR;
            x += ph[k].sin();
        }
        *s = x * speed.powf(0.4);
    }
    normalize(v, 0.7)
}

pub fn click() -> Vec<f32> {
    let mut v = buf(0.03);
    for (i, s) in v.iter_mut().enumerate() {
        let t = i as f32 / SR;
        *s = (TAU * 2200.0 * t).sin() * (-t * 200.0).exp();
    }
    normalize(v, 0.5)
}

pub fn to_wav(samples: &[f32]) -> Vec<u8> {
    let n = samples.len();
    let data_len = (n * 2) as u32;
    let mut out = Vec::with_capacity(44 + n * 2);
    out.extend_from_slice(b"RIFF");
    out.extend_from_slice(&(36 + data_len).to_le_bytes());
    out.extend_from_slice(b"WAVEfmt ");
    out.extend_from_slice(&16u32.to_le_bytes());
    out.extend_from_slice(&1u16.to_le_bytes()); // PCM
    out.extend_from_slice(&1u16.to_le_bytes()); // mono
    out.extend_from_slice(&(SR as u32).to_le_bytes());
    out.extend_from_slice(&((SR as u32) * 2).to_le_bytes());
    out.extend_from_slice(&2u16.to_le_bytes());
    out.extend_from_slice(&16u16.to_le_bytes());
    out.extend_from_slice(b"data");
    out.extend_from_slice(&data_len.to_le_bytes());
    for &s in samples {
        let v = (s.clamp(-1.0, 1.0) * 32767.0) as i16;
        out.extend_from_slice(&v.to_le_bytes());
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn all_sounds_are_finite_and_nonempty() {
        let all = vec![
            kick(), snare(), hat(), clap(), sub(ROOTS[0]), stab(&CHORDS[0]), pad(&CHORDS[1]),
            scratch(), blip(72.0), levelup(), hurt(), pop(), slam(), alarm(), heal(), crackle(),
            win(), lose(), click(),
        ];
        for s in all {
            assert!(!s.is_empty());
            assert!(s.iter().all(|x| x.is_finite()));
            assert!(s.iter().any(|x| x.abs() > 0.1));
            assert_eq!(to_wav(&s).len(), 44 + s.len() * 2);
        }
    }
}
