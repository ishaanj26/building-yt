import { Router } from "express";
import { prisma } from "../db";

const router = Router();

router.get("/channel/:userName", async (req, res) => {
  const { userName } = req.params;
  const channelDetails = await prisma.user.findFirst({
    where: { channelName: userName },
    select: {
      id: true,
      username: true,
      gender: true,
      channelName: true,
      banner: true,
      profilePicture: true,
      subscriberCount: true,
      description: true,
    },
  });

  if (!channelDetails) {
    res.status(404).json({ error: "Channel not found" });
    return;
  }

  const uploads = await prisma.uploads.findMany({
    where: { userId: channelDetails.id },
    orderBy: { createdAt: "desc" },
  });

  res.json({ channelDetails, uploads });
});

export default router;
