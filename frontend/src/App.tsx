 import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { VideoPage } from './screens/VideoPage'
import { Signup } from './screens/Signup'
import { Landing } from './screens/Landing'
import { Signin } from './screens/Signin'
import { Upload } from './screens/Upload'
import { Appbar } from './components/Appbar'

function App() {

  return (
    <div>
      <Appbar />
      <BrowserRouter>
        <Routes>
          <Route path="/video/:id" element={<VideoPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Landing />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
