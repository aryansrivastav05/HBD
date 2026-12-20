import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { InvitationScreen } from './components/Invitation/InvitationScreen';
import { BirthdayHero } from './components/BirthdayHero/BirthdayHero';
import { ScrapbookSection } from './components/Scrapbook/ScrapbookSection';
import { ComplimentCards } from './components/ComplimentCards/ComplimentCards';
import { InteractiveLetters } from './components/InteractiveLetters/InteractiveLetters';
import { GiftBoxSection } from './components/GiftBox/GiftBoxSection';
import { BirthdayCakeSection } from './components/BirthdayCake/BirthdayCakeSection';
import { FinalLetterSection } from './components/FinalLetter/FinalLetterSection';
import { CelebrationFinale } from './components/Celebration/CelebrationFinale';
import { FloatingNav } from './components/Navigation/FloatingNav';
import { MusicPlayer } from './components/MusicPlayer/MusicPlayer';
import { FloatingPetals } from './components/common/CoquetteDecor';
import { useAudio } from './hooks/useAudio';

export function App() {
  const [entered, setEntered] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const audio = useAudio();

  const handleEnter = () => {
    setEntered(true);
    audio.startFromGesture();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEntered(false);
    setSessionKey((prev) => prev + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen paper-texture text-soft-brown overflow-x-hidden">
        {/* Continuous soft floating petals & twinkling stars */}
        <FloatingPetals density={14} />

        {/* Experience 1: Secret Invitation Overlay */}
        <AnimatePresence mode="wait">
          {!entered && (
            <InvitationScreen
              key={`invitation-${sessionKey}`}
              onEnter={handleEnter}
              onStartMusic={audio.startFromGesture}
              isMuted={audio.isMuted}
            />
          )}
        </AnimatePresence>

        {/* Main Birthday Universe (Experiences 2–10) */}
        {entered && (
          <>
            <FloatingNav />

            <main key={`main-${sessionKey}`} className="relative z-10">
              <BirthdayHero />

              <div className="lace-heart-divider max-w-3xl mx-auto" aria-hidden="true"><span>♡</span></div>
              <ScrapbookSection isMuted={audio.isMuted} />

              <div className="lace-heart-divider max-w-3xl mx-auto" aria-hidden="true"><span>♡</span></div>
              <ComplimentCards isMuted={audio.isMuted} />

              <div className="lace-heart-divider max-w-3xl mx-auto" aria-hidden="true"><span>♡</span></div>
              <InteractiveLetters isMuted={audio.isMuted} />

              <div className="lace-heart-divider max-w-3xl mx-auto" aria-hidden="true"><span>♡</span></div>
              <GiftBoxSection isMuted={audio.isMuted} />

              <div className="lace-heart-divider max-w-3xl mx-auto" aria-hidden="true"><span>♡</span></div>
              <BirthdayCakeSection isMuted={audio.isMuted} />

              <FinalLetterSection isMuted={audio.isMuted} />
              <CelebrationFinale onReplay={handleReplay} isMuted={audio.isMuted} />
            </main>
          </>
        )}

        {/* Custom floating music player */}
        <MusicPlayer
          isPlaying={audio.isPlaying}
          isMuted={audio.isMuted}
          volume={audio.volume}
          hasTrack={audio.hasTrack}
          onTogglePlay={audio.togglePlay}
          onToggleMute={audio.toggleMute}
          onVolumeChange={audio.setVolume}
        />
      </div>
    </MotionConfig>
  );
}

export default App;

