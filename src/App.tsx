import { useEffect, useState } from 'react';
import { CoverReveal } from './components/CoverReveal';
import { StoryPlayer } from './components/StoryPlayer';
import { storyImages, storySlides } from './components/slides';
import { weddingConfig } from './data/weddingConfig';
import { music } from './utils/musicPlayer';
import './styles/story.css';

export function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [coverVisible, setCoverVisible] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);

  useEffect(() => music.subscribe(setAudioPlaying), []);

  // Pause the music when the guest leaves the tab, resume when they return
  useEffect(() => {
    let resumeOnReturn = false;
    const onVisibility = () => {
      if (document.hidden) {
        resumeOnReturn = music.isPlaying();
        if (resumeOnReturn) music.pause();
      } else if (resumeOnReturn) {
        resumeOnReturn = false;
        music.play();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const handleUnlock = (withAudio: boolean) => {
    if (withAudio) music.play();
    setUnlocked(true);
  };

  return (
    <>
      {unlocked && (
        <StoryPlayer
          slides={storySlides}
          preloadImages={storyImages}
          monogram={weddingConfig.monogram}
          dateLabel={weddingConfig.dateDisplay.numeric}
          audioPlaying={audioPlaying}
          onToggleAudio={() => music.toggle()}
        />
      )}

      {coverVisible && (
        <CoverReveal onUnlock={handleUnlock} onDone={() => setCoverVisible(false)} />
      )}
    </>
  );
}

export default App;
