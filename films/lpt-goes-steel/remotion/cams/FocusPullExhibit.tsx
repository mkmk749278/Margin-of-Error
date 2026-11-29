import React from 'react';
import {useCurrentFrame} from 'remotion';
import {camera} from '../../../../lib/remotion/brand';
import {arrival, creep, focusCentre, glideOut, Page, place, POSE, prog, readScale, SCREEN, Shot, Tag} from './plate';

/**
 * Macro optical focus-pull (r04 §2.1): the page at reading distance, out of focus and dimmed; the band of the cited
 * lines racks from blur(6px) to sharp over 18 frames as the shot settles, while the camera pushes one way, 1.00 → 1.05, and creeps down the page.
 */
export const FocusPullExhibit: React.FC<{shot: Shot}> = ({shot}) => {
	const f = useCurrentFrame();
	const {o, dy} = arrival(f, shot);
	if (o <= 0) return null;
	const c = focusCentre(shot);
	const s = readScale(shot) * 0.9 * (1 + 0.05 * glideOut(f, shot.start, shot.end));
	const cy = c.y + creep(f, shot.start + 18, s);
	// the rack lands with the first highlight when it comes early, else as the page settles
	const rackAt = Math.min(shot.start + 10, shot.cue - 18);
	const rack = 6 * (1 - prog(f, rackAt, rackAt + 18));
	const top = SCREEN.h / 2 + (shot.focus.y - shot.view.y - cy) * s - 26;
	const bot = top + shot.focus.h * s + 52;
	const mask = `linear-gradient(180deg, transparent ${(top - 40).toFixed(0)}px, #000 ${top.toFixed(0)}px, #000 ${bot.toFixed(0)}px, transparent ${(bot + 40).toFixed(0)}px)`;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, perspective: camera.perspective, perspectiveOrigin: '50% 40%'}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${dy.toFixed(1)}px) ${POSE}`, transformOrigin: '50% 50%'}}>
				<div style={place(s, c.x, cy)}>
					<Page f={f} shot={shot} filter="blur(2.8px) brightness(0.72)" />
				</div>
				<div style={{position: 'absolute', inset: 0, maskImage: mask, WebkitMaskImage: mask}}>
					<div style={place(s, c.x, cy)}>
						<Page f={f} shot={shot} filter={`blur(${rack.toFixed(2)}px)`} />
					</div>
				</div>
			</div>
			<Tag f={f} shot={shot} />
		</div>
	);
};
