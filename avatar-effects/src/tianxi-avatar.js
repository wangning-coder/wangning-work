import '../vendor/boopface/boopface-lite.js';
import { resolveAvatarAppearance } from './avatar-group-assignment.js';

export { resetAvatarAssignments, resolveAvatarAppearance } from './avatar-group-assignment.js';

export const AVATAR_STATES = Object.freeze([
  'queued',
  'working',
  'retrying',
  'done',
  'failed'
]);

export class TianxiAvatar extends HTMLElement {
  static get observedAttributes() {
    return ['avatar-key', 'group-key', 'state', 'expanded', 'size'];
  }

  constructor() {
    super();
    this._identity = 'avatar-0';
    this._groupKey = 'default';
    this._state = 'queued';
    this._expanded = false;
    this._size = 24;
    this._face = null;
    this._ready = customElements.whenDefined('boop-face');
    this._appearanceToken = 0;
    this._motionToken = 0;
    this._hovering = false;
    this._onEnter = () => {
      if (!this._expanded || !this._face) return;
      this._hovering = true;
      this._face.setPointerFollow?.(true);
      if (this._state === 'done') this._face.reset?.();
      else {
        this._face.stopWaiting?.();
        this._face.play?.('smug-bounce');
      }
    };
    this._onLeave = () => {
      if (!this._hovering || !this._face) return;
      this._hovering = false;
      this._face.setPointerFollow?.(false);
      this._syncMotion();
    };
  }

  connectedCallback() {
    this.classList.add('tx-avatar');
    this.setAttribute('role', 'img');
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
    this._readAttributes();
    this._mount();
    this.addEventListener('mouseenter', this._onEnter);
    this.addEventListener('mouseleave', this._onLeave);
    this.addEventListener('focus', this._onEnter);
    this.addEventListener('blur', this._onLeave);
  }

  disconnectedCallback() {
    this.removeEventListener('mouseenter', this._onEnter);
    this.removeEventListener('mouseleave', this._onLeave);
    this.removeEventListener('focus', this._onEnter);
    this.removeEventListener('blur', this._onLeave);
    this._face = null;
  }

  attributeChangedCallback() {
    if (!this.isConnected) return;
    this._readAttributes();
    this._applyAll();
  }

  set identity(value) {
    const next = String(value || 'avatar-0');
    this._identity = next;
    if (this.getAttribute('avatar-key') !== next) this.setAttribute('avatar-key', next);
    else if (this.isConnected) this._applyAll();
  }

  get identity() {
    return this._identity;
  }

  set group(value) {
    const next = String(value || 'default');
    this._groupKey = next;
    if (this.getAttribute('group-key') !== next) this.setAttribute('group-key', next);
    else if (this.isConnected) this._applyAll();
  }

  get group() {
    return this._groupKey;
  }

  set state(value) {
    const next = AVATAR_STATES.includes(value) ? value : 'queued';
    this._state = next;
    this._markState();
    if (this.getAttribute('state') !== next) this.setAttribute('state', next);
    else if (this.isConnected) this._syncMotion();
  }

  get state() {
    return this._state;
  }

  set expanded(value) {
    const next = !!value;
    this._expanded = next;
    if (this.hasAttribute('expanded') !== next) this.toggleAttribute('expanded', next);
    else if (this.isConnected) this._applyAll();
  }

  get expanded() {
    return this._expanded;
  }

  get resolvedAppearance() {
    return resolveAvatarAppearance(this._identity, this._groupKey);
  }

  setIdentity(value) {
    this.identity = value;
    return this;
  }

  setGroup(value) {
    this.group = value;
    return this;
  }

  setState(value) {
    this.state = value;
    return this;
  }

  setExpanded(value) {
    this.expanded = value;
    return this;
  }

  _readAttributes() {
    this._identity = this.getAttribute('avatar-key') || this._identity || 'avatar-0';
    this._groupKey = this.getAttribute('group-key') || this._groupKey || 'default';
    const state = this.getAttribute('state') || this._state || 'queued';
    this._state = AVATAR_STATES.includes(state) ? state : 'queued';
    this._expanded = this.hasAttribute('expanded');
    this._size = Math.max(16, Number(this.getAttribute('size')) || this._size || 24);
    this.dataset.state = this._state;
    this.toggleAttribute('data-expanded', this._expanded);
  }

  _mount() {
    if (this._face) return;
    const face = document.createElement('boop-face');
    face.setAttribute('auto-sleep', '0');
    face.setAttribute('aria-hidden', 'true');
    this.replaceChildren(face);
    this._face = face;
    this._applyAll();
  }

  async _applyAll() {
    const token = ++this._appearanceToken;
    await this._ready;
    if (token !== this._appearanceToken || !this._face?.isConnected) return;

    const appearance = resolveAvatarAppearance(this._identity, this._groupKey);
    const size = this._size;
    this.dataset.avatarStyle = appearance.id;
    this.style.width = `${size}px`;
    this.style.height = `${size}px`;
    this.setAttribute('aria-label', `Avatar ${this._identity}, ${this._state}`);
    this._face.setAttribute('size', String(size));
    this._face.setAttribute('color', appearance.color);
    this._face.setAttribute('eye-color', appearance.eyeColor);
    this._face.setAttribute('eye-style', 'normal');
    this._face.setAttribute('idle-gaze', 'true');
    this._face.setAttribute('antenna', String(['original', 'bot', 'retro-bot'].includes(appearance.shape)));

    if (appearance.shape === 'original') {
      this._face.setHeadShape('original');
      this._face.setHeadRoundness(appearance.roundness);
    } else if (appearance.shape === 'flower' || appearance.shape === 'polygon') {
      this._face.setHeadShape(appearance.shape, appearance.shapeOptions);
    } else {
      this._face.setHeadShape(appearance.shape);
    }

    const view = this._expanded ? '3d' : '2d';
    this._face.setAttribute('view', view);
    this._face.setView(view);

    if (token === this._appearanceToken) this._syncMotion();
  }

  async _syncMotion() {
    const token = ++this._motionToken;
    await this._ready;
    if (token !== this._motionToken || !this._face?.isConnected) return;

    this._face.setPointerFollow?.(false);
    this._face.stopWaiting?.();

    if (this._state === 'working') {
      this._face.startWaiting?.({ variant: this._expanded ? 'wrap' : 'wave' });
      return;
    }

    if (this._state === 'retrying') {
      await this._face.play?.('failure');
      if (token !== this._motionToken || this._state !== 'retrying') return;
      this._face.startWaiting?.({ variant: this._expanded ? 'wrap' : 'wave' });
      return;
    }

    if (this._state === 'done') {
      await this._face.play?.('success');
      return;
    }

    if (this._state === 'failed') {
      await this._face.play?.('failure');
      return;
    }

    this._face.reset?.();
  }

  _markState() {
    this.dataset.state = this._state;
  }
}

if (!customElements.get('tianxi-avatar')) {
  customElements.define('tianxi-avatar', TianxiAvatar);
}
