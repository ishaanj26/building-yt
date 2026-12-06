 import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { VideoPage } from './screens/VideoPage'
import { Signup } from './screens/Signup'
import { Landing } from './screens/Landing'
import { Signin } from './screens/Signin'
import { Upload } from './screens/Upload'
import { Channel } from './screens/Channel'
import { Appbar } from './components/Appbar'
// import { AuthProvider } from './context/AuthContext'

function App() {

  return (
    <BrowserRouter>
      {/* <AuthProvider> */}
        <Appbar />
        <Routes>
          <Route path="/video/:id" element={<VideoPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Landing />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/channel/:userName" element={<Channel />} />
        </Routes>
      {/* </AuthProvider> */}
    </BrowserRouter>
  )
}

export default App
