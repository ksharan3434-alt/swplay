// DATABASE_URL na ho to site demo mode me chalti hai: sample data, bina database ke.
export const DEMO = !process.env.DATABASE_URL;

const authors = [
  { id: "u1", name: "RK Physics", handle: "rkphysics" },
  { id: "u2", name: "Science World", handle: "scienceworld" }
];
const T = [
  ["Newton's Laws of Motion in One Shot", "Physics"], ["Electrostatics Full Chapter | Class 12", "Class 12"],
  ["Rotational Motion Tricks for JEE", "JEE"], ["Thermodynamics Concept + Numericals", "Physics"],
  ["Wave Optics Revision in 30 Minutes", "Class 12"], ["Work, Energy and Power | Class 11", "Class 11"],
  ["Current Electricity Important Questions", "NEET"], ["Organic Chemistry Basics from Zero", "Chemistry"]
];
const videos = Array.from({ length: 18 }, (_, i) => {
  const a = authors[i % 2];
  return {
    id: String(i + 1), title: T[i % 8][0], category: T[i % 8][1], guid: `demo${i + 1}`, status: "READY",
    description: "Demo video. Concept se numericals tak sab cover hota hai. Notes aur DPP coaching group me milenge.",
    duration: 600 + i * 137, views: 3000 + i * 4100, createdAt: new Date(Date.now() - (i + 1) * 86400000 * ((i % 5) + 1)),
    authorId: a.id, author: a
  };
});
const comments = [
  { id: "c1", text: "Notes aur DPP ka link coaching group me pinned hai.", pinned: true, createdAt: new Date(Date.now() - 2 * 86400000), author: authors[0], replies: [{ id: "r1", text: "Join kar liya sir!", author: { handle: "aman" } }] },
  { id: "c2", text: "Sir ye trick bahut kaam aayi, thank you!", pinned: false, createdAt: new Date(Date.now() - 7200000), author: { id: "u3", name: "Aman", handle: "aman" }, replies: [] },
  { id: "c3", text: "Numericals wala part next video me kab aayega?", pinned: false, createdAt: new Date(Date.now() - 86400000), author: { id: "u4", name: "Priya", handle: "priya" }, replies: [] }
];
const withCount = (a) => ({ ...a, bio: "", _count: { subscribers: 22900, videos: videos.filter((v) => v.authorId === a.id).length } });

// Chhota nakli db: sirf wahi calls jo pages karte hain. Filters basic hain.
export const demoDb = {
  video: {
    async findMany({ where = {}, take = 50 } = {}) {
      let r = videos.slice();
      if (where.category) r = r.filter((v) => v.category === where.category);
      if (where.authorId) r = r.filter((v) => v.authorId === where.authorId);
      if (where.id?.not) r = r.filter((v) => v.id !== where.id.not);
      const q = where.OR?.find((c) => c.title?.contains)?.title.contains.toLowerCase();
      if (q) r = r.filter((v) => `${v.title} ${v.description} ${v.category} ${v.author.name}`.toLowerCase().includes(q));
      return r.slice(0, take);
    },
    async findUnique({ where }) { return videos.find((v) => v.id === where.id) || null; },
    async update() { return null; }
  },
  user: {
    async findMany({ where } = {}) {
      const q = where?.OR?.[0]?.name?.contains?.toLowerCase();
      return authors.filter((a) => !q || a.name.toLowerCase().includes(q) || a.handle.includes(q)).map(withCount);
    },
    async findUnique({ where }) { const a = authors.find((x) => x.handle === where.handle); return a ? withCount(a) : null; }
  },
  reaction: { count: async () => 6500, findUnique: async () => null },
  subscription: { count: async () => 22900, findUnique: async () => null, findMany: async () => [] },
  comment: { count: async () => comments.length, findMany: async () => comments }
};
