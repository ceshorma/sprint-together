"use client";

import { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export type UserStatus = "focused" | "available" | "brb" | "struggling";

interface StatusOption {
    value: UserStatus;
    label: string;
    emoji: string;
    color: string;
    bgColor: string;
}

const statusOptions: StatusOption[] = [
    {
        value: "focused",
        label: "Heads down",
        emoji: "🎧",
        color: "text-green-600",
        bgColor: "bg-green-500/10",
    },
    {
        value: "available",
        label: "Available",
        emoji: "💬",
        color: "text-blue-600",
        bgColor: "bg-blue-500/10",
    },
    {
        value: "brb",
        label: "Be right back",
        emoji: "☕",
        color: "text-yellow-600",
        bgColor: "bg-yellow-500/10",
    },
    {
        value: "struggling",
        label: "Need help",
        emoji: "🤔",
        color: "text-orange-600",
        bgColor: "bg-orange-500/10",
    },
];

interface StatusSelectorProps {
    currentStatus?: UserStatus;
    onStatusChange?: (status: UserStatus) => void;
    compact?: boolean;
}

export function StatusSelector({ 
    currentStatus = "focused", 
    onStatusChange,
    compact = false 
}: StatusSelectorProps) {
    const [status, setStatus] = useState<UserStatus>(currentStatus);

    const currentOption = statusOptions.find((opt) => opt.value === status) || statusOptions[0];

    const handleStatusChange = (newStatus: UserStatus) => {
        setStatus(newStatus);
        onStatusChange?.(newStatus);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size={compact ? "sm" : "default"}
                    className={`gap-1.5 ${currentOption.bgColor} ${currentOption.color} hover:${currentOption.bgColor}`}
                >
                    <span>{currentOption.emoji}</span>
                    {!compact && <span className="text-xs font-medium">{currentOption.label}</span>}
                    <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                {statusOptions.map((option) => (
                    <DropdownMenuItem
                        key={option.value}
                        onClick={() => handleStatusChange(option.value)}
                        className={`gap-2 cursor-pointer ${status === option.value ? option.bgColor : ""}`}
                    >
                        <span>{option.emoji}</span>
                        <span className={status === option.value ? option.color : ""}>
                            {option.label}
                        </span>
                        {status === option.value && (
                            <span className="ml-auto text-xs">✓</span>
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

// Helper to get status display info
export function getStatusDisplay(status: UserStatus): StatusOption {
    return statusOptions.find((opt) => opt.value === status) || statusOptions[0];
}
