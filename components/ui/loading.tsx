import { cn } from "@/lib/utils"

interface LoadingProps {
  size?: "sm" | "md" | "lg"
  variant?: "spinner" | "dots" | "pulse"
  className?: string
}

export function Loading({ size = "md", variant = "spinner", className }: LoadingProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  }

  if (variant === "spinner") {
    return (
      <div
        className={cn(
          "animate-spin rounded-full border-2 border-gray-300 border-t-blue-600",
          sizeClasses[size],
          className,
        )}
      />
    )
  }

  if (variant === "dots") {
    return (
      <div className={cn("loading-dots", className)}>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    )
  }

  if (variant === "pulse") {
    return <div className={cn("animate-pulse bg-gray-300 rounded", sizeClasses[size], className)} />
  }

  return null
}
