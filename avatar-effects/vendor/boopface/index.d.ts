export type BoopFaceAction =
  | 'idle'
  | 'bored'
  | 'waiting'
  | 'waiting-spin'
  | 'waiting-wrap'
  | 'waiting-wave'
  | 'waiting-bloom'
  | 'waiting-cross'
  | 'input'
  | 'listening'
  | 'speaking'
  | 'affirm'
  | 'success'
  | 'failure'
  | 'wary'
  | 'inspect'
  | 'angry'
  | 'refuse'
  | 'surprise'
  | 'love'
  | 'random'
  | 'sleep'
  | 'wake'
  // 0.9: new expressions.
  | 'bow'
  | 'shake'
  | 'observe'
  | 'think'
  | 'ponder'
  | 'shape-wait'
  | 'bounce'
  | 'smug-bounce'
  | 'dizzy'
  | 'wink'
  | 'smug'
  // 0.10: new expressions (loaded the first time one plays).
  | 'fly-left'
  | 'fly-right'
  | 'fly-up'
  | 'fly-down'
  | 'sneeze'
  | 'puppy-eyes'
  | 'doze'
  | 'beat'
  | BoopFaceDeprecatedAction;

/**
 * Older names that still play the same action but log a one-time deprecation
 * notice. They are removed in 1.0.
 */
export type BoopFaceDeprecatedAction =
  | 'wait'
  | 'send'
  | 'failed'
  | 'fail'
  | 'warning'
  | 'verify'
  | 'review'
  | 'blocked'
  | 'policy-blocked'
  | 'error'
  | 'system-error'
  | 'connection-error'
  | 'slot';

/**
 * Skin numbers for the `skin` attribute and `setSkin()`: the series number
 * followed by two digits, so `305` is the fifth skin of series 3. A number is
 * permanent; titles may be reworded, numbers never change and are never reused.
 */
export type BoopFaceSkin =
  | '101' | '102' | '103' | '104' | '105' | '106' | '201' | '202' | '203' | '204' | '205' | '206'
  | '301' | '302' | '303' | '304' | '305' | '306' | '307' | '308' | '309' | '310' | '311' | '312'
  | '401' | '402' | '403' | '404' | '405' | '406' | '501' | '502' | '503' | '504' | '505' | '506'
  | '507' | '508' | '509' | '510' | '511' | '512' | '601' | '602' | '603' | '604' | '605' | '606'
  | '607' | '608' | '609' | '610' | '611' | '612' | '613' | '614' | '615' | '616' | '701' | '702'
  | '703' | '704' | '705' | '706' | '707' | '708' | '709' | '710' | '711' | '712' | '801' | '802'
  | '803' | '804' | '805' | '806' | '901' | '902' | '903' | '904' | '905' | '906' | '907' | '908'
  | '909' | '910' | '911' | '912' | '913' | '914' | '915' | '916' | '917' | '918' | '919' | '920'
  | '921' | '922' | '923' | '924' | '925' | '926' | '927' | '928' | '929' | '930' | '1001' | '1002'
  | '1003' | '1004' | '1005' | '1006' | '1007' | '1008' | '1009' | '1010' | '1011' | '1012' | '1101' | '1102'
  | '1103' | '1104' | '1105' | '1106' | '1201' | '1202' | '1203' | '1204' | '1205' | '1206' | '1207' | '1208'
  | '1209' | '1210' | '1301' | '1302' | '1303' | '1304' | '1305' | '1401' | '1402' | '1403' | '1404' | '1405'
  | '1406' | '1407' | '1408' | '1409' | '1410' | '1411' | '1412' | '1501' | '1502' | '1503' | '1504' | '1505'
  | '1506' | '1507' | '1508' | '1509' | '1510' | '1511' | '1512' | '1513' | '1514' | '1515' | '1516' | '1517'
  | '1518' | '1519' | '1520' | '1521' | '1522' | '1523' | '1524' | '1525' | '1526' | '1601' | '1602' | '1603'
  | '1604' | '1605' | '1606' | '1607' | '1608' | '1609' | '1610' | '1611' | '1612' | '1701' | '1702' | '1703'
  | '1704' | '1705' | '1706' | '1707' | '1708' | '1709' | '1710' | '1711' | '1712' | '1713' | '1714' | '1715'
  | '1716' | '1717' | '1801' | '1802' | '1803' | '1804' | '1805' | '1806' | '1807' | '1808' | '1809' | '1810'
  | '1901' | '1902' | '1903' | '1904' | '1905' | '1906' | '1907' | '1908' | '1909' | '1910' | '1911' | '1912'
  | '1913' | '1914' | '1915' | '1916' | '1917' | '1918' | '1919' | '1920' | '1921' | '1922' | '1923' | '1924'
  | '2101' | '2102' | '2103' | '2104' | '2105' | '2106' | '2107' | '2108' | '2109' | '2110' | '2111' | '2112'
  | '2113' | '2114' | '2201' | '2202' | '2203' | '2204' | '2205' | '2206' | '2207' | '2301' | '2302' | '2303'
  | '2304' | '2305' | '2306' | '2307' | '2308' | '2309';

/** Display information for one skin. */
export interface BoopFaceSkinInfo {
  /** The series id, such as `'glaze'` or `'metal'`. */
  readonly series: string;
  /** Chinese title. */
  readonly title: string;
  /** English title. */
  readonly titleEn: string;
  /** Representative colors, light to dark. */
  readonly base: readonly string[];
  /**
   * Whether `eye-color` can repaint this skin's eyes. Skins whose eyes are part
   * of their design (raised, glassy or patterned) keep their colour; on every
   * skin `eye-color="transparent"` still makes the eyes see-through.
   */
  readonly eyeColor: boolean;
}

/** A group of related skins, in gallery order. */
export interface BoopFaceSkinSeries {
  readonly id: string;
  /** The first digits of every skin number in the series. */
  readonly number: number;
  readonly title: string;
  readonly titleEn: string;
  readonly skins: readonly BoopFaceSkin[];
}

/** Every skin number, in gallery order. */
export declare const SKIN_NAMES: readonly BoopFaceSkin[];
/** Titles and colors for every skin, by number. */
export declare const SKINS: Readonly<Record<BoopFaceSkin, BoopFaceSkinInfo>>;
/** The skin series, in gallery order. */
export declare const SKIN_SERIES: readonly BoopFaceSkinSeries[];
/**
 * Skin painters download the first time a skin is used, so the first skin shows
 * a moment after it is set. Await this to load them in advance.
 */
export declare function loadSkins(): Promise<void>;

/**
 * Head shapes for `setHeadShape()` and the `head-shape` attribute (0.10). Only
 * `original`, `bot` and `retro-bot` wear the antenna; the others hide it, and
 * the page's own antenna setting comes back with a shape that can wear it.
 */
export type BoopFaceHeadShape =
  | 'original'
  | 'flower'
  | 'polygon'
  | 'pillow'
  | 'cloud'
  | 'ghost'
  | 'bot'
  | 'fire'
  | 'cat'
  | 'water'
  | 'alien'
  | 'helmet'
  | 'retro-bot';

export interface BoopFaceHeadShapeOptions {
  /** `flower` only: 4 to 8 petals (default 5). */
  petals?: number;
  /** `polygon` only: 3 to 6 sides (default 6). */
  sides?: number;
}

/** Every head shape name, in gallery order. */
export declare const HEAD_SHAPES: readonly BoopFaceHeadShape[];

/** Palettes of the colourful voice look (0.10), for `setVoiceLook()` and the `voice-look` attribute. */
export type BoopFaceVoiceLook = 'colorful' | 'ocean' | 'sunset' | 'forest' | 'candy' | 'ice' | 'gold' | 'mono';
/** Every voice look palette. */
export declare const VOICE_LOOKS: readonly BoopFaceVoiceLook[];

export type BoopFaceState =
  | 'idle'
  | 'happy'
  | 'sad'
  | 'angry'
  | 'sleepy'
  | 'input'
  | 'sleep'
  | 'surprise'
  | 'love'
  | 'random'
  | 'waiting'
  | 'listening'
  | 'speaking'
  | 'wary'
  | 'refuse'
  | 'inspect'
  | 'failure'
  | 'squeeze'
  | 'antenna-drag';

export type BoopFaceCanonicalAction =
  | 'idle'
  | 'bored'
  | 'waiting'
  | 'input'
  | 'listening'
  | 'speaking'
  | 'affirm'
  | 'success'
  | 'failure'
  | 'wary'
  | 'inspect'
  | 'angry'
  | 'refuse'
  | 'surprise'
  | 'love'
  | 'random'
  | 'sleep'
  | 'wake'
  | 'bow'
  | 'shake'
  | 'observe'
  | 'think'
  | 'ponder'
  | 'shape-wait'
  | 'bounce'
  | 'smug-bounce'
  | 'dizzy'
  | 'wink'
  | 'smug'
  | 'fly-left'
  | 'fly-right'
  | 'fly-up'
  | 'fly-down'
  | 'sneeze'
  | 'puppy-eyes'
  | 'doze'
  | 'beat'
  | 'reaction'
  | 'squeeze'
  | 'antenna-drag';

export type BoopFaceActionPhase = 'start' | 'end' | 'cancel';
export type BoopFaceActionSource = 'api' | 'interaction' | 'automatic';
export type BoopFaceWakeOn = 'activity' | 'interaction' | 'manual';
export type BoopFaceMotion = 'auto' | 'reduce' | 'full';
export interface BoopFaceWaitingOptions {
  /** `bloom` is the voice set's thinking style: two crossed ovals that breathe and turn. */
  variant?: 'default' | 'spin' | 'wrap' | 'wave' | 'bloom' | 'cross';
}

export interface BoopFaceActionStateDetail {
  action: BoopFaceCanonicalAction;
  phase: BoopFaceActionPhase;
  source: BoopFaceActionSource;
}

export interface BoopFaceEventMap extends HTMLElementEventMap {
  'face-state': CustomEvent<{ state: BoopFaceState }>;
  'action-state': CustomEvent<BoopFaceActionStateDetail>;
  'head-roundness-change': CustomEvent<{ value: number; version: string }>;
}

export declare class BoopFace extends HTMLElement {
  play(action: BoopFaceAction): this | Promise<void>;
  reset(): this;
  sleep(): this | Promise<void>;
  wake(): this | Promise<void>;
  input(active?: boolean): this | Promise<void>;
  startWaiting(options?: BoopFaceWaitingOptions): Promise<this>;
  stopWaiting(): this;
  /** Voice conversation: both eyes merge into one that swells with the user's voice. */
  startListening(): Promise<this>;
  /** Voice conversation: the eyes split back and stretch with the reply. */
  startSpeaking(): Promise<this>;
  /**
   * Loudness from 0 (silent) to 1 (loud) while listening or speaking; a pair
   * `[low, high]` drives the left and right eye separately while speaking.
   * Without it, speaking keeps a rhythm of its own and listening holds still.
   */
  setVoiceLevel(level: number | readonly [number, number]): this;
  setPointerFollow(enabled?: boolean): this;
  /** Idle eyes look around now and then (default); false keeps them looking straight ahead. Also the `idle-gaze` attribute. */
  setIdleGaze(enabled?: boolean): this;
  /** @deprecated Removed in 0.6; does nothing and logs a one-time notice. Deleted in 1.0. */
  setAntennaFlash(enabled?: boolean): this;
  setPressSqueeze(enabled?: boolean): this;
  setAntennaDrag(enabled?: boolean): this;
  setHeadRoundness(value?: number): this;
  /**
   * Swaps the head's outline; eyes, 3D body and antenna follow, and every
   * expression, skin and interaction keeps working. The shape code (about
   * 9 KB gzipped) downloads the first time a shape other than `original` is
   * used, in the full and the lite build. Same as the `head-shape` attribute.
   * Throws for an unknown name.
   */
  setHeadShape(shape?: BoopFaceHeadShape, options?: BoopFaceHeadShapeOptions): this;
  getHeadShape(): BoopFaceHeadShape;
  /**
   * The colourful voice look: while listening and speaking, coloured light rises
   * from the bottom of the head; while thinking it turns into twinkling dots;
   * a flowing colour ring runs around the edge. Works on the plain head and
   * every skin. `null` turns it off. Its code downloads the first time it is
   * turned on. Same as the `voice-look` attribute. Throws for an unknown palette.
   */
  setVoiceLook(look?: BoopFaceVoiceLook | null): this;
  getVoiceLook(): BoopFaceVoiceLook | null;
  /**
   * Flat drawing ('2d', the default) or the layered 3D head ('3d') that turns
   * for real. Same as the `view` attribute.
   */
  setView(view?: '2d' | '3d'): this;
  readonly view: '2d' | '3d';
  /**
   * Eye colour, over a skin's own too (not on skins whose `eyeColor` is
   * false). `'transparent'` cuts the eyes out of the head on every skin, so
   * whatever is behind the avatar shows in them. `null` restores it.
   * Same as the `eye-color` attribute.
   */
  setEyeColor(color?: string | null): this;
  /** Stroking the forehead makes the avatar nuzzle in (on by default). Also the `petting` attribute. */
  setPetting(enabled?: boolean): this;
  getHeadRoundness(): number;
  /**
   * Dresses the head in a numbered skin with light that follows the pointer.
   * Same as the `skin` attribute; `null` or `'none'` returns to the flat color.
   * Throws for an unknown number.
   */
  setSkin(skin?: BoopFaceSkin | number | 'none' | null): this;
  getSkin(): BoopFaceSkin | null;
  noteActivity(wake?: boolean): void;

  addEventListener<K extends keyof BoopFaceEventMap>(
    type: K,
    listener: (this: BoopFace, event: BoopFaceEventMap[K]) => unknown,
    options?: boolean | AddEventListenerOptions,
  ): void;

  removeEventListener<K extends keyof BoopFaceEventMap>(
    type: K,
    listener: (this: BoopFace, event: BoopFaceEventMap[K]) => unknown,
    options?: boolean | EventListenerOptions,
  ): void;
}

export declare const VERSION: string;

/**
 * What an AI agent is doing, as understood by `connectAgent()`.
 * Busy states (`thinking`, `tool`, `replying`, `speaking`) and `listening` keep
 * looping until the next state.
 */
export type BoopFaceAgentState =
  | 'idle'
  | 'typing'
  | 'listening'
  | 'thinking'
  | 'tool'
  | 'replying'
  | 'speaking'
  | 'approval'
  | 'done'
  | 'error'
  | 'refused'
  | 'cancelled';

/** An action name, a function that drives the avatar itself, or `null`/`false` to show nothing. */
export type BoopFaceAgentAction =
  | Exclude<BoopFaceAction, BoopFaceDeprecatedAction>
  | ((avatar: BoopFace, state: BoopFaceAgentState) => unknown)
  | null
  | false;

export interface BoopFaceAgentOptions {
  /** Replace the expression shown for any state. */
  actions?: Partial<Record<BoopFaceAgentState, BoopFaceAgentAction>>;
  /** Called after every state change, for status text or logging. */
  onChange?: (state: BoopFaceAgentState, previous: BoopFaceAgentState) => void;
}

export interface BoopFaceAgent {
  /** The current state. */
  readonly state: BoopFaceAgentState;
  readonly avatar: BoopFace;
  /**
   * Reads one stream item: an AG-UI event, an OpenAI Responses, Realtime or Chat
   * Completions event, an Anthropic Messages event, a Vercel AI SDK stream part, a useChat
   * status, or a state word such as `'thinking'`. Unrecognized items are ignored.
   */
  handle(event: unknown): BoopFaceAgentState;
  /**
   * Passes a stream through unchanged while the avatar follows it. A clean end
   * counts as done, a thrown error as error, an abort or early stop as cancelled.
   */
  track<T>(stream: AsyncIterable<T> | Iterable<T> | ReadableStream<T>): AsyncGenerator<T, void, undefined>;
  /**
   * Lets the eyes follow real sound: `input` (the microphone) while listening,
   * `output` (the reply) while speaking. Each is a MediaStream or an
   * `<audio>` / `<video>` element. Returns a function that disconnects them.
   */
  connectAudio(sources: {
    input?: MediaStream | HTMLMediaElement;
    output?: MediaStream | HTMLMediaElement;
  }): () => void;
  /** Back to idle. */
  reset(): BoopFaceAgentState;
}

/** Lets an AI stream drive the avatar's expressions. */
export declare function connectAgent(avatar: BoopFace | string, options?: BoopFaceAgentOptions): BoopFaceAgent;

export default BoopFace;

/** @deprecated Renamed to BoopFace in 0.8; the old names go away in 1.0. */
export { BoopFace as AgentRobotAvatar };
/** @deprecated Use BoopFaceAction. */
export type AgentRobotAvatarAction = BoopFaceAction;
/** @deprecated Use BoopFaceActionPhase. */
export type AgentRobotAvatarActionPhase = BoopFaceActionPhase;
/** @deprecated Use BoopFaceActionSource. */
export type AgentRobotAvatarActionSource = BoopFaceActionSource;
/** @deprecated Use BoopFaceActionStateDetail. */
export type AgentRobotAvatarActionStateDetail = BoopFaceActionStateDetail;
/** @deprecated Use BoopFaceCanonicalAction. */
export type AgentRobotAvatarCanonicalAction = BoopFaceCanonicalAction;
/** @deprecated Use BoopFaceDeprecatedAction. */
export type AgentRobotAvatarDeprecatedAction = BoopFaceDeprecatedAction;
/** @deprecated Use BoopFaceEventMap. */
export type AgentRobotAvatarEventMap = BoopFaceEventMap;
/** @deprecated Use BoopFaceMotion. */
export type AgentRobotAvatarMotion = BoopFaceMotion;
/** @deprecated Use BoopFaceSkin. */
export type AgentRobotAvatarSkin = BoopFaceSkin;
/** @deprecated Use BoopFaceSkinInfo. */
export type AgentRobotAvatarSkinInfo = BoopFaceSkinInfo;
/** @deprecated Use BoopFaceSkinSeries. */
export type AgentRobotAvatarSkinSeries = BoopFaceSkinSeries;
/** @deprecated Use BoopFaceState. */
export type AgentRobotAvatarState = BoopFaceState;
/** @deprecated Use BoopFaceWaitingOptions. */
export type AgentRobotAvatarWaitingOptions = BoopFaceWaitingOptions;
/** @deprecated Use BoopFaceWakeOn. */
export type AgentRobotAvatarWakeOn = BoopFaceWakeOn;

declare global {
  interface HTMLElementTagNameMap {
    'boop-face': BoopFace;
    /** @deprecated Use <boop-face>. */
    'agent-robot-avatar': BoopFace;
  }
}

