import axios from "axios"
import { useEffect, useState } from "react"
import "./Landing.css"
import { Appbar } from "../components/Appbar"

export function Landing() {
  const [videos, setVideos] = useState([])
  useEffect(() => {
    axios.get("http://localhost:3000/api/videos").then((res) => {
      console.log(res.data)
      const data = res.data
      setVideos(data)
    })
  }, [])

  return (
    <main className="landing-page">
       <h1 className="landing-title">Recommended videos</h1>
      <div className="video-grid">
        {videos.map((video: any) => (
          <VideoCard
            key={video.id}
            href={`/video/${video.id}`}
            imageUrl={video.thumbnail}
            title={video.title}
            channelImage={video.user.profilePicture ?? "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80"}
            channelName={video.user.channelName ?? "Unknown channel"}
          />
        ))}
      </div>
    </main>
  )
}


interface IVideoCard {
  href: string;
  imageUrl: string;
  title: string;
  channelImage: string;
  channelName: string;
  href: string; 
}

function VideoCard({ imageUrl, title, channelImage, channelName, href }: IVideoCard) {
  return (
    <article
      className="video-card"
      onClick={() => {
        window.location.href = href
      }}
    >
      <img
        className="video-card__thumbnail"
        src={imageUrl}
        alt={title}
      />
      <div className="video-card__details">
        <img
          className="video-card__avatar"
          src={channelImage}
          alt={`${channelName} profile`}
        />
        <div className="video-card__text">
          <h2 className="video-card__title">{title}</h2>
          <p className="video-card__channel">{channelName}</p>
        </div>
      </div>
    </article>
  );
}