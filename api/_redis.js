// Finds the database variables whatever prefix Vercel gave them
const env = process.env;
const find = re => Object.keys(env).find(k => re.test(k) && !/READ_ONLY/.test(k));
const URL_ = env[find(/REST_(API_)?URL$/)];
const TOKEN = env[find(/REST_(API_)?TOKEN$/)];

module.exports = async function redis(...cmd) {
  if (!URL_ || !TOKEN) throw new Error("Database not connected: no REST URL/TOKEN environment variables found");
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error("Redis: " + j.error);
  return j.result;
};
