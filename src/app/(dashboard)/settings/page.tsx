"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MotionWrapper, MotionItem } from "@/components/ui/motion-wrapper";
import { Camera } from "lucide-react";

export default function SettingsPage() {
    return (
        <MotionWrapper className="flex flex-col gap-6">
            <MotionItem>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your account and preferences.
                </p>
            </MotionItem>

            <MotionItem className="grid gap-6 max-w-2xl">
                <Card>
                    <CardHeader>
                        <CardTitle>Profile</CardTitle>
                        <CardDescription>
                            Update your personal information.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="relative">
                                <Avatar className="h-24 w-24">
                                    <AvatarImage src="https://github.com/shadcn.png" />
                                    <AvatarFallback>JD</AvatarFallback>
                                </Avatar>
                                <Button
                                    size="icon"
                                    variant="secondary"
                                    className="absolute bottom-0 right-0 rounded-full h-8 w-8 shadow-sm"
                                >
                                    <Camera className="h-4 w-4" />
                                    <span className="sr-only">Change avatar</span>
                                </Button>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-medium">Profile Picture</h3>
                                <p className="text-sm text-muted-foreground">
                                    JPG, GIF or PNG. Max size of 800K.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Display Name</Label>
                                <Input id="name" defaultValue="John Doe" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" defaultValue="john@example.com" disabled />
                            </div>
                        </div>

                        <Button>Save Changes</Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Preferences</CardTitle>
                        <CardDescription>
                            Customize your workspace experience.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label className="text-base">Email Notifications</Label>
                                <p className="text-sm text-muted-foreground">
                                    Receive emails about your team activity.
                                </p>
                            </div>
                            {/* Switch component would go here, using a simple checkbox for now */}
                            <input type="checkbox" className="toggle" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label className="text-base">Sound Effects</Label>
                                <p className="text-sm text-muted-foreground">
                                    Play sounds when timer ends.
                                </p>
                            </div>
                            <input type="checkbox" className="toggle" defaultChecked />
                        </div>
                    </CardContent>
                </Card>
            </MotionItem>
        </MotionWrapper>
    );
}
