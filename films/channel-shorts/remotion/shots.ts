import {colors} from '../../../lib/remotion/brand';

/** A camera view in the picture's own pixels: centre x, y and visible width w; t = when it is reached (default: shot ends). */
export type View = {x: number; y: number; w: number; t?: number};
export type Shot = {
	from: number;
	to: number;
	img?: string;
	video?: string;
	w: number;
	h: number;
	views: View[];
	page?: boolean;
	label?: string;
	honesty?: string;
	shade?: number;
	hl?: {x: number; y: number; w: number; h: number; at: number; d: number}[];
	cover?: {x: number; y: number; w: number; h: number; text: string}[];
	covers?: {img: string; at: number; x: number; y: number; w: number; r: number}[];
	big?: {at: number; text?: string; count?: {from: number; to: number; d: number}; sub?: string; tone: string; size?: number; top?: number};
	plug?: {rings: number; red: number};
	/** a strip of the real page, enlarged across the frame, panning along its line (x = left edge, w = visible width) */
	slip?: {img: string; y: number; h: number; w: number; x0: number; x1: number; t0: number; t1: number; hl: {x: number; y: number; w: number; h: number; at: number; d: number}[]};
};
const PAGE = {w: 2210, h: 2860, page: true} as const;
const VID = {w: 1920, h: 1080} as const;
const HOLE = {img: 'ac_hole.jpg', w: 2420, h: 1816, label: 'NTSB PHOTO · ALASKA 1282'} as const;

const PEOPLE = {video: 'ep_people.mp4', ...VID, views: [{x: 890, y: 540, w: 600}, {x: 760, y: 540, w: 570}]} satisfies Partial<Shot>;
/** AIR-25-04 p. 51, the two lines above Figure 18 (the figure itself is a Boeing photograph and is not reproduced) */
const P51 = {img: 'air_p51.jpg', y: 300, h: 132, w: 860} as const;
const threeCovers = (a: number, b: number, c: number): NonNullable<Shot['covers']> => [
	{img: 'rir_cover.jpg', at: a, x: 60, y: 200, w: 760, r: -7},
	{img: 'mir_cover.jpg', at: b, x: 260, y: 330, w: 760, r: 5},
	{img: 'air_cover.jpg', at: c, x: 130, y: 460, w: 800, r: -2},
];

export const SHOTS: Record<'boeing' | 'titan' | 'channel', Shot[]> = {
	boeing: [
		{from: 0, to: 1.95, ...HOLE, views: [{x: 2030, y: 560, w: 940}, {x: 2030, y: 560, w: 880}], label: 'NTSB · AMERICA’S ACCIDENT INVESTIGATORS', covers: [{img: 'air_cover.jpg', at: 0, x: 90, y: 420, w: 860, r: -3}]},
		{from: 1.95, to: 4.5, ...HOLE, views: [{x: 1900, y: 700, w: 1000}, {x: 1980, y: 640, w: 900}], shade: 0.35, label: 'NTSB AIR-25-04 · PAGE 51', slip: {...P51, x0: 250, x1: 960, t0: 2.0, t1: 4.0, hl: [{x: 578, y: 316, w: 580, h: 48, at: 2.0, d: 0.7}]}},
		{from: 4.5, to: 10.05, w: 1080, h: 1920, views: [{x: 540, y: 960, w: 1080}], honesty: 'RECONSTRUCTION', label: 'AFTER NTSB AIR-25-04, FIG. 18', plug: {rings: 6.8, red: 8.95}, big: {at: 8.95, text: 'NO BOLTS', tone: colors.red, size: 170, top: 800}},
		{from: 10.05, to: 11.65, ...HOLE, views: [{x: 1500, y: 800, w: 1000}, {x: 1700, y: 740, w: 980}], shade: 0.45, big: {at: 10.05, count: {from: 1, to: 108, d: 0.75}, sub: 'DAYS LATER', tone: colors.amber, size: 380, top: 560}},
		{from: 11.65, to: 12.85, ...HOLE, views: [{x: 1960, y: 600, w: 1000}, {x: 2060, y: 520, w: 720}]},
		{from: 12.85, to: 13.65, img: 'air_cabin.jpg', w: 1430, h: 848, views: [{x: 330, y: 420, w: 470}, {x: 300, y: 420, w: 440}], label: 'NTSB PHOTO · ROW 26'},
		{from: 13.65, to: 15.95, img: 'air_plug.jpg', w: 1431, h: 1116, views: [{x: 345, y: 470, w: 625}, {x: 345, y: 470, w: 580}], shade: 0.2, label: 'NTSB AIR-25-04 · PAGE 51', slip: {...P51, x0: 380, x1: 730, t0: 13.7, t1: 15.2, hl: [{x: 520, y: 370, w: 1052, h: 48, at: 13.9, d: 1.3}]}},
		{from: 15.95, to: 18.4, ...PEOPLE, shade: 0.35, label: 'OFFICIAL RECORDS', covers: threeCovers(16.05, 16.45, 16.9)},
		{from: 18.4, to: 99, ...HOLE, views: [{x: 2030, y: 560, w: 940}], shade: 0.35, covers: [{img: 'air_cover.jpg', at: 0, x: 90, y: 420, w: 860, r: -3}], label: 'IT WAS IN THE REPORT'},
	],
	titan: [
		{from: 0, to: 1.85, video: 'rov_tail.mp4', ...VID, views: [{x: 1150, y: 540, w: 600}, {x: 1150, y: 540, w: 560}], label: 'NTSB · AMERICA’S ACCIDENT INVESTIGATORS', covers: [{img: 'mir_cover.jpg', at: 0, x: 90, y: 420, w: 860, r: 3}]},
		{from: 1.85, to: 3.95, video: 'rov_wreck.mp4', ...VID, views: [{x: 1000, y: 540, w: 600}, {x: 1040, y: 540, w: 560}], label: 'NTSB MIR-25-36 · FINDINGS', slip: {img: 'mir_find.jpg', y: 1052, h: 132, w: 860, x0: 380, x1: 830, t0: 1.9, t1: 3.4, hl: [{x: 752, y: 1070, w: 904, h: 48, at: 1.95, d: 1.8}]}},
		{from: 3.95, to: 6.3, video: 'rov_tail.mp4', ...VID, views: [{x: 1240, y: 540, w: 600}, {x: 1260, y: 540, w: 560}], shade: 0.25, label: 'US COAST GUARD VIDEO · 22 JUN 2023', big: {at: 3.95, count: {from: 1, to: 11, d: 0.45}, sub: 'MONTHS BEFORE', tone: colors.amber, size: 380, top: 480}},
		{from: 6.3, to: 8.25, video: 'rov_tail.mp4', ...VID, views: [{x: 1100, y: 540, w: 600}, {x: 1140, y: 540, w: 560}], label: 'NTSB MIR-25-36 · PAGE 28', slip: {img: 'mir_p28.jpg', y: 664, h: 132, w: 860, x0: 240, x1: 640, t0: 6.4, t1: 7.9, hl: [{x: 256, y: 682, w: 940, h: 48, at: 6.4, d: 1.4}]}},
		{from: 8.25, to: 9.75, img: 'mir_p44.jpg', ...PAGE, views: [{x: 1330, y: 640, w: 900}, {x: 1400, y: 640, w: 640}], label: 'NTSB MIR-25-36 · FIG. 19', hl: [{x: 1236, y: 548, w: 270, h: 96, at: 8.65, d: 0.4}]},
		{from: 9.75, to: 12.85, img: 'mir_p44.jpg', ...PAGE, views: [{x: 1050, y: 1900, w: 1500, t: 9.75}, {x: 1540, y: 1960, w: 620, t: 12.0}, {x: 1540, y: 1960, w: 590}], label: 'NTSB MIR-25-36 · FIG. 20', hl: [{x: 1498, y: 1862, w: 212, h: 104, at: 11.95, d: 0.35}]},
		{from: 12.85, to: 15.2, video: 'rov_tail.mp4', ...VID, views: [{x: 1100, y: 540, w: 600}, {x: 1140, y: 540, w: 560}], label: 'NTSB MIR-25-36 · PAGE 28', slip: {img: 'mir_p28.jpg', y: 1004, h: 132, w: 900, x0: 250, x1: 1050, t0: 13.0, t1: 14.4, hl: [{x: 903, y: 1023, w: 765, h: 48, at: 12.95, d: 0.9}, {x: 256, y: 1080, w: 382, h: 48, at: 12.95, d: 0.4}]}, big: {at: 13.95, text: '×2', tone: colors.amber, size: 260, top: 300}},
		{from: 15.2, to: 19.7, video: 'rov_wreck.mp4', ...VID, views: [{x: 1000, y: 540, w: 600}, {x: 1060, y: 540, w: 560}], label: 'US COAST GUARD VIDEO · 22 JUN 2023'},
		{from: 19.7, to: 21.95, img: 'mir_p44.jpg', ...PAGE, views: [{x: 1540, y: 1960, w: 760}, {x: 1540, y: 1960, w: 560}], label: 'NTSB MIR-25-36 · PAGE 44', hl: [{x: 1498, y: 1862, w: 212, h: 104, at: 19.0, d: 0.1}]},
		{from: 21.95, to: 24.6, ...PEOPLE, shade: 0.35, label: 'OFFICIAL RECORDS', covers: threeCovers(22.0, 22.4, 22.9)},
		{from: 24.6, to: 99, video: 'rov_tail.mp4', ...VID, views: [{x: 1150, y: 540, w: 600}], shade: 0.3, covers: [{img: 'mir_cover.jpg', at: 0, x: 90, y: 420, w: 860, r: 3}], label: 'IT WAS IN THE REPORT'},
	],
	channel: [
		{from: 0, to: 4.8, ...PEOPLE, label: 'NTSB INVESTIGATORS · OHIO, FEB 2023'},
		{from: 4.8, to: 6.45, video: 'ep_wreck.mp4', ...VID, views: [{x: 900, y: 540, w: 600}, {x: 900, y: 540, w: 570}], shade: 0.4, label: 'PUBLIC RECORDS', covers: threeCovers(4.85, 5.15, 5.55)},
		{from: 6.45, to: 9.85, video: 'rov_tail.mp4', ...VID, views: [{x: 1150, y: 540, w: 600}, {x: 1230, y: 540, w: 560}], label: 'TITAN · US COAST GUARD VIDEO'},
		{from: 9.85, to: 12.1, video: 'rov_wreck.mp4', ...VID, views: [{x: 1000, y: 540, w: 600}, {x: 1060, y: 540, w: 560}], shade: 0.3, label: 'NTSB MIR-25-36', big: {at: 9.85, count: {from: 1, to: 11, d: 0.45}, sub: 'MONTHS BEFORE', tone: colors.amber, size: 380, top: 480}},
		{from: 12.1, to: 14.75, img: 'rir_hbd.jpg', w: 1430, h: 1371, views: [{x: 800, y: 640, w: 770}, {x: 790, y: 560, w: 600}], label: 'NTSB PHOTO · A TRACKSIDE DETECTOR'},
		{from: 14.75, to: 18.5, img: 'rir_p104.jpg', ...PAGE, views: [{x: 1000, y: 780, w: 1300, t: 14.75}, {x: 900, y: 960, w: 700, t: 16.2}, {x: 900, y: 960, w: 640}], label: 'NTSB RIR-24-05 · PAGE 104', hl: [{x: 596, y: 1068, w: 590, h: 96, at: 17.2, d: 0.5}]},
		{from: 18.5, to: 22.75, w: 1080, h: 1920, views: [{x: 540, y: 960, w: 1080}], honesty: 'RECONSTRUCTION', label: 'AFTER NTSB AIR-25-04, FIG. 18', plug: {rings: 20.7, red: 21.6}, big: {at: 21.6, text: 'NO BOLTS', tone: colors.red, size: 170, top: 800}},
		{from: 22.75, to: 24.5, ...HOLE, views: [{x: 1500, y: 800, w: 1000}, {x: 1700, y: 740, w: 980}], shade: 0.45, big: {at: 22.75, count: {from: 1, to: 108, d: 0.6}, sub: 'DAYS BEFORE', tone: colors.amber, size: 380, top: 560}},
		{from: 24.5, to: 26.05, ...HOLE, views: [{x: 1960, y: 600, w: 1000}, {x: 2060, y: 520, w: 720}]},
		{from: 26.05, to: 27.8, video: 'ep_wreck.mp4', ...VID, views: [{x: 900, y: 540, w: 600}, {x: 900, y: 540, w: 560}], shade: 0.4, label: 'OFFICIAL RECORDS', covers: threeCovers(26.1, 26.45, 26.85)},
		{from: 27.8, to: 29.1, video: 'rov_wreck.mp4', ...VID, views: [{x: 1000, y: 540, w: 600}, {x: 1040, y: 540, w: 560}], label: 'NTSB MIR-25-36 · FINDINGS', slip: {img: 'mir_find.jpg', y: 1052, h: 132, w: 860, x0: 560, x1: 830, t0: 27.8, t1: 28.8, hl: [{x: 752, y: 1070, w: 904, h: 48, at: 27.85, d: 0.9}]}},
		{from: 29.1, to: 99, ...PEOPLE, shade: 0.3, covers: [{img: 'air_cover.jpg', at: 0, x: 90, y: 420, w: 860, r: -3}], label: 'IT WAS IN THE REPORT'},
	],
};
