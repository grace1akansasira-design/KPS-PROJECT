import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { TodaySchedule } from "@/components/dashboard/TodaySchedule";
import {
  Plus,
  Zap,
  Search,
  GraduationCap,
  Building2,
  Users,
  BookOpen,
  Calendar,
  AlertTriangle
} from "lucide-react";
import { dashboardStats, recentActivities, pupils, rooms } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AddSubjectDialog } from "@/components/dialogs/AddSubjectDialog";
import { AddTeacherDialog } from "@/components/dialogs/AddTeacherDialog";
import { AddRoomDialog } from "@/components/dialogs/AddRoomDialog";
import { AddPupilDialog } from "@/components/dialogs/AddPupilDialog";
import { GenerateTimetableDialog } from "@/components/dialogs/GenerateTimetableDialog";

const Index = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [showAddSubject, setShowAddSubject] = useState(false);
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [showAddPupil, setShowAddPupil] = useState(false);
  const [showGenerateTimetable, setShowGenerateTimetable] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  const filteredPupils = pupils.filter(p =>
    globalSearch.trim() !== "" && (
      p.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
      p.class.toLowerCase().includes(globalSearch.toLowerCase()) ||
      p.pupilId.toLowerCase().includes(globalSearch.toLowerCase())
    )
  );

  const filteredRooms = rooms.filter(r =>
    globalSearch.trim() !== "" && (
      r.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
      r.building.toLowerCase().includes(globalSearch.toLowerCase())
    )
  );

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-blue-700 uppercase">
          WELCOME TO KABALE PREPARATORY SCHOOL
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full mx-auto" />
      </div>

      {/* Welcome Banner */}
      <div className="mb-8 relative overflow-hidden rounded-2xl shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--accent)/0.3),transparent_60%)]" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-accent/50 to-transparent" />
        <div className="relative z-10 p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground tracking-wide text-center font-serif uppercase" style={{ color: "white" }}>
            KABALE PREPARATORY SCHOOL - TIMETABLE MANAGEMENT SYSTEM
          </h2>

        </div>
      </div>

      {/* Stats Grid - Hidden for Teachers */}
      {user?.role !== "lecturer" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-5 mb-8">
          <StatCard
            title="Total Pupils"
            value={dashboardStats.totalPupils.toLocaleString()}
            icon={GraduationCap}
            trend={{ value: 12, isPositive: true }}
            variant="primary"
          />
          <StatCard
            title="Teachers"
            value={dashboardStats.totalTeachers}
            icon={Users}
            variant="success"
          />
          <StatCard
            title="Subjects"
            value={dashboardStats.totalSubjects}
            icon={BookOpen}
            variant="accent"
          />
          <StatCard
            title="Classes"
            value={dashboardStats.totalRooms}
            icon={Building2}
            variant="default"
          />
          <StatCard
            title="Active Classes"
            value={dashboardStats.activeClasses}
            icon={Calendar}
            variant="primary"
          />
          <StatCard
            title="Conflicts"
            value={dashboardStats.conflictsDetected}
            icon={AlertTriangle}
            variant="warning"
          />
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <TodaySchedule />
        </div>
        <div>
          <RecentActivity activities={recentActivities} />
        </div>
      </div>

      {/* Teacher Global Search */}
      {user?.role === "lecturer" && (
        <Card className="border-border/50 shadow-sm overflow-hidden mb-6">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent pb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <Search className="w-4 h-4 text-primary" />
              </div>
              <CardTitle className="text-lg font-serif uppercase">Search Pupils & Classes</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by pupil name, ID, class, or building..."
                className="pl-10"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
              />
            </div>

            {globalSearch.trim() !== "" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                {/* Pupil Results */}
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" /> Pupils ({filteredPupils.length})
                  </h3>
                  {filteredPupils.length > 0 ? (
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                      {filteredPupils.map(p => (
                        <div key={p.id} className="p-3 rounded-lg border bg-muted/30 flex justify-between items-center text-sm shadow-sm hover:border-primary/50 transition-colors">
                          <div className="flex flex-col">
                            <span className="font-bold text-blue-900">{p.name}</span>
                            <span className="text-xs text-muted-foreground">{p.pupilId} • {p.class}</span>
                          </div>
                          <Badge variant="outline" className="text-[10px] uppercase font-bold">{p.status}</Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground italic p-2 bg-muted/20 rounded">No pupils found.</p>
                  )}
                </div>

                {/* Room Results */}
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <Building2 className="w-4 h-4" /> Classes/Rooms ({filteredRooms.length})
                  </h3>
                  {filteredRooms.length > 0 ? (
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                      {filteredRooms.map(r => (
                        <div key={r.id} className="p-3 rounded-lg border bg-muted/30 flex justify-between items-center text-sm shadow-sm hover:border-primary/50 transition-colors">
                          <div className="flex flex-col">
                            <span className="font-bold text-blue-900">{r.name}</span>
                            <span className="text-xs text-muted-foreground">{r.building} • Cap: {r.capacity}</span>
                          </div>
                          <Badge variant="outline" className="text-[10px] uppercase font-bold">{r.status}</Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground italic p-2 bg-muted/20 rounded">No classes found.</p>
                  )}
                </div>
              </div>
            )}

            {globalSearch.trim() === "" && (
              <p className="text-sm text-muted-foreground text-center py-4 bg-muted/10 rounded-lg border border-dashed">
                Start typing to find pupils across the entire school.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Actions - Admin & Full Access Roles */}
      {user?.role !== "lecturer" && isAdmin && (
        <Card className="border-border/50 shadow-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-muted/50 to-transparent pb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <CardTitle className="text-lg font-serif">Quick Actions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 shadow-md shadow-primary/20 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                onClick={() => setShowAddSubject(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Subject
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-success/30 text-success hover:bg-success/10 hover:border-success/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowAddTeacher(true)}
              >
                <Users className="w-4 h-4 mr-2" />
                Add Teacher
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-accent/30 text-accent-foreground hover:bg-accent/10 hover:border-accent/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowAddRoom(true)}
              >
                <Building2 className="w-4 h-4 mr-2" />
                Add Class
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-warning/30 text-warning hover:bg-warning/10 hover:border-warning/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowAddPupil(true)}
              >
                <GraduationCap className="w-4 h-4 mr-2" />
                Add Pupil
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowGenerateTimetable(true)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Generate Timetable
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Dialogs - Admin Only */}
      {isAdmin && (
        <>
          <AddSubjectDialog open={showAddSubject} onOpenChange={setShowAddSubject} />
          <AddTeacherDialog open={showAddTeacher} onOpenChange={setShowAddTeacher} />
          <AddRoomDialog open={showAddRoom} onOpenChange={setShowAddRoom} />
          <AddPupilDialog open={showAddPupil} onOpenChange={setShowAddPupil} />
          <GenerateTimetableDialog open={showGenerateTimetable} onOpenChange={setShowGenerateTimetable} />
        </>
      )}
    </DashboardLayout>
  );
};

export default Index;
