import React from 'react';
import {useCurrentFrame} from 'remotion';
import {arrival, creep, focusCentre, glideOut, Page, place, prog, readScale, SCREEN, Shot, Tag} from './plate';

/**
 * Raking desk-lamp light with a multiply highlighter (r04 §2.4): warm archival paper on a fixed tilt
 * (perspective 1200 px, rotateX 8°, zero rocking), a lamp cone on the cited lines, the edges falling into the void;
 * the highlighter sweeps (scaleX 0 → 1) on its words. The camera eases one way down onto the lines and in.
 */
export const DeskLampPlate: React.FC<{shot: Shot}> = ({shot}) => {
	const f = useCurrentFrame();
	const {o, dy} = arrival(f, shot);
	if (o <= 0) return null;
	const c = focusCentre(shot);
	const p = glideOut(f, shot.start, shot.end);
	const s = readScale(shot) * 0.88 * (1 + 0.05 * p);
	const cy = c.y - (90 / s) * (1 - prog(f, shot.start, Math.min(shot.end, shot.cue + 20))) + creep(f, shot.start, s, 7);
	const lamp = {x: SCREEN.w / 2, y: SCREEN.h / 2 + 10};
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, perspective: 1200, perspectiveOrigin: '50% 30%'}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${dy.toFixed(1)}px) rotateX(8deg)`, transformOrigin: '50% 60%'}}>
				<div style={place(s, c.x, cy)}>
					<Page f={f} shot={shot} />
				</div>
			</div>
			{/* the lamp: warm on the lines, the desk falling to the void at the edges */}
			<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 52% 40% at ${lamp.x}px ${lamp.y}px, rgba(255,226,170,0.10) 0%, rgba(10,13,18,0) 45%, rgba(10,13,18,0.62) 78%, rgba(10,13,18,0.94) 100%)`}} />
			<Tag f={f} shot={shot} />
		</div>
	);
};
