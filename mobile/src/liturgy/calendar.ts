// Seasons, colours, and movable celebrations of the General Roman Calendar.
// Fixed-date celebrations (saints, Christmas-cycle solemnities) come later.

export type Season = "Advent" | "Christmas" | "Lent" | "Triduum" | "Easter" | "Ordinary Time";
export type Colour = "violet" | "white" | "red" | "green" | "rose";

export type LiturgicalDay = {
    date: string;
    season: Season;
    week: number | null;
    colour: Colour;
    celebration: string | null;
};

const DAY = 24 * 60 * 60 * 1000;

// All arithmetic is in UTC so time zones cannot shift the date.
const utc = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day);
const weekday = (time: number) => new Date(time).getUTCDay(); // 0 = Sunday
const sundayOnOrBefore = (time: number) => time - weekday(time) * DAY;
const sundayAfter = (time: number) => time + (7 - weekday(time)) * DAY;
const weeksSince = (start: number, time: number) => Math.floor((time - start) / (7 * DAY)) + 1;

// Gregorian Easter (the "anonymous" or Meeus algorithm).
export function easterSunday(year: number): number {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return utc(year, month, day);
}

// The Sunday between 27 November and 3 December.
export const firstSundayOfAdvent = (year: number) => sundayOnOrBefore(utc(year, 12, 3));

// The Sunday after Epiphany (6 January).
export const baptismOfTheLord = (year: number) => sundayAfter(utc(year, 1, 6));

// The Sunday after Christmas, or 30 December when Christmas is a Sunday.
function holyFamily(year: number): number {
    const christmas = utc(year, 12, 25);
    return weekday(christmas) === 0 ? utc(year, 12, 30) : sundayAfter(christmas);
}

export function liturgicalDay(date: string): LiturgicalDay {
    const time = Date.parse(`${date}T00:00:00Z`);
    if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== date) {
        throw new Error(`Invalid date: ${date}`);
    }
    
    const year = new Date(time).getUTCFullYear();
    const easter = easterSunday(year);
    const fromEaster = Math.round((time - easter) / DAY);
    const advent = firstSundayOfAdvent(year);
    const baptism = baptismOfTheLord(year);
    const christmas = utc(year, 12, 25);
    const christTheKing = advent - 7 * DAY;
    const isSunday = weekday(time) === 0;
    
    const result = (
        season: Season,
        week: number | null,
        colour: Colour,
        celebration: string | null = null,
    ): LiturgicalDay => ({ date, season, week, colour, celebration });
    
    if (time >= christmas) {
        const name =
            time === christmas ? "Nativity of the Lord" : time === holyFamily(year) ? "The Holy Family" : null;
        return result("Christmas", null, "white", name);
    }
    
    if (time <= baptism) {
        return result("Christmas", null, "white", time === baptism ? "Baptism of the Lord" : null);
    }
    
    if (time >= advent) {
        const week = weeksSince(advent, time);
        return result("Advent", week, isSunday && week === 3 ? "rose" : "violet");
    }
    
    if (fromEaster >= -46 && fromEaster < -3) {
        if (fromEaster === -46) return result("Lent", null, "violet", "Ash Wednesday");
        if (fromEaster === -7) return result("Lent", 6, "red", "Palm Sunday of the Passion of the Lord");
        // The days after Ash Wednesday come before the first week of Lent.
        const week = fromEaster < -42 ? null : weeksSince(easter - 42 * DAY, time);
        return result("Lent", week, isSunday && week === 4 ? "rose" : "violet");
    }
    
    if (fromEaster === -3) return result("Triduum", null, "white", "Holy Thursday");
    if (fromEaster === -2) return result("Triduum", null, "red", "Good Friday");
    if (fromEaster === -1) return result("Triduum", null, "white", "Holy Saturday");
    
    if (fromEaster >= 0 && fromEaster <= 49) {
        const week = weeksSince(easter, time);
        if (fromEaster === 0) return result("Easter", week, "white", "Easter Sunday");
        if (fromEaster === 39) return result("Easter", week, "white", "Ascension of the Lord");
        if (fromEaster === 49) return result("Easter", null, "red", "Pentecost Sunday");
        return result("Easter", week, "white");
    }
    
    // Ordinary Time: counted forwards before Lent, backwards from week 34 after Easter.
    const week =
        time < easter
            ? weeksSince(baptism, time)
            : 34 - Math.round((christTheKing - sundayOnOrBefore(time)) / (7 * DAY));
    
    if (fromEaster === 56) return result("Ordinary Time", week, "white", "The Most Holy Trinity");
    if (fromEaster === 60) return result("Ordinary Time", week, "white", "Corpus Christi");
    if (fromEaster === 68) return result("Ordinary Time", week, "white", "The Sacred Heart of Jesus");
    if (time === christTheKing) return result("Ordinary Time", week, "white", "Christ the King");
    
    return result("Ordinary Time", week, "green");
}
