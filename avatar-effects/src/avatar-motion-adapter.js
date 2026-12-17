export const AVATAR_STATES = Object.freeze([
  'queued',
  'working',
  'retrying',
  'done',
  'failed'
]);

export function applyAvatarState(avatar, state, options = {}) {
  if (!avatar) return;
  if (typeof options.expanded === 'boolean') avatar.setExpanded(options.expanded);
  avatar.setState(AVATAR_STATES.includes(state) ? state : 'queued');
}

export function revealAvatarSequence(items, options = {}) {
  const nodes = [...items];
  const delay = Math.max(0, options.delay ?? 90);
  const timers = [];

  nodes.forEach(node => {
    node.classList.remove('is-avatar-visible');
  });

  nodes.forEach((node, index) => {
    timers.push(setTimeout(() => {
      node.classList.add('is-avatar-visible');
    }, index * delay));
  });

  return () => {
    timers.forEach(clearTimeout);
    nodes.forEach(node => node.classList.remove('is-avatar-visible'));
  };
}
