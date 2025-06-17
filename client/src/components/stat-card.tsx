import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: "primary" | "success" | "warning" | "secondary";
  isLoading?: boolean;
}

const colorClasses = {
  primary: "text-primary",
  success: "text-green-500",
  warning: "text-orange-500",
  secondary: "text-purple-500",
};

export function StatCard({ title, value, icon: Icon, color, isLoading }: StatCardProps) {
  return (
    <Card className="clinic-card animate-fade-in-up">
      <CardContent className="p-6 text-center">
        <div className={`${colorClasses[color]} mb-4`}>
          <Icon className="h-10 w-10 mx-auto" />
        </div>
        {isLoading ? (
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        ) : (
          <>
            <div className="text-3xl font-bold text-gray-900 mb-2">{value}</div>
            <div className="text-sm text-gray-600">{title}</div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
