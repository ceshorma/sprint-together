"use client";

import { motion, type Variants } from "framer-motion";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

const data = [
    { name: "Mon", total: 4 },
    { name: "Tue", total: 3 },
    { name: "Wed", total: 7 },
    { name: "Thu", total: 5 },
    { name: "Fri", total: 8 },
    { name: "Sat", total: 2 },
    { name: "Sun", total: 1 },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 24,
        },
    },
};

// Custom tooltip con diseño mejorado
const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-popover border rounded-lg shadow-lg p-3"
            >
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-2xl font-bold text-primary">
                    {payload[0].value} <span className="text-sm font-normal text-muted-foreground">sprints</span>
                </p>
            </motion.div>
        );
    }
    return null;
};

export function ActivityChart() {
    const maxValue = Math.max(...data.map(d => d.total));
    const todayIndex = new Date().getDay();
    // Ajustar para que Lunes sea 0
    const adjustedTodayIndex = todayIndex === 0 ? 6 : todayIndex - 1;

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <Card className="col-span-1 overflow-hidden group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                    <motion.div variants={itemVariants} className="flex items-center justify-between">
                        <div>
                            <CardTitle>Weekly Activity</CardTitle>
                            <CardDescription className="mt-1">Your sprint sessions this week</CardDescription>
                        </div>
                        <motion.div 
                            className="flex items-center gap-1 text-xs text-green-600 bg-green-500/10 px-2 py-1 rounded-full"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.5 }}
                        >
                            <TrendingUp className="h-3 w-3" />
                            <span>+23%</span>
                        </motion.div>
                    </motion.div>
                </CardHeader>
                <CardContent className="pl-2">
                    <motion.div variants={itemVariants}>
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={data} barCategoryGap="20%">
                                <defs>
                                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                                    </linearGradient>
                                    <linearGradient id="barGradientHighlight" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                                    </linearGradient>
                                </defs>
                                <XAxis
                                    dataKey="name"
                                    stroke="hsl(var(--muted-foreground))"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="hsl(var(--muted-foreground))"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `${value}`}
                                />
                                <Tooltip
                                    content={<CustomTooltip />}
                                    cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3, radius: 4 }}
                                />
                                <Bar
                                    dataKey="total"
                                    radius={[6, 6, 0, 0]}
                                    className="transition-all duration-300"
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={index === adjustedTodayIndex ? "url(#barGradientHighlight)" : "url(#barGradient)"}
                                            className={`transition-all duration-300 ${index === adjustedTodayIndex ? "drop-shadow-lg" : "hover:opacity-80"}`}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </motion.div>
                    
                    {/* Leyenda interactiva */}
                    <motion.div 
                        variants={itemVariants}
                        className="flex justify-center gap-4 mt-4 text-xs text-muted-foreground"
                    >
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 rounded bg-primary/60" />
                            <span>Previous days</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 rounded bg-primary shadow-lg" />
                            <span>Today</span>
                        </div>
                    </motion.div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
