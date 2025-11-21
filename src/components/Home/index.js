// src/components/Home/index.js
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

class Home extends Component {
  state = {
    videos: [],
    isLoading: true,
    searchInput: '',
    error: false,
    bannerVisible: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({isLoading: true, error: false})
    const {searchInput} = this.state
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updated = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        channel: video.channel.name,
        profileImageUrl: video.channel.profile_image_url,
        viewCount: video.view_count,
        publishedAt: video.published_at,
      }))
      this.setState({videos: updated, isLoading: false})
    } else {
      this.setState({error: true, isLoading: false})
    }
  }

  onSearchChange = e => this.setState({searchInput: e.target.value})

  renderVideos = () => {
    const {videos} = this.state
    if (videos.length === 0) {
      return (
        <div className="no-videos">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
          />
          <h1>No Search results found</h1>
          <p>Try different keywords or remove search filter</p>
          <button onClick={this.getVideos}>Retry</button>
        </div>
      )
    }
    return (
      <ul className="videos-list">
        {videos.map(each => (
          <li key={each.id} className="video-card">
            <img src={each.thumbnailUrl} alt={each.title} />
            <div className="video-info">
              <img src={each.profileImageUrl} alt={each.channel} />
              <div>
                <p>{each.title}</p>
                <p>{each.channel}</p>
                <p>{each.viewCount} views</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading, error, bannerVisible, searchInput} = this.state
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <div className={`home-page ${isDarkTheme ? 'dark' : ''}`}>
              <Header />
              <div className="home-content">
                <Sidebar />
                <div className="main-section">
                  {bannerVisible && (
                    <div
                      className="banner"
                      style={{
                        backgroundImage:
                          'url(https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png)',
                      }}
                    >
                      <button
                        onClick={() => this.setState({bannerVisible: false})}
                      >
                        ✖
                      </button>
                      <h1>Buy Nxt Watch Premium</h1>
                    </div>
                  )}
                  <div className="search-bar">
                    <input
                      type="search"
                      placeholder="Search"
                      value={searchInput}
                      onChange={this.onSearchChange}
                    />
                    <button onClick={this.getVideos}>🔍</button>
                  </div>
                  {isLoading ? (
                    <div className="loader">
                      <Loader
                        type="ThreeDots"
                        color="#0b69ff"
                        height={50}
                        width={50}
                      />
                    </div>
                  ) : error ? (
                    <div className="failure-view">
                      <img
                        src={
                          isDarkTheme
                            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
                        }
                        alt="failure view"
                      />
                      <h1>Oops! Something Went Wrong</h1>
                      <p>We are having some trouble</p>
                      <button onClick={this.getVideos}>Retry</button>
                    </div>
                  ) : (
                    this.renderVideos()
                  )}
                </div>
              </div>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
