import { useState, useEffect, useRef } from 'react';
import './App.css';

const dialogues = [
  {
    title: "City of Love",
    text: "People write poems about the Trevi Fountain in Rome or the Eiffel Tower in Paris... but honestly? They probably just haven't seen you smiling in the middle of nature yet. You are the real masterpiece. ",
    image: "/images/photo1_polaroid_1773171652605.png",
    music: "/music/yellow.webm",
    musicTitle: "Yellow",
    musicSubtitle: "Coldplay",
    musicStart: 34,
    musicEnd: 60
  },
  {
    title: "Main Hoon Na...",
    text: "Palat... agar yeh tumhe mud ke dekhegi, toh... Wait, I'm already looking at you. I was trying to be lowkey about this, but honestly? It's kind of impossible not to fall for you. ",
    image: "/images/photo5.jpeg",
    bgPosition: "center 10%",
    music: "/music/ay_hairathe.webm",
    musicTitle: "Ay Hairathe",
    musicSubtitle: "A.R. Rahman · Guru",
    musicStart: 45,
    musicEnd: 80
  },
  {
    title: "Nature's Child",
    text: "I used to think the most calming thing in the world was watching the sunset in the mountains... and then I met you. You bring peace to my chaos. ",
    image: "/images/photo3.jpeg",
    music: "/music/neehr_wale_phulke.webm",
    musicTitle: "Sanu Neehr Wale Phulke",
    musicSubtitle: "Satinder Sartaaj",
    musicStart: 30,
    musicEnd: 60
  },
  {
    title: "The SRK Moment",
    text: "Tension lene ka nahi, sirf dene ka... par tum toh poora attention hi le gayi! I mean, would you like to be friends and see where it goes? ",
    image: "/images/photo4.jpeg",
    music: "/music/lover.webm",
    musicTitle: "Lover",
    musicSubtitle: "Taylor Swift",
    musicStart: 60,
    musicEnd: 90
  },
  {
    title: "Global Affairs",
    text: "If you were Israel, I'd be the US—always backing you up no matter what. And even if the rest of the world gets chaotic like Iran, I've got an Iron Dome ready to protect our vibe.",
    image: "/images/photo4_polaroid_1773171614053.png",
    music: "/music/varoon.webm",
    musicTitle: "Varoon",
    musicSubtitle: "Mirzapur OST",
    musicStart: 38,
    musicEnd: 90
  },
  {
    title: "P.S. An AI's Attempt...",
    text: "I actually asked an AI to generate 'the most beautiful girl in Paris'. It tried its best... but honestly, even the AI's masterpiece can't be compared with you. ",
    image: "/images/ai_paris.png",
    music: "/music/dealer.webm",
    musicTitle: "Dealer",
    musicSubtitle: "Lana Del Rey",
    musicStart: 30,
    musicEnd: 60
  },
  {
    title: "P.P.S. True Masterpiece",
    text: "Here is one more for the road. Some things are just too perfect to be artificially generated. 🤍",
    image: "/images/photo4_polaroid_1773171614053.png",
    music: "/music/anyone.mp4",
    musicTitle: "Anyone",
    musicSubtitle: "Justin Bieber",
    musicStart: 50,
    musicEnd: 80
  }
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSecret, setShowSecret] = useState(false);
  const [fadeKey, setFadeKey] = useState(0);
  const bgAudioRef = useRef<HTMLAudioElement>(null);

  // Auto-play the dialogue music when the slide changes, with start/end clipping
  useEffect(() => {
    const audio = bgAudioRef.current;
    if (!audio) return;

    if (showSecret) {
      const { music, musicStart, musicEnd } = dialogues[currentIndex];
      audio.src = music;
      audio.currentTime = musicStart;

      const handleTimeUpdate = () => {
        if (audio.currentTime >= musicEnd) {
          audio.currentTime = musicStart; // loop back to start of clip
        }
      };

      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.play().catch((err) => console.log("Audio autoplay blocked or interrupted", err));

      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
      };
    }
  }, [currentIndex, showSecret]);

  // Sparkles effect
  useEffect(() => {
    const createSparkle = () => {
      const sparkle = document.createElement("div");
      sparkle.classList.add("sparkle");
      sparkle.style.left = `${Math.random() * 100}vw`;
      sparkle.style.top = `${Math.random() * 100}vh`;

      const duration = Math.random() * 2 + 1;
      sparkle.style.animation = `fadeIn ${duration}s ease-in-out alternate infinite`;
      sparkle.style.animationDelay = `${Math.random() * 5}s`;

      document.body.appendChild(sparkle);

      setTimeout(() => {
        if (document.body.contains(sparkle)) {
          sparkle.remove();
        }
      }, duration * 2000);
    };

    const intervalId = setInterval(createSparkle, 300);
    return () => clearInterval(intervalId);
  }, []);

  const handleInteraction = () => {
    setShowSecret(true);
  };

  const nextDialogue = () => {
    if (currentIndex < dialogues.length - 1) {
      setFadeKey(prev => prev + 1); // trigger re-animation
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevDialogue = () => {
    if (currentIndex > 0) {
      setFadeKey(prev => prev + 1);
      setCurrentIndex((prev) => prev - 1); // Go back a slide
    }
  };

  const isAiSlide = currentIndex >= 5;

  let backgroundImageStyle = 'none';
  if (showSecret) {
    if (isAiSlide) {
      backgroundImageStyle = `linear-gradient(rgba(10, 10, 12, 0.7), rgba(10, 10, 12, 0.85)), url("/images/ai_cherry_blossom_bg.png")`;
    } else {
      backgroundImageStyle = `linear-gradient(rgba(10, 10, 12, 0.7), rgba(10, 10, 12, 0.85)), url("${dialogues[currentIndex].image}")`;
    }
  }

  return (
    <>
      <div
        className={`hero-background ${showSecret ? 'with-image' : ''}`}
        style={{
          backgroundImage: showSecret ? backgroundImageStyle : 'none',
          backgroundSize: 'cover',
          backgroundPosition: showSecret && !isAiSlide && (dialogues[currentIndex] as any).bgPosition ? (dialogues[currentIndex] as any).bgPosition : 'center',
          transition: 'background-image 1.5s ease-in-out'
        }}
      >
        {!showSecret && (
          <>
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="orb orb-3"></div>
          </>
        )}
      </div>

      <div className="app-container">
        {!showSecret ? (
          <div className="poetry-card glass-panel fade-in-up">
            <h1 className="title-main delay-1" style={{ fontSize: '2.5rem' }}>
              Hey, I have a confession to make...
            </h1>

            <p className="subtitle fade-in delay-2">
              Before you scroll away, just give me a moment. It's about you.
            </p>

            <button
              className="action-btn fade-in delay-3"
              onClick={handleInteraction}
            >
              Hear me out...
            </button>
          </div>
        ) : (
          <div key={fadeKey} className="poetry-card glass-panel fade-in-up">
            {isAiSlide && (
              <div className="ai-image-container fade-in delay-1">
                <img src={dialogues[currentIndex].image} alt="AI Representation" className="ai-image" />
              </div>
            )}
            <h1 className="title-main fade-in delay-1" style={{ fontSize: '2rem' }}>
              {dialogues[currentIndex].title}
            </h1>

            <p className="subtitle fade-in delay-2" style={{ fontSize: '1.4rem', color: '#fff' }}>
              "{dialogues[currentIndex].text}"
            </p>

            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px' }}>
              {currentIndex > 0 && (
                <button
                  className="action-btn fade-in delay-3"
                  onClick={prevDialogue}
                >
                  Go Back
                </button>
              )}
              {currentIndex < dialogues.length - 1 && (
                <button
                  className="action-btn fade-in delay-3"
                  onClick={nextDialogue}
                >
                  Keep going...
                </button>
              )}
            </div>
          </div>
        )}

        {/* Global Auto-Playing Audio Element */}
        <audio ref={bgAudioRef} loop />

        {/* Mini Now Playing Frame */}
        {showSecret && (
          <div className="mini-player glass-panel fade-in delay-4">
            <img src={dialogues[currentIndex].image} className="mini-player-cover" alt="Now Playing Background" />
            <div className="mini-player-info">
              <span className="mini-player-label">Now Playing</span>
              <h4 className="mini-player-title">{dialogues[currentIndex].musicTitle}</h4>
              <span className="mini-player-subtitle">{dialogues[currentIndex].musicSubtitle}</span>
            </div>
            <div className="mini-equalizer">
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}

export default App;
