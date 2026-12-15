import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PROMPTWATCH_SCRIPT_SHA256,
  PROMPTWATCH_SCRIPT_SRC,
  isPromptwatchAllowedPath,
  isPromptwatchEnabled,
  isSafePromptwatchReferrer,
  shouldReportPromptwatchHit,
} from "./promptwatchScope";

const loc = (pathname: string, search = "", hash = "") => ({
  pathname,
  search,
  hash,
});

describe("isPromptwatchAllowedPath (sitewide since 2026-12-15)", () => {
  it("allows admissions, insurance, treatment, location and blog pages", () => {
    for (const p of [
      "/",
      "/insurance",
      "/insurance/aetna",
      "/get-help",
      "/contact",
      "/levels-of-care/residential-treatment",
      "/locations/glendale/anxiety-treatment",
      "/mental-health/depression-treatment",
      "/blog/signs-of-addiction",
      "/resources/blog/some-post/",
      "/resources/cost-of-rehab",
    ]) {
      expect(isPromptwatchAllowedPath(p), p).toBe(true);
    }
  });

  it("keeps assessment, preview and API routes excluded", () => {
    for (const p of [
      "/assessment-unavailable",
      "/assessment-unavailable/",
      "/assessment-unavailable/x",
      "/resources/mental-health-assessment",
      "/resources/mental-health-assessment/results",
      "/template-preview",
      "/api/forms",
    ]) {
      expect(isPromptwatchAllowedPath(p), p).toBe(false);
    }
  });

  it("does not exclude look-alike paths", () => {
    expect(isPromptwatchAllowedPath("/assessment-unavailable-info")).toBe(true);
  });

  it("treats empty or relative input as blocked", () => {
    expect(isPromptwatchAllowedPath(null)).toBe(false);
    expect(isPromptwatchAllowedPath("")).toBe(false);
    expect(isPromptwatchAllowedPath("insurance")).toBe(false);
  });
});

describe("shouldReportPromptwatchHit", () => {
  it("reports clean and utm-tagged URLs", () => {
    expect(shouldReportPromptwatchHit(loc("/blog/a"))).toBe(true);
    expect(
      shouldReportPromptwatchHit(loc("/blog/a", "?utm_source=chatgpt.com")),
    ).toBe(true);
  });

  it("skips URLs carrying any other query param or a hash", () => {
    expect(shouldReportPromptwatchHit(loc("/blog/a", "?gclid=abc"))).toBe(false);
    expect(
      shouldReportPromptwatchHit(loc("/blog/a", "?utm_source=x&email=a@b.c")),
    ).toBe(false);
    expect(shouldReportPromptwatchHit(loc("/blog/a", "", "#form"))).toBe(false);
  });
});

describe("isSafePromptwatchReferrer", () => {
  const origin = "https://desertrecoverycenters.com";
  it("accepts empty and external referrers", () => {
    expect(isSafePromptwatchReferrer("", origin)).toBe(true);
    expect(isSafePromptwatchReferrer("https://chatgpt.com/", origin)).toBe(true);
  });
  it("accepts same-origin referrers that are themselves in scope", () => {
    expect(isSafePromptwatchReferrer(`${origin}/blog/a`, origin)).toBe(true);
  });
  it("rejects same-origin referrers from excluded pages or with params", () => {
    expect(
      isSafePromptwatchReferrer(`${origin}/resources/mental-health-assessment`, origin),
    ).toBe(false);
    expect(isSafePromptwatchReferrer(`${origin}/get-help?x=1`, origin)).toBe(false);
    expect(isSafePromptwatchReferrer(`${origin}/blog/a?gclid=1`, origin)).toBe(false);
    expect(isSafePromptwatchReferrer("not a url", origin)).toBe(false);
  });
});

describe("isPromptwatchEnabled", () => {
  it("is on for preview, off for production unless flagged, off elsewhere", () => {
    expect(isPromptwatchEnabled("preview", undefined)).toBe(true);
    expect(isPromptwatchEnabled("production", undefined)).toBe(false);
    expect(isPromptwatchEnabled("production", "true")).toBe(true);
    expect(isPromptwatchEnabled("development", "true")).toBe(false);
    expect(isPromptwatchEnabled(undefined, "true")).toBe(false);
  });
});

describe("pinned vendor script", () => {
  it("matches the reviewed SHA-256 byte for byte", () => {
    const file = readFileSync(join(process.cwd(), "public", PROMPTWATCH_SCRIPT_SRC));
    expect(createHash("sha256").update(file).digest("hex")).toBe(
      PROMPTWATCH_SCRIPT_SHA256,
    );
  });
});
