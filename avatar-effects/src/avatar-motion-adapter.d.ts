import type { TianxiAvatar, AvatarState } from './tianxi-avatar.js';

export type { AvatarState };

export const AVATAR_STATES: readonly AvatarState[];

export interface AvatarStateOptions {
  expanded?: boolean;
}

export function applyAvatarState(
  avatar: TianxiAvatar,
  state: AvatarState,
  options?: AvatarStateOptions
): void;

export interface SequenceOptions {
  delay?: number;
}

export function revealAvatarSequence(
  items: Iterable<Element>,
  options?: SequenceOptions
): () => void;
