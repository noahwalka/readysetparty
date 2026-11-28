export type Fuse = {
  phase: "idle" | "running" | "paused" | "expired";
  holder: number;
  deadline: number;
  remaining: number;
};

export const freshFuse: Fuse = {
  phase: "idle",
  holder: 0,
  deadline: 0,
  remaining: 0,
};

export function randomFuseMs(random = Math.random) {
  return (18 + Math.floor(random() * 28)) * 1000;
}

type FuseAction =
  | { type: "start"; now: number; duration: number }
  | { type: "pause" | "resume" | "check"; now: number }
  | { type: "pass"; now: number; players: number }
  | { type: "reset" };

export function updateFuse(state: Fuse, action: FuseAction): Fuse {
  if (action.type === "reset") return freshFuse;
  if (state.phase === "running" && action.now >= state.deadline) {
    return { ...state, phase: "expired", remaining: 0 };
  }
  switch (action.type) {
    case "start":
      return state.phase === "idle"
        ? { ...state, phase: "running", deadline: action.now + action.duration }
        : state;
    case "pass":
      return state.phase === "running"
        ? { ...state, holder: (state.holder + 1) % action.players }
        : state;
    case "pause":
      return state.phase === "running"
        ? { ...state, phase: "paused", remaining: state.deadline - action.now }
        : state;
    case "resume":
      return state.phase === "paused"
        ? { ...state, phase: "running", deadline: action.now + state.remaining }
        : state;
    case "check":
      return state;
  }
}

export function checkLink(
  previous: string,
  answer: string,
  history: string[],
): string {
  const candidate = answer.trim().toLowerCase();
  if (
    !candidate ||
    candidate.length > 50 ||
    !/^[a-z]([a-z '-]*[a-z])?$/.test(candidate)
  ) {
    return "Enter an English word or short phrase, up to 50 characters.";
  }
  if (!candidate.startsWith(previous.trim().slice(-1).toLowerCase())) {
    return "Start with " + previous.trim().slice(-1).toUpperCase() + ".";
  }
  if (history.some((word) => word.toLowerCase() === candidate))
    return "That answer has already been used in this chain.";
  return "";
}
