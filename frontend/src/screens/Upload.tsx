import axios from "axios"
import { useRef, useState, type FormEvent } from "react"
// import { useAuth } from "../context/AuthContext"
import "./Upload.css"

export function Upload() {
    // const { token } = useAuth()
    const [title, setTitle] = useState("")
    const [videoFile, setVideoFile] = useState<File | null>(null)
    const [thumbnail, setThumbnail] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const videoInputRef = useRef<HTMLInputElement>(null)

    async function upload(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError("")
        setSuccess("")
        //For now, we are using localStorage to get the token. In a real application, you would use a context or a more secure method to manage authentication tokens.
        const token = localStorage.getItem("token")

        if (!token) {
            setError("Sign in before uploading a video.")
            return
        }

        if (!videoFile) {
            setError("Choose a video file to upload.")
            return
        }

        setIsSubmitting(true)
        try {
            const { data } = await axios.post(
                "http://localhost:3000/getPreSignedUrl",
                {
                    fileName: videoFile.name,
                    contentType: videoFile.type,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            )

            await axios.put(data.uploadUrl, videoFile, {
                headers: { "Content-Type": videoFile.type },
            })

            await axios.post(
                "http://localhost:3000/api/videos",
                {
                    title,
                    videoUrl: data.key,
                    thumbnail,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            )

            setSuccess("Your video was uploaded.")
            setTitle("")
            setVideoFile(null)
            if (videoInputRef.current) {
                videoInputRef.current.value = ""
            }
            setThumbnail("")
        } catch (error) {
            console.error("Video upload failed:", error)
            setError(
                axios.isAxiosError(error) && typeof error.response?.data?.error === "string"
                    ? error.response.data.error
                    : "Unable to upload video. Check your details and try again."
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="upload-page">
            <section className="upload-card">
                <div className="upload-card__heading">
                    <span className="upload-card__icon" aria-hidden="true">↑</span>
                    <h1>Upload a video</h1>
                    <p>Add a title and thumbnail to share your video.</p>
                </div>

                <form className="upload-form" onSubmit={upload}>
                    <label className="upload-field">
                        Video title
                        <input
                            type="text"
                            placeholder="Enter video title"
                            minLength={1}
                            required
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                    </label>
                    <label className="upload-field">
                        Video file
                        <input
                            type="file"
                            accept="video/*"
                            required
                            ref={videoInputRef}
                            onChange={(event) => setVideoFile(event.target.files?.[0] ?? null)}
                        />
                    </label>
                    <label className="upload-field">
                        Thumbnail URL
                        <input
                            type="url"
                            placeholder="https://example.com/thumbnail.jpg"
                            required
                            value={thumbnail}
                            onChange={(event) => setThumbnail(event.target.value)}
                        />
                    </label>

                    {error && <p className="upload-message upload-message--error" role="alert">{error}</p>}
                    {success && <p className="upload-message upload-message--success">{success}</p>}

                    <button className="upload-submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Uploading..." : "Upload video"}
                    </button>
                </form>
            </section>
        </main>
    )
}