                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { subjects as initialSubjects, teachers } from "@/lib/mockData";
import { Search, Filter, MoreHorizontal, BookOpen, Users, Clock, Plus, Hash, GraduationCap } from "lucide-react";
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
import { useState, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Subjects = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [subjectList, setSubjectList] = useState(initialSubjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<any>(null);

  const filteredSubjects = useMemo(() => {
    return subjectList.filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.class.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.term.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [subjectList, searchQuery]);

  const stats = useMemo(() => {
    return {
      totalSubjects: subjectList.length,
      totalPupils: subjectList.reduce((acc, s) => acc + (s.pupils || 0), 0),
      totalPeriods: subjectList.reduce((acc, s) => acc + (s.periodsPerWeek || 0), 0),
      totalClasses: new Set(subjectList.map(s => s.class)).size
    };
  }, [subjectList]);

  const handleDelete = (id: string) => {
    setSubjectList(subjectList.filter(s => s.id !== id));
    toast.success("Subject deleted successfully");
  };

  const handleSave = (data: any) => {
    if (editingSubject) {
      setSubjectList(subjectList.map(s => s.id === editingSubject.id ? { ...s, ...data } : s));
      toast.success("Subject updated successfully");
    } else {
      const newSubject = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        pupils: 0,
        term: 'Term 1'
      };
      setSubjectList([...subjectList, newSubject]);
      toast.success("New subject added successfully");
    }
    setIsDialogOpen(false);
    setEditingSubject(null);
  };

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          ACADEMIC SUBJECTS REGISTRY
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-100">
              <BookOpen className="w-6 h-6 text-blue-700" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{stats.totalSubjects}</p>
              <p className="text-sm text-muted-foreground">TOTAL SUBJECTS</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10">
              <Users className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{stats.totalPupils}</p>
              <p className="text-sm text-muted-foreground">Enrolled Pupils</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{stats.totalPeriods}</p>
              <p className="text-sm text-muted-foreground">Periods/Week</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent/20">
              <BookOpen className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{stats.totalClasses}</p>
              <p className="text-sm text-muted-foreground">Classes</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search subjects by name, code or teacher..."
            className="pl-10 border-blue-100"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {isAdmin && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-primary hover:bg-primary/90 text-white font-bold uppercase"
                onClick={() => setEditingSubject(null)}
              >
                <Plus className="w-4 h-4 mr-2" />
                ADD NEW SUBJECT
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-white text-blue-900 border-blue-200 animate-in fade-in zoom-in duration-300">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-blue-700 uppercase">
                  {editingSubject ? 'Edit Subject Details' : 'Register New Subject'}
                </DialogTitle>
                <DialogDescription className="text-blue-600/70">
                  Update the academic curriculum data for the current term.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                handleSave(data);
              }} className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <Hash className="w-4 h-4" /> Code
                    </label>
                    <Input name="code" defaultValue={editingSubject?.code} required className="border-blue-200" placeholder="e.g. MTC-P6" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <BookOpen className="w-4 h-4" /> Name
                    </label>
                    <Input name="name" defaultValue={editingSubject?.name} required className="border-blue-200" placeholder="e.g. Mathematics" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" /> Class
                    </label>
                    <Select name="class" defaultValue={editingSubject?.class || 'Primary 6'}>
                      <SelectTrigger className="border-blue-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {['Baby Class', 'Middle Class', 'Top Class', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6', 'Primary 7'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <Users className="w-4 h-4" /> Teacher
                    </label>
                    <Select name="teacher" defaultValue={editingSubject?.teacher || teachers[0].name}>
                      <SelectTrigger className="border-blue-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {teachers.map(t => <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Periods/Week
                    </label>
                    <Input name="periodsPerWeek" type="number" defaultValue={editingSubject?.periodsPerWeek || 5} required className="border-blue-200" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Term</label>
                    <Select name="term" defaultValue={editingSubject?.term || 'Term 1'}>
                      <SelectTrigger className="border-blue-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="Term 1">Term 1</SelectItem>
                        <SelectItem value="Term 2">Term 2</SelectItem>
                        <SelectItem value="Term 3">Term 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="border-blue-200 text-blue-700 hover:bg-blue-50 uppercase font-bold">Cancel</Button>
                  <Button type="submit" className="bg-blue-700 text-white hover:bg-blue-800 uppercase font-bold">Save Subject</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Subjects Table */}
      <Card className="data-table">
        <CardHeader>
          <CardTitle className="text-lg font-serif">ACADEMIC SUBJECTS LIST</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Code</TableHead>
                <TableHead>Subject Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Teacher</TableHead>
                <TableHead className="text-center">Periods/Week</TableHead>
                <TableHead className="text-center">Pupils</TableHead>
                <TableHead>Term</TableHead>
                {isAdmin && <TableHead className="w-12"></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubjects.map((subject) => (
                <TableRow key={subject.id} className="hover:bg-blue-50/50 border-blue-50">
                  <TableCell>
                    <Badge variant="outline" className="font-mono">
                      {subject.code}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{subject.name}</TableCell>
                  <TableCell className="text-muted-foreground">{subject.class}</TableCell>
                  <TableCell>{subject.teacher}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary">{subject.periodsPerWeek}</Badge>
                  </TableCell>
                  <TableCell className="text-center">{subject.pupils}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                      {subject.term}
                    </Badge>
                  </TableCell>
                  {isAdmin && (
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
                              setEditingSubject(subject);
                              setIsDialogOpen(true);
                            }}
                          >
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">View Performance</DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">View Syllabus</DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive hover:bg-red-50 cursor-pointer"
                            onClick={() => handleDelete(subject.id)}
                          >
                            Delete Subject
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

    </DashboardLayout>
  );
};

export default Subjects;
