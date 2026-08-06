export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const { password, title, excerpt, tag } = req.body;

  if (password !== process.env.VITE_ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Mot de passe incorrect" });
  }

  if (!title || !excerpt || !tag) {
    return res.status(400).json({ error: "Champs manquants" });
  }

  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const REPO = "hadjismaelbolaly/versus-1";
  const FILE_PATH = "src/pages/Blog.jsx";
  const BRANCH = "main";

  try {
    const fileRes = await fetch(
      `https://api.github.com/repos/${REPO}/contents/${FILE_PATH}?ref=${BRANCH}`,
      { headers: { Authorization: `token ${GITHUB_TOKEN}` } }
    );
    const fileData = await fileRes.json();
    const content = Buffer.from(fileData.content, "base64").toString("utf-8");

    const newPost = `  {
    title: "${title.replace(/"/g, '\\"')}",
    excerpt: "${excerpt.replace(/"/g, '\\"')}",
    tag: "${tag.replace(/"/g, '\\"')}",
  },
`;
    const updatedContent = content.replace(
      "const BLOG_POSTS = [",
      `const BLOG_POSTS = [\n${newPost}`
    );

    const updateRes = await fetch(
      `https://api.github.com/repos/${REPO}/contents/${FILE_PATH}`,
      {
        method: "PUT",
        headers: {
          Authorization: `token ${GITHUB_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `Nouvel article: ${title}`,
          content: Buffer.from(updatedContent).toString("base64"),
          sha: fileData.sha,
          branch: BRANCH,
        }),
      }
    );

    if (!updateRes.ok) {
      const err = await updateRes.json();
      return res.status(500).json({ error: err.message || "Erreur GitHub" });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}