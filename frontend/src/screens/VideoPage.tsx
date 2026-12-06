import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { VideoCard } from "../components/VideoCard";
import "./VideoPage.css";
import { Loading } from "../components/Loading";

interface Video {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail: string;
  userId: string;
  user: {
    channelName: string | null;
    profilePicture: string | null;
  };
}

export function VideoPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [video, setVideo] = useState<Video | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchVideo() {
      if (!id) {
        setError("No video ID was provided.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");
      setVideo(null);

      try {
        const response = await axios.get<Video>(
          `http://localhost:3000/api/videos/${id}`,
          { signal: controller.signal },
        );
        setVideo(response.data);
      } catch (error) {
        if (axios.isCancel(error)) return;

        console.error("Fetching video failed:", error);
        setError(
          axios.isAxiosError(error) && error.response?.status === 404
            ? "Video not found."
            : "Unable to load this video. Check that the backend is running.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchVideo();
    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get<Video[]>("http://localhost:3000/api/videos", {
        signal: controller.signal,
      })
      .then((response) => {
        setVideos(response.data);
      })
      .catch((error) => {
        if (!axios.isCancel(error)) {
          console.error("Fetching recommended videos failed:", error);
        }
      });

    return () => controller.abort();
  }, []);

  if (loading) {
    return <main className="watch-state"><Loading /></main>;
  }

  if (error) {
    return <main className="watch-state" role="alert">{error}</main>;
  }

  if (!video) {
    return <main className="watch-state" role="alert">Video not found.</main>;
  }

  return (
    <main className="watch-page">
      <div className="watch-layout">
        <section className="watch-main">
          <div className="watch-player-frame">
            <video
              className="watch-player"
              controls
              preload="metadata"
              poster={video.thumbnail}
            >
              <source src={video.videoUrl} />
              Your browser does not support video playback.
            </video>
          </div>
          <h1 className="watch-title">{video.title}</h1>
          <div className="watch-channel">
            {video.user.profilePicture && (
              <img
                className="watch-channel__avatar"
                src={video.user.profilePicture}
                alt=""
              />
            )}
            {video.user.channelName ? (
              <button
                className="watch-channel__link"
                type="button"
                onClick={() =>
                  navigate(`/channel/${encodeURIComponent(video.user.channelName!)}`)
                }
              >
                {video.user.channelName}
              </button>
            ) : (
              <span>Unknown channel</span>
            )}
          </div>
        </section>

        <aside className="watch-sidebar" aria-label="Recommended videos">
          <h2 className="watch-sidebar__title">Recommended videos</h2>
          <div className="watch-recommendations">
            {videos
              .filter((recommendedVideo) => recommendedVideo.id !== video.id)
              .map((recommendedVideo) => (
                <VideoCard
                  key={recommendedVideo.id}
                  to={`/video/${recommendedVideo.id}`}
                  imageUrl={recommendedVideo.thumbnail}
                  title={recommendedVideo.title}
                  channelImage={
                    recommendedVideo.user.profilePicture ??
                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80"
                  }
                  channelName={
                    recommendedVideo.user.channelName ?? "Unknown channel"
                  }
                />
              ))}
            {videos.length <= 1 && (
              <p className="watch-empty">No other videos yet.</p>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}