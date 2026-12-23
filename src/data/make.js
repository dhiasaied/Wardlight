// Small builders that keep the course files readable. The right answer always comes first.
export const q = (text, o, why) => ({ q: text, o, why });
export const say = (line, ...o) => ({ say: line, o: o.map(([t, s, r]) => ({ t, s, r })) });
