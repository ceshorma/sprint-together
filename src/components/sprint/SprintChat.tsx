"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Send, Smile, ChevronDown, ChevronUp } from "lucide-react";

interface ChatMessage {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    message: string;
    timestamp: Date;
}

// Dummy messages for demo
const dummyMessages: ChatMessage[] = [
    {
        id: "1",
        userId: "sarah",
        userName: "Sarah",
        userAvatar: "https://i.pravatar.cc/150?u=sarah",
        message: "Let's crush this sprint! 💪",
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
        id: "2",
        userId: "marcus",
        userName: "Marcus",
        userAvatar: "https://i.pravatar.cc/150?u=marcus",
        message: "Almost done with my task",
        timestamp: new Date(Date.now() - 1000 * 60 * 2),
    },
];

const quickReactions = ["👏", "🔥", "💪", "☕", "🎉", "👀"];

export function SprintChat() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>(dummyMessages);
    const [newMessage, setNewMessage] = useState("");
    const [showReactions, setShowReactions] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isExpanded) {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
            inputRef.current?.focus();
        }
    }, [isExpanded, messages]);

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;
        if (newMessage.length > 140) return;

        const message: ChatMessage = {
            id: Date.now().toString(),
            userId: "you",
            userName: "You",
            userAvatar: "https://github.com/shadcn.png",
            message: newMessage.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, message]);
        setNewMessage("");
    };

    const handleQuickReaction = (reaction: string) => {
        const message: ChatMessage = {
            id: Date.now().toString(),
            userId: "you",
            userName: "You",
            userAvatar: "https://github.com/shadcn.png",
            message: reaction,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, message]);
        setShowReactions(false);
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    const unreadCount = messages.filter((m) => m.userId !== "you").length;

    return (
        <Card className="overflow-hidden">
            {/* Collapsible Header */}
            <CardHeader
                className="pb-2 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-primary" />
                        <CardTitle className="text-sm">Sprint Chat</CardTitle>
                        {!isExpanded && unreadCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                                {unreadCount}
                            </span>
                        )}
                    </div>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                        {isExpanded ? (
                            <ChevronDown className="h-4 w-4" />
                        ) : (
                            <ChevronUp className="h-4 w-4" />
                        )}
                    </Button>
                </div>
                {!isExpanded && (
                    <p className="text-xs text-muted-foreground mt-1">
                        Quick messages with your team
                    </p>
                )}
            </CardHeader>

            {/* Expandable Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <CardContent className="pt-0 pb-3 px-3">
                            <div className="mb-2 p-2 rounded bg-muted/50 border-l-2 border-primary/50">
                                <p className="text-xs text-muted-foreground">
                                    💬 Messages are ephemeral and disappear when the sprint ends
                                </p>
                            </div>

                            {/* Messages */}
                            <div className="h-48 overflow-y-auto space-y-2 mb-3 pr-1">
                                {messages.length === 0 ? (
                                    <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                                        No messages yet. Say hi! 👋
                                    </div>
                                ) : (
                                    messages.map((msg) => (
                                        <motion.div
                                            key={msg.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`flex gap-2 ${msg.userId === "you" ? "flex-row-reverse" : ""}`}
                                        >
                                            <Avatar className="h-6 w-6 flex-shrink-0">
                                                <AvatarImage src={msg.userAvatar} />
                                                <AvatarFallback>{msg.userName[0]}</AvatarFallback>
                                            </Avatar>
                                            <div className={`flex flex-col ${msg.userId === "you" ? "items-end" : ""}`}>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-medium">{msg.userName}</span>
                                                    <span className="text-[10px] text-muted-foreground">
                                                        {formatTime(msg.timestamp)}
                                                    </span>
                                                </div>
                                                <div
                                                    className={`mt-0.5 px-3 py-1.5 rounded-2xl text-sm max-w-[200px] break-words ${
                                                        msg.userId === "you"
                                                            ? "bg-primary text-primary-foreground rounded-br-sm"
                                                            : "bg-muted rounded-bl-sm"
                                                    }`}
                                                >
                                                    {msg.message}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Quick Reactions */}
                            <AnimatePresence>
                                {showReactions && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="flex gap-1 mb-2 justify-center"
                                    >
                                        {quickReactions.map((reaction) => (
                                            <Button
                                                key={reaction}
                                                variant="ghost"
                                                size="sm"
                                                className="h-7 w-7 p-0 text-base hover:scale-125 transition-transform"
                                                onClick={() => handleQuickReaction(reaction)}
                                            >
                                                {reaction}
                                            </Button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Input */}
                            <div className="flex gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 flex-shrink-0"
                                    onClick={() => setShowReactions(!showReactions)}
                                >
                                    <Smile className="h-4 w-4" />
                                </Button>
                                <div className="relative flex-1">
                                    <Input
                                        ref={inputRef}
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value.slice(0, 140))}
                                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                                        placeholder="Quick message..."
                                        className="pr-10 h-8 text-sm"
                                    />
                                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">
                                        {newMessage.length}/140
                                    </span>
                                </div>
                                <Button
                                    size="icon"
                                    className="h-8 w-8 flex-shrink-0"
                                    onClick={handleSendMessage}
                                    disabled={!newMessage.trim()}
                                >
                                    <Send className="h-3 w-3" />
                                </Button>
                            </div>
                        </CardContent>
                    </motion.div>
                )}
            </AnimatePresence>
        </Card>
    );
}
