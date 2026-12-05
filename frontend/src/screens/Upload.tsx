import axios from "axios"
import "./Upload.css"

export function Upload() {
    function upload() {
        console.log("uploading video")
        axios.post("http://localhost:3000/api/videos", {
                videoUrl: document.getElementById("video-url")!.value,
                thumbnail: document.getElementById("thumbnail-url")!.value,
        },{
            headers :{
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }).then((res) => {
            console.log(res.data)
        })
    }
    return (
        <main className="upload-page">
            <section className="upload-card">
                <div className="upload-card__heading">
                    <span className="upload-card__icon" aria-hidden="true">↑</span>
                    <h1>Upload a video</h1>
                    <p>Add a title and thumbnail to share your video.</p>
                </div>

                <div className="upload-form">
                    <label className="upload-field">
                        Video URL
                        <input
                            id="video-url"
                            type="text"
                            placeholder="Enter video URL"
                        />
                    </label>
                    <label className="upload-field">
                        Thumbnail URL
                        <input
                            id="thumbnail-url"
                            type="text"
                            placeholder="https://example.com/thumbnail.jpg"
                        />
                    </label>
                    <button className="upload-submit" type="button" onClick={upload}>
                        Upload video
                    </button>
                </div>
            </section>
        </main>
    )

}