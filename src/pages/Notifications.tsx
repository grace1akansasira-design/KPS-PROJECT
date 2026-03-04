import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar, BookOpen, Clock, CheckCheck, Trash2 } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "timetable" | "class" | "reminder" | "system";
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Timetable Updated",
    message: "The Monday schedule for Primary 6 has been modified. Please check the new timings.",
    type: "timetable",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    title: "New Class Assigned",
    message: "You have been assigned to teach Mathematics for Primary 5A starting next week.",
    type: "class",
    time: "5 hours ago",
    read: false,
  },
  {
    id: "3",
    title: "Room Change",
    message: "Science class for Primary 4 has been moved from Room 101 to Science Lab.",
    type: "timetable",
    time: "Yesterday",
    read: false,
  },
  {
    id: "4",
    title: "Upcoming Event",
    message: "Staff meeting scheduled for Friday at 3:00 PM in the Main Hall.",
    type: "reminder",
    time: "2 days ago",
    read: true,
  },
  {
    id: "5",
    title: "System Maintenance",
    message: "The timetable system will undergo maintenance on Sunday from 10 PM to 2 AM.",
    type: "system",
    time: "3 days ago",
    read: true,
  },
];

const getTypeIcon = (type: Notification["type"]) => {
  switch (type) {
    case "timetable":
      return Calendar;
    case "class":
      return BookOpen;
    case "reminder":
      return Clock;
    case "system":
      return Bell;
    default:
      return Bell;
  }
};

const getTypeBadge = (type: Notification["type"]) => {
  switch (type) {
    case "timetable":
      return { label: "Timetable", className: "bg-primary/10 text-primary border-primary/20" };
    case "class":
      return { label: "Class", className: "bg-secondary/10 text-secondary-foreground border-secondary/20" };
    case "reminder":
      return { label: "Reminder", className: "bg-warning/10 text-warning border-warning/20" };
    case "system":
      return { label: "System", className: "bg-muted text-muted-foreground border-muted" };
    default:
      return { label: "General", className: "bg-muted text-muted-foreground" };
  }
};

const Notifications = () => {
  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Hero Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
            Notifications
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
        </div>
        
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-muted-foreground">
            Stay updated with timetable changes and class updates
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <CheckCheck className="w-4 h-4" />
              Mark all as read
            </Button>
            <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive">
              <Trash2 className="w-4 h-4" />
              Clear all
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Bell className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockNotifications.length}</p>
                  <p className="text-sm text-muted-foreground">Total Notifications</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-warning/10">
                  <Clock className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{unreadCount}</p>
                  <p className="text-sm text-muted-foreground">Unread</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-success/10">
                  <CheckCheck className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockNotifications.length - unreadCount}</p>
                  <p className="text-sm text-muted-foreground">Read</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notifications List */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Notifications</CardTitle>
            <CardDescription>Click on a notification to view details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockNotifications.map((notification) => {
              const Icon = getTypeIcon(notification.type);
              const badge = getTypeBadge(notification.type);

              return (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-colors hover:bg-muted/50 ${
                    !notification.read ? "bg-primary/5 border-primary/20" : "bg-background"
                  }`}
                >
                  <div className={`p-2 rounded-full ${!notification.read ? "bg-primary/10" : "bg-muted"}`}>
                    <Icon className={`w-5 h-5 ${!notification.read ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}>
                        {notification.title}
                      </h4>
                      {!notification.read && (
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{notification.message}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <Badge variant="outline" className={badge.className}>
                        {badge.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
