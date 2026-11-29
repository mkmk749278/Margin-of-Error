import React from 'react';
import {useCurrentFrame} from 'remotion';
import {camera} from '../../../../lib/remotion/brand';
import {arrival, creep, fitScale, glideOut, focusCentre, Page, place, POSE, prog, readScale, Shot, Tag} from './plate';

/**
 * Wide-to-macro one-way zoom (r04 §2.2): the full page establishes (1.00 → 1.04), then a crisp 12-frame ease-out
 * punches to the cited lines right on the spoken cue, and holds with a gentle forward drift. It never zooms back out.
 * The macro scale is the reading scale of the cited lines (legibility floor, §6.7), not a fixed 1.85.
 */
export const PunchInMacro: React.FC<{shot: Shot}> = ({shot}) => {
	const f = useCurrentFrame();
	const {o, dy} = arrival(f, shot);
	if (o <= 0) return null;
	const v = shot.view;
	const s0 = fitScale(v);
	const s1 = Math.max(s0 * 1.3, readScale(shot));
	// the punch lands on the cue; a cue that comes too early waits for a short establish
	const at = Math.max(shot.start + 40, Math.min(shot.cue, shot.end - 40)) - 6;
	const est = 1 + 0.04 * prog(f, shot.start, at);
	const k = prog(f, at, at + 12);
	const drift = 1 + 0.03 * glideOut(f, at + 12, shot.end);
	const sA = s0 * 1.04;
	const s = (k > 0 ? sA * Math.pow(s1 / sA, k) : s0 * est) * drift;
	const c = focusCentre(shot);
	const cx = v.w / 2 + (c.x - v.w / 2) * k;
	const cy = v.h / 2 + (c.y - v.h / 2) * k + creep(f, at + 12, s);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, perspective: camera.perspective, perspectiveOrigin: '50% 40%'}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${dy.toFixed(1)}px) ${POSE}`, transformOrigin: '50% 50%'}}>
				<div style={place(s, cx, cy)}>
					<Page f={f} shot={shot} />
				</div>
			</div>
			<Tag f={f} shot={shot} />
		</div>
	);
};
