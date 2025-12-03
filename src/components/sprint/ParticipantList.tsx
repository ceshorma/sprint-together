"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Wifi } from "lucide-react";
import { StatusSelector, getStatusDisplay, type UserStatus } from "./StatusSelector";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
};

export function ParticipantList() {
    const participants = [
        {
            name: "Sarah Chen",
            task: "Implementing authentication flow",
            status: "focused" as UserStatus,
            avatar: "https://i.pravatar.cc/150?u=sarah",
            timeInSprint: "18:42",
            isYou: false,
        },
        {
            name: "Marcus Johnson",
            task: "Designing onboarding screens",
            status: "available" as UserStatus,
            avatar: "https://i.pravatar.cc/150?u=marcus",
            timeInSprint: "12:15",
            isYou: false,
        },
        {
            name: "Emma Wilson",
            task: "Writing API documentation",
            status: "brb" as UserStatus,
            avatar: "https://i.pravatar.cc/150?u=emma",
            timeInSprint: "24:30",
            isYou: false,
        },
        {
            name: "You",
            task: "Working on sprint features",
            status: "focused" as UserStatus,
            avatar: "https://github.com/shadcn.png",
            timeInSprint: "05:30",
            isYou: true,
        },
    ];

    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Your Team
                        </CardTitle>
                        <CardDescription className="mt-1">
                            Working alongside you right now
                        </CardDescription>
                    </div>
                    <Badge variant="secondary" className="gap-1">
                        <Wifi className="h-3 w-3" />
                        {participants.length} Live
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto">
                {/* Your Status Selector */}
                <div className="mb-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Your status:</span>
                        <StatusSelector currentStatus="focused" />
                    </div>
                </div>

                <motion.div
                    className="space-y-3"
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {participants.map((participant, index) => {
                        const statusDisplay = getStatusDisplay(participant.status);
                        return (
                            <motion.div
                                key={index}
                                variants={item}
                                className={`flex items-center gap-3 p-3 rounded-lg transition-all hover:scale-[1.02] ${
                                    participant.isYou 
                                        ? "bg-primary/5 border border-primary/20" 
                                        : "bg-muted/50 hover:bg-muted cursor-pointer"
                                }`}
                            >
                                <div className="relative">
                                    <Avatar className="h-12 w-12 ring-2 ring-background">
                                        <AvatarImage src={participant.avatar} />
                                        <AvatarFallback>{participant.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <span
                                        className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-background flex items-center justify-center text-xs ${
                                            participant.status === "focused"
                                                ? "bg-green-500"
                                                : participant.status === "available"
                                                ? "bg-blue-500"
                                                : participant.status === "brb"
                                                ? "bg-yellow-500"
                                                : "bg-orange-500"
                                        }`}
                                    >
                                        {participant.status === "focused" && (
                                            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />
                                        )}
                                        <span className="relative z-10">{statusDisplay.emoji}</span>
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium leading-none">
                                                {participant.name}
                                                {participant.isYou && (
                                                    <span className="ml-1 text-xs text-primary">(you)</span>
                                                )}
                                            </p>
                                        </div>
                                        <span className="text-base font-mono font-semibold tabular-nums text-foreground">
                                            {participant.timeInSprint}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate" title={participant.task}>
                                        {participant.task}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Social proof message */}
                <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <p className="text-xs text-center text-muted-foreground">
                        <span className="text-primary font-medium">Body doubling effect:</span> Working with others increases focus by up to 200%
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
