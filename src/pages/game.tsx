import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Ghost, ArrowLeft, ArrowRight, DoorOpen, Eye, ArrowUp } from "lucide-react";

type GameStage = "intro" | "door-choice" | "door-opened" | "hallway" | "elevator" | "timer" | "lost";

export default function Game() {
  const [stage, setStage] = useState<GameStage>("intro");
  const [betItem, setBetItem] = useState("");
  const [betAccepted, setBetAccepted] = useState(false);
  const [choice, setChoice] = useState<string>("");
  const [timerCount, setTimerCount] = useState(5);
  const [showTimer, setShowTimer] = useState(false);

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
      setBetAccepted(true);
      setStage("door-choice");
    }
  };

  const handleDoorChoice = (action: string) => {
    setChoice(action);
    setTimeout(() => {
      setStage("door-opened");
    }, 500);
  };

  const handleHallwayChoice = (direction: string) => {
    setChoice(direction);
    setTimeout(() => {
      setStage("elevator");
    }, 500);
  };

  const handleElevatorChoice = (num: number) => {
    setChoice(`Elevator ${num}`);
    setTimeout(() => {
      setShowTimer(true);
      setStage("timer");
    }, 800);
  };

  const handleTimerResponse = (response: string) => {
    if (response === "no") {
      setStage("lost");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-950 via-slate-900 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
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

        {/* Door Choice */}
        {stage === "door-choice" && (
          <Card className="bg-slate-900/90 border-purple-500 backdrop-blur">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h2 className="text-3xl font-bold text-purple-300">🏚️ The Haunted House</h2>
                <p className="text-xl text-gray-300">
                  You arrive at a creepy, old haunted house. The wind howls through broken windows.
                  The front door creaks ominously.
                </p>
                <p className="text-lg text-purple-200 font-semibold">What do you do?</p>
                <div className="flex gap-4 justify-center pt-4">
                  <Button
                    onClick={() => handleDoorChoice("knock")}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg"
                  >
                    <DoorOpen className="w-6 h-6 mr-2" />
                    Knock on the Door
                  </Button>
                  <Button
                    onClick={() => handleDoorChoice("peek")}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg"
                  >
                    <Eye className="w-6 h-6 mr-2" />
                    Peek Through Window
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Door Opened */}
        {stage === "door-opened" && (
          <Card className="bg-slate-900/90 border-purple-500 backdrop-blur">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h2 className="text-3xl font-bold text-purple-300">🚪 Inside the House</h2>
                <p className="text-xl text-gray-300">
                  {choice === "knock" 
                    ? "You knock... but there's no answer. The door creaks open on its own."
                    : "You peek through the dusty window and see... nothing. The door suddenly swings open!"}
                </p>
                <p className="text-lg text-purple-200">
                  You step inside. The house is eerily empty. No one seems to be home.
                </p>
                <p className="text-lg text-purple-200 font-semibold">
                  Do you go left or right to explore?
                </p>
                <div className="flex gap-4 justify-center pt-4">
                  <Button
                    onClick={() => handleHallwayChoice("left")}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg"
                  >
                    <ArrowLeft className="w-6 h-6 mr-2" />
                    Go Left
                  </Button>
                  <Button
                    onClick={() => handleHallwayChoice("right")}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg"
                  >
                    <ArrowRight className="w-6 h-6 mr-2" />
                    Go Right
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Elevator Choice */}
        {stage === "elevator" && (
          <Card className="bg-slate-900/90 border-purple-500 backdrop-blur">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h2 className="text-3xl font-bold text-purple-300">🛗 Three Elevators</h2>
                <p className="text-xl text-gray-300">
                  You walk down the {choice === "left" ? "left" : "right"} hallway and discover three mysterious elevators, 
                  each with a dim light flickering above it.
                </p>
                <p className="text-lg text-purple-200 font-semibold">Which elevator do you take?</p>
                <div className="flex gap-4 justify-center pt-4">
                  <Button
                    onClick={() => handleElevatorChoice(1)}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-8 text-lg flex-col"
                  >
                    <ArrowUp className="w-8 h-8 mb-2" />
                    Elevator 1
                  </Button>
                  <Button
                    onClick={() => handleElevatorChoice(2)}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-8 text-lg flex-col"
                  >
                    <ArrowUp className="w-8 h-8 mb-2" />
                    Elevator 2
                  </Button>
                  <Button
                    onClick={() => handleElevatorChoice(3)}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-8 text-lg flex-col"
                  >
                    <ArrowUp className="w-8 h-8 mb-2" />
                    Elevator 3
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Timer Dialog */}
        <Dialog open={stage === "timer"} onOpenChange={() => {}}>
          <DialogContent className="sm:max-w-md bg-slate-900 border-purple-500">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold text-center text-purple-300">
                Quick Question!
              </DialogTitle>
              <DialogDescription className="text-center text-2xl font-bold text-red-400 pt-4">
                Time remaining: {timerCount}s
              </DialogDescription>
            </DialogHeader>
            <div className="py-6">
              <p className="text-xl text-center text-gray-300 font-semibold">
                Have you played this game before?
              </p>
            </div>
            <DialogFooter className="flex gap-4">
              <Button
                onClick={() => handleTimerResponse("yes")}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white text-lg py-6"
              >
                Yes
              </Button>
              <Button
                onClick={() => handleTimerResponse("no")}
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
                  setBetAccepted(false);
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
      </div>
    </div>
  );
}
