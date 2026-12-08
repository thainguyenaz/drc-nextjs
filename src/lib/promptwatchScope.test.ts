import { describe, expect, it } from "vitest";
import {
  isPromptwatchAllowedPath,
  isPromptwatchEnabled,
  shouldReportPromptwatchHit,
} from "./promptwatchScope";

const loc = (pathname: string, search = "", hash = "") => ({
  pathname,
  search,
  hash,
});

describe("isPromptwatchAllowedPath", () => {
  it("allows blog posts and guides", () => {
    expect(isPromptwatchAllowedPath("/blog/signs-of-addiction")).toBe(true);
    expect(isPromptwatchAllowedPath("/resources/blog")).toBe(true);
    expect(isPromptwatchAllowedPath("/resources/blog/some-post/")).toBe(true);
    expect(isPromptwatchAllowedPath("/resources/intervention-guide")).toBe(true);
  });

  it("blocks admissions, insurance, forms, assessments and service pages", () => {
    for (const p of [
      "/",
      "/insurance",
      "/insurance/aetna",
      "/get-help",
      "/contact",
      "/admissions",
      "/verify-insurance",
      "/resources/mental-health-assessment",
      "/assessment-unavailable",
      "/resources/cost-of-rehab",
      "/resources/what-to-bring",
      "/resources/faq",
      "/resources",
      "/mental-health/depression-treatment",
      "/addiction/alcoholism-treatment",
      "/levels-of-care",
      "/locations",
      "/blogx",
      "/resources/blogroll",
      "/resources/intervention-guide/extra",
    ]) {
      expect(isPromptwatchAllowedPath(p), p).toBe(false);
    }
  });

  it("treats empty input as blocked", () => {
    expect(isPromptwatchAllowedPath(null)).toBe(false);
    expect(isPromptwatchAllowedPath("")).toBe(false);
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

describe("isPromptwatchEnabled", () => {
  it("is on for preview, off for production unless flagged, off elsewhere", () => {
    expect(isPromptwatchEnabled("preview", undefined)).toBe(true);
    expect(isPromptwatchEnabled("production", undefined)).toBe(false);
    expect(isPromptwatchEnabled("production", "true")).toBe(true);
    expect(isPromptwatchEnabled("development", "true")).toBe(false);
    expect(isPromptwatchEnabled(undefined, "true")).toBe(false);
  });
});
