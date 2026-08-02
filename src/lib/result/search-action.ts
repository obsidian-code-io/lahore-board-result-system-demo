"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { CAPTCHA_COOKIE, consumeCaptcha } from "./captcha";
import { DECLARED_SESSION, findResult } from "./data";
import { toLevel, toRollNo } from "./exam-session";
import type { SearchFieldName, SearchState } from "./search-state";

export async function searchResult(
  previous: SearchState,
  formData: FormData,
): Promise<SearchState> {
  const attempt = previous.attempt + 1;

  const jar = await cookies();
  const token = jar.get(CAPTCHA_COOKIE)?.value ?? null;
  jar.delete(CAPTCHA_COOKIE);

  const level = toLevel(formData.get("level"));
  const rollNoRaw = formData.get("rollNo");
  const rollNo = toRollNo(rollNoRaw);
  const captcha = formData.get("captcha");

  const fieldErrors: Partial<Record<SearchFieldName, string>> = {};

  if (!level) fieldErrors.level = "Choose a level.";

  if (!rollNo) {
    const typedSomething =
      typeof rollNoRaw === "string" && rollNoRaw.trim().length > 0;
    fieldErrors.rollNo = typedSomething
      ? "A roll number is 4 to 8 digits — no letters or spaces."
      : "Enter the roll number from your admit card.";
  }

  if (typeof captcha !== "string" || captcha.trim().length === 0) {
    fieldErrors.captcha = "Type the code shown in the image.";
  } else if (!consumeCaptcha(captcha, token)) {
    fieldErrors.captcha = "That code did not match. Try the new one above.";
  }

  if (!level || !rollNo || Object.keys(fieldErrors).length) {
    return { attempt, fieldErrors, message: null };
  }

  const outcome = await findResult(rollNo);

  if (outcome.status === "unknown-roll-no") {
    return {
      attempt,
      fieldErrors: {
        rollNo: `Roll number ${rollNo} is not in ${DECLARED_SESSION.examTitle}. Check the number on your admit card.`,
      },
      message: null,
    };
  }

  redirect(`/result/${outcome.rollNo}`);
}
