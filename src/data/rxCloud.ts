import { RX_KEY, initRxShop } from './rx';
import { ACADEMY_STORAGE_KEY, computeMonthlyMetrics, type AcademyState } from './store';

/**
 * Type definitions and React bridge for the official RAXDEV Cloud (rx-cloud.js)
 * unified Google account, activity tracking, and cross-app cloud sync system.
 */
export interface RXCloudUser {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    name?: string;
    avatar_url?: string;
    picture?: string;
  };
}

export interface RXCloudInitOptions {
  app: string;
  keys: string[] | RegExp | ((key: string) => boolean);
  mount?: string | HTMLElement | (string | HTMLElement)[];
  slot?: string;
  compact?: boolean;
  size?: number;
  theme?: 'dark' | 'light' | 'auto' | 'bg' | (() => 'dark' | 'light');
  lang?: 'sl' | 'en' | (() => 'sl' | 'en');
  every?: number;
  unpack?: (cloud: Record<string, string>, local: Record<string, string>) => Record<string, string>;
  isEmpty?: (snapshot: Record<string, string>) => boolean;
  describe?: (snapshot: Record<string, string>) => string;
  onRestore?: () => void;
}

export interface RXCloudAPI {
  init: (options: RXCloudInitOptions) => Promise<RXCloudUser | null> | void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  sync: () => Promise<void>;
  user: () => RXCloudUser | null;
  status: () => string;
  onChange: (listener: () => void) => void;
  mount: (target?: string | HTMLElement | (string | HTMLElement)[]) => void;
  debug: () => Record<string, unknown>;
}

declare global {
  interface Window {
    RXCloud?: RXCloudAPI;
  }
}

export interface RXAccountSnapshot {
  ready: boolean;
  user: RXCloudUser | null;
  displayName: string;
  email: string;
  photoURL: string;
  status: string;
}

let initialized = false;
let restoreCallback: (() => void) | null = null;
const subscribers = new Set<(snap: RXAccountSnapshot) => void>();

function safeParseAcademy(raw: string | undefined): AcademyState | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AcademyState;
  } catch {
    return null;
  }
}

export function getRXAccountSnapshot(): RXAccountSnapshot {
  const rx = typeof window !== 'undefined' ? window.RXCloud : undefined;
  const u = rx?.user?.() ?? null;
  const meta = u?.user_metadata ?? {};
  const email = u?.email ?? '';
  const displayName = meta.full_name || meta.name || (email ? email.split('@')[0] : '');
  const photoURL = meta.avatar_url || meta.picture || '';
  return {
    ready: Boolean(rx),
    user: u,
    displayName,
    email,
    photoURL,
    status: rx?.status?.() ?? '',
  };
}

function notifySubscribers() {
  const snap = getRXAccountSnapshot();
  subscribers.forEach((fn) => fn(snap));
}

function initRXCloudInstance(rx: RXCloudAPI) {
  if (initialized) {
    rx.mount();
    notifySubscribers();
    return;
  }
  initialized = true;

  rx.onChange(() => {
    notifySubscribers();
  });

  initRxShop();
  rx.init({
    app: 'ratescape-academy',
    keys: [ACADEMY_STORAGE_KEY, RX_KEY],
    unpack: (cloud, local) => window.RXShop?.cloudJoin(RX_KEY, cloud, local) ?? cloud,
    mount: [],
    compact: true,
    size: 36,
    theme: () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'),
    lang: () => (document.documentElement.lang === 'sl' ? 'sl' : 'en'),
    isEmpty: (snap) => {
      window.RXShop?.cloudSeen(RX_KEY, snap);
      const st = safeParseAcademy(snap[ACADEMY_STORAGE_KEY]);
      if (!st) return true;
      const hasProgress =
        (st.xp ?? 0) > 0 ||
        (st.completedModules?.length ?? 0) > 0 ||
        (st.completedChallenges?.length ?? 0) > 0 ||
        (st.transactions?.length ?? 0) > 0 ||
        st.iqQuizScore !== null;
      return !hasProgress;
    },
    describe: (snap) => {
      const st = safeParseAcademy(snap[ACADEMY_STORAGE_KEY]);
      if (!st) return '';
      const isSl = document.documentElement.lang === 'sl';
      const parts: string[] = [];
      const mods = st.completedModules?.length ?? 0;
      if (mods > 0) parts.push(`${mods}/5 ${isSl ? 'modulov' : 'modules'}`);
      if ((st.xp ?? 0) > 0) parts.push(`${st.xp} XP`);
      if ((st.coins ?? 0) > 0) parts.push(`${st.coins} CC`);
      try {
        const m = computeMonthlyMetrics(st);
        if (m.escapePct > 0) {
          parts.push(`${m.escapePct}% ${isSl ? 'beg' : 'escape'}`);
        }
      } catch {
        // Ignore metric computation on partial snapshots
      }
      return parts.join(' · ');
    },
    onRestore: () => {
      window.RXShop?.reread(RX_KEY);
      restoreCallback?.();
      notifySubscribers();
    },
  });

  // Mount onto any rendered [data-rx-login] slot
  window.setTimeout(() => {
    rx.mount();
    notifySubscribers();
  }, 50);
}

/**
 * Bootstraps RAXDEV Cloud (waits gracefully if loaded via async fallback script)
 * and subscribes React to live account/sync status changes.
 */
export function connectRXCloud(
  onAccountChange: (snap: RXAccountSnapshot) => void,
  onCloudRestore: () => void
): () => void {
  restoreCallback = onCloudRestore;
  subscribers.add(onAccountChange);

  let pollTimer: number | null = null;
  let attempts = 0;

  const tryBoot = () => {
    if (window.RXCloud) {
      initRXCloudInstance(window.RXCloud);
      onAccountChange(getRXAccountSnapshot());
      return true;
    }
    return false;
  };

  if (!tryBoot()) {
    pollTimer = window.setInterval(() => {
      attempts += 1;
      if (tryBoot() || attempts >= 40) {
        if (pollTimer !== null) window.clearInterval(pollTimer);
        onAccountChange(getRXAccountSnapshot());
      }
    }, 150);
  }

  return () => {
    subscribers.delete(onAccountChange);
    if (pollTimer !== null) window.clearInterval(pollTimer);
  };
}

export function mountRXLoginSlots(): void {
  window.RXCloud?.mount();
}

export async function signInWithRXCloud(): Promise<void> {
  if (!window.RXCloud) {
    throw new Error('RXCloud not loaded');
  }
  await window.RXCloud.signIn();
}

export async function syncRXCloudNow(): Promise<void> {
  if (!window.RXCloud) return;
  await window.RXCloud.sync();
}
