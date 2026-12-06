import timing from '../vo/timing.json';
import {ClipEntry} from './kit';

/** A released-audio or hearing clip on the film's clock (vo/timing.json, from script/holds.json). */
export const clipOf = (id: string): ClipEntry => {
	const c = (timing.clips as ClipEntry[]).find((x) => x.clip === id);
	if (!c) throw new Error(`no clip ${id}`);
	return c;
};
