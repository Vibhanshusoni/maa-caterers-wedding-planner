import { Router } from "express";
import { AdminLoginBody } from "@workspace/api-zod";

const router = Router();

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "MaaCaterers@2024";

router.post("/admin/login", async (req, res) => {
  try {
    const parsed = AdminLoginBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid data" });

    const { username, password } = parsed.data;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      (req.session as unknown as Record<string, unknown>).adminUser = username;
      return res.json({ success: true, message: "Login successful" });
    }

    return res.status(401).json({ success: false, message: "Invalid credentials" });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Login failed" });
  }
});

router.post("/admin/logout", async (req, res) => {
  try {
    req.session.destroy(() => {});
    return res.json({ success: true, message: "Logged out" });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Logout failed" });
  }
});

router.get("/admin/me", async (req, res) => {
  try {
    const session = req.session as unknown as Record<string, unknown>;
    if (!session.adminUser) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    return res.json({ username: session.adminUser as string, role: "admin" });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to get profile" });
  }
});

export default router;
