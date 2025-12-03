import { StatsCards } from "@/components/dashboard/StatsCards";
import { TeamActivity } from "@/components/dashboard/TeamActivity";
import { UpcomingSprints } from "@/components/dashboard/UpcomingSprints";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { DateRangePicker } from "@/components/dashboard/DateRangePicker";
import { Button } from "@/components/ui/button";
import { MotionWrapper, MotionItem } from "@/components/ui/motion-wrapper";
import { WelcomeModal } from "@/components/onboarding/WelcomeModal";

export default function DashboardPage() {
    return (
        <>
            <WelcomeModal />
            <MotionWrapper className="flex flex-col gap-6">
                {/* Value Proposition Banner */}
                <MotionItem>
                    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 p-4">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                <div className="h-8 w-8 rounded-full bg-green-500 ring-2 ring-background" />
                                <div className="h-8 w-8 rounded-full bg-green-500 ring-2 ring-background" />
                                <div className="h-8 w-8 rounded-full bg-yellow-500 ring-2 ring-background" />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-sm font-medium">3 teammates are sprinting right now</span>
                            </div>
                        </div>
                    </div>
                </MotionItem>

                <MotionItem className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Your Team is Waiting 🚀</h1>
                        <p className="text-muted-foreground">
                            Join your teammates in a focused work session. <span className="text-foreground font-medium">No surveillance, just accountability.</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <DateRangePicker />
                        <Button className="gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                            </span>
                            Join Live Sprint
                        </Button>
                        <Button variant="outline">Start New Sprint</Button>
                    </div>
                </MotionItem>

                <MotionItem>
                    <StatsCards />
                </MotionItem>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                    <MotionItem className="col-span-1 lg:col-span-4">
                        <ActivityChart />
                    </MotionItem>
                    <MotionItem className="col-span-1 lg:col-span-3">
                        <TeamActivity />
                    </MotionItem>
                </div>

                <MotionItem>
                    <UpcomingSprints />
                </MotionItem>
            </MotionWrapper>
        </>
    );
}
