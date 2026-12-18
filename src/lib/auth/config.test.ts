import { afterEach, describe, expect, it } from "vitest";
import { isGuestDemoActive, isGuestDemoEnabled } from "./config";

const KEYS = ["STUDYRUNWAY_GUEST_DEMO", "AUTH_SECRET", "AUTH_GOOGLE_ID", "AUTH_GOOGLE_SECRET"] as const;
const saved = Object.fromEntries(KEYS.map((k) => [k, process.env[k]]));
afterEach(() => {
  for (const k of KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

describe("guest demo gate", () => {
  it("is off unless explicitly enabled", () => {
    delete process.env.STUDYRUNWAY_GUEST_DEMO;
    expect(isGuestDemoEnabled()).toBe(false);
    expect(isGuestDemoActive()).toBe(false);
  });
  it("is active when enabled and OAuth is not configured", () => {
    process.env.STUDYRUNWAY_GUEST_DEMO = "true";
    delete process.env.AUTH_SECRET;
    delete process.env.AUTH_GOOGLE_ID;
    delete process.env.AUTH_GOOGLE_SECRET;
    expect(isGuestDemoActive()).toBe(true);
  });
  it("never bypasses configured Google sign-in", () => {
    process.env.STUDYRUNWAY_GUEST_DEMO = "true";
    process.env.AUTH_SECRET = "test-secret";
    process.env.AUTH_GOOGLE_ID = "test-id";
    process.env.AUTH_GOOGLE_SECRET = "test-secret";
    expect(isGuestDemoEnabled()).toBe(true);
    expect(isGuestDemoActive()).toBe(false);
  });
});
