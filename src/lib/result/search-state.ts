export type SearchFieldName =
  | "rollNo"
  | "level"
  | "examType"
  | "year"
  | "captcha";

export type SearchState = {
  attempt: number;
  fieldErrors: Partial<Record<SearchFieldName, string>>;
  message: string | null;
};

export const INITIAL_SEARCH_STATE: SearchState = {
  attempt: 0,
  fieldErrors: {},
  message: null,
};
