export type GithubTokenKindType = "main" | "ghcr";

export type GithubTokenSourceType = "sams" | "sams-main" | "env" | "none";

export type GithubTokenReportType = {
  kind: GithubTokenKindType;
  source: GithubTokenSourceType;
  name: string;
  login: string;
  scopes: string | null;
  expiresAt: string | null;
  daysLeft: number | null;
  ok: boolean;
  error: string;
};

export type GithubCheckType = {
  kind: GithubTokenKindType;
  target: string;
  need: string;
  ok: boolean;
  detail: string;
};

export type GithubStatusType = {
  tokens: GithubTokenReportType[];
  checks: GithubCheckType[];
  checkedAt: string;
};

export type GithubKeyBodyType = {
  kind: GithubTokenKindType;
  token: string;
};

export type GithubSaveResultType = {
  saved: boolean;
  error: string;
  checks: GithubCheckType[];
  status: GithubStatusType | null;
};

export type TotpUnlockPropsType = {
  onUnlock: (sqlToken: string) => void;
  label?: string;
};
