import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Loading } from "../components/Loading"
import "./Channel.css"

interface ChannelDetails {
    username: string
    gender: string
    channelName: string | null
    banner: string | null
    profilePicture: string | null
    subscriberCount: number
    description: string | null
}

interface ChannelVideo {
    id: string
    title: string
    thumbnail: string
    createdAt: string
}

interface ChannelResponse {
    channelDetails: ChannelDetails
    uploads: ChannelVideo[]
}

export function Channel() {
    const { userName } = useParams<{ userName: string }>()
    const [channel, setChannel] = useState<ChannelDetails | null>(null)
    const [uploads, setUploads] = useState<ChannelVideo[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {

        async function fetchChannel() {
            if (!userName) {
                setError("No channel username was provided.")
                setLoading(false)
                return
            }

            setLoading(true)
            setError("")

            try {
                const { data } = await axios.get<ChannelResponse>(
                    `http://localhost:3000/api/channel/${encodeURIComponent(userName)}`,
                )
                setChannel(data.channelDetails)
                setUploads(data.uploads)
            } catch (requestError) {
                    console.error("Fetching channel failed:", requestError)
                    setError(
                        axios.isAxiosError(requestError) &&
                        typeof requestError.response?.data?.error === "string"
                            ? requestError.response.data.error
                            : "Unable to load this channel."
                    )
                }
             finally {
                    setLoading(false)
                }
            }

        void fetchChannel()
    }, [userName])

    if (loading) {
        return <main className="channel-state"><Loading /></main>
    }

    if (error || !channel) {
        return (
            <main className="channel-state">
                <p className="channel-error" role="alert">{error || "Channel not found."}</p>
            </main>
        )
    }

    const channelTitle = channel.channelName || channel.username
    const profilePicture =
        channel.profilePicture ??
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80"

    return (
        <main className="channel-page">
            <section className="channel-profile" aria-label={`${channelTitle} channel details`}>
                <div className="channel-banner">
                    {channel.banner && <img src={channel.banner} alt="" />}
                </div>
                <div className="channel-profile__details">
                    <img
                        className="channel-profile__avatar"
                        src={profilePicture}
                        alt={`${channelTitle} profile`}
                    />
                    <div className="channel-profile__text">
                        <h1 >{channelTitle}</h1>
                        <p className="channel-profile__username">@{channel.username}</p>
                        <p className="channel-profile__stats">
                            {channel.subscriberCount.toLocaleString()} subscribers
                            <span aria-hidden="true"> · </span>
                            {channel.gender}
                        </p>
                        {channel.description && (
                            <p className="channel-profile__description">{channel.description}</p>
                        )}
                    </div>
                </div>
            </section>

            <section className="channel-uploads" aria-labelledby="channel-uploads-title">
                <h2 id="channel-uploads-title">Videos</h2>
                {uploads.length === 0 ? (
                    <p className="channel-uploads__empty">This channel hasn’t uploaded any videos yet.</p>
                ) : (
                    <div className="channel-video-grid">
                        {uploads.map((video) => (
                            <Link
                                className="channel-video-card"
                                key={video.id}
                                to={`/video/${video.id}`}
                            >
                                <img src={video.thumbnail} alt="" />
                                <h3>{video.title}</h3>
                                <time dateTime={video.createdAt}>
                                    {new Date(video.createdAt).toLocaleDateString(undefined, {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </time>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
}
