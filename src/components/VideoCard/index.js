import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const VideoCard = ({video}) => {
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = video

  return (
    <ThemeContext.Consumer>
      {({theme}) => {
        const cardClass =
          theme === 'dark' ? 'video-card-dark' : 'video-card-light'

        return (
          <li className={`video-card ${cardClass}`}>
            <Link to={`/videos/${id}`} className="video-link">
              <img
                src={thumbnailUrl}
                alt="video thumbnail"
                className="video-thumbnail"
              />
              <div className="video-info">
                <img
                  src={channel.profileImageUrl}
                  alt="channel logo"
                  className="channel-logo"
                />
                <div className="video-details">
                  <p className="video-title">{title}</p>
                  <p className="video-channel">{channel.name}</p>
                  <p className="video-stats">
                    {viewCount} views • {publishedAt}
                  </p>
                </div>
              </div>
            </Link>
          </li>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default VideoCard
