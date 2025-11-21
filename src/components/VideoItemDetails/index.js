import {Component} from 'react'
import Loader from 'react-loader-spinner'
import ReactPlayer from 'react-player'
import Cookies from 'js-cookie'
import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class VideoItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videoDetails: {},
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const video = data.video_details
      const updatedVideo = {
        id: video.id,
        title: video.title,
        videoUrl: video.video_url,
        thumbnailUrl: video.thumbnail_url,
        viewCount: video.view_count,
        publishedAt: video.published_at,
        description: video.description,
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
          subscriberCount: video.channel.subscriber_count,
        },
      }
      this.setState({
        apiStatus: apiStatusConstants.success,
        videoDetails: updatedVideo,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: false,
    }))
  }

  onDislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: false,
    }))
  }

  onToggleSave = (videoDetails, toggleSavedVideo) => {
    toggleSavedVideo(videoDetails)
  }

  renderLoader = () => (
    <div className="loader" data-testid="loader">
      <Loader type="ThreeDots" color="#4f46e5" height={50} width={50} />
    </div>
  )

  renderFailure = theme => {
    const failureImg =
      theme === 'dark'
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
    return (
      <div className="failure-view">
        <img src={failureImg} alt="failure view" />
        <h1>Oops! Something Went Wrong</h1>
        <p>
          We are having some trouble to complete your request. Please try again.
        </p>
        <button type="button" onClick={this.getVideoDetails}>
          Retry
        </button>
      </div>
    )
  }

  renderVideoDetails = (theme, toggleSavedVideo, savedVideos) => {
    const {videoDetails, isLiked, isDisliked} = this.state
    const isSaved = savedVideos.some(video => video.id === videoDetails.id)

    return (
      <div className="video-details">
        <ReactPlayer url={videoDetails.videoUrl} width="100%" controls />
        <h1 className="video-title">{videoDetails.title}</h1>
        <div className="video-info">
          <p>
            {videoDetails.viewCount} views • {videoDetails.publishedAt}
          </p>
          <div className="video-actions">
            <button
              type="button"
              className={isLiked ? 'active' : ''}
              onClick={this.onLike}
            >
              Like
            </button>
            <button
              type="button"
              className={isDisliked ? 'active' : ''}
              onClick={this.onDislike}
            >
              Dislike
            </button>
            <button
              type="button"
              className={isSaved ? 'active' : ''}
              onClick={() => this.onToggleSave(videoDetails, toggleSavedVideo)}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
        <hr />
        <div className="channel-info">
          <img
            src={videoDetails.channel.profileImageUrl}
            alt={videoDetails.channel.name}
            className="channel-logo"
          />
          <div>
            <p>{videoDetails.channel.name}</p>
            <p>{videoDetails.channel.subscriberCount} subscribers</p>
          </div>
        </div>
        <p className="video-description">{videoDetails.description}</p>
      </div>
    )
  }

  renderContent = (theme, toggleSavedVideo, savedVideos) => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideoDetails(theme, toggleSavedVideo, savedVideos)
      case apiStatusConstants.failure:
        return this.renderFailure(theme)
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      default:
        return null
    }
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {({theme, toggleSavedVideo, savedVideos}) => (
          <div className={`video-item-page ${theme}`}>
            <Header />
            <div className="video-item-content">
              <Sidebar />
              <div className="video-item-main">
                {this.renderContent(theme, toggleSavedVideo, savedVideos)}
              </div>
            </div>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoItemDetails
