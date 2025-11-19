import pool from "../config/db.js";

// GET: Show all links
export const getAllLinks = async (req, res) => {
  try {
    const [links] = await pool.query("SELECT * FROM links ORDER BY id DESC");
    res.render("dashboard", { links, host: process.env.HOST_URL });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching links");
  }
};

// POST: Create a new shortened URL
export const createLink = async (req, res) => {
  const { name, original_url } = req.body;

  try {
    if (!original_url) return res.status(400).send("URL is required");

    const shortCode = Math.random().toString(36).substring(2, 8);

    await pool.query(
      "INSERT INTO links (name, url, code) VALUES (?, ?, ?)",
      [name || null, original_url, shortCode]
    );

    res.redirect("/dashboard");
  } catch (error) {
    console.error("Create Link Error:", error);
    res.status(500).send("Error creating short link");
  }
};

// GET: Redirect short URL → original URL
export const redirectLink = async (req, res) => {
  const { code } = req.params;

  try {
    const [rows] = await pool.query(
      "SELECT url, clicks FROM links WHERE code = ?",
      [code]
    );

    if (rows.length === 0) return res.status(404).send("Short URL not found");

    const newClicks = rows[0].clicks + 1;
    await pool.query("UPDATE links SET clicks = ?, last_clicked = NOW() WHERE code = ?", [newClicks, code]);

    res.redirect(rows[0].url);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error redirecting");
  }
};

// DELETE link
export const deleteLink = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM links WHERE id = ?", [id]);
    res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error deleting link");
  }
};
