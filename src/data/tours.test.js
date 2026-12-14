import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./tours.ts", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const records = [...source.matchAll(/\{\s*\n\s*id: ([\d.]+),([\s\S]*?)(?=\n\s*\}, \{|\n\s*\}\];)/g)].map((match) => ({
  id: match[1],
  body: match[2],
  informational: match[2].includes("isInformational: true"),
}));
const bookable = records.filter((record) => !record.informational);
const field = (record, name) => record.body.match(new RegExp(`${name}: "([^"]+)"`))?.[1] ?? "";

test("all 12 displayed birding tours have permanent unique slugs", () => {
  assert.equal(bookable.length, 12);
  const slugs = bookable.map((record) => field(record, "slug"));
  assert.equal(new Set(slugs).size, 12);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

describe("unique natural search metadata", () => {
  test("every tour title is unique and 50–60 characters", () => {
    const titles = bookable.map((record) => field(record, "seoTitle"));
    assert.equal(new Set(titles).size, 12);
    for (const title of titles) assert.ok(title.length >= 50 && title.length <= 60, `${title}: ${title.length}`);
  });

  test("every tour description is unique and 140–160 characters", () => {
    const descriptions = bookable.map((record) => field(record, "seoDescription"));
    assert.equal(new Set(descriptions).size, 12);
    for (const description of descriptions) assert.ok(description.length >= 140 && description.length <= 160, `${description}: ${description.length}`);
  });
});

test("every bookable tour has descriptive image alt text and sitemap coverage", () => {
  for (const record of bookable) {
    assert.ok(field(record, "imageAlt").length > 15, `Missing image alt for tour ${record.id}`);
    assert.ok(sitemap.includes(`<loc>https://pearaing.com/tours/${field(record, "slug")}</loc>`), `Missing sitemap URL for ${field(record, "slug")}`);
  }
});
