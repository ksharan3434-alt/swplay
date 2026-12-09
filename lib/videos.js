// Dummy data. Baad me database (PostgreSQL) se replace karna.
export const categories = ["All", "Physics", "Chemistry", "Maths", "Biology", "Class 11", "Class 12", "NEET", "JEE", "Live"];
const titles = [
  ["Newton's Laws of Motion in One Shot", "RK Physics", "Physics"],
  ["Electrostatics Full Chapter | Class 12", "RK Physics", "Class 12"],
  ["Rotational Motion Tricks for JEE", "RK Physics", "JEE"],
  ["Thermodynamics Concept + Numericals", "RK Physics", "Physics"],
  ["Wave Optics Revision in 30 Minutes", "RK Physics", "Class 12"],
  ["Work, Energy and Power | Class 11", "RK Physics", "Class 11"],
  ["Current Electricity Important Questions", "RK Physics", "NEET"],
  ["Doubt Session: Laws of Motion", "Science World", "Live"]
];
export const videos = Array.from({ length: 16 }, (_, i) => {
  const [title, channel, category] = titles[i % titles.length];
  return {
    id: String(i + 1), title, channel, category,
    views: `${(i * 7 % 40) + 3}K views`, ago: `${(i % 6) + 1} days ago`,
    duration: `${(i % 50) + 8}:${String((i * 13) % 60).padStart(2, "0")}`,
    hue: (i * 37) % 360
  };
});
