"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Timer, Trophy, Shield, ArrowRight, X } from "lucide-react";

const features = [
    {
        icon: Users,
        title: "Work Together",
        description: "See your teammates working in real-time. The energy of an office, without the commute.",
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        icon: Timer,
        title: "Focused Sprints",
        description: "25-minute sessions with clear goals. Declare what you'll do, then do it.",
        color: "text-green-500",
        bg: "bg-green-500/10",
    },
    {
        icon: Trophy,
        title: "Friendly Competition",
        description: "Weekly leaderboards motivate through positive competition, not surveillance.",
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
    },
    {
        icon: Shield,
        title: "No Surveillance",
        description: "No screenshots. No keystroke tracking. Just accountability through presence.",
        color: "text-purple-500",
        bg: "bg-purple-500/10",
    },
];

export function WelcomeModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(0);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Check if user has already seen the welcome modal
        const hasSeenWelcome = localStorage.getItem("welcomeModal_seen");
        if (!hasSeenWelcome) {
            setIsOpen(true);
            localStorage.setItem("welcomeModal_seen", "true");
        }
    }, []);

    if (!mounted) return null;
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-lg"
                >
                    <Card className="border-2">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 p-1 rounded-full hover:bg-muted transition-colors"
                        >
                            <X className="h-4 w-4 text-muted-foreground" />
                        </button>

                        <CardContent className="p-6">
                            {step === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center space-y-6"
                                >
                                    <div className="space-y-2">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                            </span>
                                            Welcome to SprintTogether
                                        </div>
                                        <h2 className="text-2xl font-bold tracking-tight">
                                            Accountability for remote teams
                                        </h2>
                                        <p className="text-muted-foreground">
                                            The energy of working in an office, without the micromanagement.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        {features.map((feature, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className={`p-4 rounded-lg ${feature.bg} text-left`}
                                            >
                                                <feature.icon className={`h-5 w-5 ${feature.color} mb-2`} />
                                                <h3 className="font-medium text-sm">{feature.title}</h3>
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {feature.description}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <Button onClick={() => setStep(1)} className="w-full gap-2">
                                        See how it works
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center space-y-6"
                                >
                                    <h2 className="text-2xl font-bold tracking-tight">
                                        How SprintTogether Works
                                    </h2>

                                    <div className="space-y-4 text-left">
                                        <div className="flex gap-4 items-start">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                                                1
                                            </div>
                                            <div>
                                                <h3 className="font-medium">Join a Sprint Room</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Enter a live session with your team. You'll see who's working.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4 items-start">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                                                2
                                            </div>
                                            <div>
                                                <h3 className="font-medium">Declare Your Task</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Tell your team what you'll accomplish in this 25-minute sprint.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4 items-start">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                                                3
                                            </div>
                                            <div>
                                                <h3 className="font-medium">Focus & Complete</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Work alongside your team. When time's up, mark your progress. 🎉
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-lg bg-muted">
                                        <p className="text-sm">
                                            <span className="font-medium">💡 The result:</span> Managers see team momentum without surveillance. Team members stay motivated through presence, not pressure.
                                        </p>
                                    </div>

                                    <Button onClick={() => setIsOpen(false)} className="w-full">
                                        Start Exploring
                                    </Button>
                                </motion.div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
