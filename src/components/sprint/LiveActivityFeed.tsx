"use client";

import { motion } from "framer-motion";
import { Activity, CheckCircle2, PlayCircle, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ActivityEvent {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    action: "started" | "completed" | "joined" | "milestone";
    task?: string;
    timestamp: Date;
}

// Demo activity data
const demoActivities: ActivityEvent[] = [
    {
        id: "1",
        userId: "sarah",
        userName: "Sarah",
        userAvatar: "https://i.pravatar.cc/150?u=sarah",
        action: "completed",
        task: "Authentication flow",
        timestamp: new Date(Date.now() - 1000 * 60 * 2),
    },
    {
        id: "2",
        userId: "marcus",
        userName: "Marcus",
        userAvatar: "https://i.pravatar.cc/150?u=marcus",
        action: "started",
        task: "Onboarding screens",
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
        id: "3",
        userId: "emma",
        userName: "Emma",
        userAvatar: "https://i.pravatar.cc/150?u=emma",
        action: "joined",
        timestamp: new Date(Date.now() - 1000 * 60 * 8),
    },
];

const getActionDisplay = (action: ActivityEvent["action"]) => {
    switch (action) {
        case "completed":
            return { icon: CheckCircle2, text: "completed", color: "text-green-600", bg: "bg-green-500/10" };
        case "started":
            return { icon: PlayCircle, text: "started working on", color: "text-blue-600", bg: "bg-blue-500/10" };
        case "joined":
            return { icon: Activity, text: "joined the sprint", color: "text-purple-600", bg: "bg-purple-500/10" };
        case "milestone":
            return { icon: Clock, text: "reached a milestone", color: "text-orange-600", bg: "bg-orange-500/10" };
    }
};

const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
};

export function LiveActivityFeed() {
    return (
        <div className="relative overflow-hidden rounded-lg border bg-gradient-to-r from-primary/5 via-primary/3 to-transparent">
            <div className="flex items-center gap-2 px-4 py-2 border-b bg-background/50 backdrop-blur-sm">
                <Activity className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium text-primary">Live Activity</span>
                <span className="ml-auto text-xs text-muted-foreground">Last 10 minutes</span>
            </div>
            
            <div className="overflow-x-auto">
                <div className="flex gap-3 px-4 py-3 min-w-max">
                    {demoActivities.map((activity, index) => {
                        const display = getActionDisplay(activity.action);
                        const Icon = display.icon;
                        
                        return (
                            <motion.div
                                key={activity.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/80 border min-w-fit"
                            >
                                <Avatar className="h-6 w-6 ring-2 ring-background">
                                    <AvatarImage src={activity.userAvatar} />
                                    <AvatarFallback>{activity.userName[0]}</AvatarFallback>
                                </Avatar>
                                
                                <div className="flex items-center gap-1.5 text-xs">
                                    <span className="font-medium">{activity.userName}</span>
                                    <span className={`flex items-center gap-1 ${display.color}`}>
                                        <Icon className="h-3 w-3" />
                                        {display.text}
                                    </span>
                                    {activity.task && (
                                        <span className="text-muted-foreground italic truncate max-w-[120px]">
                                            "{activity.task}"
                                        </span>
                                    )}
                                    <span className="text-muted-foreground">•</span>
                                    <span className="text-muted-foreground">{formatTimeAgo(activity.timestamp)}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
            
            {/* Fade effect on edges */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>
    );
}
