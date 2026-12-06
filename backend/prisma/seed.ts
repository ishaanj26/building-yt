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
      {
        title: "Big Buck Bunny: Forest Adventure",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4?seed=demo-01",
        thumbnail:
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-12-01T12:00:00Z"),
      },
      {
        title: "Elephants Dream: Into the Machine",
        videoUrl: "https://www.w3schools.com/html/movie.mp4?seed=demo-02",
        thumbnail:
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-29T12:00:00Z"),
      },
      {
        title: "City Lights at Dusk",
        videoUrl: "https://media.w3.org/2010/05/bunny/trailer.mp4?seed=demo-03",
        thumbnail:
          "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-27T12:00:00Z"),
      },
      {
        title: "Roads Less Traveled",
        videoUrl: "https://media.w3.org/2010/05/video/movie_300.mp4?seed=demo-04",
        thumbnail:
          "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-25T12:00:00Z"),
      },
      {
        title: "Summer Fun in the Sun",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4?seed=demo-05",
        thumbnail:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-23T12:00:00Z"),
      },
      {
        title: "Weekend Road Trip",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4?seed=demo-06",
        thumbnail:
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-21T12:00:00Z"),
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
      {
        title: "Bigger Meltdowns: Behind the Scenes",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4?seed=frontend-01",
        thumbnail:
          "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-19T12:00:00Z"),
      },
      {
        title: "Sintel: A New Beginning",
        videoUrl: "https://www.w3schools.com/html/movie.mp4?seed=frontend-02",
        thumbnail:
          "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-17T12:00:00Z"),
      },
      {
        title: "Mountain Trails",
        videoUrl: "https://media.w3.org/2010/05/bunny/trailer.mp4?seed=frontend-03",
        thumbnail:
          "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-15T12:00:00Z"),
      },
      {
        title: "Tears of Steel: The Future",
        videoUrl: "https://media.w3.org/2010/05/video/movie_300.mp4?seed=frontend-04",
        thumbnail:
          "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-13T12:00:00Z"),
      },
      {
        title: "GTI: On the Open Road",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4?seed=frontend-05",
        thumbnail:
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-11T12:00:00Z"),
      },
      {
        title: "Going on a Bull Run",
        videoUrl: "https://www.w3schools.com/html/movie.mp4?seed=frontend-06",
        thumbnail:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-09T12:00:00Z"),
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
      {
        title: "A Walk Through the Woods",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4?seed=daily-01",
        thumbnail:
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-14T12:00:00Z"),
      },
      {
        title: "Dreams in Motion",
        videoUrl: "https://www.w3schools.com/html/movie.mp4?seed=daily-02",
        thumbnail:
          "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-12T12:00:00Z"),
      },
      {
        title: "A Brighter City",
        videoUrl: "https://media.w3.org/2010/05/bunny/trailer.mp4?seed=daily-03",
        thumbnail:
          "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-10T12:00:00Z"),
      },
      {
        title: "Escape to the Coast",
        videoUrl: "https://media.w3.org/2010/05/video/movie_300.mp4?seed=daily-04",
        thumbnail:
          "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-06T12:00:00Z"),
      },
      {
        title: "Little Moments of Joy",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4?seed=daily-05",
        thumbnail:
          "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-04T12:00:00Z"),
      },
      {
        title: "The Scenic Route",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4?seed=daily-06",
        thumbnail:
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1280&q=80",
        createdAt: new Date("2026-11-02T12:00:00Z"),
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
        where: { userId: user.id, title: video.title },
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
