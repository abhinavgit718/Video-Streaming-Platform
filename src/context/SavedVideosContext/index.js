import React from 'react'

const SavedVideosContext = React.createContext({
  savedVideos: [],
  addOrRemoveSavedVideo: () => {},
})
export default SavedVideosContext
