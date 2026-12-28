import React from 'react';
import {Composition, Folder} from 'remotion';
import {video} from '../lib/remotion/brand';
import {loadBrandFonts} from '../lib/remotion/fonts';
import {EngineCheck} from './dev/EngineCheck';
import {PlugCheck} from './dev/PlugCheck';
import {HullCheck} from './dev/HullCheck';
import {FourMissingBolts} from '../films/four-missing-bolts/remotion/Film';
import {FILM_FRAMES} from '../films/four-missing-bolts/remotion/timing';
import {EastPalestine} from '../films/east-palestine/remotion/Film';
import {FILM_FRAMES as EP_FRAMES} from '../films/east-palestine/remotion/timing';
import {Titan} from '../films/titan/remotion/Film';
import {FILM_FRAMES as TITAN_FRAMES} from '../films/titan/remotion/timing';
import {ThumbBearing} from '../films/east-palestine/remotion/thumb/ThumbBearing';
import {ThumbPoster} from '../films/east-palestine/remotion/thumb/ThumbPoster';
import {Short, calcShortMetadata, SHORT_W, SHORT_H} from '../lib/remotion/Short';
import type {ShortProps} from '../lib/remotion/Short';
import {Reel, calcReelMetadata, REEL_W, REEL_H} from '../lib/remotion/Reel';
import type {ReelProps} from '../lib/remotion/Reel';
import {ChannelShort, CS_W, CS_H, csFrames} from '../films/channel-shorts/remotion/ChannelShort';
import {ReelMyths} from '../lib/remotion/ReelMyths';
import {HeroCheck as LptHeroCheck} from '../films/lpt-goes-steel/remotion/dev';
import {LptSteel} from '../films/lpt-goes-steel/remotion/Film';
import {FILM_FRAMES as LPT_FRAMES} from '../films/lpt-goes-steel/remotion/timing';
import {XCheck as PotomacXCheck} from '../films/potomac-midair/remotion/dev';
import {Potomac} from '../films/potomac-midair/remotion/Film';
import {FILM_FRAMES as POTOMAC_FRAMES} from '../films/potomac-midair/remotion/timing';
import {AirCheck, CaravanCheck, SpeedTraceCheck} from '../films/bering-air-445/remotion/dev';
import {Act4 as BeringAct4, ACT4_TO as BERING_ACT4_TO} from '../films/bering-air-445/remotion/scenes/act4';
import {Act2 as BeringAct2, ACT2_TO as BERING_ACT2_TO} from '../films/bering-air-445/remotion/scenes/act2';
import {Act3 as BeringAct3, ACT3_TO as BERING_ACT3_TO} from '../films/bering-air-445/remotion/scenes/act3';
import {TeeCheck as WestTeeCheck} from '../films/west-reading/remotion/dev';
import {RACK_CHECK_FRAMES, RackCheck, SUB_CHECK_FRAMES, SubCheck} from '../films/titan-warned/remotion/dev';
import {TitanWarnedFilm, FILM_FRAMES as TW_FILM_FRAMES} from '../films/titan-warned/remotion/film';
import {WestReadingFilm, FILM_FRAMES as WEST_FILM_FRAMES} from '../films/west-reading/remotion/film';
import {Open as WestOpen, OPEN_FRAMES as WEST_OPEN_FRAMES} from '../films/west-reading/remotion/scenes/open';
import {BeringFilm, FILM_FRAMES as BERING_FILM_FRAMES} from '../films/bering-air-445/remotion/film';
import {Open as BeringOpen, OPEN_FRAMES as BERING_OPEN_FRAMES} from '../films/bering-air-445/remotion/scenes/open';

// Shorts render with --props films/<slug>/shorts/<id>.props.json (scripts/shorts_build.py writes them).
const shortDefaults: ShortProps = {id: 'none', clip: 'shorts/none.mp4', duration: 1, chip: '', hook: [], words: [], sentences: [], cover: 0};

// Reels render with --props films/<slug>/reel/reel.props.json (films/<slug>/reel/build_reel.py writes it).
const reelDefaults: ReelProps = {duration: 1, pic: 'reel/none.mp4', mix: 'reel/none.wav', segments: [], words: [], sentences: [], voEnd: 0};

loadBrandFonts();

// Every film registers its compositions here, inside its own <Folder> (PLAYBOOK §10.1).
export const Root: React.FC = () => (
	<>
		<Folder name="FourMissingBolts">
			<Composition id="FourMissingBolts" component={FourMissingBolts} durationInFrames={FILM_FRAMES} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
		<Folder name="Titan">
			<Composition id="Titan" component={Titan} durationInFrames={TITAN_FRAMES} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
		<Folder name="EastPalestine">
			<Composition id="EastPalestine" component={EastPalestine} durationInFrames={EP_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			{/* thumbnails D-F (owner's brief 07 NOV 2026): one still each, 1920x1080, downscaled to 1280x720 */}
			<Composition id="EPThumbD" component={ThumbBearing} durationInFrames={1} fps={video.fps} width={video.width} height={video.height} defaultProps={{headline: ['A BILLING', 'RULE'], accent: 'amber' as const}} />
			<Composition id="EPThumbE" component={ThumbBearing} durationInFrames={1} fps={video.fps} width={video.width} height={video.height} defaultProps={{headline: ['WRITTEN', 'FOR', 'BILLING'], accent: 'amber' as const}} />
			<Composition id="EPThumbG" component={ThumbPoster} durationInFrames={1} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="EPThumbF" component={ThumbBearing} durationInFrames={1} fps={video.fps} width={video.width} height={video.height} defaultProps={{headline: ['CREW', 'NOT', 'TOLD'], accent: 'red' as const}} />
		</Folder>
		<Folder name="LptSteel">
			<Composition id="LptSteel" component={LptSteel} durationInFrames={LPT_FRAMES} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
		<Folder name="Potomac">
			<Composition id="Potomac" component={Potomac} durationInFrames={POTOMAC_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="PotomacXCheck" component={PotomacXCheck} durationInFrames={3} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
		<Folder name="TitanWarned">
			<Composition id="TitanWarnedFilm" component={TitanWarnedFilm} durationInFrames={TW_FILM_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="TwSubCheck" component={SubCheck} durationInFrames={SUB_CHECK_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="TwRackCheck" component={RackCheck} durationInFrames={RACK_CHECK_FRAMES} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
		<Folder name="WestReading">
			<Composition id="WestReadingFilm" component={WestReadingFilm} durationInFrames={WEST_FILM_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="WestOpen" component={WestOpen} durationInFrames={WEST_OPEN_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="WestTeeCheck" component={WestTeeCheck} durationInFrames={240} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
		<Folder name="Bering">
			<Composition id="BeringFilm" component={BeringFilm} durationInFrames={BERING_FILM_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="BeringOpen" component={BeringOpen} durationInFrames={BERING_OPEN_FRAMES} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="BeringAct2" component={BeringAct2} durationInFrames={BERING_ACT2_TO} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="BeringAct3" component={BeringAct3} durationInFrames={BERING_ACT3_TO} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="BeringAct4" component={BeringAct4} durationInFrames={BERING_ACT4_TO} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="CaravanCheck" component={CaravanCheck} durationInFrames={5} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="SpeedTraceCheck" component={SpeedTraceCheck} durationInFrames={4} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="AirCheck" component={AirCheck} durationInFrames={3} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
		<Folder name="Shorts">
			<Composition id="Short" component={Short} durationInFrames={60} fps={video.fps} width={SHORT_W} height={SHORT_H} defaultProps={shortDefaults} calculateMetadata={calcShortMetadata} />
		</Folder>
		<Folder name="ChannelShorts">
			{(['boeing', 'titan', 'channel'] as const).map((id) => (
				<Composition key={id} id={`Channel-${id}`} component={ChannelShort} durationInFrames={csFrames(id)} fps={video.fps} width={CS_W} height={CS_H} defaultProps={{id}} />
			))}
		</Folder>
		<Folder name="Reels">
			<Composition id="Reel" component={Reel} durationInFrames={60} fps={video.fps} width={REEL_W} height={REEL_H} defaultProps={reelDefaults} calculateMetadata={calcReelMetadata} />
			<Composition id="ReelMyths" component={ReelMyths} durationInFrames={60} fps={video.fps} width={REEL_W} height={REEL_H} defaultProps={reelDefaults} calculateMetadata={calcReelMetadata} />
		</Folder>
		<Folder name="Dev">
			<Composition id="LptHeroCheck" component={LptHeroCheck} durationInFrames={4} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="PlugCheck" component={PlugCheck} durationInFrames={4} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="HullCheck" component={HullCheck} durationInFrames={241} fps={video.fps} width={video.width} height={video.height} />
			<Composition id="EngineCheck" component={EngineCheck} durationInFrames={600} fps={video.fps} width={video.width} height={video.height} />
		</Folder>
	</>
);
