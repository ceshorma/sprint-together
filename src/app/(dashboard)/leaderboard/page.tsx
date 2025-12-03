import { RankingTable } from "@/components/leaderboard/RankingTable";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MotionWrapper, MotionItem } from "@/components/ui/motion-wrapper";
import { Trophy, TrendingUp, Target, ShieldCheck } from "lucide-react";

export default function LeaderboardPage() {
    return (
        <MotionWrapper className="flex flex-col gap-6">
            <MotionItem>
                <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
                    <div className="px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-600 text-xs font-medium">
                        Resets Monday
                    </div>
                </div>
                <p className="text-muted-foreground">
                    Friendly competition keeps everyone motivated. <span className="text-foreground font-medium">No surveillance, just healthy rivalry.</span>
                </p>
            </MotionItem>

            {/* Value proposition banner */}
            <MotionItem>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-emerald-500/5 border border-green-500/20">
                        <div className="p-2 rounded-full bg-green-500/20">
                            <TrendingUp className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">Motivation, not pressure</p>
                            <p className="text-xs text-muted-foreground">See progress, celebrate wins</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-indigo-500/5 border border-blue-500/20">
                        <div className="p-2 rounded-full bg-blue-500/20">
                            <Target className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">Fresh starts every week</p>
                            <p className="text-xs text-muted-foreground">Everyone can climb the ranks</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-purple-500/10 to-violet-500/5 border border-purple-500/20">
                        <div className="p-2 rounded-full bg-purple-500/20">
                            <ShieldCheck className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">Based on participation</p>
                            <p className="text-xs text-muted-foreground">Not hours tracked or keystrokes</p>
                        </div>
                    </div>
                </div>
            </MotionItem>

            <div className="grid gap-6 lg:grid-cols-3">
                <MotionItem className="lg:col-span-2">
                    <RankingTable />
                </MotionItem>
                <MotionItem className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Trophy className="h-5 w-5 text-yellow-500" />
                                How Points Work
                            </CardTitle>
                            <CardDescription>
                                Earn points through participation, not surveillance
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                <li className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                                    <span className="text-sm">Join a sprint</span>
                                    <span className="font-bold text-primary">+10 pts</span>
                                </li>
                                <li className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                                    <span className="text-sm">Complete your task</span>
                                    <span className="font-bold text-primary">+20 pts</span>
                                </li>
                                <li className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                                    <span className="text-sm">3-day streak</span>
                                    <span className="font-bold text-primary">+50 pts</span>
                                </li>
                            </ul>
                            <p className="text-xs text-muted-foreground mt-4 text-center">
                                Points measure <span className="font-medium">commitment</span>, not hours
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
                        <CardHeader>
                            <CardTitle className="text-primary flex items-center gap-2">
                                🎯 Weekly Challenge
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-medium">Complete 5 sprints this week</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Earn a bonus <span className="text-primary font-medium">100 points</span> badge
                            </p>
                            <div className="mt-4 h-3 w-full rounded-full bg-primary/20 overflow-hidden">
                                <div
                                    className="h-3 rounded-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-500"
                                    style={{ width: "60%" }}
                                />
                            </div>
                            <div className="flex items-center justify-between mt-2">
                                <p className="text-sm font-medium">3/5 completed</p>
                                <p className="text-xs text-muted-foreground">2 more to go!</p>
                            </div>
                        </CardContent>
                    </Card>
                </MotionItem>
            </div>
        </MotionWrapper>
    );
}
