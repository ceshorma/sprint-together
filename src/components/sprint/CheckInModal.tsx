"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users, Target, Clock, Sparkles, Rocket } from "lucide-react";

interface CheckInModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onStart: (task: string) => void;
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
};

const pulseVariants: Variants = {
    initial: { scale: 1 },
    pulse: {
        scale: [1, 1.05, 1],
        transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
        },
    },
};

export function CheckInModal({ open, onOpenChange, onStart }: CheckInModalProps) {
    const [task, setTask] = useState("");
    const [isHovering, setIsHovering] = useState(false);

    const handleStart = () => {
        if (task.trim()) {
            // Feedback háptico al iniciar
            if (navigator.vibrate) {
                navigator.vibrate([50, 30, 100]);
            }
            onStart(task);
            setTask("");
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[480px] overflow-hidden">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <DialogHeader>
                        <motion.div variants={itemVariants}>
                            <DialogTitle className="flex items-center gap-2">
                                <motion.div
                                    initial={{ rotate: 0 }}
                                    animate={{ rotate: [0, -10, 10, -10, 0] }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                >
                                    <Target className="h-5 w-5 text-primary" />
                                </motion.div>
                                What will you accomplish?
                            </DialogTitle>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <DialogDescription>
                                Your teammates will see your commitment. This creates accountability.
                            </DialogDescription>
                        </motion.div>
                    </DialogHeader>
                    
                    {/* Context about who's working */}
                    <motion.div 
                        variants={itemVariants}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 mt-4"
                    >
                        <motion.div
                            animate={{ 
                                scale: [1, 1.1, 1],
                                opacity: [0.7, 1, 0.7],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </motion.div>
                        <p className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">3 teammates</span> are currently focused. Join them!
                        </p>
                        <motion.div
                            className="ml-auto"
                            animate={{ rotate: [0, 15, -15, 0] }}
                            transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                        >
                            <Sparkles className="h-4 w-4 text-yellow-500" />
                        </motion.div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="task">I will work on...</Label>
                            <div className="relative">
                                <Input
                                    id="task"
                                    placeholder="e.g., Finish the API integration"
                                    value={task}
                                    onChange={(e) => setTask(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleStart()}
                                    autoFocus
                                    className="text-base pr-10"
                                />
                                <AnimatePresence>
                                    {task.length > 5 && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0 }}
                                            className="absolute right-3 top-1/2 -translate-y-1/2"
                                        >
                                            <motion.div
                                                animate={{ rotate: [0, 10, -10, 0] }}
                                                transition={{ duration: 0.5 }}
                                            >
                                                ✨
                                            </motion.div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                            <motion.p 
                                className="text-xs text-muted-foreground"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                💡 Be specific. "Review 3 PRs" is better than "Do some work"
                            </motion.p>
                        </div>
                    </motion.div>

                    <motion.div 
                        variants={itemVariants}
                        className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            <Clock className="h-4 w-4 text-primary" />
                        </motion.div>
                        <p className="text-sm">
                            <span className="font-medium">25 minutes</span> of focused work ahead
                        </p>
                    </motion.div>

                    <DialogFooter className="mt-4">
                        <motion.div 
                            variants={itemVariants}
                            className="w-full"
                            onHoverStart={() => setIsHovering(true)}
                            onHoverEnd={() => setIsHovering(false)}
                        >
                            <motion.div
                                variants={pulseVariants}
                                initial="initial"
                                animate={task.trim() && !isHovering ? "pulse" : "initial"}
                            >
                                <Button 
                                    onClick={handleStart} 
                                    disabled={!task.trim()} 
                                    size="lg" 
                                    className="w-full gap-2 group"
                                >
                                    <motion.span
                                        animate={isHovering && task.trim() ? { x: [0, 5, 0] } : {}}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Rocket className="h-4 w-4 transition-transform group-hover:rotate-12" />
                                    </motion.span>
                                    Start Sprint
                                </Button>
                            </motion.div>
                        </motion.div>
                    </DialogFooter>
                </motion.div>
            </DialogContent>
        </Dialog>
    );
}
