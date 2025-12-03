import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Usar shimmer effect en lugar de pulse */
    shimmer?: boolean;
}

function Skeleton({
    className,
    shimmer = true,
    ...props
}: SkeletonProps) {
    return (
        <div
            className={cn(
                "rounded-md bg-muted",
                shimmer 
                    ? "animate-shimmer" 
                    : "animate-pulse bg-primary/10",
                className
            )}
            {...props}
        />
    )
}

/** Skeleton preconfigurado para texto */
function SkeletonText({ className, lines = 3, ...props }: SkeletonProps & { lines?: number }) {
    return (
        <div className="space-y-2" {...props}>
            {Array.from({ length: lines }).map((_, i) => (
                <Skeleton
                    key={i}
                    className={cn(
                        "h-4",
                        i === lines - 1 ? "w-3/4" : "w-full",
                        className
                    )}
                    style={{ animationDelay: `${i * 0.1}s` }}
                />
            ))}
        </div>
    )
}

/** Skeleton preconfigurado para avatar */
function SkeletonAvatar({ className, size = "md", ...props }: SkeletonProps & { size?: "sm" | "md" | "lg" }) {
    const sizeClasses = {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-12 w-12",
    }
    return (
        <Skeleton
            className={cn("rounded-full", sizeClasses[size], className)}
            {...props}
        />
    )
}

/** Skeleton preconfigurado para cards */
function SkeletonCard({ className, ...props }: SkeletonProps) {
    return (
        <div className={cn("rounded-xl border bg-card p-6 space-y-4", className)} {...props}>
            <div className="flex items-center gap-4">
                <SkeletonAvatar />
                <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/2" />
                </div>
            </div>
            <SkeletonText lines={2} />
        </div>
    )
}

export { Skeleton, SkeletonText, SkeletonAvatar, SkeletonCard }
