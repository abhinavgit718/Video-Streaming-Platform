import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

const NotFound = () => (
  <ThemeContext.Consumer>
    {({theme}) => {
      const notFoundImg =
        theme === 'dark'
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

      return (
        <div className={`not-found-page ${theme}`}>
          <Header />
          <div className="not-found-content">
            <Sidebar />
            <div className="not-found-main">
              <img
                src={notFoundImg}
                alt="not found"
                className="not-found-img"
              />
              <h1>Page Not Found</h1>
              <p>We are sorry, the page you requested could not be found.</p>
            </div>
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default NotFound
