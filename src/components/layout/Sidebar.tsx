"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    LayoutDashboard,
    Timer,
    Trophy,
    Users,
    Settings,
    LogOut,
    Zap,
} from "lucide-react";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> { }

const navItemVariants: Variants = {
    initial: { x: 0 },
    hover: { x: 4 },
    tap: { scale: 0.98 },
};

const iconVariants: Variants = {
    initial: { rotate: 0, scale: 1 },
    hover: { rotate: 5, scale: 1.1 },
};

const activeIndicatorVariants: Variants = {
    initial: { scaleY: 0, opacity: 0 },
    animate: { 
        scaleY: 1, 
        opacity: 1,
        transition: { type: "spring", stiffness: 500, damping: 30 }
    },
    exit: { scaleY: 0, opacity: 0 },
};

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname();

    const routes = [
        {
            label: "Dashboard",
            icon: LayoutDashboard,
            href: "/dashboard",
            active: pathname === "/dashboard",
        },
        {
            label: "Sprint Room",
            icon: Timer,
            href: "/sprint",
            active: pathname === "/sprint",
            badge: "3 live",
        },
        {
            label: "Leaderboard",
            icon: Trophy,
            href: "/leaderboard",
            active: pathname === "/leaderboard",
        },
        {
            label: "Team",
            icon: Users,
            href: "/team",
            active: pathname === "/team",
        },
        {
            label: "Settings",
            icon: Settings,
            href: "/settings",
            active: pathname === "/settings",
        },
    ];

    return (
        <div className={cn("pb-12 min-h-screen border-r bg-card", className)}>
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    {/* Logo and tagline */}
                    <motion.div 
                        className="px-4 mb-6"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    >
                        <div className="flex items-center gap-2">
                            <motion.div 
                                className="size-9 rounded-lg bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center shadow-lg"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <Zap className="size-5" />
                            </motion.div>
                            <div>
                                <h2 className="text-lg font-bold tracking-tight">SprintTogether</h2>
                                <p className="text-[10px] text-muted-foreground leading-tight">Team accountability, not surveillance</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Quick stats */}
                    <motion.div 
                        className="mb-6 mx-4 p-3 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-xs font-medium text-green-600">Team Active</span>
                        </div>
                        <p className="text-xs text-muted-foreground">3 teammates sprinting now</p>
                    </motion.div>

                    <div className="space-y-1">
                        {routes.map((route, index) => (
                            <motion.div
                                key={route.href}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + index * 0.05, type: "spring", stiffness: 300 }}
                                className="relative"
                            >
                                {/* Indicador activo */}
                                <AnimatePresence>
                                    {route.active && (
                                        <motion.div
                                            variants={activeIndicatorVariants}
                                            initial="initial"
                                            animate="animate"
                                            exit="exit"
                                            className="absolute left-0 top-1 bottom-1 w-1 bg-primary rounded-full"
                                            style={{ originY: 0.5 }}
                                        />
                                    )}
                                </AnimatePresence>
                                
                                <motion.div
                                    variants={navItemVariants}
                                    initial="initial"
                                    whileHover="hover"
                                    whileTap="tap"
                                >
                                    <Button
                                        variant={route.active ? "secondary" : "ghost"}
                                        className={cn(
                                            "w-full justify-start gap-2 transition-all duration-200",
                                            route.active && "bg-primary/10 text-primary hover:bg-primary/20 font-medium"
                                        )}
                                        asChild
                                    >
                                        <Link href={route.href}>
                                            <motion.span
                                                variants={iconVariants}
                                                className="inline-flex"
                                            >
                                                <route.icon className="size-4" />
                                            </motion.span>
                                            {route.label}
                                            {route.badge && (
                                                <motion.span 
                                                    className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-green-500/20 text-green-600 font-medium"
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ type: "spring", delay: 0.3 + index * 0.05 }}
                                                >
                                                    {route.badge}
                                                </motion.span>
                                            )}
                                        </Link>
                                    </Button>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
            <motion.div 
                className="absolute bottom-4 px-7 w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive transition-colors">
                        <LogOut className="size-4" />
                        Logout
                    </Button>
                </motion.div>
            </motion.div>
        </div>
    );
}
