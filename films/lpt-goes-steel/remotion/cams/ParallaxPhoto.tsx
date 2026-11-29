import React from 'react';
import {Img, useCurrentFrame} from 'remotion';
import {glideOut, Grain} from './plate';

/**
 * 2.5D photo depth (r04 §2.5) for a real, unaltered photograph: the whole frame pushes 1.00 → 1.03 while a soft mask
 * around the subject pushes 1.00 → 1.07, one way, so the subject separates from its background; vignette and grain.
 * The photo itself is never altered: scale and a mask only.
 */
export const ParallaxPhoto: React.FC<{src: string; start: number; end: number; w: number; h: number; focus?: [number, number]; fit?: 'cover' | 'contain'; bg?: string}> = ({src, start, end, w, h, focus = [0.5, 0.5], fit = 'cover', bg = 'transparent'}) => {
	const f = useCurrentFrame();
	const p = glideOut(f, start, end);
	const origin = `${focus[0] * 100}% ${focus[1] * 100}%`;
	const mask = `radial-gradient(ellipse 42% 46% at ${origin}, #000 55%, transparent 100%)`;
	const img: React.CSSProperties = {position: 'absolute', inset: 0, width: w, height: h, objectFit: fit, objectPosition: origin, background: bg};
	return (
		<div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: bg}}>
			<Img src={src} style={{...img, transform: `scale(${(1 + 0.03 * p).toFixed(4)})`, transformOrigin: origin}} />
			<div style={{position: 'absolute', inset: 0, maskImage: mask, WebkitMaskImage: mask}}>
				<Img src={src} style={{...img, transform: `scale(${(1 + 0.07 * p).toFixed(4)})`, transformOrigin: origin}} />
			</div>
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 75% at 50% 50%, rgba(10,13,18,0) 55%, rgba(10,13,18,0.55) 100%)'}} />
			<Grain w={w} h={h} o={0.05} />
		</div>
	);
};
