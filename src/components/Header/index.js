// src/components/Header/index.js
import {useContext, useState} from 'react'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const Header = props => {
  const {history} = props
  const {isDarkTheme, toggleTheme} = useContext(ThemeContext)
  const [showPopup, setShowPopup] = useState(false)

  const onConfirmLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <header className={`header ${isDarkTheme ? 'dark' : ''}`}>
      <Link to="/">
        <img
          src={
            isDarkTheme
              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
          }
          alt="website logo"
          className="logo"
        />
      </Link>
      <div className="header-right">
        <button className="theme-btn" onClick={toggleTheme} data-testid="theme">
          {isDarkTheme ? '🌙' : '☀️'}
        </button>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
          alt="profile"
          className="profile"
        />
        <button className="logout-btn" onClick={() => setShowPopup(true)}>
          Logout
        </button>
      </div>

      {showPopup && (
        <div className="popup-bg">
          <div className="popup-card">
            <p>Are you sure you want to logout?</p>
            <button onClick={() => setShowPopup(false)}>Cancel</button>
            <button className="confirm-btn" onClick={onConfirmLogout}>
              Confirm
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default withRouter(Header)
