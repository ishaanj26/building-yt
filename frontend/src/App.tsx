 import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { VideoPage } from './screens/VideoPage'
import { Signup } from './screens/Signup'
import { Landing } from './screens/Landing'
import { Signin } from './screens/Signin'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/watch" element={<VideoPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Landing />} />
          <Route path="/signin" element={<Signin />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
