import assert from "node:assert/strict";
import { liturgicalDay } from "../src/liturgy/day.ts";

// [date, celebration, colour]
const cases = [
    ["2027-01-01", "Mary, the Holy Mother of God", "white"],
    ["2027-01-06", "The Epiphany of the Lord", "white"],
    ["2027-02-22", "The Chair of Saint Peter", "white"],
    ["2027-04-05", "The Annunciation of the Lord", "white"], // moved out of Holy Week
    ["2027-03-25", "Holy Thursday", "white"],
    ["2027-08-15", "The Assumption of the Blessed Virgin Mary", "white"], // a Sunday
    ["2027-11-02", "All Souls", "violet"],
    ["2027-12-26", "The Holy Family", "white"], // outranks Saint Stephen
    ["2027-12-27", "Saint John, Apostle and Evangelist", "white"],
    ["2024-12-09", "The Immaculate Conception", "white"], // moved off Advent Sunday
    ["2023-03-20", "Saint Joseph, Spouse of the Blessed Virgin Mary", "white"],
    ["2022-06-23", "The Nativity of Saint John the Baptist", "white"],
    ["2027-10-18", "Saint Luke, Evangelist", "red"],
    ["2026-10-18", null, "green"], // a feast that falls on a Sunday
];

for (const [date, celebration, colour] of cases) {
    const day = liturgicalDay(date);
    assert.equal(day.celebration, celebration, date);
    assert.equal(day.colour, colour, date);
}
console.log(`All ${cases.length} celebration checks passed.`);