import { describe, expect, it } from "vitest";
import { remindersToIcs, type Reminder } from "./reminders";

const reminder: Reminder = {
  id: "r1",
  title: "Pay tuition, instalment 2; check FX",
  remindAt: "2027-01-15T09:00:00.000Z",
  createdAt: "2026-12-18T00:00:00.000Z",
  notifiedAt: null,
};

describe("remindersToIcs", () => {
  it("builds a valid calendar event with an alarm", () => {
    const ics = remindersToIcs([reminder], new Date("2026-12-18T00:00:00Z"));
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("DTSTART:20270115T090000Z");
    expect(ics).toContain("DTEND:20270115T093000Z");
    expect(ics).toContain("BEGIN:VALARM");
    expect(ics.trimEnd().endsWith("END:VCALENDAR")).toBe(true);
  });
  it("escapes commas and semicolons in titles", () => {
    const ics = remindersToIcs([reminder]);
    expect(ics).toContain("SUMMARY:Pay tuition\\, instalment 2\\; check FX");
  });
  it("exports an empty calendar for no reminders", () => {
    expect(remindersToIcs([])).not.toContain("VEVENT");
  });
});
