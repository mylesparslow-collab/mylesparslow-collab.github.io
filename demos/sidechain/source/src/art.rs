//! The rendered art: every sprite was modelled, lit and rendered in Blender (see art/build_art.py),
//! packed onto one sheet by art/pack.py, and is fetched next to the page at startup.

use crate::atlas::{ATLAS_H, ATLAS_W, SPRITES};
use macroquad::miniquad::{BlendFactor, BlendState, BlendValue, Equation, PipelineParams};
use macroquad::prelude::*;
use sidechain::sim::{Inst, EKind};
use std::f32::consts::TAU;

pub struct Art {
    pub atlas: Texture2D,
    pub record: Texture2D,
    pub label: Texture2D,
    pub title: Texture2D,
    pub glow: Texture2D,
    pub vignette: Texture2D,
    /// fine grooves, drawn over the render so the floor reads as you move
    pub grooves: RenderTarget,
    pub add: Material,
    pub player: [Rect; 16],
    pub clipper: [Rect; 16],
    pub hiss: [Rect; 4],
    pub feedback: [Rect; 4],
    pub hum: Rect,
    pub brickwall: Rect,
    pub deadair: Rect,
    pub orb: Rect,
    pub gem: [Rect; 3],
    pub heal: Rect,
    pub magnet: Rect,
    pub note: Rect,
    pub shard: Rect,
    pub needle: Rect,
    pub icons: [Rect; 9],
}

fn find(name: &str) -> Rect {
    SPRITES
        .iter()
        .find(|s| s.0 == name)
        .map(|s| Rect::new(s.1, s.2, s.3, s.4))
        .unwrap_or_else(|| panic!("sprite {name} missing from atlas"))
}

fn decode(bytes: &[u8]) -> Texture2D {
    let img = image::load_from_memory(bytes).expect("decode art").to_rgba8();
    let (w, h) = img.dimensions();
    let t = Texture2D::from_rgba8(w as u16, h as u16, img.as_raw());
    t.set_filter(FilterMode::Linear);
    t
}

/// A soft white dot: alpha falls off with the square of the distance from the centre.
fn radial(size: u16, inner: f32, outer_a: f32, invert: bool) -> Texture2D {
    let mut img = Image::gen_image_color(size, size, Color::new(1.0, 1.0, 1.0, 0.0));
    let c = size as f32 / 2.0;
    for y in 0..size {
        for x in 0..size {
            let d = ((x as f32 + 0.5 - c).hypot(y as f32 + 0.5 - c) / c).min(1.0);
            let a = if invert {
                (((d - inner) / (1.0 - inner)).clamp(0.0, 1.0)).powf(1.6) * outer_a
            } else {
                (1.0 - d).powf(2.2)
            };
            let col = if invert { Color::new(0.0, 0.0, 0.0, a) } else { Color::new(1.0, 1.0, 1.0, a) };
            img.set_pixel(x as u32, y as u32, col);
        }
    }
    let t = Texture2D::from_image(&img);
    t.set_filter(FilterMode::Linear);
    t
}

fn grooves() -> RenderTarget {
    use sidechain::sim::RECORD_R;
    let size = 2048;
    let rt = render_target(size, size);
    rt.texture.set_filter(FilterMode::Linear);
    let r = RECORD_R;
    let mut cam = Camera2D::from_display_rect(Rect::new(-r, -r, 2.0 * r, 2.0 * r));
    cam.render_target = Some(rt.clone());
    set_camera(&cam);
    clear_background(Color::new(0.0, 0.0, 0.0, 0.0));
    // the same track gaps as the render (fractions of the radius)
    let gaps = [0.53 * r, 0.665 * r, 0.80 * r];
    let mut rr = 0.42 * r;
    let mut k = 0;
    while rr < 0.95 * r {
        if !gaps.iter().any(|g| (rr - g).abs() < 26.0) {
            let a = if k % 4 == 0 { 0.05 } else { 0.026 };
            draw_poly_lines(0.0, 0.0, 255, rr, 0.0, 2.4, Color::new(1.0, 0.93, 0.84, a));
        }
        rr += 9.0;
        k += 1;
    }
    set_default_camera();
    rt
}

const VS: &str = r#"#version 100
attribute vec3 position;
attribute vec2 texcoord;
attribute vec4 color0;
varying lowp vec2 uv;
varying lowp vec4 color;
uniform mat4 Model;
uniform mat4 Projection;
void main() {
    gl_Position = Projection * Model * vec4(position, 1);
    color = color0 / 255.0;
    uv = texcoord;
}"#;

const FS: &str = r#"#version 100
varying lowp vec4 color;
varying lowp vec2 uv;
uniform sampler2D Texture;
void main() {
    gl_FragColor = color * texture2D(Texture, uv);
}"#;

impl Art {
    /// Fetches the art next to the page. `progress` is called after each file.
    pub async fn load(mut progress: impl FnMut(f32)) -> Art {
        let files = ["art/atlas.png", "art/record.jpg", "art/label.png", "art/title.jpg"];
        let mut tex = Vec::new();
        for (i, f) in files.iter().enumerate() {
            let bytes = load_file(f).await.unwrap_or_else(|e| panic!("load {f}: {e:?}"));
            tex.push(decode(&bytes));
            progress((i + 1) as f32 / files.len() as f32);
        }
        let add = load_material(
            ShaderSource::Glsl { vertex: VS, fragment: FS },
            MaterialParams {
                pipeline_params: PipelineParams {
                    color_blend: Some(BlendState::new(Equation::Add, BlendFactor::Value(BlendValue::SourceAlpha), BlendFactor::One)),
                    alpha_blend: Some(BlendState::new(Equation::Add, BlendFactor::Zero, BlendFactor::One)),
                    ..Default::default()
                },
                ..Default::default()
            },
        )
        .expect("additive material");
        let frames16 = |p: &str| -> [Rect; 16] { std::array::from_fn(|i| find(&format!("{p}_{i:02}"))) };
        let frames4 = |p: &str| -> [Rect; 4] { std::array::from_fn(|i| find(&format!("{p}_{i}"))) };
        let icons = ["kick", "snare", "hat", "clap", "bass", "stab", "scratch", "mix", "coffee"];
        Art {
            atlas: tex[0].clone(),
            record: tex[1].clone(),
            label: tex[2].clone(),
            title: tex[3].clone(),
            glow: radial(64, 0.0, 1.0, false),
            vignette: radial(256, 0.4, 0.62, true),
            grooves: grooves(),
            add,
            player: frames16("player"),
            clipper: frames16("clipper"),
            hiss: frames4("hiss"),
            feedback: frames4("feedback"),
            hum: find("hum"),
            brickwall: find("brickwall"),
            deadair: find("deadair"),
            orb: find("orb_0"),
            gem: [find("gem_cream"), find("gem_amber"), find("gem_coral")],
            heal: find("heal"),
            magnet: find("magnet"),
            note: find("note"),
            shard: find("shard"),
            needle: find("needle"),
            icons: std::array::from_fn(|i| find(&format!("icon_{}", icons[i]))),
        }
    }

    /// Draws a sprite centred on `c`, `size` wide, rotated clockwise by `rot` radians.
    pub fn spr(&self, r: Rect, c: Vec2, size: f32, rot: f32, col: Color) {
        let _ = (ATLAS_W, ATLAS_H);
        draw_texture_ex(
            &self.atlas,
            c.x - size / 2.0,
            c.y - size / 2.0,
            col,
            DrawTextureParams { dest_size: Some(vec2(size, size)), source: Some(r), rotation: rot, ..Default::default() },
        );
    }

    /// Additive glow. Call between `add_on` and `add_off`.
    pub fn glow_at(&self, c: Vec2, radius: f32, col: Color) {
        draw_texture_ex(
            &self.glow,
            c.x - radius,
            c.y - radius,
            col,
            DrawTextureParams { dest_size: Some(vec2(radius * 2.0, radius * 2.0)), ..Default::default() },
        );
    }

    pub fn add_on(&self) {
        gl_use_material(&self.add);
    }
    pub fn add_off(&self) {
        gl_use_default_material();
    }

    pub fn icon(&self, i: Inst) -> Rect {
        let k = match i {
            Inst::Kick => 0,
            Inst::Snare => 1,
            Inst::Hat => 2,
            Inst::Clap => 3,
            Inst::Bass => 4,
            Inst::Stab => 5,
            Inst::Scratch => 6,
        };
        self.icons[k]
    }

    /// Sprites with 16 baked headings: pick the frame nearest a y-down direction.
    pub fn heading(dir: Vec2) -> usize {
        let phi = (-dir.y).atan2(dir.x);
        ((phi / (TAU / 16.0)).round() as i32).rem_euclid(16) as usize
    }

    /// How wide to draw each enemy, as a multiple of its hit radius (the renders have room for shadows).
    pub fn enemy_scale(k: EKind) -> f32 {
        match k {
            EKind::Hiss => 4.4,
            EKind::Hum => 4.0,
            EKind::Clipper => 4.2,
            EKind::Feedback => 4.2,
            EKind::Brickwall => 3.7,
            EKind::DeadAir => 4.4,
        }
    }
}
