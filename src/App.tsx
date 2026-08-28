import Nav from './components/Nav'
import Hero from './components/Hero'
import WhatIDo from './components/WhatIDo'
import Skyline from './components/Skyline'
import Work from './components/Work'
import Teaching from './components/Teaching'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-chalk">
      <Nav />
      <main>
        <Hero />
        <WhatIDo />
        <Skyline />
        <Work />
        <Teaching />
        <Contact />
      </main>
    </div>
  )
}
