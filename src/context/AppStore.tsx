import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { seedData, seedTaskIds } from "@/data/mockData";
import {
  clearPersistedState,
  extractPersistedState,
  loadPersistedState,
  mergeWithPersisted,
  savePersistedState,
} from "@/lib/storage";
import type {
  AppState,
  GongCall,
  InboxEmail,
  Task,
  TaskColumn,
  TaskPrefill,
} from "@/types";
import { isOutreachFlagged } from "@/lib/accountHealth";

type Action =
  | { type: "UPDATE_EMAIL_DRAFT"; emailId: string; draft: string }
  | { type: "SEND_EMAIL"; emailId: string }
  | { type: "MOVE_TASK"; taskId: string; column: TaskColumn }
  | { type: "ADD_TASK"; task: Task }
  | { type: "UPDATE_ACCOUNT_NOTES"; accountId: string; notes: string }
  | { type: "RESET" };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "UPDATE_EMAIL_DRAFT":
      return {
        ...state,
        emails: state.emails.map((e) =>
          e.id === action.emailId ? { ...e, aiDraft: action.draft } : e,
        ),
      };
    case "SEND_EMAIL":
      return {
        ...state,
        emails: state.emails.map((e) =>
          e.id === action.emailId ? { ...e, status: "sent" as const } : e,
        ),
      };
    case "MOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.taskId ? { ...t, column: action.column } : t,
        ),
      };
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.task],
      };
    case "UPDATE_ACCOUNT_NOTES":
      return {
        ...state,
        accounts: state.accounts.map((a) =>
          a.id === action.accountId ? { ...a, notes: action.notes } : a,
        ),
      };
    case "RESET":
      return mergeWithPersisted(seedData, null, new Set(seedTaskIds));
    default:
      return state;
  }
}

const seedTaskIdSet = new Set(seedTaskIds);

function getInitialState(): AppState {
  const persisted = loadPersistedState();
  return mergeWithPersisted(seedData, persisted, seedTaskIdSet);
}

interface AppStoreContextValue {
  state: AppState;
  updateEmailDraft: (emailId: string, draft: string) => void;
  sendEmail: (emailId: string) => void;
  moveTask: (taskId: string, column: TaskColumn) => void;
  addTask: (task: Omit<Task, "id">) => void;
  updateAccountNotes: (accountId: string, notes: string) => void;
  resetDemoData: () => void;
  getAccount: (id: string) => AppState["accounts"][0] | undefined;
  getAccountName: (id: string) => string;
  getOutreachAccounts: () => AppState["accounts"];
  getAtRiskGongCalls: () => GongCall[];
  getExpansionGongCalls: () => GongCall[];
  getPriorityEmails: () => InboxEmail[];
  getTodaysMeetings: () => AppState["meetings"];
  taskPrefill: TaskPrefill | null;
  setTaskPrefill: (prefill: TaskPrefill | null) => void;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);
  const [taskPrefill, setTaskPrefill] = useState<TaskPrefill | null>(null);

  useEffect(() => {
    savePersistedState(extractPersistedState(state, seedTaskIdSet));
  }, [state]);

  const updateEmailDraft = useCallback((emailId: string, draft: string) => {
    dispatch({ type: "UPDATE_EMAIL_DRAFT", emailId, draft });
  }, []);

  const sendEmail = useCallback((emailId: string) => {
    dispatch({ type: "SEND_EMAIL", emailId });
  }, []);

  const moveTask = useCallback((taskId: string, column: TaskColumn) => {
    dispatch({ type: "MOVE_TASK", taskId, column });
  }, []);

  const addTask = useCallback((task: Omit<Task, "id">) => {
    const newTask: Task = {
      ...task,
      id: `custom-${Date.now()}`,
    };
    dispatch({ type: "ADD_TASK", task: newTask });
  }, []);

  const updateAccountNotes = useCallback(
    (accountId: string, notes: string) => {
      dispatch({ type: "UPDATE_ACCOUNT_NOTES", accountId, notes });
    },
    [],
  );

  const resetDemoData = useCallback(() => {
    clearPersistedState();
    dispatch({ type: "RESET" });
  }, []);

  const getAccount = useCallback(
    (id: string) => state.accounts.find((a) => a.id === id),
    [state.accounts],
  );

  const getAccountName = useCallback(
    (id: string) => state.accounts.find((a) => a.id === id)?.name ?? id,
    [state.accounts],
  );

  const getOutreachAccounts = useCallback(
    () => state.accounts.filter(isOutreachFlagged),
    [state.accounts],
  );

  const getAtRiskGongCalls = useCallback(
    () => state.gongCalls.filter((c) => c.callType === "at_risk"),
    [state.gongCalls],
  );

  const getExpansionGongCalls = useCallback(
    () => state.gongCalls.filter((c) => c.callType === "expansion"),
    [state.gongCalls],
  );

  const getPriorityEmails = useCallback(
    () =>
      state.emails
        .filter((e) => e.status === "needs_reply")
        .sort((a, b) => a.priority - b.priority)
        .slice(0, 5),
    [state.emails],
  );

  const getTodaysMeetings = useCallback(() => {
    const todayStr = new Date().toDateString();
    return state.meetings
      .filter((m) => new Date(m.time).toDateString() === todayStr)
      .sort(
        (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
      );
  }, [state.meetings]);

  const value = useMemo(
    () => ({
      state,
      updateEmailDraft,
      sendEmail,
      moveTask,
      addTask,
      updateAccountNotes,
      resetDemoData,
      getAccount,
      getAccountName,
      getOutreachAccounts,
      getAtRiskGongCalls,
      getExpansionGongCalls,
      getPriorityEmails,
      getTodaysMeetings,
      taskPrefill,
      setTaskPrefill,
    }),
    [
      state,
      updateEmailDraft,
      sendEmail,
      moveTask,
      addTask,
      updateAccountNotes,
      resetDemoData,
      getAccount,
      getAccountName,
      getOutreachAccounts,
      getAtRiskGongCalls,
      getExpansionGongCalls,
      getPriorityEmails,
      getTodaysMeetings,
      taskPrefill,
    ],
  );

  return (
    <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used within AppStoreProvider");
  return ctx;
}