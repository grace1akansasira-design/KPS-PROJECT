import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

interface ScheduleItem {
  id: string;
  time: string;
  course: string;
  lecturer: string;
  room: string;
  type: 'lecture' | 'lab' | 'tutorial';
  status: 'ongoing' | 'upcoming' | 'completed';
}

const scheduleItems: ScheduleItem[] = [
  {
    id: '1',
    time: '08:00 - 09:00',
    course: 'Mathematics - Primary 6',
    lecturer: 'GraceAkansasira',
    room: 'P6A Classroom',
    type: 'lecture',
    status: 'completed',
  },
  {
    id: '2',
    time: '09:15 - 10:00',
    course: 'English Language - Primary 5',
    lecturer: 'Kemigisha Mary',
    room: 'P5A Classroom',
    type: 'lecture',
    status: 'ongoing',
  },
  {
    id: '3',
    time: '10:30 - 11:15',
    course: 'Science Practical - Primary 7',
    lecturer: 'Innocent Ivan',
    room: 'Science Lab',
    type: 'lab',
    status: 'upcoming',
  },
  {
    id: '4',
    time: '14:00 - 15:30',
    course: 'Reading - Primary 3',
    lecturer: 'Kesiime Patricia',
    room: 'Library',
    type: 'tutorial',
    status: 'upcoming',
  },
];

export function TodaySchedule() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin' || user?.role === 'department_head' || user?.role === 'student';

  const getTypeBadge = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'lecture':
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/15';
      case 'lab':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/15';
      case 'tutorial':
        return 'bg-accent/15 text-accent-foreground border-accent/20 hover:bg-accent/20';
    }
  };

  const getStatusStyle = (status: ScheduleItem['status']) => {
    switch (status) {
      case 'ongoing':
        return 'border-l-4 border-l-success bg-success/[0.03] shadow-sm';
      case 'completed':
        return 'opacity-50 border-l-4 border-l-muted';
      case 'upcoming':
        return 'border-l-4 border-l-primary/30 hover:border-l-primary/60';
    }
  };

  const getTypeLabel = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'lecture': return 'Lesson';
      case 'lab': return 'Practical';
      case 'tutorial': return 'Activity';
    }
  };

  return (
    <Card className="overflow-hidden border-border/50 shadow-sm">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/[0.03] to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <CardTitle className="text-lg font-serif">Today's Schedule</CardTitle>
          </div>
          <Badge variant="outline" className="font-medium bg-primary/5 border-primary/20 text-primary">
            Monday
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2.5 pt-2">
        {scheduleItems.map((item) => (
          <div
            key={item.id}
            className={cn(
              "p-3.5 rounded-lg border border-border/50 transition-all duration-200 hover:shadow-sm group",
              getStatusStyle(item.status)
            )}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground">{item.time}</span>
                {item.status === 'ongoing' && (
                  <Badge className="bg-success text-success-foreground text-[10px] px-1.5 py-0 animate-pulse">
                    LIVE
                  </Badge>
                )}
              </div>
              <Badge variant="outline" className={cn("text-[10px] font-semibold uppercase tracking-wider", getTypeBadge(item.type))}>
                {getTypeLabel(item.type)}
              </Badge>
            </div>
            <p className="font-semibold text-foreground mb-1.5 text-sm">{item.course}</p>
            {isAdmin && (
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <User className="w-3 h-3" />
                  {item.lecturer}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  {item.room}
                </span>
              </div>
            )}
            {!isAdmin && (
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  {item.room}
                </span>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
