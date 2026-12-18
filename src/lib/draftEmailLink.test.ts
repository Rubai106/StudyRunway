import { describe, expect, it } from "vitest";
import { draftEmailMailto, isPlausibleEmail } from "./draftEmailLink";

describe("draftEmailMailto", () => {
  it("builds an encoded mailto handoff", () => {
    const link = draftEmailMailto("fees@uni.example", "Instalments?", "Hello,\nCan I pay in parts?");
    expect(link).toContain("mailto:fees%40uni.example");
    expect(link).toContain("subject=Instalments%3F");
    expect(link).toContain("body=Hello%2C%0ACan+I+pay+in+parts%3F");
  });
  it("refuses implausible recipients instead of building a broken link", () => {
    expect(draftEmailMailto("the finance office", "Hi", "Body")).toBeNull();
    expect(draftEmailMailto("", "Hi", "Body")).toBeNull();
    expect(isPlausibleEmail("a@b.co")).toBe(true);
  });
});
