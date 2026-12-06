import { Router } from "express";
import { z } from "zod/v4";
import { prisma } from "../db";
import { requireAuth } from "../middleware/auth";

const router = Router();

const uploadSchema = z.object({
  title: z.string().trim().min(1),
  videoUrl: z.string().url(),
  thumbnail: z.string().url(),
});

router.get("/videos", async (_req, res) => {
  try {
    const videos = await prisma.uploads.findMany({
      include: {
        user: { select: { id: true, channelName: true, profilePicture: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(videos);
  } catch (error) {
    console.error("Fetching videos failed:", error);
    res.status(500).json({ error: "Unable to fetch videos" });
  }
});

router.get("/videos/:id", async (req, res) => {
  try {
    const video = await prisma.uploads.findUnique({
      where: { id: req.params.id },
      include: {
        user: {
          select: {
            id: true,
            channelName: true,
            profilePicture: true,
            subscriberCount: true,
          },
        },
      },
    });

    if (!video) {
      res.status(404).json({ error: "Video not found" });
      return;
    }

    res.json(video);
  } catch (error) {
    console.error("Fetching video failed:", error);
    res.status(500).json({ error: "Unable to fetch video" });
  }
});

router.post("/videos", requireAuth, async (req, res) => {
  const userId = req.userId;
  if (!userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const parsed = uploadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const video = await prisma.uploads.create({
      data: { ...parsed.data, userId },
    });

    res.status(201).json(video);
  } catch (error) {
    console.error("Creating video failed:", error);
    res.status(500).json({ error: "Unable to create video" });
  }
});

export default router;
