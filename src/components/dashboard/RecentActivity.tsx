import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, Info, Clock, Activity } from "lucide-react";

interface ActivityItem {
  id: number;
  action: string;
  details: string;
  time: string;
  type: 'success' | 'warning' | 'info';
}

interface RecentActivityProps {
  activities: ActivityItem[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'info':
        return <Info className="w-4 h-4 text-primary" />;
    }
  };

  const getBgColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'success':
        return 'bg-success/10 ring-1 ring-success/20';
      case 'warning':
        return 'bg-warning/10 ring-1 ring-warning/20';
      case 'info':
        return 'bg-primary/10 ring-1 ring-primary/20';
    }
  };

  const getLineColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'success': return 'bg-success/20';
      case 'warning': return 'bg-warning/20';
      case 'info': return 'bg-primary/20';
    }
  };

  return (
    <Card className="overflow-hidden border-border/50 shadow-sm h-full">
      <CardHeader className="pb-3 bg-gradient-to-r from-accent/[0.05] to-transparent">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent/15">
            <Activity className="w-4 h-4 text-accent-foreground" />
          </div>
          <CardTitle className="text-lg font-serif">Recent Activity</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-1">
          {activities.map((activity, index) => (
            <div key={activity.id} className="relative flex items-start gap-3 py-3 group">
              {/* Timeline connector */}
              {index < activities.length - 1 && (
                <div className={cn(
                  "absolute left-[15px] top-[38px] w-[2px] h-[calc(100%-10px)]",
                  getLineColor(activity.type)
                )} />
              )}
              <div className={cn(
                "p-2 rounded-lg flex-shrink-0 transition-transform duration-200 group-hover:scale-110",
                getBgColor(activity.type)
              )}>
                {getIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground truncate mt-0.5">{activity.details}</p>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground flex-shrink-0 bg-muted/50 px-2 py-0.5 rounded-full">
                <Clock className="w-2.5 h-2.5" />
                <span>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
