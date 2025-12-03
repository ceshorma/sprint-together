"use client";

import { motion, type Variants } from "framer-motion";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, TrendingUp, TrendingDown, Minus, Sparkles } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const container: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.2,
        },
    },
};

const rowVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    show: { 
        opacity: 1, 
        x: 0,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
};

const trophyVariants: Variants = {
    initial: { scale: 1, rotate: 0 },
    hover: { 
        scale: 1.2, 
        rotate: [0, -10, 10, -10, 0],
        transition: { duration: 0.5 },
    },
};

export function RankingTable() {
    const users = [
        {
            rank: 1,
            name: "Mike Johnson",
            points: 1250,
            sprints: 42,
            trend: "up",
            avatar: "https://github.com/shadcn.png",
        },
        {
            rank: 2,
            name: "Sarah Williams",
            points: 1180,
            sprints: 38,
            trend: "up",
            avatar: "https://github.com/shadcn.png",
        },
        {
            rank: 3,
            name: "John Doe",
            points: 950,
            sprints: 28,
            trend: "down",
            avatar: "https://github.com/shadcn.png",
        },
        {
            rank: 4,
            name: "Emily Davis",
            points: 820,
            sprints: 25,
            trend: "same",
            avatar: "https://github.com/shadcn.png",
        },
        {
            rank: 5,
            name: "David Brown",
            points: 750,
            sprints: 22,
            trend: "same",
            avatar: "https://github.com/shadcn.png",
        },
    ];

    const getTrophyColor = (rank: number) => {
        switch (rank) {
            case 1: return "text-yellow-500";
            case 2: return "text-gray-400";
            case 3: return "text-amber-600";
            default: return "text-transparent";
        }
    };

    const getRowHighlight = (rank: number) => {
        switch (rank) {
            case 1: return "bg-yellow-500/5 hover:bg-yellow-500/10";
            case 2: return "bg-gray-500/5 hover:bg-gray-500/10";
            case 3: return "bg-amber-500/5 hover:bg-amber-500/10";
            default: return "hover:bg-muted/50";
        }
    };

    return (
        <div className="rounded-xl border bg-card overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[100px]">Rank</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead className="text-right">Sprints</TableHead>
                        <TableHead className="text-right">Points</TableHead>
                        <TableHead className="w-[100px] text-right">Trend</TableHead>
                    </TableRow>
                </TableHeader>
                <motion.tbody
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {users.map((user) => (
                        <motion.tr
                            key={user.name}
                            variants={rowVariants}
                            className={`border-b transition-colors ${getRowHighlight(user.rank)} group cursor-pointer`}
                            whileHover={{ scale: 1.01 }}
                        >
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-2">
                                    {user.rank <= 3 ? (
                                        <motion.div
                                            variants={trophyVariants}
                                            initial="initial"
                                            whileHover="hover"
                                            className="relative"
                                        >
                                            <Trophy className={`h-5 w-5 ${getTrophyColor(user.rank)}`} />
                                            {user.rank === 1 && (
                                                <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-yellow-400 animate-pulse" />
                                            )}
                                        </motion.div>
                                    ) : (
                                        <span className="w-5" />
                                    )}
                                    <span className={`ml-1 ${user.rank <= 3 ? "font-bold" : ""}`}>#{user.rank}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        <Avatar className={`h-8 w-8 ${user.rank === 1 ? "ring-2 ring-yellow-500 ring-offset-2 ring-offset-background" : ""}`}>
                                            <AvatarImage src={user.avatar} />
                                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                                        </Avatar>
                                    </motion.div>
                                    <span className={`font-medium ${user.rank === 1 ? "text-yellow-600 dark:text-yellow-400" : ""}`}>
                                        {user.name}
                                        {user.rank === 1 && (
                                            <Badge variant="secondary" className="ml-2 text-[10px] py-0 bg-yellow-500/20 text-yellow-600">
                                                Leader
                                            </Badge>
                                        )}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right tabular-nums">
                                <AnimatedCounter value={user.sprints} />
                            </TableCell>
                            <TableCell className="text-right font-bold text-primary tabular-nums">
                                <AnimatedCounter value={user.points} separator="," />
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", delay: 0.5 + user.rank * 0.1 }}
                                    >
                                        {user.trend === "up" && (
                                            <div className="flex items-center gap-1 text-green-500">
                                                <TrendingUp className="h-4 w-4" />
                                                <span className="text-xs font-medium">+2</span>
                                            </div>
                                        )}
                                        {user.trend === "down" && (
                                            <div className="flex items-center gap-1 text-red-500">
                                                <TrendingDown className="h-4 w-4" />
                                                <span className="text-xs font-medium">-1</span>
                                            </div>
                                        )}
                                        {user.trend === "same" && (
                                            <Minus className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </motion.div>
                                </div>
                            </TableCell>
                        </motion.tr>
                    ))}
                </motion.tbody>
            </Table>
        </div>
    );
}
