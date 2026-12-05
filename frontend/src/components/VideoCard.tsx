

interface IVideoCard {
  href: string;
  imageUrl: string;
  title: string;
  channelImage: string;
  channelName: string;
}

export function VideoCard({ imageUrl, title, channelImage, channelName, href }: IVideoCard) {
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