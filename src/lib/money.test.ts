import assert from "node:assert/strict";
import test from "node:test";
import { availabilityLabel } from "./availability.ts";
import { etbToMinor, formatEtb } from "./money.ts";
import { slugify } from "./slug.ts";

test("formats birr from minor units", () => {
  assert.match(formatEtb(240000), /2,400/);
  assert.match(formatEtb(240050), /2,400\.5/);
});

test("parses birr into santim", () => {
  assert.equal(etbToMinor("2400"), 240000);
  assert.equal(etbToMinor("2,400.50"), 240050);
  assert.equal(etbToMinor("12.5"), 1250);
  assert.equal(etbToMinor(""), null);
  assert.equal(etbToMinor("-5"), null);
  assert.equal(etbToMinor("4.567"), null);
});

test("shows Sold only when a work is not available", () => {
  assert.equal(availabilityLabel("available"), null);
  assert.equal(availabilityLabel("sold"), "Sold");
});

test("builds a url slug", () => {
  assert.equal(slugify("Evening Terrace"), "evening-terrace");
  assert.equal(slugify("  "), "item");
});
