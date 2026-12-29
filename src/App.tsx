import { useEffect, useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Features from './components/Features'
import EventTypes from './components/EventTypes'
import Privacy from './components/Privacy'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StartForm from './components/StartForm'
import PrivacyPage from './components/PrivacyPage'
import SupportPage from './components/SupportPage'
import JoinEventPage from './components/JoinEventPage'
import FeedbackPage from './components/FeedbackPage'

const getRoute = () => {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/privacy') return '/privacy'
  if (path === '/support') return '/support'
  if (path === '/feedback') return '/feedback'
  if (path === '/create-event') return '/create-event'
  if (path === '/join' || path.startsWith('/join/')) return path
  return window.location.hash.replace(/^#/, '') || '/'
}

function App() {
  const [route, setRoute] = useState<string>(getRoute())

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('popstate', onHashChange)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onHashChange)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const els = document.querySelectorAll('[data-reveal]')
    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [route])

  const isCreateEvent = route === '/create-event' || route === 'create-event' || route === '/start' || route === 'start'
  const isPrivacyPage = route === '/privacy'
  const isSupportPage = route === '/support'
  const isFeedbackPage = route === '/feedback'
  const isJoinEventPage = route === '/join' || route.startsWith('/join/')
  const joinEventCode = isJoinEventPage ? route.match(/^\/join\/(.+)$/)?.[1] : undefined

  return (
    <>
      <Navbar />
      {isPrivacyPage ? (
        <PrivacyPage />
      ) : isSupportPage ? (
        <SupportPage />
      ) : isFeedbackPage ? (
        <FeedbackPage />
      ) : isJoinEventPage ? (
        <JoinEventPage eventCodeParam={joinEventCode} />
      ) : isCreateEvent ? (
        <StartForm />
      ) : (
        <>
          <Hero />
          <Problem />
          <Solution />
          <Features />
          <EventTypes />
          <Privacy />
          <FAQ />
          <Contact />
        </>
      )}
      <Footer />
    </>
  )
}

export default App
