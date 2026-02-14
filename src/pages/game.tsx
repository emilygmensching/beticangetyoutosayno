import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Ghost } from "lucide-react";

type GameStage = "intro" | "approach" | "door-choice" | "inside" | "hallway" | "elevator-ride" | "timer" | "lost";

export default function Game() {
  const [stage, setStage] = useState<GameStage>("intro");
  const [betItem, setBetItem] = useState("");
  const [choice, setChoice] = useState<string>("");
  const [timerCount, setTimerCount] = useState(5);
  const [showTimer, setShowTimer] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [approachProgress, setApproachProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for parallax depth
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Timer countdown
  useEffect(() => {
    if (showTimer && timerCount > 0) {
      const timer = setTimeout(() => {
        setTimerCount(timerCount - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showTimer, timerCount]);

  // Approach animation
  useEffect(() => {
    if (stage === "approach") {
      const interval = setInterval(() => {
        setApproachProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStage("door-choice"), 500);
            return 100;
          }
          return prev + 0.5;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [stage]);

  const handleBetAccept = () => {
    if (betItem.trim()) {
      setStage("approach");
      setApproachProgress(0);
    }
  };

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden bg-[#0a0e1a]">
      {/* Intro Dialog */}
      <Dialog open={stage === "intro"} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md bg-[#1a2332] border-pink-500 border-2">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-center text-pink-400">
              <Ghost className="inline-block w-10 h-10 mr-2" />
              I Bet I Can Get You to Say "No"
              <Ghost className="inline-block w-10 h-10 ml-2" />
            </DialogTitle>
            <DialogDescription className="text-center text-lg text-gray-300 pt-4">
              Do you accept this challenge?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-pink-300">What are you betting?</label>
              <Input
                placeholder="e.g., a coffee, $5, my favorite book..."
                value={betItem}
                onChange={(e) => setBetItem(e.target.value)}
                className="mt-2 bg-[#0d1b2a] border-pink-500 text-white placeholder:text-gray-500"
                onKeyDown={(e) => e.key === "Enter" && handleBetAccept()}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              onClick={handleBetAccept}
              disabled={!betItem.trim()}
              className="w-full bg-pink-600 hover:bg-pink-700 text-white"
            >
              Accept Challenge
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approach Scene - Walking toward house */}
      {stage === "approach" && (
        <div className="absolute inset-0">
          {/* Background image with parallax and zoom */}
          <div 
            className="absolute inset-0 transition-transform duration-100"
            style={{
              backgroundImage: "url('/images/haunted-house.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: `
                translate(${mousePos.x * 10}px, ${mousePos.y * 10}px) 
                scale(${1 + approachProgress * 0.015})
              `,
            }}
          />

          {/* Dark vignette overlay */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
            style={{
              background: "radial-gradient(circle at center, transparent 20%, rgba(10,14,26,0.7) 80%)",
              opacity: approachProgress / 100,
            }}
          />

          {/* Walking progress UI */}
          <div className="absolute bottom-20 inset-x-0 text-center space-y-6 px-8 z-10">
            <div className="text-3xl text-pink-300 font-bold animate-pulse drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]">
              Approaching the house...
            </div>
            <div className="w-96 h-3 bg-[#0d1b2a] rounded-full mx-auto overflow-hidden border border-pink-500/30">
              <div 
                className="h-full bg-gradient-to-r from-pink-600 to-fuchsia-600 transition-all duration-300 shadow-[0_0_20px_rgba(236,72,153,0.6)]"
                style={{ width: `${approachProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Door Choice Scene */}
      {stage === "door-choice" && (
        <div className="absolute inset-0">
          {/* Haunted house background */}
          <div 
            className="absolute inset-0 transition-transform duration-100"
            style={{
              backgroundImage: "url('/images/haunted-house.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px) scale(1.3)`,
              filter: "brightness(0.7)",
            }}
          />

          {/* Dark overlay for contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/60 via-transparent to-[#0a0e1a]/80" />

          {/* Interactive UI */}
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 px-8">
            <div className="bg-[#0d1b2a]/90 backdrop-blur-md p-12 rounded-2xl border-2 border-pink-500/40 shadow-[0_0_50px_rgba(236,72,153,0.3)] max-w-2xl">
              <h2 className="text-5xl font-bold text-pink-300 text-center mb-6 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">
                The Haunted Mansion
              </h2>
              <p className="text-2xl text-gray-300 text-center mb-8">
                You stand before the weathered door. What do you do?
              </p>
              
              <div className="flex gap-6 justify-center">
                <Button
                  onClick={() => {
                    setChoice("knock");
                    setStage("inside");
                  }}
                  className="bg-pink-600 hover:bg-pink-700 hover:scale-110 transition-all text-white px-16 py-8 text-2xl shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:shadow-[0_0_30px_rgba(236,72,153,0.7)]"
                >
                  🚪 Knock
                </Button>
                <Button
                  onClick={() => {
                    setChoice("peek");
                    setStage("inside");
                  }}
                  className="bg-fuchsia-600 hover:bg-fuchsia-700 hover:scale-110 transition-all text-white px-16 py-8 text-2xl shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.7)]"
                >
                  👁️ Peek
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inside Scene */}
      {stage === "inside" && (
        <div className="absolute inset-0">
          {/* Haunted house exterior as far background */}
          <div 
            className="absolute inset-0 transition-transform duration-100"
            style={{
              backgroundImage: "url('/images/haunted-house.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: `translate(${mousePos.x * 5}px, ${mousePos.y * 5}px) scale(1.2)`,
              filter: "brightness(0.3) blur(2px)",
            }}
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-[#0a0e1a]/80" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 px-8">
            <div className="bg-[#0d1b2a]/95 backdrop-blur-lg p-12 rounded-2xl border-2 border-pink-500/40 shadow-[0_0_60px_rgba(236,72,153,0.4)] max-w-3xl">
              <h2 className="text-4xl font-bold text-pink-300 text-center mb-6">
                {choice === "knock" ? "No answer... the door creaks open" : "You peek inside... the door suddenly swings open!"}
              </h2>
              <p className="text-2xl text-gray-300 text-center mb-6">
                You step inside. The house is eerily empty. No one seems to be home.
              </p>
              <p className="text-2xl text-pink-400 font-semibold text-center mb-8">
                A dark hallway stretches ahead. Go left or right?
              </p>

              <div className="flex gap-6 justify-center">
                <Button
                  onClick={() => {
                    setChoice("left");
                    setStage("hallway");
                  }}
                  className="bg-pink-600 hover:bg-pink-700 hover:scale-110 transition-all text-white px-20 py-8 text-2xl shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                >
                  ⬅️ Left
                </Button>
                <Button
                  onClick={() => {
                    setChoice("right");
                    setStage("hallway");
                  }}
                  className="bg-fuchsia-600 hover:bg-fuchsia-700 hover:scale-110 transition-all text-white px-20 py-8 text-2xl shadow-[0_0_20px_rgba(192,38,211,0.4)]"
                >
                  ➡️ Right
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hallway Scene with elevator doors */}
      {stage === "hallway" && (
        <div className="absolute inset-0">
          {/* Hallway background image */}
          <div 
            className="absolute inset-0 transition-transform duration-100"
            style={{
              backgroundImage: "url('/images/hallway.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
            }}
          />

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-12 px-8">
            <div className="text-center space-y-6 mb-8 bg-[#0a0e1a]/80 backdrop-blur-md p-8 rounded-xl border border-pink-500/30">
              <h2 className="text-5xl font-bold text-pink-300 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]">
                The {choice} hallway
              </h2>
              <p className="text-2xl text-gray-300">
                Three elevator doors appear before you...
              </p>
            </div>

            {/* Three elevator buttons overlaid on the scene */}
            <div className="flex gap-12">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    setChoice(`Elevator ${num}`);
                    setStage("elevator-ride");
                  }}
                  className="group relative w-32 h-48 transition-all duration-300 hover:scale-110"
                >
                  {/* Elevator button with glow */}
                  <div className="w-full h-full bg-gradient-to-b from-pink-600 to-fuchsia-700 rounded-xl border-2 border-pink-400 shadow-[0_0_30px_rgba(236,72,153,0.6)] group-hover:shadow-[0_0_50px_rgba(236,72,153,0.9)] flex flex-col items-center justify-center transition-all">
                    <div className="text-7xl mb-2">🛗</div>
                    <div className="text-3xl text-white font-bold">{num}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Elevator Ride Scene */}
      {stage === "elevator-ride" && (
        <div className="absolute inset-0">
          {/* Elevator background */}
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: "url('/images/elevator.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* Animated floor indicators */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute inset-x-0 h-1 bg-pink-500/30"
                style={{
                  top: `${i * 7}%`,
                  animation: `moveUp 1.5s linear infinite`,
                  animationDelay: `${i * 0.08}s`,
                }}
              />
            ))}
          </div>

          {/* Elevator UI overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="bg-[#0d1b2a]/90 backdrop-blur-md p-16 rounded-2xl border-2 border-pink-500/50 shadow-[0_0_60px_rgba(236,72,153,0.5)]">
              <div 
                className="text-9xl mb-8 text-center"
                style={{
                  animation: "elevatorBounce 0.6s ease-in-out infinite alternate",
                }}
              >
                🛗
              </div>
              <p className="text-4xl text-pink-300 font-bold text-center animate-pulse drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">
                Going up...
              </p>
              <div className="flex gap-3 mt-12 justify-center">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <div
                    key={i}
                    className="w-4 h-4 rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]"
                    style={{
                      animation: `pulse 1.2s infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timer Dialog */}
      <Dialog open={stage === "timer"} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md bg-[#1a2332] border-pink-500 border-2">
          <DialogHeader>
            <DialogTitle className="text-4xl font-bold text-center text-pink-400">
              Quick Question!
            </DialogTitle>
            <DialogDescription className="text-center text-3xl font-bold text-fuchsia-400 pt-4 animate-pulse">
              ⏱️ {timerCount}s
            </DialogDescription>
          </DialogHeader>
          <div className="py-8">
            <p className="text-2xl text-center text-gray-200 font-semibold">
              Have you played this game before?
            </p>
          </div>
          <DialogFooter className="flex gap-4">
            <Button
              onClick={() => {
                // They avoided the trap!
              }}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xl py-8"
            >
              Yes
            </Button>
            <Button
              onClick={() => setStage("lost")}
              className="flex-1 bg-pink-600 hover:bg-pink-700 text-white text-xl py-8 shadow-[0_0_20px_rgba(236,72,153,0.5)]"
            >
              No
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Lost Dialog */}
      <Dialog open={stage === "lost"} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md bg-[#1a2332] border-fuchsia-500 border-2">
          <DialogHeader>
            <DialogTitle className="text-5xl font-bold text-center text-fuchsia-400 drop-shadow-[0_0_15px_rgba(192,38,211,0.8)]">
              🎉 You Lost! 🎉
            </DialogTitle>
          </DialogHeader>
          <div className="py-8 space-y-6">
            <p className="text-3xl text-center text-pink-300 font-bold">
              You said "No"!
            </p>
            <p className="text-2xl text-center text-gray-300">
              You owe me: <span className="text-fuchsia-400 font-bold text-3xl">{betItem}</span>
            </p>
            <p className="text-lg text-center text-gray-400 pt-4">
              Better luck next time! 😄
            </p>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                setStage("intro");
                setBetItem("");
                setChoice("");
                setTimerCount(5);
                setShowTimer(false);
                setApproachProgress(0);
              }}
              className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-6"
            >
              Play Again
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Auto-trigger timer after elevator ride */}
      {stage === "elevator-ride" && setTimeout(() => {
        if (stage === "elevator-ride") {
          setShowTimer(true);
          setStage("timer");
        }
      }, 3000) && null}
    </div>
  );
}
