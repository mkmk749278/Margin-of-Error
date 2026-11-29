import React from 'react';
import {useCurrentFrame} from 'remotion';
import {camera} from '../../../../lib/remotion/brand';
import {arrival, fitScale, glideOut, Page, place, POSE, prog, SCREEN, Shot, Tag} from './plate';

/**
 * Glass magnifying-lens scan (r04 §2.3): the whole page dimmed under a vignette; a horizontal glass bar magnifies the
 * cited line and glides left to right along it; as each later line's highlight starts, the glass grows to take it in.
 * The lens only travels one way and its edges only move outward. Magnification is the reading scale (legibility floor), not the spec's nominal 1.42.
 */
export const OpticalLoupeScan: React.FC<{shot: Shot}> = ({shot}) => {
	const f = useCurrentFrame();
	const {o, dy} = arrival(f, shot);
	if (o <= 0) return null;
	const v = shot.view;
	const s0 = fitScale(v) * (1 + 0.04 * glideOut(f, shot.start, shot.end));
	const sL = Math.max(fitScale(v) * 1.42, Math.min(1.05, 1560 / Math.max(400, shot.focus.w)));
	const lines = [...shot.lines].sort((a, b) => a.from - b.from);
	// the lens's band: the first cited line, growing (never shrinking, never sliding back) to take in each later line
	// as its highlight starts, so its edges only ever move outward
	const first = lines.length ? lines[0].r : {x: 0, y: shot.focus.y + shot.focus.h / 2 - 35, w: 0, h: 70};
	let top = first.y - v.y;
	let bot = first.y + first.h - v.y;
	for (let i = 1; i < lines.length; i++) {
		const k = prog(f, lines[i].from - 14, lines[i].from + 4);
		top = Math.min(top, top + (lines[i].r.y - v.y - top) * k);
		bot = Math.max(bot, bot + (lines[i].r.y + lines[i].r.h - v.y - bot) * k);
	}
	const ly = (top + bot) / 2;
	const W = 1240;
	const H = Math.round(Math.max(110, (bot - top) * sL + 44));
	// across: from the focus's left edge to its right edge over the whole shot, one way
	const x0 = shot.focus.x - v.x + W / 2 / sL - 40 / sL;
	const x1 = Math.max(x0, shot.focus.x - v.x + shot.focus.w - W / 2 / sL + 40 / sL);
	const lx = x0 + (x1 - x0) * glideOut(f, shot.start + 10, shot.end - 10);
	// where the lens sits on screen: over its spot on the dimmed page
	const pc = {x: v.w / 2, y: v.h / 2};
	const sx = SCREEN.w / 2;
	const sy = Math.min(SCREEN.h - H / 2 - 120, Math.max(H / 2 + 170, SCREEN.h / 2 + (ly - pc.y) * s0));
	const lensIn = prog(f, shot.start + 6, shot.start + 26);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, perspective: camera.perspective, perspectiveOrigin: '50% 40%'}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${dy.toFixed(1)}px) ${POSE}`, transformOrigin: '50% 50%'}}>
				<div style={place(s0, pc.x, pc.y)}>
					<Page f={f} shot={shot} filter="brightness(0.45) blur(1.2px)" />
				</div>
				<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 70% 65% at 50% 50%, rgba(10,13,18,0) 30%, rgba(10,13,18,${v.h < 400 ? 0.35 : 0.85}) 100%)`}} />
			</div>
			<div style={{position: 'absolute', left: sx - W / 2, top: sy - H / 2, width: W, height: H, overflow: 'hidden', borderRadius: 14, border: '1px solid rgba(255,255,255,0.28)', boxShadow: '0 20px 50px rgba(0,0,0,0.7)', opacity: lensIn, transform: `scale(${(0.96 + 0.04 * lensIn).toFixed(4)})`}}>
				<div style={place(sL, lx, ly, W / 2, H / 2)}>
					<Page f={f} shot={shot} grain={false} />
				</div>
				<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 38%, rgba(10,13,18,0.10) 100%)', pointerEvents: 'none'}} />
			</div>
			<Tag f={f} shot={shot} />
		</div>
	);
};
