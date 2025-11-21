import {Component} from 'react'
import Loader from 'react-loader-spinner'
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

class Gaming extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    gamesList: [],
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(game => ({
        id: game.id,
        title: game.title,
        thumbnailUrl: game.thumbnail_url,
        viewCount: game.view_count,
      }))
      this.setState({
        apiStatus: apiStatusConstants.success,
        gamesList: updatedData,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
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
        <button type="button" onClick={this.getGamingVideos}>
          Retry
        </button>
      </div>
    )
  }

  renderGames = () => {
    const {gamesList} = this.state
    return (
      <ul className="gaming-grid">
        {gamesList.map(game => (
          <li key={game.id} className="gaming-item">
            <img
              src={game.thumbnailUrl}
              alt={game.title}
              className="game-thumbnail"
            />
            <p className="game-title">{game.title}</p>
            <p className="game-views">{game.viewCount} Watching Worldwide</p>
          </li>
        ))}
      </ul>
    )
  }

  renderContent = theme => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderGames()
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
        {({theme}) => (
          <div className={`gaming-page ${theme}`}>
            <Header />
            <div className="gaming-content">
              <Sidebar />
              <div className="main-gaming">{this.renderContent(theme)}</div>
            </div>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Gaming
