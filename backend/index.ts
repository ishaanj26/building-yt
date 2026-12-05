import "dotenv/config";
import express, { type Request } from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { z } from "zod/v4";
import { prisma } from "./db";

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from your .env file");
}

function getUserId(req: Request): string | null {
  const auth = req.headers.authorization;

  if (!auth?.startsWith("Bearer ")) return null;

  try {
    const payload = jwt.verify(auth.slice(7), JWT_SECRET!);

    if (typeof payload === "string" || typeof payload.userId !== "string") {
      return null;
    }

    return payload.userId;
  } catch {
    return null;
  }
}

const signupSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  gender: z.enum(["Male", "Female", "Others"]),
  channelName: z.string().min(1),
});

const signinSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

const uploadSchema = z.object({
  title: z.string().trim().min(1).optional(),
  videoUrl: z.string().url(),
  thumbnail: z.string().url(),
});

app.post("/api/signup", async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { username, password, gender, channelName } = parsed.data;

  try {
    const existing = await prisma.user.findFirst({ where: { username } });
    if (existing) {
      res.status(409).json({ error: "Username already taken" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { username, password: hashedPassword, gender, channelName },
    });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.status(201).json({ token, userId: user.id });
  } catch (error) {
    console.error("Signup failed:", error);
    res.status(500).json({ error: "Unable to create account" });
  }
});

app.post("/api/signin", async (req, res) => {
  const parsed = signinSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { username, password } = parsed.data;

  try {
    const user = await prisma.user.findFirst({ where: { username } });
    if (!user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.status(200).json({ token, userId: user.id });
  } catch (error) {
    console.error("Signin failed:", error);
    res.status(500).json({ error: "Unable to sign in" });
  }
});

app.get("/api/videos", async (_req, res) => {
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

app.get("/api/videos/:id", async (req, res) => {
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

app.post("/api/videos", async (req, res) => {
  const userId = getUserId(req);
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

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});