import { Router } from "express";
import bcrypt from "bcrypt";
import { z } from "zod/v4";
import { prisma } from "../db";
import { createAuthToken } from "../middleware/auth";

const router = Router();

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

router.post("/signup", async (req, res) => {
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

    const token = createAuthToken(user.id);
    res.status(201).json({
      token,
      userId: user.id,
      user: {
        id: user.id,
        username: user.username,
        gender: user.gender,
        channelName: user.channelName,
        banner: user.banner,
        profilePicture: user.profilePicture,
        subscriberCount: user.subscriberCount,
        description: user.description,
      },
    });
  } catch (error) {
    console.error("Signup failed:", error);
    res.status(500).json({ error: "Unable to create account" });
  }
});

router.post("/signin", async (req, res) => {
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

    const token = createAuthToken(user.id);
    res.status(200).json({
      token,
      userId: user.id,
      user: {
        id: user.id,
        username: user.username,
        gender: user.gender,
        channelName: user.channelName,
        banner: user.banner,
        profilePicture: user.profilePicture,
        subscriberCount: user.subscriberCount,
        description: user.description,
      },
    });
  } catch (error) {
    console.error("Signin failed:", error);
    res.status(500).json({ error: "Unable to sign in" });
  }
});

export default router;
