import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../db";

type DemoVideo = {
  title: string;
  videoUrl: string;
  thumbnail: string;
  createdAt: Date;
};

type DemoCreator = {
  username: string;
  gender: "Male" | "Female" | "Others";
  channelName: string;
  banner: string;
  profilePicture: string;
  subscriberCount: number;
  description: string;
  videos: DemoVideo[];
};

const demoCreators: DemoCreator[] = [
  {
    username: "demo_creator",
    gender: "Others",
    channelName: "Demo Channel",
    banner:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    profilePicture:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
    subscriberCount: 12400,
    description: "Travel, creativity, and everyday adventures.",
    videos: [
      {
        title: "A Quiet Morning in the Garden",
        videoUrl:
          "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-24T12:00:00Z"),
      },
      {
        title: "Sintel: A Short Film",
        videoUrl: "https://media.w3.org/2010/05/sintel/trailer.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-18T12:00:00Z"),
      },
    ],
  },
  {
    username: "frontend_journey",
    gender: "Male",
    channelName: "Frontend Journey",
    banner:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80",
    profilePicture:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80",
    subscriberCount: 5830,
    description: "Building projects and sharing practical web development tips.",
    videos: [
      {
        title: "Big Buck Bunny Trailer",
        videoUrl: "https://media.w3.org/2010/05/bunny/trailer.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-20T12:00:00Z"),
      },
      {
        title: "A Short Animated Film",
        videoUrl: "https://media.w3.org/2010/05/video/movie_300.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-12T12:00:00Z"),
      },
    ],
  },
  {
    username: "daily_frames",
    gender: "Female",
    channelName: "Daily Frames",
    banner:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=80",
    profilePicture:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80",
    subscriberCount: 24100,
    description: "Short films, visual stories, and behind-the-scenes moments.",
    videos: [
      {
        title: "Flowers in the Garden",
        videoUrl:
          "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-16T12:00:00Z"),
      },
      {
        title: "Sintel: The Journey Begins",
        videoUrl: "https://media.w3.org/2010/05/sintel/trailer.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-08T12:00:00Z"),
      },
    ],
  },
];

async function main() {
  const demoPassword = await bcrypt.hash("demo123456", 10);

  for (const creator of demoCreators) {
    const { videos, ...profile } = creator;
    const existingUser = await prisma.user.findFirst({
      where: { username: creator.username },
    });

    const user = existingUser
      ? await prisma.user.update({
          where: { id: existingUser.id },
          data: profile,
        })
      : await prisma.user.create({
          data: { ...profile, password: demoPassword },
        });

    for (const video of videos) {
      const existingVideo = await prisma.uploads.findFirst({
        where: { userId: user.id, videoUrl: video.videoUrl },
      });

      if (existingVideo) {
        await prisma.uploads.update({
          where: { id: existingVideo.id },
          data: video,
        });
      } else {
        await prisma.uploads.create({
          data: { ...video, userId: user.id },
        });
      }
    }
  }
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
