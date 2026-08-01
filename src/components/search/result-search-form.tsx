"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { ArrowRight, LoaderCircle, RefreshCw } from "lucide-react";

import {
  EXAM_TYPES,
  LEVELS,
  type ExamType,
  type Level,
} from "@/lib/result/exam-session";
import { searchResult } from "@/lib/result/search-action";
import { INITIAL_SEARCH_STATE } from "@/lib/result/search-state";
import { cn } from "@/lib/utils";

import { describedBy, Field, SelectField, TextField } from "./fields";

const LABEL =
  "text-bise-ink/75 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase";

const CAPTCHA_HINT = "Not case sensitive. A new code is issued each attempt.";

export type SearchDefaults = {
  level: Level;
  examType: ExamType;
  year: string;
};

export function ResultSearchForm({
  years,
  defaults,
}: {
  years: string[];
  defaults: SearchDefaults;
}) {
  const [state, formAction, pending] = useActionState(
    searchResult,
    INITIAL_SEARCH_STATE,
  );

  const rollNoRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const [refreshes, setRefreshes] = useState(0);
  const captchaVersion = refreshes + state.attempt;

  useEffect(() => {
    if (state.attempt === 0) return;

    if (captchaRef.current) captchaRef.current.value = "";

    const target = state.fieldErrors.captcha
      ? captchaRef.current
      : state.fieldErrors.rollNo
        ? rollNoRef.current
        : null;
    target?.focus();
  }, [state]);

  return (
    <form
      action={formAction}
      noValidate
      className="flex flex-col gap-4"
    >
      <fieldset className="min-w-0">
        <legend className={cn(LABEL, "mb-2")}>Level</legend>
        <div className="border-bise-rule/40 bg-bise-paper grid grid-cols-2 gap-1.5 rounded-xl border p-1.5">
          {LEVELS.map((entry) => (
            <label
              key={entry.value}
              className={cn(
                "text-bise-ink/80 relative cursor-pointer rounded-lg px-3 py-2.5 text-center",
                "transition-colors duration-150 hover:bg-white/70",
                "has-[:checked]:bg-bise-navy has-[:checked]:text-white has-[:checked]:hover:bg-bise-navy",
                "has-[:focus-visible]:ring-bise-royal has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-offset-1",
              )}
            >
              <input
                type="radio"
                name="level"
                value={entry.value}
                defaultChecked={entry.value === defaults.level}
                className="sr-only"
              />
              <span className="block text-sm font-semibold">{entry.label}</span>
              <span className="mt-0.5 block text-[0.6875rem] opacity-70">
                {entry.grades}
              </span>
            </label>
          ))}
        </div>
        {state.fieldErrors.level ? (
          <p className="mt-2 text-xs font-medium text-red-700">
            {state.fieldErrors.level}
          </p>
        ) : null}
      </fieldset>

      <Field id="rollNo" label="Roll number" error={state.fieldErrors.rollNo}>
        <TextField
          ref={rollNoRef}
          id="rollNo"
          name="rollNo"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          maxLength={8}
          placeholder="260344"
          className="font-mono text-lg tracking-[0.2em]"
          aria-invalid={Boolean(state.fieldErrors.rollNo)}
          aria-describedby={describedBy("rollNo", {
            error: state.fieldErrors.rollNo,
          })}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="examType"
          label="Examination"
          error={state.fieldErrors.examType}
        >
          <SelectField
            id="examType"
            name="examType"
            defaultValue={defaults.examType}
            aria-invalid={Boolean(state.fieldErrors.examType)}
            aria-describedby={describedBy("examType", {
              error: state.fieldErrors.examType,
            })}
          >
            {EXAM_TYPES.map((entry) => (
              <option key={entry.value} value={entry.value}>
                {entry.label}
              </option>
            ))}
          </SelectField>
        </Field>

        <Field id="year" label="Session year" error={state.fieldErrors.year}>
          <SelectField
            id="year"
            name="year"
            defaultValue={defaults.year}
            className="font-mono"
            aria-invalid={Boolean(state.fieldErrors.year)}
            aria-describedby={describedBy("year", {
              error: state.fieldErrors.year,
            })}
          >
            {years.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </SelectField>
        </Field>
      </div>

      <Field
        id="captcha"
        label="Security code"
        hint={CAPTCHA_HINT}
        error={state.fieldErrors.captcha}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/api/captcha?v=${captchaVersion}`}
            alt="Security code"
            width={168}
            height={56}
            className="border-bise-rule/60 bg-bise-paper h-12 w-[136px] shrink-0 rounded-lg border object-cover"
          />
          <button
            type="button"
            onClick={() => setRefreshes((count) => count + 1)}
            aria-label="Show a different security code"
            className="border-bise-rule/60 text-bise-ink hover:border-bise-royal hover:text-bise-royal focus-visible:ring-bise-royal/30 focus-visible:border-bise-royal grid size-12 shrink-0 place-items-center rounded-lg border bg-white transition-colors focus-visible:ring-4 focus-visible:outline-none"
          >
            <RefreshCw
              className="search-refresh-glyph size-4"
              style={{ transform: `rotate(${captchaVersion * -180}deg)` }}
              aria-hidden="true"
            />
          </button>
          <TextField
            ref={captchaRef}
            id="captcha"
            name="captcha"
            autoComplete="off"
            spellCheck={false}
            maxLength={8}
            placeholder="Code"
            className="min-w-[8rem] flex-1 font-mono tracking-[0.25em] uppercase"
            aria-invalid={Boolean(state.fieldErrors.captcha)}
            aria-describedby={describedBy("captcha", {
              hint: CAPTCHA_HINT,
              error: state.fieldErrors.captcha,
            })}
          />
        </div>
      </Field>

      {state.message ? (
        <p
          role="alert"
          className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="group bg-bise-navy hover:bg-bise-abyss focus-visible:ring-bise-royal/35 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-lg px-6 text-[0.9375rem] font-semibold tracking-[0.02em] text-white shadow-[0_1px_2px_rgb(10_33_86/0.3)] transition-colors focus-visible:ring-4 focus-visible:outline-none disabled:opacity-70"
      >
        {pending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Checking the register…
          </>
        ) : (
          <>
            View result
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>
    </form>
  );
}
