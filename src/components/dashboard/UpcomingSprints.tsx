import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Code, PenTool } from "lucide-react";

export function UpcomingSprints() {
    const sprints = [
        {
            title: "Q3 Planning Session",
            time: "Tomorrow at 10:00 AM",
            icon: Calendar,
        },
        {
            title: "UI/UX Design Review",
            time: "Tomorrow at 2:00 PM",
            icon: PenTool,
        },
        {
            title: "Frontend Dev Sync",
            time: "Friday at 11:00 AM",
            icon: Code,
        },
    ];

    return (
        <Card className="col-span-2">
            <CardHeader>
                <CardTitle>Upcoming Sprints</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {sprints.map((sprint, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 rounded-md border p-4 hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <sprint.icon className="size-6" />
                            </div>
                            <div className="flex flex-1 flex-col justify-center">
                                <p className="font-medium">{sprint.title}</p>
                                <p className="text-sm text-muted-foreground">{sprint.time}</p>
                            </div>
                            <Button variant="secondary" size="sm">
                                Join
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
