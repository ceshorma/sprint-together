"use client";

import { motion, type Variants } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Timer, Trophy, Users, Zap, TrendingUp } from "lucide-react";

const container: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

const item: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
};

const iconHover: Variants = {
    rest: { rotate: 0, scale: 1 },
    hover: { rotate: 10, scale: 1.1 },
};

export function StatsCards() {
    return (
        <motion.div 
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
            variants={container}
            initial="hidden"
            animate="show"
        >
            <motion.div variants={item}>
                <Card className="relative overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/20">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full transition-all duration-300 group-hover:w-24 group-hover:h-24" />
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Team Sprints</CardTitle>
                        <motion.div
                            variants={iconHover}
                            initial="rest"
                            whileHover="hover"
                        >
                            <Timer className="h-4 w-4 text-primary transition-colors" />
                        </motion.div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            <AnimatedCounter value={28} />
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            <span className="text-green-600 font-medium">+12%</span> from last week
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Sessions your team completed together
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
            
            <motion.div variants={item}>
                <Card className="relative overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-yellow-500/20">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-yellow-500/10 to-transparent rounded-bl-full transition-all duration-300 group-hover:w-24 group-hover:h-24" />
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Focus Time</CardTitle>
                        <motion.div
                            variants={iconHover}
                            initial="rest"
                            whileHover="hover"
                        >
                            <Zap className="h-4 w-4 text-yellow-500" />
                        </motion.div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            <AnimatedCounter value={42} suffix="h " />
                            <AnimatedCounter value={15} suffix="m" />
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            <span className="text-green-600 font-medium">+4%</span> from last week
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Total time spent in sprints
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
            
            <motion.div variants={item}>
                <Card className="relative overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-green-500/20">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-green-500/10 to-transparent rounded-bl-full transition-all duration-300 group-hover:w-24 group-hover:h-24" />
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Now</CardTitle>
                        <motion.div
                            variants={iconHover}
                            initial="rest"
                            whileHover="hover"
                        >
                            <Users className="h-4 w-4 text-green-500" />
                        </motion.div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold">
                                <AnimatedCounter value={3} />
                            </span>
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            of 12 team members
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Teammates sprinting right now
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
            
            <motion.div variants={item}>
                <Card className="relative overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-purple-500/20">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-bl-full transition-all duration-300 group-hover:w-24 group-hover:h-24" />
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                        <motion.div
                            variants={iconHover}
                            initial="rest"
                            whileHover="hover"
                        >
                            <Trophy className="h-4 w-4 text-purple-500" />
                        </motion.div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            <AnimatedCounter value={87} suffix="%" />
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            <span className="text-green-600 font-medium">+5%</span> from last week
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Tasks marked as completed
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
