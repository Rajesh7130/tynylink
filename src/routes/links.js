import express from "express";
import {
  getAllLinks,
  createLink,
  redirectLink,
  deleteLink
} from "../controllers/linksController.js";

const router = express.Router();

// Dashboard
router.get("/", getAllLinks);
router.get("/dashboard", getAllLinks);

// Create short URL
router.post("/api/shorten", createLink);

// Redirect short URL → original URL
router.get("/:code", redirectLink);

// Delete link
router.get("/delete/:id", deleteLink);

export default router;
