"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";
import { CheckInModal } from "./CheckInModal";
import { CheckOutModal } from "./CheckOutModal";
import { ConfettiWrapper } from "./ConfettiWrapper";
import { AnimatePresence, motion } from "framer-motion";

const SPRINT_DURATION = 25 * 60;
const COUNTDOWN_DURATION = 3;

const AFFIRMATIONS = [
    "You are capable of amazing things.",
    "Focus on progress, not perfection.",
    "Small steps lead to big results.",
    "You got this!",
    "Breathe in, focus out.",
    "Your potential is limitless.",
];

export function Timer() {
    const [timeLeft, setTimeLeft] = useState(SPRINT_DURATION);
    const [isActive, setIsActive] = useState(false);
    const [isCountdown, setIsCountdown] = useState(false);
    const [countdownValue, setCountdownValue] = useState(COUNTDOWN_DURATION);
    const [showCheckIn, setShowCheckIn] = useState(false);
    const [showCheckOut, setShowCheckOut] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);
    const [currentTask, setCurrentTask] = useState("");
    const [affirmation, setAffirmation] = useState("");

    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = new Audio("/sounds/bell.mp3"); // Ensure this file exists or use a CDN
    }, []);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isActive) {
            setIsActive(false);
            if (audioRef.current) {
                audioRef.current.play().catch(e => console.log("Audio play failed", e));
            }
            setShowCheckOut(true);
        }

        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isCountdown && countdownValue > 0) {
            interval = setInterval(() => {
                setCountdownValue((prev) => prev - 1);
            }, 1000);
        } else if (countdownValue === 0 && isCountdown) {
            setIsCountdown(false);
            setIsActive(true);
            setCountdownValue(COUNTDOWN_DURATION);
        }

        return () => clearInterval(interval);
    }, [isCountdown, countdownValue]);

    const handleStartClick = () => {
        if (!isActive && timeLeft === SPRINT_DURATION) {
            setShowCheckIn(true);
        } else {
            setIsActive(!isActive);
        }
    };

    const handleSprintStart = (task: string) => {
        setCurrentTask(task);
        setShowCheckIn(false);
        setAffirmation(AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]);
        setIsCountdown(true);
    };

    const handleSprintComplete = (success: boolean) => {
        setShowCheckOut(false);
        if (success) {
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 5000);
        }
        resetTimer();
    };

    const resetTimer = () => {
        setIsActive(false);
        setIsCountdown(false);
        setTimeLeft(SPRINT_DURATION);
        setCurrentTask("");
        setAffirmation("");
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs
            .toString()
            .padStart(2, "0")}`;
    };

    const progress = ((SPRINT_DURATION - timeLeft) / SPRINT_DURATION) * 100;

    return (
        <div className="flex flex-col items-center justify-center space-y-8 w-full max-w-md mx-auto">
            <ConfettiWrapper active={showConfetti} />

            <CheckInModal
                open={showCheckIn}
                onOpenChange={setShowCheckIn}
                onStart={handleSprintStart}
            />

            <CheckOutModal
                open={showCheckOut}
                onOpenChange={setShowCheckOut}
                onComplete={handleSprintComplete}
            />

            <div className="relative flex items-center justify-center">
                {/* Countdown Overlay */}
                <AnimatePresence>
                    {isCountdown && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.5 }}
                            key={countdownValue}
                            className="absolute inset-0 z-10 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-full"
                        >
                            <span className="text-8xl font-bold text-primary">
                                {countdownValue}
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        duration: 0.8
                    }}
                    className="relative flex items-center justify-center"
                >
                    <svg className="h-64 w-64 -rotate-90 transform">
                        <circle
                            className="text-muted"
                            strokeWidth="8"
                            stroke="currentColor"
                            fill="transparent"
                            r="120"
                            cx="128"
                            cy="128"
                        />
                        <circle
                            className="text-primary transition-all duration-1000 ease-linear"
                            strokeWidth="8"
                            strokeDasharray={2 * Math.PI * 120}
                            strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="transparent"
                            r="120"
                            cx="128"
                            cy="128"
                        />
                    </svg>
                    <div className="absolute flex flex-col items-center text-center">
                        <div className="text-6xl font-bold tabular-nums tracking-tighter">
                            {formatTime(timeLeft)}
                        </div>
                        {currentTask && !isCountdown && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-sm text-muted-foreground mt-2 max-w-[180px] truncate"
                            >
                                {currentTask}
                            </motion.p>
                        )}
                    </div>
                </motion.div>
            </div>

            {affirmation && isActive && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center p-4 bg-primary/5 rounded-lg border border-primary/10"
                >
                    <p className="text-sm font-medium text-primary italic">
                        "{affirmation}"
                    </p>
                </motion.div>
            )}

            <div className="flex items-center gap-4">
                <Button
                    size="lg"
                    className="h-14 w-14 rounded-full hover:scale-110 transition-transform"
                    onClick={handleStartClick}
                    disabled={isCountdown}
                >
                    {isActive ? (
                        <Pause className="h-6 w-6" />
                    ) : (
                        <Play className="h-6 w-6 ml-1" />
                    )}
                </Button>
                <Button
                    variant="outline"
                    size="lg"
                    className="h-14 w-14 rounded-full hover:scale-110 transition-transform"
                    onClick={resetTimer}
                    disabled={isCountdown}
                >
                    <RotateCcw className="h-6 w-6" />
                </Button>
            </div>
        </div>
    );
}
