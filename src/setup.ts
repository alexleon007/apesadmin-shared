import type { WarehouseType } from "./types";

export type SetupBusinessType =
  | "distribution"
  | "retail"
  | "restaurant"
  | "gym"
  | "manufacturing"
  | "services"
  | "construction"
  | "other";

export type SetupHabitType =
  | "counter"
  | "route"
  | "credit"
  | "suppliers"
  | "inventory"
  | "produces"
  | "commissions"
  | "accounting"
  | "events"
  | "memberships"
  | "website";

export type SetupModuleType =
  | "clients"
  | "orders"
  | "receivables"
  | "pos"
  | "restaurant"
  | "products"
  | "inventory"
  | "suppliers"
  | "purchasing"
  | "payables"
  | "manufacturing"
  | "routes"
  | "projects"
  | "workspace"
  | "hr"
  | "commissions"
  | "treasury"
  | "accounting"
  | "reports"
  | "events"
  | "memberships"
  | "website";

export type SetupAccessLevelType = "view" | "operate";

export type SetupProfileTemplateType = {
  key: string;
  requires: SetupModuleType | null;
  access: Partial<Record<SetupModuleType, SetupAccessLevelType>> | "all";
};

export type SetupReasonType =
  | { from: "base" }
  | { from: "type"; type: SetupBusinessType }
  | { from: "habit"; habit: SetupHabitType };

export type SetupStepKeyType =
  | "business"
  | "habits"
  | "fiscal"
  | "places"
  | "prices"
  | "modules"
  | "profiles"
  | "team"
  | "done";

export type SetupAnswersType = {
  businessType: SetupBusinessType | null;
  habits: SetupHabitType[];
  teamSize: string | null;
  modules: SetupModuleType[] | null;
  completed: SetupStepKeyType[];
};

export type SetupStatusType = "pending" | "done";

export type SetupStateType = {
  status: SetupStatusType;
  step: number;
  answers: Partial<SetupAnswersType>;
  doneAt: string | null;
  doneBy: number | null;
  canConfigure: boolean;
};

export type SetupFormStepKeyType = Exclude<SetupStepKeyType, "done">;

export type SetupModeType = "first" | "repeat";

export type SetupStepPropsType = {
  mode: SetupModeType;
  answers: SetupAnswersType;
  setAnswers: (patch: Partial<SetupAnswersType>) => void;
  onBack?: () => void;
  onNext: (completed: boolean) => void;
};

export type SetupDonePropsType = SetupStepPropsType & {
  goTo: (key: SetupStepKeyType) => void;
  onFinished: () => void;
};

export type SetupWizardPropsType = {
  mode: SetupModeType;
  initial: SetupStateType;
  onFinished: () => void;
  onExit?: () => void;
};

export type SetupWaitingPropsType = { onRetry: () => void };

export type SetupActionsPropsType = {
  onBack?: () => void;
  onSkip?: () => void;
  onSubmit: () => Promise<void> | void;
  submitText?: string;
  disabled?: boolean;
};

export type SetupCompanyFieldsType = {
  cmpname: string;
  cmptruename: string;
  cmprfc: string;
  cmpaddress: string;
  cmpcp: string;
  cmprf: number;
  cmptel: string;
  cmpemail: string;
  cmpsatcode: string;
};

export type SetupCompanyFiscalType = Pick<
  SetupCompanyFieldsType,
  "cmprfc" | "cmptruename" | "cmprf" | "cmpcp" | "cmpsatcode"
>;

export type SetupCompanyFilesType<TFile> = { logo?: TFile; certs?: TFile[] };

export type SetupPlaceType = {
  key: string;
  name: string;
  original: WarehouseType | null;
};

export type SetupCreatedUserType = { username: string; password: string };

export type SetupProfileMenuType = {
  idmm2: number;
  level: SetupAccessLevelType;
};

export type SetupProfileRequestType = {
  name: string;
  description: string;
  menus: SetupProfileMenuType[];
};

export type SetupProfileResultType = { idprofile: number; name: string };

export const EMPTY_SETUP_ANSWERS: SetupAnswersType = {
  businessType: null,
  habits: [],
  teamSize: null,
  modules: null,
  completed: [],
};

export const SETUP_STEPS: SetupStepKeyType[] = [
  "business",
  "habits",
  "fiscal",
  "places",
  "prices",
  "modules",
  "profiles",
  "team",
  "done",
];

export const SETUP_REQUIRED_STEPS: SetupStepKeyType[] = ["business", "modules"];

export const SETUP_BUSINESS_TYPES: SetupBusinessType[] = [
  "distribution",
  "retail",
  "restaurant",
  "gym",
  "manufacturing",
  "services",
  "construction",
  "other",
];

export const SETUP_HABITS: SetupHabitType[] = [
  "counter",
  "route",
  "credit",
  "suppliers",
  "inventory",
  "produces",
  "commissions",
  "accounting",
  "events",
  "memberships",
  "website",
];

export const SETUP_TEAM_SIZES = ["1", "2-5", "6-20", "21-50", "50+"];

export const SETUP_ADMIN_MENUS = [1, 2, 3, 24];

export const SETUP_MODULES: Record<SetupModuleType, number[]> = {
  clients: [8, 21],
  orders: [10],
  receivables: [11],
  pos: [15],
  restaurant: [39, 40],
  products: [12],
  inventory: [13],
  suppliers: [4],
  purchasing: [5],
  payables: [6],
  manufacturing: [19],
  routes: [17],
  projects: [16],
  workspace: [23],
  hr: [18, 34, 35],
  commissions: [27],
  treasury: [22],
  accounting: [26, 28, 29, 33],
  reports: [7],
  events: [37],
  memberships: [41],
  website: [36],
};

export const SETUP_MODULE_KEYS = Object.keys(SETUP_MODULES) as SetupModuleType[];

export const SETUP_BASE_MODULES: SetupModuleType[] = [
  "clients",
  "products",
  "orders",
  "reports",
  "workspace",
];

const MODULES_BY_TYPE: Record<SetupBusinessType, SetupModuleType[]> = {
  distribution: ["inventory", "routes", "receivables", "suppliers", "purchasing", "commissions"],
  retail: ["pos", "inventory", "suppliers", "purchasing"],
  restaurant: ["restaurant", "pos", "inventory", "suppliers", "purchasing"],
  gym: ["memberships", "pos"],
  manufacturing: ["manufacturing", "inventory", "suppliers", "purchasing", "payables"],
  services: ["projects", "receivables"],
  construction: ["projects", "suppliers", "purchasing", "payables"],
  other: [],
};

const MODULES_BY_HABIT: Record<SetupHabitType, SetupModuleType[]> = {
  counter: ["pos"],
  route: ["routes"],
  credit: ["receivables"],
  suppliers: ["suppliers", "purchasing", "payables"],
  inventory: ["inventory"],
  produces: ["manufacturing"],
  commissions: ["hr", "commissions"],
  accounting: ["accounting", "treasury"],
  events: ["events"],
  memberships: ["memberships"],
  website: ["website"],
};

export const recommendSetupModules = (
  type: SetupBusinessType | null,
  habits: SetupHabitType[],
): Partial<Record<SetupModuleType, SetupReasonType>> => {
  const reasons: Partial<Record<SetupModuleType, SetupReasonType>> = {};
  for (const m of SETUP_BASE_MODULES) reasons[m] = { from: "base" };
  if (type) {
    for (const m of MODULES_BY_TYPE[type]) {
      if (!reasons[m]) reasons[m] = { from: "type", type };
    }
  }
  for (const habit of habits) {
    for (const m of MODULES_BY_HABIT[habit] ?? []) {
      if (reasons[m]?.from !== "habit") reasons[m] = { from: "habit", habit };
    }
  }
  return reasons;
};

export const SETUP_PROFILES: SetupProfileTemplateType[] = [
  { key: "admin", requires: null, access: "all" },
  {
    key: "sales",
    requires: "orders",
    access: {
      clients: "operate",
      orders: "operate",
      receivables: "view",
      products: "view",
      reports: "view",
      workspace: "operate",
    },
  },
  {
    key: "cashier",
    requires: "pos",
    access: { pos: "operate", clients: "view", products: "view" },
  },
  {
    key: "waiter",
    requires: "restaurant",
    access: { restaurant: "operate", products: "view" },
  },
  {
    key: "reception",
    requires: "memberships",
    access: { memberships: "operate", pos: "operate", clients: "operate", products: "view" },
  },
  {
    key: "delivery",
    requires: "routes",
    access: { routes: "operate", orders: "view", clients: "view" },
  },
  {
    key: "warehouse",
    requires: "inventory",
    access: {
      inventory: "operate",
      products: "operate",
      orders: "view",
      purchasing: "view",
    },
  },
  {
    key: "purchasing",
    requires: "purchasing",
    access: {
      suppliers: "operate",
      purchasing: "operate",
      payables: "view",
      products: "view",
    },
  },
  {
    key: "production",
    requires: "manufacturing",
    access: { manufacturing: "operate", inventory: "view", products: "view" },
  },
  {
    key: "projects",
    requires: "projects",
    access: { projects: "operate", workspace: "operate", clients: "view" },
  },
  {
    key: "accountant",
    requires: "accounting",
    access: {
      accounting: "operate",
      treasury: "operate",
      receivables: "view",
      payables: "view",
      reports: "view",
    },
  },
];

export const setupProfileMenus = (
  profile: SetupProfileTemplateType,
  enabled: SetupModuleType[],
): SetupProfileMenuType[] => {
  const entries: [SetupModuleType, SetupAccessLevelType][] =
    profile.access === "all"
      ? enabled.map((m) => [m, "operate"])
      : (Object.entries(profile.access) as [SetupModuleType, SetupAccessLevelType][]).filter(
          ([m]) => enabled.includes(m),
        );
  const menus = entries.flatMap(([m, level]) =>
    SETUP_MODULES[m].map((idmm2) => ({ idmm2, level })),
  );
  if (profile.access === "all") {
    for (const idmm2 of SETUP_ADMIN_MENUS) menus.push({ idmm2, level: "operate" });
  }
  return menus;
};
