import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Ghost, Moon, Wind } from "lucide-react";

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
          return prev + 1;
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
    <div ref={containerRef} className="fixed inset-0 overflow-hidden bg-black" style={{ perspective: "1000px" }}>
      {/* Intro Dialog */}
      <Dialog open={stage === "intro"} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md bg-slate-900 border-purple-500">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-center text-purple-300">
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
              <label className="text-sm font-medium text-purple-300">What are you betting?</label>
              <Input
                placeholder="e.g., a coffee, $5, my favorite book..."
                value={betItem}
                onChange={(e) => setBetItem(e.target.value)}
                className="mt-2 bg-slate-800 border-purple-600 text-white"
                onKeyDown={(e) => e.key === "Enter" && handleBetAccept()}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              onClick={handleBetAccept}
              disabled={!betItem.trim()}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              Accept Challenge
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approach Scene - Walking toward house with parallax layers */}
      {stage === "approach" && (
        <div className="absolute inset-0">
          {/* Sky layer (slowest) */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-900 transition-transform duration-100"
            style={{
              transform: `translate3d(${mousePos.x * 5}px, ${mousePos.y * 5}px, 0)`,
            }}
          >
            {/* Animated stars */}
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 60}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  opacity: Math.random() * 0.7 + 0.3,
                }}
              />
            ))}
            <Moon className="absolute top-10 right-20 w-24 h-24 text-yellow-200 opacity-80" />
          </div>
          
          {/* Ground layer (medium speed) */}
          <div 
            className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-gray-900 to-transparent transition-transform duration-100"
            style={{
              transform: `translate3d(${mousePos.x * 15}px, ${mousePos.y * 10}px, 0) scale(${1 + approachProgress * 0.02})`,
            }}
          />

          {/* Haunted House (foreground - fastest movement, scales up) */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-100"
            style={{
              transform: `
                translate3d(${mousePos.x * 30}px, ${mousePos.y * 20}px, 0) 
                scale(${1 + approachProgress * 0.03})
                translateZ(${approachProgress * 2}px)
              `,
            }}
          >
            <div className="relative">
              <div 
                className="transition-all duration-300"
                style={{ 
                  fontSize: `${9 + approachProgress * 0.5}rem`,
                }}
              >
                🏚️
              </div>
              <Wind className="absolute -right-12 top-8 w-8 h-8 text-gray-400 animate-bounce" />
            </div>
          </div>

          {/* Walking progress text */}
          <div className="absolute bottom-20 inset-x-0 text-center space-y-4 px-8">
            <div className="text-2xl text-purple-200 font-bold animate-pulse">
              Walking toward the house...
            </div>
            <div className="w-64 h-2 bg-gray-800 rounded-full mx-auto overflow-hidden">
              <div 
                className="h-full bg-purple-600 transition-all duration-300"
                style={{ width: `${approachProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Door Choice Scene - Up close with 3D depth */}
      {stage === "door-choice" && (
        <div className="absolute inset-0">
          {/* Background wall with depth */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-slate-800 via-slate-900 to-black transition-transform duration-100"
            style={{
              transform: `translate3d(${mousePos.x * 10}px, ${mousePos.y * 10}px, -50px) rotateY(${mousePos.x * 2}deg) rotateX(${-mousePos.y * 2}deg)`,
              transformStyle: "preserve-3d",
            }}
          />

          {/* Door with 3D rotation based on mouse */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-100"
            style={{
              transform: `
                translate3d(${mousePos.x * 20}px, ${mousePos.y * 15}px, 0) 
                rotateY(${mousePos.x * 5}deg) 
                rotateX(${-mousePos.y * 5}deg)
                scale(1.2)
              `,
              transformStyle: "preserve-3d",
            }}
          >
            <div className="text-[20rem] leading-none" style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.8))" }}>
              🚪
            </div>
          </div>

          {/* Door frame overlay for depth */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent" />
          </div>

          {/* Interactive choices */}
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 px-8 pointer-events-none">
            <div className="pointer-events-auto space-y-8 bg-black/60 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/30">
              <h2 className="text-4xl font-bold text-purple-200 text-center">
                You're at the front door
              </h2>
              <p className="text-2xl text-gray-300 text-center max-w-2xl">
                The door looks old and weathered. What do you do?
              </p>
              
              <div className="flex gap-6">
                <Button
                  onClick={() => {
                    setChoice("knock");
                    setStage("inside");
                  }}
                  className="bg-purple-600 hover:bg-purple-700 hover:scale-110 transition-transform text-white px-12 py-8 text-2xl"
                >
                  🤜 Knock
                </Button>
                <Button
                  onClick={() => {
                    setChoice("peek");
                    setStage("inside");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 hover:scale-110 transition-transform text-white px-12 py-8 text-2xl"
                >
                  👁️ Peek
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inside Scene - Multi-layer depth */}
      {stage === "inside" && (
        <div className="absolute inset-0">
          {/* Far background */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-slate-950 via-gray-900 to-black transition-transform duration-100"
            style={{
              transform: `translate3d(${mousePos.x * 5}px, ${mousePos.y * 5}px, -100px)`,
              transformStyle: "preserve-3d",
            }}
          />

          {/* Mid background - cobwebs */}
          <div 
            className="absolute inset-0 flex items-center justify-center opacity-20 transition-transform duration-100"
            style={{
              transform: `translate3d(${mousePos.x * 15}px, ${mousePos.y * 15}px, -50px) scale(1.5)`,
            }}
          >
            <div className="text-[15rem]">🕸️</div>
          </div>

          {/* Foreground - interior details */}
          <div 
            className="absolute inset-0 transition-transform duration-100"
            style={{
              transform: `translate3d(${mousePos.x * 25}px, ${mousePos.y * 20}px, 0)`,
            }}
          >
            <div className="absolute left-20 top-40 text-8xl opacity-30">🪑</div>
            <div className="absolute right-32 top-60 text-7xl opacity-25">📦</div>
          </div>

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 px-8">
            <div className="text-center space-y-6 max-w-3xl bg-black/70 backdrop-blur-md p-12 rounded-2xl border border-purple-500/30">
              <h2 className="text-4xl font-bold text-purple-200">
                {choice === "knock" ? "No answer... the door creaks open" : "You peek inside... the door suddenly swings open!"}
              </h2>
              <p className="text-2xl text-gray-300">
                You step inside. The house is eerily empty. No one seems to be home.
              </p>
              <p className="text-2xl text-purple-300 font-semibold pt-6">
                A dark hallway stretches ahead. Do you explore left or right?
              </p>

              <div className="flex gap-6 mt-12">
                <Button
                  onClick={() => {
                    setChoice("left");
                    setStage("hallway");
                  }}
                  className="bg-purple-600 hover:bg-purple-700 hover:scale-110 transition-transform text-white px-16 py-8 text-2xl"
                >
                  ⬅️ Left
                </Button>
                <Button
                  onClick={() => {
                    setChoice("right");
                    setStage("hallway");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 hover:scale-110 transition-transform text-white px-16 py-8 text-2xl"
                >
                  ➡️ Right
                </Button>
              </div>
            </div>
          </div>

          {/* Vignette effect for depth */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.8) 100%)"
          }} />
        </div>
      )}

      {/* Hallway to Elevators Scene - 3D elevator perspective */}
      {stage === "hallway" && (
        <div className="absolute inset-0">
          {/* Background hallway */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-gray-900 via-slate-950 to-black transition-transform duration-100"
            style={{
              transform: `translate3d(${mousePos.x * 8}px, ${mousePos.y * 8}px, -80px) rotateY(${mousePos.x * 3}deg)`,
              transformStyle: "preserve-3d",
            }}
          />

          {/* Hallway floor perspective */}
          <div 
            className="absolute bottom-0 inset-x-0 h-1/3 transition-transform duration-100"
            style={{
              background: "linear-gradient(to top, rgba(30,30,30,1), transparent)",
              transform: `translate3d(0, ${mousePos.y * 10}px, -50px) rotateX(60deg)`,
              transformStyle: "preserve-3d",
              transformOrigin: "bottom",
            }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-12 px-8">
            <div className="text-center space-y-6 max-w-3xl z-10">
              <h2 className="text-4xl font-bold text-purple-200">
                The {choice} hallway leads to...
              </h2>
              <p className="text-2xl text-gray-300">
                Three mysterious elevators, each flickering with a different colored light
              </p>
            </div>

            {/* Three elevator doors with 3D perspective */}
            <div 
              className="flex gap-8 mt-8 transition-transform duration-100"
              style={{
                transform: `translate3d(${mousePos.x * 30}px, ${mousePos.y * 20}px, 0)`,
                transformStyle: "preserve-3d",
              }}
            >
              {[
                { num: 1, color: "red", rotation: -10 },
                { num: 2, color: "orange", rotation: 0 },
                { num: 3, color: "yellow", rotation: 10 }
              ].map(({ num, color, rotation }) => (
                <button
                  key={num}
                  onClick={() => {
                    setChoice(`Elevator ${num}`);
                    setStage("elevator-ride");
                  }}
                  className="group relative transition-all duration-300 hover:scale-110"
                  style={{
                    transform: `rotateY(${rotation}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div 
                    className={`w-48 h-64 bg-gradient-to-b from-${color}-950 to-${color}-900 border-4 border-${color}-600 rounded-lg flex flex-col items-center justify-center shadow-2xl group-hover:shadow-${color}-500/50`}
                    style={{
                      boxShadow: `0 20px 60px rgba(0,0,0,0.8), inset 0 0 30px rgba(${color === 'red' ? '200,0,0' : color === 'orange' ? '200,100,0' : '200,200,0'},0.3)`,
                    }}
                  >
                    <div className="text-6xl mb-4">🛗</div>
                    <div className={`w-4 h-4 rounded-full bg-${color}-500 animate-pulse mb-2`} />
                    <div className="text-white text-xl font-bold">{num}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Elevator Ride Scene - Motion simulation */}
      {stage === "elevator-ride" && (
        <div className="absolute inset-0 bg-black">
          {/* Elevator shaft passing by */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="absolute inset-x-0 h-px bg-gray-700"
                style={{
                  top: `${i * 10}%`,
                  animation: `moveUp 2s linear infinite`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>

          {/* Elevator interior */}
          <div className="relative w-full h-full max-w-2xl mx-auto bg-gradient-to-b from-gray-800 to-gray-900 border-l-4 border-r-4 border-gray-700">
            {/* Flickering light */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-4 bg-yellow-200 rounded-full animate-pulse" />
            
            {/* Elevator content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8">
              <div 
                className="text-8xl"
                style={{
                  animation: "elevatorBounce 0.5s ease-in-out infinite alternate",
                }}
              >
                🛗
              </div>
              <p className="text-3xl text-gray-300 animate-pulse">Going up...</p>
              <div className="flex gap-2 mt-8">
                {[1, 2, 3, 4, 5].map((dot, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full bg-purple-500"
                    style={{
                      animation: `pulse 1s infinite`,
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
        <DialogContent className="sm:max-w-md bg-slate-900 border-purple-500">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-center text-purple-300">
              Quick Question!
            </DialogTitle>
            <DialogDescription className="text-center text-2xl font-bold text-red-400 pt-4">
              ⏱️ Time remaining: {timerCount}s
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <p className="text-xl text-center text-gray-300 font-semibold">
              Have you played this game before?
            </p>
          </div>
          <DialogFooter className="flex gap-4">
            <Button
              onClick={() => {
                // They avoided the trap!
              }}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-lg py-6"
            >
              Yes
            </Button>
            <Button
              onClick={() => setStage("lost")}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white text-lg py-6"
            >
              No
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Lost Dialog */}
      <Dialog open={stage === "lost"} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md bg-slate-900 border-red-500">
          <DialogHeader>
            <DialogTitle className="text-4xl font-bold text-center text-red-400">
              🎉 You Lost! 🎉
            </DialogTitle>
          </DialogHeader>
          <div className="py-6 space-y-4">
            <p className="text-2xl text-center text-purple-300 font-bold">
              You said "No"!
            </p>
            <p className="text-xl text-center text-gray-300">
              You owe me: <span className="text-purple-400 font-bold">{betItem}</span>
            </p>
            <p className="text-sm text-center text-gray-400 pt-4">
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
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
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
