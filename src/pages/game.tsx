import { useState, useEffect } from "react";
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
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, [stage]);

  useEffect(() => {
    if (showTimer && timerCount > 0) {
      const timer = setTimeout(() => {
        setTimerCount(timerCount - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showTimer, timerCount]);

  const handleBetAccept = () => {
    if (betItem.trim()) {
      setFadeIn(false);
      setTimeout(() => {
        setStage("approach");
      }, 500);
    }
  };

  const transitionTo = (nextStage: GameStage, delay = 800) => {
    setFadeIn(false);
    setTimeout(() => {
      setStage(nextStage);
    }, delay);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-black">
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

      {/* Approach Scene */}
      {stage === "approach" && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-900">
            {/* Animated stars */}
            <div className="absolute inset-0">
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
            </div>
            
            {/* Moon */}
            <Moon className="absolute top-10 right-20 w-24 h-24 text-yellow-200 opacity-80" />
            
            {/* Haunted House */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="text-9xl animate-pulse">🏚️</div>
                <Wind className="absolute -right-12 top-8 w-8 h-8 text-gray-400 animate-bounce" />
              </div>
            </div>

            {/* Narrative text */}
            <div className="absolute bottom-32 inset-x-0 text-center space-y-6 px-8">
              <h2 className="text-4xl font-bold text-purple-200 animate-fade-in">
                The Old Haunted House
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in-delay">
                You walk up the creaky path toward the abandoned mansion. The wind howls through broken windows, 
                and the front door sways ominously in the night breeze...
              </p>
              <Button
                onClick={() => transitionTo("door-choice")}
                className="bg-purple-600 hover:bg-purple-700 text-white px-12 py-6 text-xl mt-8 animate-fade-in-delay-2"
              >
                Approach the Door
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Door Choice Scene */}
      {stage === "door-choice" && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-950 to-black">
            {/* Large door visual */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-[20rem] leading-none">🚪</div>
            </div>

            {/* Choices overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center space-y-8 px-8">
              <h2 className="text-4xl font-bold text-purple-200 text-center">
                You're at the front door
              </h2>
              <p className="text-2xl text-gray-300 text-center max-w-2xl">
                The door looks old and weathered. What do you do?
              </p>
              
              <div className="flex gap-6 mt-12">
                <Button
                  onClick={() => {
                    setChoice("knock");
                    transitionTo("inside");
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-12 py-8 text-2xl"
                >
                  🤜 Knock
                </Button>
                <Button
                  onClick={() => {
                    setChoice("peek");
                    transitionTo("inside");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-8 text-2xl"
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
        <div className={`absolute inset-0 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-gray-900 to-black">
            {/* Dim interior lighting effect */}
            <div className="absolute inset-0 bg-gradient-radial from-gray-800/20 via-transparent to-black/80" />
            
            {/* Empty room visual */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <div className="text-[15rem]">🕸️</div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 px-8">
              <div className="text-center space-y-6 max-w-3xl">
                <h2 className="text-4xl font-bold text-purple-200">
                  {choice === "knock" ? "No answer... the door creaks open" : "You peek inside... the door suddenly swings open!"}
                </h2>
                <p className="text-2xl text-gray-300">
                  You step inside. The house is eerily empty. No one seems to be home.
                </p>
                <p className="text-2xl text-purple-300 font-semibold pt-6">
                  A dark hallway stretches ahead. Do you explore left or right?
                </p>
              </div>

              <div className="flex gap-6 mt-12">
                <Button
                  onClick={() => {
                    setChoice("left");
                    transitionTo("hallway");
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-16 py-8 text-2xl"
                >
                  ⬅️ Left
                </Button>
                <Button
                  onClick={() => {
                    setChoice("right");
                    transitionTo("hallway");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-16 py-8 text-2xl"
                >
                  ➡️ Right
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hallway to Elevators Scene */}
      {stage === "hallway" && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-slate-950 to-black">
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-12 px-8">
              <div className="text-center space-y-6 max-w-3xl">
                <h2 className="text-4xl font-bold text-purple-200">
                  The {choice} hallway leads to...
                </h2>
                <p className="text-2xl text-gray-300">
                  Three mysterious elevators, each flickering with a different colored light
                </p>
              </div>

              {/* Three elevator doors */}
              <div className="flex gap-8 mt-8">
                <button
                  onClick={() => {
                    setChoice("Elevator 1");
                    transitionTo("elevator-ride", 600);
                  }}
                  className="group relative"
                >
                  <div className="w-48 h-64 bg-gradient-to-b from-red-950 to-red-900 border-4 border-red-600 rounded-lg flex flex-col items-center justify-center hover:scale-105 transition-transform">
                    <div className="text-6xl mb-4">🛗</div>
                    <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse mb-2" />
                    <div className="text-white text-xl font-bold">1</div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setChoice("Elevator 2");
                    transitionTo("elevator-ride", 600);
                  }}
                  className="group relative"
                >
                  <div className="w-48 h-64 bg-gradient-to-b from-orange-950 to-orange-900 border-4 border-orange-600 rounded-lg flex flex-col items-center justify-center hover:scale-105 transition-transform">
                    <div className="text-6xl mb-4">🛗</div>
                    <div className="w-4 h-4 rounded-full bg-orange-500 animate-pulse mb-2" />
                    <div className="text-white text-xl font-bold">2</div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setChoice("Elevator 3");
                    transitionTo("elevator-ride", 600);
                  }}
                  className="group relative"
                >
                  <div className="w-48 h-64 bg-gradient-to-b from-yellow-950 to-yellow-900 border-4 border-yellow-600 rounded-lg flex flex-col items-center justify-center hover:scale-105 transition-transform">
                    <div className="text-6xl mb-4">🛗</div>
                    <div className="w-4 h-4 rounded-full bg-yellow-500 animate-pulse mb-2" />
                    <div className="text-white text-xl font-bold">3</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Elevator Ride Scene */}
      {stage === "elevator-ride" && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-0 bg-black flex items-center justify-center">
            {/* Elevator interior */}
            <div className="relative w-full h-full max-w-2xl mx-auto bg-gradient-to-b from-gray-800 to-gray-900 border-l-4 border-r-4 border-gray-700">
              {/* Flickering light effect */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-4 bg-yellow-200 rounded-full animate-pulse" />
              
              {/* Elevator moving text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8">
                <div className="text-8xl animate-bounce">🛗</div>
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
        </div>
      )}

      {/* Timer Dialog */}
      <Dialog 
        open={stage === "timer"} 
        onOpenChange={() => {}}
      >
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
                // Do nothing, they didn't fall for it!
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
