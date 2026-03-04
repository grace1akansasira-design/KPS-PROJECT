import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
/*
 * Dashboard Layout Optimization:
 * - Reduced Quick Action button sizes for better fit.
 * - Compacted all CRUD dialogs (Add/Edit) with smaller padding, spacing, and inputs.
 * - Scaled down StatCard padding and icons to maximize screen space.
 * - Ensured no content is cut off while preserving original header font sizes.
 */
import { teachers as initialTeachers, subjects as mockSubjects } from "@/lib/mockData";
import { Search, Filter, MoreHorizontal, Users, CheckCircle, Clock, XCircle, BookOpen, Plus, Mail, Phone, GraduationCap } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useMemo, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Teachers = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const navigate = useNavigate();

  // Access control: Teachers can now view, but only admins can edit
  const canManage = isAdmin;

  const [teacherList, setTeacherList] = useState(initialTeachers);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<any>(null);

  const filteredTeachers = useMemo(() => {
    return teacherList.filter(t =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [teacherList, searchQuery]);

  const handleDelete = (id: string) => {
    setTeacherList(teacherList.filter(t => t.id !== id));
    toast.success("Teacher removed successfully");
  };

  const handleSave = (data: any) => {
    const subjects = data.subjects ? data.subjects.split(',').map((s: string) => s.trim()) : [];
    if (editingTeacher) {
      setTeacherList(teacherList.map(t => t.id === editingTeacher.id ? { ...t, ...data, subjects } : t));
      toast.success("Teacher updated successfully");
    } else {
      const newTeacher = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        subjects,
        status: data.status || 'active'
      };
      setTeacherList([...teacherList, newTeacher]);
      toast.success("New teacher added successfully");
    }
    setIsDialogOpen(false);
    setEditingTeacher(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-blue-100 text-blue-700 border-blue-200 border">
            <CheckCircle className="w-3 h-3 mr-1" />
            Active
          </Badge>
        );
      case 'on-leave':
        return (
          <Badge className="bg-orange-100 text-orange-700 border-orange-200 border">
            <Clock className="w-3 h-3 mr-1" />
            On Leave
          </Badge>
        );
      case 'inactive':
        return (
          <Badge className="bg-red-100 text-red-700 border-red-200 border">
            <XCircle className="w-3 h-3 mr-1" />
            Inactive
          </Badge>
        );
      default:
        return null;
    }
  };

  const activeCount = teacherList.filter(t => t.status === 'active').length;
  const onLeaveCount = teacherList.filter(t => t.status === 'on-leave').length;

  const totalSubjects = teacherList.reduce((sum, t) => sum + t.subjects.length, 0);

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          TEACHERS DASHBOARD
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{teacherList.length}</p>
              <p className="text-xs text-muted-foreground">Total Teachers</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-success/10">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{activeCount}</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-warning/10">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{onLeaveCount}</p>
              <p className="text-xs text-muted-foreground">On Leave</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent/20">
              <BookOpen className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{totalSubjects}</p>
              <p className="text-xs text-muted-foreground">Subjects Assigned</p>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search teachers by name, email or subject..."
            className="pl-10 border-blue-100"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      {canManage && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-primary hover:bg-primary/90 text-white font-bold uppercase"
              onClick={() => setEditingTeacher(null)}
            >
              <Plus className="w-4 h-4 mr-2" />
              ADD NEW TEACHER
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[450px] bg-white text-blue-900 border-blue-200 p-5 animate-in fade-in zoom-in duration-300">
            <DialogHeader className="pb-3 border-b border-border/50">
              <DialogTitle className="text-xl font-bold text-blue-700 uppercase">
                {editingTeacher ? 'Edit Teacher Details' : 'Register New Teacher'}
              </DialogTitle>
              <DialogDescription className="text-blue-600/70">
                Update the teacher's profile information and assigned responsibilities.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = Object.fromEntries(formData.entries());
              handleSave(data);
            }} className="space-y-3 pt-3">
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                  <Users className="w-4 h-4" /> Full Name
                </label>
                <Input name="name" defaultValue={editingTeacher?.name} required className="border-blue-200 h-9" placeholder="e.g. GraceAkansasira" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Email
                  </label>
                  <Input name="email" type="email" defaultValue={editingTeacher?.email} required className="border-blue-200 h-9" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <Phone className="w-4 h-4" /> Phone
                  </label>
                  <Input name="phone" defaultValue={editingTeacher?.phone} required className="border-blue-200 h-9" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" /> Class
                  </label>
                  <Input name="class" defaultValue={editingTeacher?.class} required className="border-blue-200 h-9" placeholder="e.g. Primary 6" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Status
                  </label>
                  <Select name="status" defaultValue={editingTeacher?.status || 'active'}>
                    <SelectTrigger className="border-blue-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="on-leave">On Leave</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Subjects (comma separated)
                </label>
                <Input name="subjects" defaultValue={editingTeacher?.subjects?.join(', ') || ''} required className="border-blue-200 h-9" placeholder="Mathematics, Science, English" />
              </div>
              <DialogFooter className="pt-3 border-t border-border/50">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsDialogOpen(false)} className="border-blue-200 text-blue-700 hover:bg-blue-50 uppercase font-bold">Cancel</Button>
                <Button type="submit" size="sm" className="bg-blue-700 text-white hover:bg-blue-800 uppercase font-bold">Save Teacher</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Teachers Table */}
      <Card className="data-table">
        <CardHeader>
          <CardTitle className="text-lg font-serif">ALL TEACHERS & ACADEMIC STAFF</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>TEACHERS</TableHead>
                <TableHead>CLASSES</TableHead>
                <TableHead>CONTACTS</TableHead>
                <TableHead>SUBJECTS Assigned</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTeachers.map((teacher) => (
                <TableRow key={teacher.id} className="hover:bg-blue-50/50 border-blue-50">

                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {teacher.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{teacher.name}</p>
                        <p className="text-sm text-muted-foreground">{teacher.email}</p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>{teacher.class}</TableCell>

                  <TableCell className="text-muted-foreground">
                    {teacher.phone}
                  </TableCell>

                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {teacher.subjects.map(subject => (
                        <Badge
                          key={subject}
                          variant="outline"
                          className="font-mono text-xs flex items-center gap-1"
                        >
                          <BookOpen className="w-3 h-3" />
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>

                  <TableCell>{getStatusBadge(teacher.status)}</TableCell>

                  {canManage && (
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-50 text-blue-600">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-white border-blue-100 shadow-xl">
                          <DropdownMenuItem
                            className="hover:bg-blue-50 cursor-pointer text-blue-800"
                            onClick={() => {
                              setEditingTeacher(teacher);
                              setIsDialogOpen(true);
                            }}
                          >
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">View My Subjects</DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">View My Timetable</DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive hover:bg-red-50 cursor-pointer"
                            onClick={() => handleDelete(teacher.id)}
                          >
                            Remove Teacher
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}

                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

    </DashboardLayout >
  );
};

export default Teachers;
