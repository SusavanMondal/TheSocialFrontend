import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TheSocialAuth from './auth'

import { Route } from 'lucide-react'
import ProfilePage from './profile'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <TheSocialAuth></TheSocialAuth> */}

<ProfilePage></ProfilePage>

    
    </>
  )
}

export default App
