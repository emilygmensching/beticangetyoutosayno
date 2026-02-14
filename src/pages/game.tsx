import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";

type GameStage = "intro" | "approach" | "inside" | "hallway" | "elevators" | "ride" | "trap" | "lost";

export default function Game() {
  const [stage, setStage] = useState<GameStage>("intro");
  const [betItem, setBetItem] = useState("");
  const [approachProgress, setApproachProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [timerCount, setTimerCount] = useState(5);
  const [showLostMessage, setShowLostMessage] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Approach walk animation
  useEffect(() => {
    if (stage === "approach") {
      const interval = setInterval(() => {
        setApproachProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStage("inside"), 800);
            return 100;
          }
          return prev + 0.6;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // Timer countdown
  useEffect(() => {
    if (stage === "trap" && timerCount > 0) {
      const timer = setTimeout(() => setTimerCount(timerCount - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [stage, timerCount]);

  // Auto-focus input on intro
  useEffect(() => {
    if (stage === "intro" && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [stage]);

  const handleIntroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (betItem.trim()) {
      setStage("approach");
    }
  };

  // Intro - Typewriter challenge
  if (stage === "intro") {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden">
        {/* Subtle animated background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at ${50 + mousePos.x * 10}% ${50 + mousePos.y * 10}%, rgba(236,72,153,0.3), transparent 50%)`,
          }}
        />
        
        <div className="relative z-10 max-w-4xl w-full px-8 text-center space-y-12">
          <div className="space-y-6 animate-fade-in">
            <p className="text-2xl md:text-4xl text-gray-400 font-light tracking-wide">
              I bet I can make you say the word
            </p>
            <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-400 to-pink-400 animate-pulse drop-shadow-[0_0_30px_rgba(236,72,153,0.5)]">
              NO
            </h1>
          </div>

          <form onSubmit={handleIntroSubmit} className="space-y-6 animate-fade-in-delay">
            <p className="text-xl md:text-2xl text-gray-300">
              What are you betting?
            </p>
            <Input
              ref={inputRef}
              type="text"
              value={betItem}
              onChange={(e) => setBetItem(e.target.value)}
              placeholder="a coffee, $5, your pride..."
              className="bg-transparent border-0 border-b-2 border-pink-500/30 focus:border-pink-500 rounded-none text-center text-2xl md:text-3xl text-white placeholder:text-gray-600 py-4 transition-all"
              onKeyDown={(e) => e.key === "Enter" && handleIntroSubmit(e as any)}
            />
            <button
              type="submit"
              disabled={!betItem.trim()}
              className="text-pink-400 text-lg hover:text-pink-300 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              press enter to accept →
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Approach - Walking toward house
  if (stage === "approach") {
    return (
      <div className="fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0 transition-transform duration-100"
          style={{
            backgroundImage: "url('/images/haunted-house-approach.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px) scale(${1 + approachProgress * 0.012})`,
          }}
        />
        
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60" />
        
        {/* Minimal UI at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-12 text-center">
          <div className="inline-block">
            <p className="text-2xl text-pink-200 mb-4 tracking-widest uppercase text-shadow-glow">
              Approaching
            </p>
            <div className="w-96 h-1 bg-black/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500 transition-all duration-300 shadow-[0_0_20px_rgba(236,72,153,0.8)]"
                style={{ width: `${approachProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Inside - First choice
  if (stage === "inside") {
    return (
      <div 
        className="fixed inset-0 overflow-hidden cursor-pointer group"
        onClick={() => setStage("hallway")}
      >
        <div
          className="absolute inset-0 transition-transform duration-100"
          style={{
            backgroundImage: "url('/images/dark-hallway-pov.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 10}px) scale(1.05)`,
          }}
        />
        
        {/* Film grain */}
        <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-film-grain animate-grain" />
        
        {/* Text overlay - subtle, bottom third */}
        <div className="absolute inset-0 flex items-end justify-center p-16">
          <div className="text-center space-y-4 opacity-80 group-hover:opacity-100 transition-opacity">
            <p className="text-3xl text-pink-200 tracking-wider uppercase text-shadow-glow">
              The door opens
            </p>
            <p className="text-xl text-gray-400 italic">
              click to enter
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Hallway - Lead to elevators
  if (stage === "hallway") {
    return (
      <div 
        className="fixed inset-0 overflow-hidden cursor-pointer"
        onClick={() => setStage("elevators")}
      >
        <div
          className="absolute inset-0 transition-transform duration-100"
          style={{
            backgroundImage: "url('/images/dark-hallway-pov.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.7)",
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 15}px)`,
          }}
        />
        
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-film-grain animate-grain" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-6">
            <p className="text-4xl text-pink-300 tracking-widest uppercase text-shadow-glow animate-pulse">
              No one home
            </p>
            <p className="text-xl text-gray-400 italic">
              continue deeper
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Elevators - Choose one
  if (stage === "elevators") {
    return (
      <div className="fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/images/three-elevators.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px) scale(1.05)`,
          }}
        />
        
        <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-film-grain animate-grain" />
        
        {/* Clickable elevator zones */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex gap-[10%] w-full h-full items-center justify-center">
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => setStage("ride")}
                className="flex-1 h-[60%] max-w-[20%] hover:scale-105 transition-transform duration-300 relative group"
                aria-label={`Elevator ${num}`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-2xl text-pink-300 font-bold text-shadow-glow">{num}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Instruction text */}
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-2xl text-pink-200 tracking-widest uppercase text-shadow-glow animate-pulse">
            Choose
          </p>
        </div>
      </div>
    );
  }

  // Elevator ride
  if (stage === "ride") {
    return (
      <div className="fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/images/elevator-interior.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        
        {/* Animated floor indicators moving up */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute inset-x-0 h-px bg-pink-500/40"
            style={{
              top: `${i * 9}%`,
              animation: `moveUp 1.2s linear infinite`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
        
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 opacity-15 mix-blend-overlay bg-film-grain animate-grain" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-8">
            <div className="text-8xl animate-elevator-bounce">🛗</div>
            <p className="text-4xl text-pink-300 tracking-widest uppercase text-shadow-glow animate-pulse">
              Ascending
            </p>
          </div>
        </div>

        {/* Auto-advance to trap */}
        {setTimeout(() => {
          if (stage === "ride") setStage("trap");
        }, 3000) && null}
      </div>
    );
  }

  // Trap - The question
  if (stage === "trap") {
    return (
      <div className="fixed inset-0 overflow-hidden bg-black">
        {/* Pulsing red vignette */}
        <div 
          className="absolute inset-0 animate-pulse-red"
          style={{
            background: `radial-gradient(circle, transparent 30%, rgba(220,38,38,${0.3 + (5 - timerCount) * 0.1}) 100%)`,
          }}
        />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-16">
          {/* Timer */}
          <div className="text-9xl font-black text-red-400 animate-pulse drop-shadow-[0_0_40px_rgba(239,68,68,0.8)]">
            {timerCount}
          </div>
          
          {/* Question */}
          <h2 className="text-5xl md:text-6xl text-center text-pink-200 font-light tracking-wide px-8">
            Have you been here before?
          </h2>
          
          {/* Buttons */}
          <div className="flex gap-12 pt-8">
            <button
              onClick={() => {
                // They avoided it!
                window.location.reload();
              }}
              className="px-20 py-8 text-3xl font-bold text-green-400 border-4 border-green-500/50 hover:border-green-400 hover:bg-green-500/10 transition-all uppercase tracking-wider"
            >
              Yes
            </button>
            <button
              onClick={() => setShowLostMessage(true)}
              className="px-20 py-8 text-3xl font-bold text-red-400 border-4 border-red-500/50 hover:border-red-400 hover:bg-red-500/10 transition-all uppercase tracking-wider relative"
              style={{
                animation: timerCount <= 2 ? "shake 0.3s infinite" : undefined,
              }}
            >
              No
            </button>
          </div>
        </div>

        {/* Lost overlay */}
        {showLostMessage && (
          <div className="absolute inset-0 bg-black/95 flex items-center justify-center animate-fade-in">
            <div className="text-center space-y-12 px-8">
              <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-400 to-fuchsia-400 drop-shadow-[0_0_40px_rgba(236,72,153,0.8)]">
                YOU LOST
              </h1>
              <p className="text-4xl text-pink-300">
                You said <span className="text-red-400 font-bold">"No"</span>
              </p>
              <p className="text-3xl text-gray-300">
                You owe me: <span className="text-fuchsia-400 font-bold">{betItem}</span>
              </p>
              <button
                onClick={() => window.location.reload()}
                className="mt-12 px-12 py-6 text-2xl text-pink-400 border-2 border-pink-500/50 hover:border-pink-400 hover:bg-pink-500/10 transition-all uppercase tracking-wider"
              >
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
