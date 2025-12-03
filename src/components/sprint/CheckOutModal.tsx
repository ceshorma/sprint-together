"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, RefreshCw, XCircle, Trophy, Sparkles } from "lucide-react";

interface CheckOutModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onComplete: (success: boolean) => void;
}

const optionVariants: Variants = {
    hidden: { opacity: 0, x: -20, scale: 0.95 },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
    hover: {
        scale: 1.02,
        transition: { type: "spring", stiffness: 400 },
    },
    tap: {
        scale: 0.98,
    },
};

const trophyVariants: Variants = {
    initial: { scale: 0, rotate: -180 },
    animate: {
        scale: 1,
        rotate: 0,
        transition: {
            type: "spring",
            stiffness: 200,
            damping: 15,
        },
    },
};

const sparkleVariants: Variants = {
    initial: { opacity: 0, scale: 0 },
    animate: {
        opacity: [0, 1, 0],
        scale: [0, 1.2, 0],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 0.5,
        },
    },
};

export function CheckOutModal({ open, onOpenChange, onComplete }: CheckOutModalProps) {
    const handleOptionClick = (success: boolean, e: React.MouseEvent<HTMLButtonElement>) => {
        // Añadir feedback háptico si está disponible
        if (navigator.vibrate) {
            navigator.vibrate(success ? [50, 30, 50] : 50);
        }
        onComplete(success);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[480px] overflow-hidden">
                <DialogHeader className="text-center sm:text-center">
                    <motion.div
                        className="mx-auto mb-4 relative"
                        variants={trophyVariants}
                        initial="initial"
                        animate="animate"
                    >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5">
                            <Trophy className="h-8 w-8 text-primary" />
                        </div>
                        {/* Sparkles decorativos */}
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ 
                                    opacity: [0, 1, 0],
                                    scale: [0, 1.2, 0],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    delay: i * 0.3,
                                }}
                                className="absolute"
                                style={{
                                    top: i === 0 ? "-8px" : i === 1 ? "0" : "50%",
                                    right: i === 0 ? "0" : i === 1 ? "-12px" : "-8px",
                                }}
                            >
                                <Sparkles className="h-4 w-4 text-yellow-500" />
                            </motion.div>
                        ))}
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <DialogTitle className="text-2xl">Sprint Complete! 🎉</DialogTitle>
                        <DialogDescription className="text-base mt-2">
                            How did it go? Your answer helps track team progress.
                        </DialogDescription>
                    </motion.div>
                </DialogHeader>

                <div className="grid gap-3 py-4">
                    <AnimatePresence>
                        <motion.div
                            custom={0}
                            variants={optionVariants}
                            initial="hidden"
                            animate="visible"
                            whileHover="hover"
                            whileTap="tap"
                        >
                            <Button
                                variant="outline"
                                className="h-auto w-full p-4 justify-start gap-4 hover:bg-green-500/10 hover:border-green-500/50 transition-colors group"
                                onClick={(e) => handleOptionClick(true, e)}
                            >
                                <motion.div 
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/20"
                                    whileHover={{ rotate: [0, -10, 10, 0] }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                </motion.div>
                                <div className="text-left flex-1">
                                    <p className="font-medium">Completed my task ✅</p>
                                    <p className="text-sm text-muted-foreground">I finished what I set out to do</p>
                                </div>
                                <motion.span 
                                    className="text-sm font-bold text-green-600"
                                    initial={{ scale: 1 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    +20 pts
                                </motion.span>
                            </Button>
                        </motion.div>

                        <motion.div
                            custom={1}
                            variants={optionVariants}
                            initial="hidden"
                            animate="visible"
                            whileHover="hover"
                            whileTap="tap"
                        >
                            <Button
                                variant="outline"
                                className="h-auto w-full p-4 justify-start gap-4 hover:bg-yellow-500/10 hover:border-yellow-500/50 transition-colors group"
                                onClick={(e) => handleOptionClick(false, e)}
                            >
                                <motion.div 
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/20"
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <RefreshCw className="h-5 w-5 text-yellow-600" />
                                </motion.div>
                                <div className="text-left flex-1">
                                    <p className="font-medium">Made progress 🔄</p>
                                    <p className="text-sm text-muted-foreground">I advanced but didn't finish</p>
                                </div>
                                <motion.span 
                                    className="text-sm font-bold text-yellow-600"
                                    initial={{ scale: 1 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    +10 pts
                                </motion.span>
                            </Button>
                        </motion.div>

                        <motion.div
                            custom={2}
                            variants={optionVariants}
                            initial="hidden"
                            animate="visible"
                            whileHover="hover"
                            whileTap="tap"
                        >
                            <Button
                                variant="outline"
                                className="h-auto w-full p-4 justify-start gap-4 hover:bg-red-500/10 hover:border-red-500/50 transition-colors group"
                                onClick={(e) => handleOptionClick(false, e)}
                            >
                                <motion.div 
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20"
                                    whileHover={{ x: [-2, 2, -2, 2, 0] }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <XCircle className="h-5 w-5 text-red-600" />
                                </motion.div>
                                <div className="text-left flex-1">
                                    <p className="font-medium">Got blocked ❌</p>
                                    <p className="text-sm text-muted-foreground">Something prevented progress</p>
                                </div>
                                <span className="text-sm font-bold text-muted-foreground">+5 pts</span>
                            </Button>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <motion.div 
                    className="text-center text-xs text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    Honesty builds trust. Your team appreciates transparency.
                </motion.div>
            </DialogContent>
        </Dialog>
    );
}
