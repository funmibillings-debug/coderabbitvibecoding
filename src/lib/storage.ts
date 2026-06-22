import type { AppState, PersistedState } from "@/types";

const STORAGE_KEY = "csm-command-center";

export function loadPersistedState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

export function savePersistedState(state: PersistedState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearPersistedState(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function mergeWithPersisted(
  seed: AppState,
  persisted: PersistedState | null,
  seedTaskIds: Set<string>,
): AppState {
  if (!persisted) return { ...seed, tasks: [...seed.tasks] };

  const emails = seed.emails.map((email) => {
    const overlay = persisted.emails.find((e) => e.id === email.id);
    return overlay ? { ...email, ...overlay } : email;
  });

  const taskColumnMap = new Map(
    persisted.tasks.map((t) => [t.id, t.column]),
  );

  const mergedSeedTasks = seed.tasks.map((task) => {
    const column = taskColumnMap.get(task.id);
    return column ? { ...task, column } : task;
  });

  const accounts = seed.accounts.map((account) => {
    const notes = persisted.accountNotes[account.id];
    return notes !== undefined ? { ...account, notes } : account;
  });

  const customTasks = persisted.customTasks.filter(
    (t) => !seedTaskIds.has(t.id),
  );

  return {
    ...seed,
    accounts,
    emails,
    tasks: [...mergedSeedTasks, ...customTasks],
  };
}

export function extractPersistedState(
  state: AppState,
  seedTaskIds: Set<string>,
): PersistedState {
  return {
    emails: state.emails.map(({ id, status, aiDraft }) => ({
      id,
      status,
      aiDraft,
    })),
    tasks: state.tasks.map(({ id, column }) => ({ id, column })),
    accountNotes: Object.fromEntries(
      state.accounts
        .filter((a) => a.notes !== undefined && a.notes !== "")
        .map((a) => [a.id, a.notes!]),
    ),
    customTasks: state.tasks.filter((t) => !seedTaskIds.has(t.id)),
  };
}

export { STORAGE_KEY };
