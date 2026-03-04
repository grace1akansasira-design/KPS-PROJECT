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
import { pupils as initialPupils, subjects as mockSubjects } from "@/lib/mockData";
import { Search, Filter, MoreHorizontal, GraduationCap, CheckCircle, BookOpen, Plus, Mail, Hash, UserCircle2 } from "lucide-react";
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
const Pupils = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [pupilList, setPupilList] = useState(initialPupils);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPupil, setEditingPupil] = useState<any>(null);

  const activeCount = pupilList.filter(p => p.status === 'active').length;

  const filteredPupils = useMemo(() => {
    return pupilList.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.pupilId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.class.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [pupilList, searchQuery]);

  const handleDelete = (id: string) => {
    setPupilList(pupilList.filter(p => p.id !== id));
    toast.success("Pupil record removed");
  };

  const handleSave = (data: any) => {
    const subjects = data.subjects ? data.subjects.split(',').map((s: string) => s.trim()) : [];
    if (editingPupil) {
      setPupilList(pupilList.map(p => p.id === editingPupil.id ? { ...p, ...data, subjects } : p));
      toast.success("Pupil details updated");
    } else {
      const newPupil = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        subjects,
        status: 'active',
        pupilId: `KPS-${Math.floor(1000 + Math.random() * 9000)}`
      };
      setPupilList([...pupilList, newPupil]);
      toast.success("New pupil registered successfully");
    }
    setIsDialogOpen(false);
    setEditingPupil(null);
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
      case 'suspended':
        return (
          <Badge className="bg-red-100 text-red-700 border-red-200 border">
            Suspended
          </Badge>
        );
      case 'transferred':
        return (
          <Badge className="bg-orange-100 text-orange-700 border-orange-200 border">
            Transferred
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          PUPILS ADMISSION SYSTEM
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-100">
              <GraduationCap className="w-6 h-6 text-blue-700" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{pupilList.length}</p>
              <p className="text-sm text-muted-foreground">Total Pupils</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{activeCount}</p>
              <p className="text-sm text-muted-foreground">Active Pupils</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10">
              <BookOpen className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">7</p>
              <p className="text-sm text-muted-foreground">Classes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent/20">
              <GraduationCap className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">P1-P7</p>
              <p className="text-sm text-muted-foreground">Class Range</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search pupils by name, ID or class..."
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
                onClick={() => setEditingPupil(null)}
              >
                <Plus className="w-4 h-4 mr-2" />
                ADMIT NEW PUPIL
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-white text-blue-900 border-blue-200 animate-in fade-in zoom-in duration-300">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-blue-700 uppercase">
                  {editingPupil ? 'Edit Pupil Info' : 'New Pupil Admission'}
                </DialogTitle>
                <DialogDescription className="text-blue-600/70">
                  Please provide accurate details for the school's central registry.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                handleSave(data);
              }} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <UserCircle2 className="w-4 h-4" /> Full Name
                  </label>
                  <Input name="name" defaultValue={editingPupil?.name} required className="border-blue-200" placeholder="e.g. John Doe" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Email / Parent Contact
                    </label>
                    <Input name="email" type="email" defaultValue={editingPupil?.email} required className="border-blue-200" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <Hash className="w-4 h-4" /> Age
                    </label>
                    <Input name="age" type="number" defaultValue={editingPupil?.age} required className="border-blue-200" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" /> Class
                    </label>
                    <Select name="class" defaultValue={editingPupil?.class || 'P6'}>
                      <SelectTrigger className="border-blue-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" /> Status
                    </label>
                    <Select name="status" defaultValue={editingPupil?.status || 'active'}>
                      <SelectTrigger className="border-blue-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                        <SelectItem value="transferred">Transferred</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> Subjects (comma separated)
                  </label>
                  <Input name="subjects" defaultValue={editingPupil?.subjects?.join(', ') || ''} required className="border-blue-200 h-9" placeholder="Mathematics, Science" />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="border-blue-200 text-blue-700 hover:bg-blue-50 uppercase font-bold">Cancel</Button>
                  <Button type="submit" className="bg-blue-700 text-white hover:bg-blue-800 uppercase font-bold">Register Pupil</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Pupils Table */}
      <Card className="data-table">
        <CardHeader>
          <CardTitle className="text-lg font-serif">ALL ENROLLED PUPILS</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Pupil</TableHead>
                <TableHead>Pupil ID</TableHead>
                <TableHead>Class</TableHead>
                <TableHead className="text-center">Age</TableHead>
                <TableHead>Subjects</TableHead>
                <TableHead>Status</TableHead>
                {isAdmin && <TableHead className="w-12"></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPupils.map((pupil) => (
                <TableRow key={pupil.id} className="hover:bg-blue-50/50 border-blue-50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {pupil.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{pupil.name}</p>
                        <p className="text-sm text-muted-foreground">{pupil.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono">
                      {pupil.pupilId}
                    </Badge>
                  </TableCell>
                  <TableCell>{pupil.class}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary">{pupil.age} yrs</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {pupil.subjects.slice(0, 2).map(subject => (
                        <Badge key={subject} variant="outline" className="font-mono text-xs">
                          {subject}
                        </Badge>
                      ))}
                      {pupil.subjects.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{pupil.subjects.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(pupil.status)}</TableCell>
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
                              setEditingPupil(pupil);
                              setIsDialogOpen(true);
                            }}
                          >
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">View Result Slip</DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">Manage Subjects</DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive hover:bg-red-50 cursor-pointer"
                            onClick={() => handleDelete(pupil.id)}
                          >
                            Remove Pupil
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

export default Pupils;
