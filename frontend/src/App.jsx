
import './App.css'
import YouTubeChannelCard from './Components/YoutubeChannelCard'

function App() {
  const channelId = 'UCDOq9N8tKqRjm1Ps1tdXTGw';
  return (

    <div className="App">
      <YouTubeChannelCard channelId={channelId} />
    </div>
  )
}

export default App
