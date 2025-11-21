import {Component} from 'react'
import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

class SavedVideos extends Component {
  renderEmptyView = theme => (
    <div className="empty-saved">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
        className="empty-img"
      />
      <h1>No saved videos found</h1>
      <p>You can save your videos while watching them.</p>
    </div>
  )

  renderSavedList = (savedVideos, theme) => (
    <ul className="saved-list">
      {savedVideos.map(video => (
        <li key={video.id} className="saved-item">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="saved-thumbnail"
          />
          <div className="saved-details">
            <p className="saved-title">{video.title}</p>
            <p className="saved-channel">{video.channel.name}</p>
            <p className="saved-stats">
              {video.viewCount} views • {video.publishedAt}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )

  render() {
    return (
      <ThemeContext.Consumer>
        {({theme, savedVideos}) => (
          <div className={`saved-page ${theme}`}>
            <Header />
            <div className="saved-content">
              <Sidebar />
              <div className="saved-main">
                {savedVideos.length === 0
                  ? this.renderEmptyView(theme)
                  : this.renderSavedList(savedVideos, theme)}
              </div>
            </div>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default SavedVideos
