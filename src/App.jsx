import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useChaos } from './lib/chaos.jsx';

import CookieBanner from './components/CookieBanner.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import Navbar from './components/Navbar.jsx';
import IdentityDuel from './components/modals/IdentityDuel.jsx';
import PremiumModal from './components/modals/PremiumModal.jsx';
import Floating67 from './components/memes/Floating67.jsx';
import MemeEngine from './components/memes/MemeEngine.jsx';
import Penguin from './components/memes/Penguin.jsx';
import TinyButton from './components/memes/TinyButton.jsx';
import GrinLayer from './components/overlays/GrinLayer.jsx';
import ReactionLayer from './components/overlays/ReactionLayer.jsx';
import ToastStack from './components/overlays/ToastStack.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import ForbiddenTab from './pages/ForbiddenTab.jsx';
import Features from './sections/Features.jsx';
import Feedback from './sections/Feedback.jsx';
import Footer from './sections/Footer.jsx';
import Hero from './sections/Hero.jsx';
import ImpossibleLogin from './sections/ImpossibleLogin.jsx';
import Playground from './sections/Playground.jsx';
import Reviews from './sections/Reviews.jsx';
import SettingsFromHell from './sections/SettingsFromHell.jsx';
import StayHome from './sections/StayHome.jsx';

export default function App() {
  const { booted, route } = useChaos();
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!booted && <LoadingScreen key="loading" />}</AnimatePresence>

      <Navbar />
      <main id="main">
        <Hero />
        <Features />
        <Playground />
        <ImpossibleLogin />
        <SettingsFromHell />
        <Reviews />
        <Feedback />
        <StayHome />
      </main>
      <Footer />

      {booted && (
        <>
          <CookieBanner />
          <IdentityDuel />
          <PremiumModal />
          <Penguin />
          <TinyButton />
          <Floating67 />
          <MemeEngine />
        </>
      )}

      <AnimatePresence>
        {route === 'about' && <AboutPage key="about" />}
        {route === 'contact' && <ContactPage key="contact" />}
        {route === 'forbidden' && <ForbiddenTab key="forbidden" />}
      </AnimatePresence>

      <ReactionLayer />
      <GrinLayer />
      <ToastStack />
    </MotionConfig>
  );
}
