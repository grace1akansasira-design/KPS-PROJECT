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
import { timeSlots } from "@/lib/mockData";
import { Search, Plus, Filter, MoreHorizontal, Clock, Calendar, MapPin, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { teachers, rooms, subjects as mockSubjects } from "@/lib/mockData";

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const TimeSlots = () => {
  const [slots, setSlots] = useState(timeSlots);
  const [selectedDay, setSelectedDay] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<any>(null);

  const filteredSlots = useMemo(() => {
    return slots.filter(slot => {
      const matchesDay = selectedDay === 'all' || slot.day === selectedDay;
      const matchesSearch =
        slot.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        slot.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
        slot.room.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDay && matchesSearch;
    });
  }, [slots, selectedDay, searchQuery]);

  const handleDelete = (id: string) => {
    setSlots(slots.filter(s => s.id !== id));
    toast.success("Time slot deleted successfully");
  };

  const handleSave = (data: any) => {
    if (editingSlot) {
      setSlots(slots.map(s => s.id === editingSlot.id ? { ...data, id: s.id } : s));
      toast.success("Time slot updated successfully");
    } else {
      const newSlot = { ...data, id: Math.random().toString(36).substr(2, 9) };
      setSlots([...slots, newSlot]);
      toast.success("New time slot added successfully");
    }
    setIsDialogOpen(false);
    setEditingSlot(null);
  };

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      'lesson': 'bg-primary/10 text-primary border-primary/20',
      'practical': 'bg-success/10 text-success border-success/20',
      'games': 'bg-warning/10 text-warning border-warning/20',
    };
    return (
      <Badge variant="outline" className={colors[type] || ''}>
        {type}
      </Badge>
    );
  };

  const getDayColor = (day: string) => {
    const colors: Record<string, string> = {
      'Monday': 'bg-blue-600',
      'Tuesday': 'bg-blue-500',
      'Wednesday': 'bg-blue-400',
      'Thursday': 'bg-blue-700',
      'Friday': 'bg-blue-300',
    };
    return colors[day] || 'bg-muted';
  };

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          TIME SLOTS MANAGEMENT
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{timeSlots.length}</p>
              <p className="text-sm text-muted-foreground">Total Slots</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10">
              <Calendar className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">5</p>
              <p className="text-sm text-muted-foreground">Days Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10">
              <MapPin className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">6</p>
              <p className="text-sm text-muted-foreground">Rooms Used</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent/20">
              <User className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">5</p>
              <p className="text-sm text-muted-foreground">Teachers Scheduled</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search subject, teacher or room..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedDay} onValueChange={setSelectedDay}>
          <SelectTrigger className="w-40 border-blue-200">
            <SelectValue placeholder="Filter by day" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="all">All Days</SelectItem>
            {days.map(day => (
              <SelectItem key={day} value={day}>{day}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-primary hover:bg-primary/90 text-white"
                onClick={() => setEditingSlot(null)}
              >
                <Plus className="w-4 h-4 mr-2" />
                ADD NEW SLOT
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-white text-blue-900 border-blue-200 animate-in fade-in zoom-in duration-300">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-blue-700 uppercase">
                  {editingSlot ? 'Edit Time Slot' : 'Add New Time Slot'}
                </DialogTitle>
                <DialogDescription className="text-blue-600/70">
                  Fill in the details below to schedule a new lesson slot.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                handleSave(data);
              }} className="space-y-5 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Day</label>
                    <Select name="day" defaultValue={editingSlot?.day || 'Monday'} required>
                      <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {days.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Type</label>
                    <Select name="type" defaultValue={editingSlot?.type || 'lesson'} required>
                      <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="lesson">Lesson</SelectItem>
                        <SelectItem value="practical">Practical</SelectItem>
                        <SelectItem value="games">Activity/Games</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Start Time</label>
                    <Input name="startTime" type="time" defaultValue={editingSlot?.startTime} required className="border-blue-200" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">End Time</label>
                    <Input name="endTime" type="time" defaultValue={editingSlot?.endTime} required className="border-blue-200" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase">Subject</label>
                  <Select name="subject" defaultValue={editingSlot?.subject || mockSubjects[0].name} required>
                    <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      {mockSubjects.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Teacher</label>
                    <Select name="teacher" defaultValue={editingSlot?.teacher || teachers[0].name} required>
                      <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {teachers.map(t => <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Room</label>
                    <Select name="room" defaultValue={editingSlot?.room || rooms[0].name} required>
                      <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {rooms.map(r => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="border-blue-200 text-blue-700 hover:bg-blue-50 uppercase font-bold">Cancel</Button>
                  <Button type="submit" className="bg-blue-700 text-white hover:bg-blue-800 uppercase font-bold">Save Slot</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Time Slots Table */}
      <Card className="data-table">
        <CardHeader>
          <CardTitle className="text-lg font-serif">ASSIGNED TIME SLOTS</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Day</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Teacher</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSlots.map((slot) => (
                <TableRow key={slot.id} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${getDayColor(slot.day)}`} />
                      <span className="font-medium">{slot.day}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="font-mono">{slot.startTime} - {slot.endTime}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono">
                      {slot.subject}
                    </Badge>
                  </TableCell>
                  <TableCell>{slot.teacher}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <span>{slot.room}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(slot.type)}</TableCell>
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
                            setEditingSlot(slot);
                            setIsDialogOpen(true);
                          }}
                        >
                          Edit Slot
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">Duplicate</DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive hover:bg-red-50 cursor-pointer"
                          onClick={() => handleDelete(slot.id)}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default TimeSlots;
