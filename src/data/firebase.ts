import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  GAME_PROGRESS_KEY,
  readGameProgress,
  type RatescapeGameProgress,
} from './knowledgeAlbum';
import { getTodayKey, type AcademyState, type Transaction } from './store';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity test (required by firebase-integration-rpc)
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export function subscribeAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogleAccount(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

// Defensive sanitizers matching firebase-blueprint.json & firestore.rules verbatim
const DATE_RE = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const ID_RE = /^[a-zA-Z0-9_\-]+$/;

function sanitizeDate(d: string): string {
  return DATE_RE.test(d) ? d : getTodayKey();
}

function sanitizeId(raw: string, fallback: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 128);
  return cleaned.length > 0 && ID_RE.test(cleaned) ? cleaned : fallback;
}

function clampNum(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function sanitizeStringList(list: string[], maxLen: number): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const clean = String(item).trim().slice(0, 32);
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
      if (out.length >= maxLen) break;
    }
  }
  return out;
}

function buildProfilePayload(
  user: User,
  state: AcademyState,
  gameProgress: RatescapeGameProgress,
  isCreate: boolean
) {
  const limFood = state.limits.find((l) => l.category === 'food')?.limit ?? 300;
  const limPleasedad = state.limits.find((l) => l.category === 'pleasedad')?.limit ?? 150;
  const limSubs = state.limits.find((l) => l.category === 'subs')?.limit ?? 45;

  const base = {
    displayName: (user.displayName || 'Ratescape Player').trim().slice(0, 80),
    lang: state.lang === 'en' ? 'en' : 'sl',
    dark: Boolean(state.dark),
    boardTheme: state.boardTheme === 'gold' ? 'gold' : 'race',
    xp: clampNum(Math.round(state.xp), 0, 1000000),
    coins: clampNum(Math.round(state.coins), 0, 1000000),
    streak: clampNum(Math.round(state.streak), 0, 10000),
    lastVisitDate: sanitizeDate(state.lastVisitDate),
    iqQuizScore: state.iqQuizScore === null ? -1 : clampNum(Math.round(state.iqQuizScore), 0, 20),
    completedModules: sanitizeStringList(state.completedModules, 10),
    completedChallenges: sanitizeStringList(state.completedChallenges.slice(-60), 60),
    unlockedItems: sanitizeStringList(state.unlockedItems, 20),
    activeBadge: sanitizeId(state.activeBadge, 'starter').slice(0, 32),
    useDemo: Boolean(state.useDemo),
    baselineIncome: clampNum(Math.round(state.baseline.monthlyIncome), 0, 10000000),
    baselineCosts: clampNum(Math.round(state.baseline.monthlyCosts), 0, 10000000),
    baselinePassive: clampNum(Math.round(state.baseline.monthlyPassive), 0, 10000000),
    unlockedCards: sanitizeStringList(Object.keys(gameProgress.cards), 30),
    gameStatsPlayed: clampNum(Math.round(gameProgress.games.played), 0, 100000),
    gameStatsEscaped: clampNum(Math.round(gameProgress.games.escaped), 0, 100000),
    gameStatsWon: clampNum(Math.round(gameProgress.games.won), 0, 100000),
    gameXp: clampNum(Math.round(gameProgress.xp), 0, 1000000),
    limitFood: clampNum(Math.round(limFood), 0, 1000000),
    limitPleasedad: clampNum(Math.round(limPleasedad), 0, 1000000),
    limitSubs: clampNum(Math.round(limSubs), 0, 1000000),
    updatedAt: serverTimestamp(),
  };

  if (isCreate) {
    return {
      uid: user.uid,
      ...base,
      createdAt: serverTimestamp(),
    };
  }
  return base;
}

export async function loadAndMergeCloudAccount(
  user: User,
  localState: AcademyState,
  localGame: RatescapeGameProgress
): Promise<{ state: AcademyState; gameProgress: RatescapeGameProgress }> {
  const userPath = `users/${user.uid}`;
  const txColPath = `users/${user.uid}/transactions`;
  const userRef = doc(db, 'users', user.uid);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!snap.exists()) {
    // First-time sign-in: seed cloud profile from current local state
    try {
      await setDoc(userRef, buildProfilePayload(user, localState, localGame, true));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }

    // Upload any existing real local transactions (bounded <= 30)
    for (const tx of localState.transactions.slice(0, 30)) {
      await upsertCloudTransaction(user.uid, tx, false);
    }
    return { state: localState, gameProgress: localGame };
  }

  const data = snap.data();

  // Fetch user's private transactions (bounded with limit)
  let cloudTxs: Transaction[] = [];
  try {
    const q = query(
      collection(db, 'users', user.uid, 'transactions'),
      where('ownerId', '==', user.uid),
      limit(100)
    );
    const txSnap = await getDocs(q);
    cloudTxs = txSnap.docs.map((d) => {
      const v = d.data();
      return {
        id: d.id,
        title: String(v.title || ''),
        amount: Number(v.amount) || 0,
        date: String(v.date || getTodayKey()),
        type: v.type === 'income' ? 'income' : 'expense',
        category: String(v.category || 'other_in'),
        tag: (['active', 'passive', 'need', 'want', 'liability'].includes(v.tag)
          ? v.tag
          : 'need') as Transaction['tag'],
        recurring: Boolean(v.recurring),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, txColPath);
  }

  // Merge unlocked cards & game stats cleanly (union of local + cloud)
  const mergedCards = { ...localGame.cards };
  const cloudCardList: string[] = Array.isArray(data.unlockedCards) ? data.unlockedCards : [];
  for (const cid of cloudCardList) {
    if (!mergedCards[cid]) {
      mergedCards[cid] = { at: Date.now(), src: 'cloud', seen: true };
    }
  }

  const mergedGame: RatescapeGameProgress = {
    ...localGame,
    xp: Math.max(localGame.xp, Number(data.gameXp) || 0),
    cards: mergedCards,
    games: {
      ...localGame.games,
      played: Math.max(localGame.games.played, Number(data.gameStatsPlayed) || 0),
      escaped: Math.max(localGame.games.escaped, Number(data.gameStatsEscaped) || 0),
      won: Math.max(localGame.games.won, Number(data.gameStatsWon) || 0),
    },
  };

  try {
    localStorage.setItem(GAME_PROGRESS_KEY, JSON.stringify(mergedGame));
  } catch {
    // Ignore storage quota errors
  }

  // Merge Academy progress (take higher XP/coins/modules/items so progress is never lost)
  const mergedModules = sanitizeStringList(
    [...localState.completedModules, ...(Array.isArray(data.completedModules) ? data.completedModules : [])],
    10
  );
  const mergedChallenges = sanitizeStringList(
    [...localState.completedChallenges, ...(Array.isArray(data.completedChallenges) ? data.completedChallenges : [])],
    60
  );
  const mergedItems = sanitizeStringList(
    [...localState.unlockedItems, ...(Array.isArray(data.unlockedItems) ? data.unlockedItems : [])],
    20
  );

  const cloudIQ = typeof data.iqQuizScore === 'number' && data.iqQuizScore >= 0 ? data.iqQuizScore : null;
  const mergedIQ =
    cloudIQ !== null && localState.iqQuizScore !== null
      ? Math.max(cloudIQ, localState.iqQuizScore)
      : cloudIQ ?? localState.iqQuizScore;

  const mergedState: AcademyState = {
    ...localState,
    lang: data.lang === 'en' ? 'en' : 'sl',
    dark: typeof data.dark === 'boolean' ? data.dark : localState.dark,
    boardTheme: data.boardTheme === 'gold' ? 'gold' : 'race',
    xp: Math.max(localState.xp, Number(data.xp) || 0),
    coins: Math.max(localState.coins, Number(data.coins) || 0),
    streak: Math.max(localState.streak, Number(data.streak) || 1),
    iqQuizScore: mergedIQ,
    completedModules: mergedModules,
    completedChallenges: mergedChallenges,
    unlockedItems: mergedItems,
    activeBadge: typeof data.activeBadge === 'string' ? data.activeBadge : localState.activeBadge,
    useDemo: cloudTxs.length > 0 ? false : Boolean(data.useDemo),
    baseline: {
      monthlyIncome: Number(data.baselineIncome) || localState.baseline.monthlyIncome,
      monthlyCosts: Number(data.baselineCosts) || localState.baseline.monthlyCosts,
      monthlyPassive: Number(data.baselinePassive) || localState.baseline.monthlyPassive,
    },
    limits: [
      { id: 'lim-food', category: 'food', limit: Number(data.limitFood) || 300 },
      { id: 'lim-pleasedad', category: 'pleasedad', limit: Number(data.limitPleasedad) || 150 },
      { id: 'lim-subs', category: 'subs', limit: Number(data.limitSubs) || 45 },
    ],
    transactions: cloudTxs.length > 0 ? cloudTxs : localState.transactions,
  };

  return { state: mergedState, gameProgress: mergedGame };
}

export async function saveCloudProfile(
  user: User,
  state: AcademyState,
  gameProgress?: RatescapeGameProgress
): Promise<void> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const latestGame = gameProgress ?? readGameProgress();
  try {
    await updateDoc(ref, buildProfilePayload(user, state, latestGame, false));
  } catch (error) {
    // If doc doesn't exist yet, create it cleanly
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('No document to update') || msg.includes('not-found')) {
      try {
        await setDoc(ref, buildProfilePayload(user, state, latestGame, true));
      } catch (createErr) {
        handleFirestoreError(createErr, OperationType.CREATE, path);
      }
      return;
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function upsertCloudTransaction(
  uid: string,
  tx: Transaction,
  isEdit: boolean
): Promise<void> {
  const safeId = sanitizeId(tx.id, `tx-${Date.now()}`);
  const path = `users/${uid}/transactions/${safeId}`;
  const ref = doc(db, 'users', uid, 'transactions', safeId);

  const coreFields = {
    title: tx.title.trim().slice(0, 100) || 'Entry',
    amount: clampNum(Math.round(tx.amount * 100) / 100, 0.01, 10000000),
    date: sanitizeDate(tx.date),
    type: tx.type === 'income' ? 'income' : 'expense',
    category: sanitizeId(tx.category, 'other_in').slice(0, 32),
    tag: tx.tag,
    recurring: Boolean(tx.recurring),
    updatedAt: serverTimestamp(),
  };

  if (isEdit) {
    try {
      await updateDoc(ref, coreFields);
      return;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      if (!msg.includes('No document to update') && !msg.includes('not-found')) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    }
  }

  try {
    await setDoc(ref, {
      ownerId: uid,
      ...coreFields,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCloudTransaction(uid: string, txId: string): Promise<void> {
  const safeId = sanitizeId(txId, txId);
  const path = `users/${uid}/transactions/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'transactions', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
