"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const scope = {};
scope.window = scope;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "china-holidays.js"), "utf8"), scope);
const H = scope.TodoHolidays;
assert.equal(H.getDay("2026-09-20").type, "work");
assert.equal(H.getDay("2026-09-25").name, "中秋节");
assert.equal(H.getDay("2026-09-27").type, "rest");
assert.equal(H.getDay("2026-09-28"), null);
assert.equal(H.getDay("2026-09-19"), null);
assert.equal(H.getDay("2026-10-10").type, "work");
assert.equal(H.getDay("2026-02-14").type, "work");
assert.equal(H.getDay("2026-02-15").type, "rest");
assert.equal(H.getDay("2026-02-23").type, "rest");
assert.equal(H.getDay("2025-01-28").type, "rest");
assert.equal(H.getDay("2025-02-04").type, "rest");
assert.equal(H.getDay("2025-02-08").type, "work");
assert.equal(H.getDay("2025-10-06").name, "国庆节、中秋节");
assert.deepEqual(Array.from(H.years), [2025, 2026, 2027]);
assert.equal(H.getSource(2027).document, "国办发明电〔2026〕10号");
assert.equal(H.getSource(2027).url, "https://www.gov.cn/zhengce/content/202611/content_7085101.htm");
for (const [name, start, end] of [
  ["元旦", "2027-01-01", "2027-01-03"],
  ["春节", "2027-02-05", "2027-02-13"],
  ["清明节", "2027-04-03", "2027-04-05"],
  ["劳动节", "2027-05-01", "2027-05-05"],
  ["端午节", "2027-06-09", "2027-06-09"],
  ["中秋节", "2027-09-15", "2027-09-15"],
  ["国庆节", "2027-10-01", "2027-10-07"],
]) {
  for (let day = Number(start.slice(-2)); day <= Number(end.slice(-2)); day++) {
    const date = start.slice(0, 8) + String(day).padStart(2, "0");
    const item = H.getDay(date);
    assert.equal(item?.name, name, date);
    assert.equal(item?.type, "rest", date);
    assert.equal(item?.label, "休", date);
  }
}
for (const [date, name] of [
  ["2027-01-31", "春节"], ["2027-02-14", "春节"],
  ["2027-05-08", "劳动节"],
  ["2027-09-26", "国庆节"], ["2027-10-09", "国庆节"],
]) {
  const item = H.getDay(date);
  assert.equal(item?.type, "work", date);
  assert.equal(item?.label, "班", date);
  assert.equal(item?.description, name + "调休上班", date);
}
for (const date of [
  "2026-12-31", "2027-01-04", "2027-01-30", "2027-02-04", "2027-02-15",
  "2027-04-02", "2027-04-06", "2027-04-30", "2027-05-06", "2027-05-09",
  "2027-06-08", "2027-06-10", "2027-06-12", "2027-09-14", "2027-09-16",
  "2027-09-18", "2027-09-25", "2027-09-30", "2027-10-08", "2027-10-10",
  "2027-12-31", "2028-01-01",
]) assert.equal(H.getDay(date), null, date);
assert.equal(H.getSource(2028), null);
assert.equal(H.getDay("not-a-date"), null);
for (const [year, expectedRest, expectedWork] of [[2025, 28, 5], [2026, 33, 6], [2027, 29, 5]]) {
  let rest = 0, work = 0;
  for (let day = new Date(year, 0, 1, 12); day.getFullYear() === year; day.setDate(day.getDate() + 1)) {
    const date = year + "-" + String(day.getMonth() + 1).padStart(2, "0") + "-" + String(day.getDate()).padStart(2, "0");
    const item = H.getDay(date);
    if (item?.type === "rest") rest++;
    if (item?.type === "work") work++;
  }
  assert.equal(rest, expectedRest);
  assert.equal(work, expectedWork);
}
console.log("China holiday schedule tests passed");
