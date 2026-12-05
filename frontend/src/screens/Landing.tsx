import axios from "axios"
import { useEffect, useState } from "react"
import "./Landing.css"
import { VideoCard } from "../components/VideoCard"
import { Loading } from "../components/Loading"

export function Landing() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    setLoading(true)
    axios.get("http://localhost:3000/api/videos").then((res) => {
      console.log(res.data)
      const data = res.data
      setVideos(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <main className="watch-state"><Loading /></main>;
  }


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
