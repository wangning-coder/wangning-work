export type AvatarState =
  | 'queued'
  | 'working'
  | 'retrying'
  | 'done'
  | 'failed';

export type AvatarHeadShape =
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

export interface ResolvedAvatarAppearance {
  readonly id: string;
  readonly shape: AvatarHeadShape;
  readonly roundness?: number;
  readonly shapeOptions: Readonly<{
    petals?: number;
    sides?: number;
  }>;
  readonly color: string;
  readonly eyeColor: string;
}

export function resolveAvatarAppearance(
  identity: string,
  groupKey?: string
): ResolvedAvatarAppearance;
export function resetAvatarAssignments(groupKey?: string): void;

export class TianxiAvatar extends HTMLElement {
  identity: string;
  group: string;
  state: AvatarState;
  expanded: boolean;
  readonly resolvedAppearance: ResolvedAvatarAppearance;
  setIdentity(identity: string): this;
  setGroup(groupKey: string): this;
  setState(state: AvatarState): this;
  setExpanded(expanded: boolean): this;
}

declare global {
  interface HTMLElementTagNameMap {
    'tianxi-avatar': TianxiAvatar;
  }
}
