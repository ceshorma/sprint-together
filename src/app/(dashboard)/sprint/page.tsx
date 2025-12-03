import { ParticipantList } from "@/components/sprint/ParticipantList";
import { Timer } from "@/components/sprint/Timer";
import { SprintChat } from "@/components/sprint/SprintChat";
import { NowPlaying } from "@/components/sprint/NowPlaying";
import { LiveActivityFeed } from "@/components/sprint/LiveActivityFeed";
import { Card, CardContent } from "@/components/ui/card";
import { MotionWrapper, MotionItem } from "@/components/ui/motion-wrapper";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info } from "lucide-react";

export default function SprintPage() {
    return (
        <MotionWrapper className="flex flex-col h-[calc(100vh-8rem)] gap-6">
            <MotionItem className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-3xl font-bold tracking-tight">Sprint Room</h1>
                        <Badge variant="secondary" className="gap-1 bg-green-500/10 text-green-600 border-green-500/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            Live Session
                        </Badge>
                    </div>
                    <p className="text-muted-foreground">
                        <span className="text-foreground font-medium">3 teammates</span> sprinting with you right now
                    </p>
                </div>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground cursor-help">
                                <Info className="h-4 w-4" />
                                <span className="hidden md:inline">Session info</span>
                            </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                            <div className="space-y-1 text-xs">
                                <p><span className="font-medium">Duration:</span> 25 minutes</p>
                                <p><span className="font-medium">Participants:</span> 4 active</p>
                                <p><span className="font-medium">Completion rate:</span> 87% this week</p>
                            </div>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </MotionItem>

            {/* Live Activity Feed - replaces static banner */}
            <MotionItem>
                <LiveActivityFeed />
            </MotionItem>

            <div className="grid h-full gap-4 lg:grid-cols-[45%_55%]">
                {/* Left Column: Timer + Music */}
                <MotionItem className="flex flex-col gap-4">
                    <Card className="flex items-center justify-center">
                        <CardContent className="p-8 w-full">
                            <Timer />
                        </CardContent>
                    </Card>
                    <NowPlaying />
                </MotionItem>

                {/* Right Column: Team + Chat */}
                <MotionItem className="flex flex-col gap-4 h-full">
                    <div className="flex-1 min-h-0">
                        <ParticipantList />
                    </div>
                    {/* Integrated Sprint Chat Panel */}
                    <SprintChat />
                </MotionItem>
            </div>
        </MotionWrapper>
    );
}
