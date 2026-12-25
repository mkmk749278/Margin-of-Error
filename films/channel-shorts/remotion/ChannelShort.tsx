import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {colors, fonts} from '../../../lib/remotion/brand';
import {PlugSvg, anchor, defaultState} from '../../four-missing-bolts/remotion/PlugModel';
import type {PlugState} from '../../four-missing-bolts/remotion/PlugModel';
import type {Camera} from '../../four-missing-bolts/remotion/engine3d';
import boeing from '../vo/boeing.json';
import titan from '../vo/titan.json';
import channel from '../vo/channel.json';
import {SHOTS} from './shots';
import type {Shot, View} from './shots';

// Channel Shorts, "It Was in the Report" (PLAYBOOK §13.5b): the real record fills the whole vertical frame, the page's own
// line is highlighted on its words, captions sit clear of the Shorts UI (bottom ~420 px, right ~140 px).
export const CS_W = 1080;
export const CS_H = 1920;
const FPS = 60;
export type ShortId = 'boeing' | 'titan' | 'channel';
type Vo = {id: string; duration: number; words: {w: string; start: number; end: number}[]};
const VO: Record<ShortId, Vo> = {boeing, titan, channel};
export const csFrames = (id: ShortId): number => Math.round(VO[id].duration * FPS);

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);
const out = Easing.out(Easing.cubic);

const viewAt = (s: Shot, t: number): View => {
	const v = s.views;
	if (v.length === 1) return v[0];
	for (let i = 0; i < v.length - 1; i++) {
		const a = v[i];
		const b = v[i + 1];
		const ta = a.t ?? s.from;
		const tb = b.t ?? s.to;
		if (t <= tb || i === v.length - 2) {
			const k = interpolate(t, [ta, tb], [0, 1], {...cl, easing: v.length > 2 ? ease : undefined});
			return {x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: a.w * (b.w / a.w) ** k};
		}
	}
	return v[v.length - 1];
};

const Chip: React.FC<{text: string; tone?: string; size?: number}> = ({text, tone = colors.ink, size = 30}) => (
	<div style={{display: 'inline-block', fontFamily: fonts.mono, fontWeight: 700, fontSize: size, letterSpacing: 0.5, color: tone, background: 'rgba(10,13,18,0.88)', border: `2px solid ${tone}`, padding: '8px 14px'}}>{text}</div>
);

const Plug: React.FC<{t: number; s: Shot}> = ({t, s}) => {
	const c = s.plug;
	if (!c) return null;
	const push = interpolate(t, [s.from, s.to], [0, 1], cl);
	const cam: Camera = {target: [0, 28, -2], yaw: 0.16 - 0.2 * push, pitch: 0.03, dist: 92 - 10 * push, focal: 1250, cx: 540, cy: 800};
	const state: PlugState = {...defaultState, bolts: {upperFwd: 0, upperAft: 0, lowerFwd: 0, lowerAft: 0}, stopGlow: 0.1, lift: 0};
	const red = interpolate(t, [c.red, c.red + 0.12], [0, 1], cl);
	return (
		<AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, #64748b 0%, ${colors.lamp} 55%, ${colors.void} 100%)`}}>
			<div style={{position: 'absolute', inset: 0, filter: 'brightness(2.3) contrast(0.95)'}}>
				<PlugSvg cam={cam} state={state} w={CS_W} h={CS_H} />
			</div>
			<svg width={CS_W} height={CS_H} style={{position: 'absolute', left: 0, top: 0}}>
					<>
						{(['upperFwd', 'lowerFwd', 'lowerAft'] as const).map((p, i) => {
							const q = anchor(state, cam, p);
							const k = interpolate(t, [c.rings + i * 0.2, c.rings + i * 0.2 + 0.25], [0, 1], {...cl, easing: out});
							const r = 62 + 26 * (1 - k) + 8 * Math.sin(Math.PI * interpolate(t, [c.red, c.red + 0.4], [0, 1], cl));
							return k > 0 ? <circle key={p} cx={q.x} cy={q.y} r={r} fill={red > 0.5 ? 'rgba(239,68,68,0.18)' : 'none'} stroke={red > 0.5 ? colors.red : colors.amber} strokeWidth={9} opacity={k} /> : null;
						})}
					</>
			</svg>
		</AbsoluteFill>
	);
};

const Media: React.FC<{s: Shot; t: number}> = ({s, t}) => {
	if (s.plug) return <Plug s={s} t={t} />;
	const v = viewAt(s, t);
	const k = CS_W / v.w;
	const sw = s.w * k;
	const sh = s.h * k;
	// keep the frame covered: the view never leaves the picture (a page may show the desk above and below it)
	const x = Math.min(0, Math.max(CS_W - sw, CS_W / 2 - v.x * k));
	const y = sh >= CS_H ? Math.min(0, Math.max(CS_H - sh, CS_H * 0.44 - v.y * k)) : CS_H * 0.44 - v.y * k;
	const box: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: sw, height: sh, transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`};
	return (
		<AbsoluteFill style={{background: s.page ? colors.paper : colors.void, overflow: 'hidden'}}>
			{s.video ? (
				<Sequence from={Math.round(s.from * FPS)} layout="none">
					<OffthreadVideo src={staticFile(`channel-shorts/${s.video}`)} muted style={{...box, maxWidth: 'none'}} />
				</Sequence>
			) : (
				<Img src={staticFile(`channel-shorts/${s.img ?? ''}`)} style={{...box, maxWidth: 'none'}} />
			)}
			<div style={box}>
				{(s.hl ?? []).map((h, i) => {
					const g = interpolate(t, [h.at, h.at + h.d], [0, 1], cl);
					return <div key={i} style={{position: 'absolute', left: h.x * k, top: h.y * k, width: h.w * k * g, height: h.h * k, background: 'rgba(250,204,21,0.5)', mixBlendMode: 'multiply'}} />;
				})}
				{(s.cover ?? []).map((c, i) => (
					<div key={i} style={{position: 'absolute', left: c.x * k, top: c.y * k, width: c.w * k, height: c.h * k, background: colors.card, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: fonts.mono, fontSize: 34, lineHeight: 1.5, color: colors.ink, whiteSpace: 'pre-line'}}>{c.text}</div>
				))}
			</div>
			{s.shade ? <AbsoluteFill style={{background: `rgba(10,13,18,${s.shade})`}} /> : null}
		</AbsoluteFill>
	);
};

/** Report covers held over the picture: each lands on its time; the last one sits on top. */
const Covers: React.FC<{s: Shot; t: number}> = ({s, t}) => (
	<>
		{(s.covers ?? []).map((c, i) => {
			const k = c.at <= s.from ? 1 : interpolate(t, [c.at, c.at + 0.22], [0, 1], {...cl, easing: out});
			if (k <= 0) return null;
			const push = 1 + (s.covers?.length === 1 ? 0.12 : 0.05) * interpolate(t, [Math.max(c.at, s.from), s.to], [0, 1], cl);
			return (
				<div key={i} style={{position: 'absolute', left: c.x, top: c.y + (1 - k) * 420, width: c.w, height: c.w * 1.05, overflow: 'hidden', transform: `rotate(${c.r}deg) scale(${push.toFixed(4)})`, boxShadow: '0 40px 90px rgba(0,0,0,0.65)', background: colors.paper}}>
					<Img src={staticFile(`channel-shorts/${c.img}`)} style={{width: '100%', display: 'block'}} />
				</div>
			);
		})}
	</>
);

/** One line of the real page, enlarged over the footage: the scan itself, cropped, never retyped. */
const Slip: React.FC<{s: Shot; t: number}> = ({s, t}) => {
	const c = s.slip;
	if (!c) return null;
	const k = CS_W / c.w;
	const x = interpolate(t, [c.t0, c.t1], [c.x0, c.x1], {...cl, easing: ease});
	const up = interpolate(t, [s.from, s.from + 0.2], [70, 0], {...cl, easing: out});
	return (
		<div style={{position: 'absolute', left: -20, width: CS_W + 40, top: 640 + up, height: c.h * k + 56, background: colors.paper, transform: 'rotate(-1.6deg)', boxShadow: '0 30px 90px rgba(0,0,0,0.75)', overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 20, top: 28, width: CS_W, height: c.h * k, overflow: 'hidden'}}>
				<Img src={staticFile(`channel-shorts/${c.img}`)} style={{position: 'absolute', left: -x * k, top: -c.y * k, width: 2210 * k, maxWidth: 'none'}} />
				{c.hl.map((h, i) => (
					<div key={i} style={{position: 'absolute', left: (h.x - x) * k, top: (h.y - c.y) * k, width: h.w * k * interpolate(t, [h.at, h.at + h.d], [0, 1], cl), height: h.h * k, background: 'rgba(250,204,21,0.55)', mixBlendMode: 'multiply'}} />
				))}
			</div>
		</div>
	);
};

const Big: React.FC<{s: Shot; t: number}> = ({s, t}) => {
	const b = s.big;
	if (!b || t < b.at) return null;
	const n = b.count ? Math.round(interpolate(t, [b.at, b.at + b.count.d], [b.count.from, b.count.to], {...cl, easing: out})) : null;
	const land = interpolate(t, [b.at, b.at + 0.18], [1.12, 1], {...cl, easing: out});
	return (
		<div style={{position: 'absolute', left: 60, right: 60, top: b.top ?? 640, textAlign: 'center', transform: `scale(${land})`, textShadow: '0 6px 40px rgba(0,0,0,0.9), 0 0 6px rgba(0,0,0,0.8)'}}>
			<div style={{fontFamily: n === null ? fonts.display : fonts.mono, fontWeight: 700, fontSize: b.size ?? 260, lineHeight: 1, color: b.tone}}>{n === null ? b.text : n}</div>
			{b.sub ? <div style={{fontFamily: fonts.display, fontWeight: 700, fontSize: 64, letterSpacing: 2, color: colors.ink, marginTop: 14}}>{b.sub}</div> : null}
		</div>
	);
};

type Chunk = {t0: number; t1: number; ws: Vo['words']};
const chunks = (ws: Vo['words']): Chunk[] => {
	const res: Chunk[] = [];
	let cur: Vo['words'] = [];
	const flush = (): void => {
		if (cur.length) res.push({t0: cur[0].start, t1: cur[cur.length - 1].end, ws: cur});
		cur = [];
	};
	ws.forEach((w) => {
		const len = [...cur, w].map((x) => x.w).join(' ').length;
		if (cur.length && (cur.length >= 4 || len > 21 || /^\d+$/.test(w.w) && cur[cur.length - 1].w !== 'page')) flush();
		cur.push(w);
		if (/[.,]$/.test(w.w)) flush();
	});
	flush();
	return res;
};

export const ChannelShort: React.FC<{id: ShortId}> = ({id}) => {
	const f = useCurrentFrame();
	const t = f / FPS;
	const vo = VO[id];
	const shots = SHOTS[id];
	const i = Math.max(0, shots.findIndex((s) => t >= s.from && t < s.to));
	const s = t >= shots[shots.length - 1].from ? shots[shots.length - 1] : shots[i];
	const cs = React.useMemo(() => chunks(vo.words), [vo]);
	const ci = cs.findIndex((c, n) => t >= c.t0 - 0.05 && t < (cs[n + 1]?.t0 ?? Infinity) - 0.05);
	const c = cs[Math.max(0, ci)];
	const settle = s.from === 0 ? 1 : interpolate(t, [s.from, s.from + 0.25], [1.045, 1], {...cl, easing: out});
	return (
		<AbsoluteFill style={{background: colors.void}}>
			<Audio src={staticFile(`channel-shorts/${id}.wav`)} />
			<AbsoluteFill style={{transform: `scale(${settle})`}}>
				<Media s={s} t={t} />
				<Covers s={s} t={t} />
				<Slip s={s} t={t} />
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,13,18,0.55) 0%, rgba(10,13,18,0) 17%, rgba(10,13,18,0) 58%, rgba(10,13,18,0.75) 74%, rgba(10,13,18,0.9) 100%)'}} />
			<Big s={s} t={t} />
			<div style={{position: 'absolute', left: 48, top: 150, right: 140, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12}}>
				{s.honesty ? <Chip text={s.honesty} tone={colors.amber} size={38} /> : null}
				{s.label ? <Chip text={s.label} /> : null}
			</div>
			<div style={{position: 'absolute', left: 48, right: 140, top: 1290, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{textAlign: 'center', fontFamily: fonts.display, fontWeight: 700, fontSize: 78, lineHeight: 1.12, textShadow: '0 4px 24px rgba(0,0,0,0.95), 0 0 5px rgba(0,0,0,0.9)'}}>
					{c.ws.map((w, n) => (
						<span key={n} style={{color: t >= w.start - 0.04 && t < (c.ws[n + 1]?.start ?? c.t1 + 0.4) - 0.04 ? colors.amber : colors.ink}}>
							{w.w}
							{n < c.ws.length - 1 ? ' ' : ''}
						</span>
					))}
				</div>
			</div>
		</AbsoluteFill>
	);
};
