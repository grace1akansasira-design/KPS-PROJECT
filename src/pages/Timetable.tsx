import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { timeSlots as initialTimeSlots, teachers, rooms, subjects as mockSubjects } from "@/lib/mockData";
import { Download, Printer, ChevronLeft, ChevronRight, Calendar, Loader2, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { useRef, useState, useCallback, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

const primaryClasses = ['Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6', 'Primary 7'];
const nurseryClasses = ['Baby Class', 'Middle Class', 'Top Class'];

const Timetable = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin' || user?.role === 'department_head' || user?.role === 'student' || user?.role === 'lecturer';

  const [slots, setSlots] = useState(initialTimeSlots);
  const [currentWeek, setCurrentWeek] = useState(8);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSlotData, setNewSlotData] = useState<{ day: string, startTime: string } | null>(null);
  const timetableRef = useRef<HTMLDivElement>(null);

  const [section, setSection] = useState<'primary' | 'nursery'>('primary');
  const [selectedClass, setSelectedClass] = useState('Primary 6');

  const filteredSlots = useMemo(() => {
    return slots.filter(slot => {
      if ((slot as any).class) {
        return (slot as any).class === selectedClass;
      }
      // Find the subject to get its class
      const subject = mockSubjects.find(s => s.name === slot.subject);
      return subject?.class === selectedClass;
    });
  }, [slots, selectedClass]);

  const getSlotForCell = (day: string, hour: string) => {
    return filteredSlots.find(slot => {
      const slotStart = parseInt(slot.startTime.split(':')[0]);
      const cellHour = parseInt(hour.split(':')[0]);
      return slot.day === day && slotStart === cellHour;
    });
  };

  const handleCellClick = (day: string, hour: string) => {
    if (!isAdmin) return;
    setNewSlotData({ day, startTime: hour });
    setIsDialogOpen(true);
  };

  const handleSaveSlot = (data: any) => {
    const newSlot = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      endTime: data.endTime || `${(parseInt(data.startTime.split(':')[0]) + 1).toString().padStart(2, '0')}:00`,
      class: selectedClass
    };
    setSlots([...slots, newSlot]);
    toast.success("Lesson added to timetable");
    setIsDialogOpen(false);
  };

  const getSlotDuration = (slot: typeof slots[0]) => {
    const start = parseInt(slot.startTime.split(':')[0]);
    const end = parseInt(slot.endTime.split(':')[0]);
    return end - start;
  };

  const getSlotColor = (type: string) => {
    switch (type) {
      case 'lesson':
        return 'bg-primary/10 border-primary/30 text-primary';
      case 'practical':
        return 'bg-success/10 border-success/30 text-success';
      case 'games':
        return 'bg-warning/10 border-warning/30 text-warning';
      default:
        return 'bg-muted';
    }
  };


  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleDownloadPDF = useCallback(async () => {
    if (!timetableRef.current) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(timetableRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10;

      pdf.setFontSize(16);
      pdf.text(`Timetable - Week ${currentWeek}`, pdfWidth / 2, 8, { align: 'center' });
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`timetable-week-${currentWeek}.pdf`);

      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF generation failed:', error);
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  }, [currentWeek]);

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          SCHOOL TIMETABLE SYSTEM
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Section and Class Selection */}
      <div className="flex flex-col md:flex-row gap-6 mb-8 items-start md:items-center bg-white p-6 rounded-xl shadow-sm border border-blue-100">
        <div className="space-y-2">
          <label className="text-sm font-bold text-blue-800 uppercase tracking-wider">School Section</label>
          <Tabs value={section} onValueChange={(v: any) => {
            setSection(v);
            setSelectedClass(v === 'primary' ? primaryClasses[0] : nurseryClasses[0]);
          }} className="w-[300px]">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="primary">Primary</TabsTrigger>
              <TabsTrigger value="nursery">Nursery</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="space-y-2 flex-grow max-w-[400px]">
          <label className="text-sm font-bold text-blue-800 uppercase tracking-wider">Select Class</label>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-full border-blue-200">
              <SelectValue placeholder="Select Class" />
            </SelectTrigger>
            <SelectContent>
              {section === 'primary'
                ? primaryClasses.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)
                : nurseryClasses.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)
              }
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => setCurrentWeek(w => w - 1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold">Week {currentWeek}</span>
            <span className="text-muted-foreground">of 12</span>
          </div>
          <Button variant="outline" size="icon" onClick={() => setCurrentWeek(w => w + 1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" onClick={handleDownloadPDF} disabled={isDownloading}>
            {isDownloading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Download className="w-4 h-4 mr-2" />
            )}
            {isDownloading ? 'Generating...' : 'Download PDF'}
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary/20 border border-primary/30" />
          <span className="text-sm">Lesson</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-success/20 border border-success/30" />
          <span className="text-sm">Practical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-warning/20 border border-warning/30" />
          <span className="text-sm">Games/PE</span>
        </div>
      </div>

      {/* Timetable Grid */}
      <Card className="overflow-hidden" ref={timetableRef}>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header */}
              <div className="grid grid-cols-6 border-b bg-muted/50">
                <div className="p-4 font-semibold text-muted-foreground">Time</div>
                {days.map(day => (
                  <div key={day} className="p-4 font-semibold text-center border-l">
                    {day}
                  </div>
                ))}
              </div>

              {/* Time Rows */}
              {hours.map((hour) => (
                <div key={hour} className="grid grid-cols-6 border-b last:border-b-0">
                  <div className="p-4 font-mono text-sm text-muted-foreground border-r bg-muted/30">
                    {hour}
                  </div>
                  {days.map(day => {
                    const slot = getSlotForCell(day, hour);
                    if (slot) {
                      const duration = getSlotDuration(slot);
                      return (
                        <div
                          key={`${day}-${hour}`}
                          className={cn(
                            "p-2 border-l relative",
                            getSlotColor(slot.type)
                          )}
                          style={{
                            gridRow: `span ${duration}`,
                            minHeight: `${duration * 60}px`
                          }}
                        >
                          <div className="space-y-1">
                            <Badge variant="outline" className="font-mono text-xs">
                              {slot.subject}
                            </Badge>
                            {isAdmin && (
                              <p className="text-xs font-medium truncate">
                                {slot.teacher.split(' ').slice(-1)[0]}
                              </p>
                            )}
                            <p className="text-xs opacity-80">
                              {slot.room}
                            </p>
                            <p className="text-xs opacity-60">
                              {slot.startTime} - {slot.endTime}
                            </p>
                          </div>
                        </div>
                      );
                    }
                    const isPartOfSlot = slots.some(s => {
                      if (s.day !== day) return false;
                      const slotStart = parseInt(s.startTime.split(':')[0]);
                      const slotEnd = parseInt(s.endTime.split(':')[0]);
                      const cellHour = parseInt(hour.split(':')[0]);
                      return cellHour > slotStart && cellHour < slotEnd;
                    });

                    if (isPartOfSlot) {
                      return null;
                    }

                    return (
                      <div
                        key={`${day}-${hour}`}
                        className={cn(
                          "p-2 border-l min-h-[60px] transition-colors flex items-center justify-center group",
                          isAdmin && "hover:bg-blue-50 cursor-pointer"
                        )}
                        onClick={() => handleCellClick(day, hour)}
                      >
                        {isAdmin && (
                          <Plus className="w-4 h-4 text-blue-200 group-hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100" />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Add Slot Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-white text-blue-900 border-blue-200 animate-in fade-in zoom-in duration-300">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-blue-700 uppercase">Add Lesson to Grid</DialogTitle>
            <DialogDescription className="text-blue-600/70">
              Quickly schedule a new lesson for {newSlotData?.day} at {newSlotData?.startTime}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const data = Object.fromEntries(formData.entries());
            handleSaveSlot(data);
          }} className="space-y-5 pt-4">
            <input type="hidden" name="day" value={newSlotData?.day} />
            <input type="hidden" name="startTime" value={newSlotData?.startTime} />

            <div className="space-y-2">
              <label className="text-sm font-bold text-blue-800 uppercase">Subject</label>
              <Select name="subject" defaultValue={mockSubjects.find(s => s.class === selectedClass)?.name || ""} required>
                <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white max-h-[300px]">
                  {mockSubjects
                    .filter(s => {
                      const isNurserySubject = ['Baby Class', 'Middle Class', 'Top Class'].includes(s.class);
                      return section === 'nursery' ? isNurserySubject : !isNurserySubject;
                    })
                    .map(s => (
                      <SelectItem key={s.id} value={s.name}>
                        {s.name}
                      </SelectItem>
                    ))
                  }
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-800 uppercase">Teacher</label>
                <Select name="teacher" defaultValue={teachers.find(t => t.class === selectedClass)?.name || teachers[0].name} required>
                  <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {teachers
                      .filter(t => section === 'primary'
                        ? !['Baby Class', 'Middle Class', 'Top Class'].includes(t.class)
                        : ['Baby Class', 'Middle Class', 'Top Class'].includes(t.class))
                      .map(t => <SelectItem key={t.id} value={t.name}>{t.name} ({t.class})</SelectItem>)
                    }
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-800 uppercase">Room</label>
                <Select name="room" defaultValue={rooms.find(r => section === 'nursery' ? r.building === 'Nursery Block' : r.building !== 'Nursery Block')?.name || rooms[0].name} required>
                  <SelectTrigger className="border-blue-200 focus:ring-blue-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {rooms
                      .filter(r => section === 'primary'
                        ? r.building !== 'Nursery Block'
                        : r.building === 'Nursery Block')
                      .map(r => <SelectItem key={r.id} value={r.name}>{r.name} ({r.building})</SelectItem>)
                    }
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-blue-800 uppercase">Type</label>
              <Select name="type" defaultValue="lesson" required>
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

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="border-blue-200 text-blue-700 hover:bg-blue-50 uppercase font-bold">Cancel</Button>
              <Button type="submit" className="bg-blue-700 text-white hover:bg-blue-800 uppercase font-bold">Add to Grid</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout >
  );
};

export default Timetable;
