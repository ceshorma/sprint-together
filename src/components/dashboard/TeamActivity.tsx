import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function TeamActivity() {
    const activities = [
        {
            user: "Sarah",
            action: "completed a 2-hour sprint",
            time: "15m ago",
            avatar: "https://github.com/shadcn.png",
        },
        {
            user: "Mike",
            action: "set a new record for focus time!",
            time: "1h ago",
            avatar: "https://github.com/shadcn.png",
        },
        {
            user: "Emily",
            action: 'joined the "Q3 Planning" sprint',
            time: "3h ago",
            avatar: "https://github.com/shadcn.png",
        },
        {
            user: "David",
            action: "completed a 45-minute sprint",
            time: "5h ago",
            avatar: "https://github.com/shadcn.png",
        },
    ];

    return (
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle>Recent Team Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-8">
                    {activities.map((activity, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={activity.avatar} alt={activity.user} />
                                <AvatarFallback>{activity.user[0]}</AvatarFallback>
                            </Avatar>
                            <div className="space-y-1">
                                <p className="text-sm">
                                    <span className="font-semibold">{activity.user}</span>{" "}
                                    {activity.action}
                                </p>
                                <p className="text-xs text-muted-foreground">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
