import assert from "node:assert/strict";
import { liturgicalDay } from "../src/liturgy/calendar.ts";

// [date, season, week, colour, celebration]
const cases = [
    ["2027-01-01", "Christmas", null, "white", null],
    ["2027-01-10", "Christmas", null, "white", "Baptism of the Lord"],
    ["2027-01-11", "Ordinary Time", 1, "green", null],
    ["2027-02-10", "Lent", null, "violet", "Ash Wednesday"],
    ["2027-03-07", "Lent", 4, "rose", null],
    ["2027-03-26", "Triduum", null, "red", "Good Friday"],
    ["2027-03-28", "Easter", 1, "white", "Easter Sunday"],
    ["2027-05-16", "Easter", null, "red", "Pentecost Sunday"],
    ["2027-05-17", "Ordinary Time", 7, "green", null],
    ["2027-11-21", "Ordinary Time", 34, "white", "Christ the King"],
    ["2027-11-28", "Advent", 1, "violet", null],
    ["2027-12-25", "Christmas", null, "white", "Nativity of the Lord"],
    ["2027-12-26", "Christmas", null, "white", "The Holy Family"],
];

for (const [date, season, week, colour, celebration] of cases) {
    assert.deepEqual(liturgicalDay(date), { date, season, week, colour, celebration });
}
console.log(`All ${cases.length} calendar checks passed.`);
