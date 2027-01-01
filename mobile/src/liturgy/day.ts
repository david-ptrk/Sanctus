import { easterSunday, liturgicalDay as movableDay, type Colour, type LiturgicalDay } from "./calendar";

export type Rank = "solemnity" | "feast" | "commemoration";
export type Day = LiturgicalDay & { rank: Rank | null };

type Fixed = { name: string; colour: Colour; ofTheLord?: boolean };

const SOLEMNITIES: Record<string, Fixed> = {
    "01-01": { name: "Mary, the Holy Mother of God", colour: "white" },
    "01-06": { name: "The Epiphany of the Lord", colour: "white" },
    "03-19": { name: "Saint Joseph, Spouse of the Blessed Virgin Mary", colour: "white" },
    "03-25": { name: "The Annunciation of the Lord", colour: "white" },
    "06-24": { name: "The Nativity of Saint John the Baptist", colour: "white" },
    "06-29": { name: "Saints Peter and Paul, Apostles", colour: "red" },
    "08-15": { name: "The Assumption of the Blessed Virgin Mary", colour: "white" },
    "11-01": { name: "All Saints", colour: "white" },
    "12-08": { name: "The Immaculate Conception", colour: "white" },
};

const FEASTS: Record<string, Fixed> = {
    "01-25": { name: "The Conversion of Saint Paul", colour: "white" },
    "02-02": { name: "The Presentation of the Lord", colour: "white", ofTheLord: true },
    "02-22": { name: "The Chair of Saint Peter", colour: "white" },
    "04-25": { name: "Saint Mark, Evangelist", colour: "red" },
    "05-03": { name: "Saints Philip and James, Apostles", colour: "red" },
    "05-14": { name: "Saint Matthias, Apostle", colour: "red" },
    "05-31": { name: "The Visitation of the Blessed Virgin Mary", colour: "white" },
    "07-03": { name: "Saint Thomas, Apostle", colour: "red" },
    "07-22": { name: "Saint Mary Magdalene", colour: "white" },
    "07-25": { name: "Saint James, Apostle", colour: "red" },
    "08-06": { name: "The Transfiguration of the Lord", colour: "white", ofTheLord: true },
    "08-10": { name: "Saint Lawrence, Deacon and Martyr", colour: "red" },
    "08-24": { name: "Saint Bartholomew, Apostle", colour: "red" },
    "09-08": { name: "The Nativity of the Blessed Virgin Mary", colour: "white" },
    "09-14": { name: "The Exaltation of the Holy Cross", colour: "red", ofTheLord: true },
    "09-21": { name: "Saint Matthew, Apostle and Evangelist", colour: "red" },
    "09-29": { name: "Saints Michael, Gabriel and Raphael, Archangels", colour: "white" },
    "10-18": { name: "Saint Luke, Evangelist", colour: "red" },
    "10-28": { name: "Saints Simon and Jude, Apostles", colour: "red" },
    "11-09": { name: "The Dedication of the Lateran Basilica", colour: "white", ofTheLord: true },
    "11-30": { name: "Saint Andrew, Apostle", colour: "red" },
    "12-26": { name: "Saint Stephen, the First Martyr", colour: "red" },
    "12-27": { name: "Saint John, Apostle and Evangelist", colour: "white" },
    "12-28": { name: "The Holy Innocents, Martyrs", colour: "red" },
};

const DAY = 24 * 60 * 60 * 1000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);

// The date a fixed solemnity is actually kept in a given year.
function keptOn(key: string, year: number): string {
    const time = Date.parse(`${year}-${key}T00:00:00Z`);
    const easter = easterSunday(year);
    const fromEaster = Math.round((time - easter) / DAY);
    const day = movableDay(iso(time));
    const sunday = new Date(time).getUTCDay() === 0;
    const privilegedSunday = sunday && ["Advent", "Lent"].includes(day.season);
    
    if (key === "03-19" && fromEaster >= -7 && fromEaster < 0) return iso(easter - 8 * DAY);
    if (key === "03-25" && fromEaster >= -7 && fromEaster <= 7) return iso(easter + 8 * DAY);
    // Corpus Christi (+60) and the Sacred Heart (+68) take precedence.
    if (fromEaster === 60 || fromEaster === 68) {
        if (key === "06-24") return iso(time - DAY);
        if (key === "06-29") return iso(time + DAY);
    }
    return privilegedSunday ? iso(time + DAY) : iso(time);
}

export function liturgicalDay(date: string): Day {
    const base = movableDay(date);
    const time = Date.parse(`${date}T00:00:00Z`);
    const year = new Date(time).getUTCFullYear();
    const fromEaster = Math.round((time - easterSunday(year)) / DAY);
    
    for (const [key, fixed] of Object.entries(SOLEMNITIES)) {
        if (keptOn(key, year) === date) {
            return { ...base, colour: fixed.colour, celebration: fixed.name, rank: "solemnity" };
        }
    }
    
    if (date.endsWith("-11-02")) {
        return { ...base, colour: "violet", celebration: "All Souls", rank: "commemoration" };
    }
    
    if (base.celebration) {
        const isFeast = ["The Holy Family", "Baptism of the Lord"].includes(base.celebration);
        const unranked = ["Ash Wednesday", "Holy Thursday", "Good Friday", "Holy Saturday",
            "Palm Sunday of the Passion of the Lord"].includes(base.celebration);
        return { ...base, rank: isFeast ? "feast" : unranked ? null : "solemnity" };
    }
    
    const feast = FEASTS[date.slice(5)];
    const holyWeekOrOctave = fromEaster >= -7 && fromEaster <= 7;
    const sunday = new Date(time).getUTCDay() === 0;
    if (feast && !holyWeekOrOctave && (!sunday || feast.ofTheLord)) {
        return { ...base, colour: feast.colour, celebration: feast.name, rank: "feast" };
    }
    
    return { ...base, rank: null };
}
