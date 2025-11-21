import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'
import {useState} from 'react'
import ThemeContext from './context/ThemeContext'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'

import './App.css'

const App = () => {
  const [theme, setTheme] = useState('light')
  const [savedVideos, setSavedVideos] = useState([])

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  const addVideoToSaved = video => {
    const alreadySaved = savedVideos.find(item => item.id === video.id)
    if (alreadySaved) {
      // Remove if already exists (toggle off)
      setSavedVideos(savedVideos.filter(item => item.id !== video.id))
    } else {
      setSavedVideos([...savedVideos, video])
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        savedVideos,
        addVideoToSaved,
      }}
    >
      <BrowserRouter>
        <Switch>
          {/* Login Route */}
          <Route exact path="/login" component={Login} />

          {/* Protected Routes */}
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />

          {/* Not Found Route */}
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </BrowserRouter>
    </ThemeContext.Provider>
  )
}

export default App
