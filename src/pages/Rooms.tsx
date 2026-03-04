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
import { Search, Filter, MoreHorizontal, Building2, CheckCircle, Wrench, Users, Plus, Layers } from "lucide-react";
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

import { rooms as initialRooms } from "@/lib/mockData";

const Rooms = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [roomList, setRoomList] = useState(initialRooms);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<any>(null);

  const availableCount = roomList.filter(r => r.status === 'available').length;
  const maintenanceCount = roomList.filter(r => r.status === 'maintenance').length;
  const totalCapacity = roomList.reduce((sum, r) => sum + r.capacity, 0);

  const filteredRooms = useMemo(() => {
    return roomList.filter(r =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.building.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [roomList, searchQuery]);

  const handleDelete = (id: string) => {
    setRoomList(roomList.filter(r => r.id !== id));
    toast.success("Class removed from system");
  };

  const handleSave = (data: any) => {
    const facilities = data.facilities ? data.facilities.split(',').map((f: string) => f.trim()) : [];
    if (editingRoom) {
      setRoomList(roomList.map(r => r.id === editingRoom.id ? { ...r, ...data, facilities } : r));
      toast.success("Class updated successfully");
    } else {
      const newRoom = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        facilities,
        status: 'available'
      };
      setRoomList([...roomList, newRoom]);
      toast.success("New class registered successfully");
    }
    setIsDialogOpen(false);
    setEditingRoom(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return (
          <Badge className="bg-blue-50 text-blue-600 border-blue-200 border">
            <CheckCircle className="w-3 h-3 mr-1" />
            Available
          </Badge>
        );
      case 'maintenance':
        return (
          <Badge className="bg-orange-50 text-orange-600 border-orange-200 border">
            <Wrench className="w-3 h-3 mr-1" />
            Maintenance
          </Badge>
        );
      case 'occupied':
        return (
          <Badge className="bg-blue-100 text-blue-700 border-blue-200 border">
            In Use
          </Badge>
        );
      default:
        return null;
    }
  };

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      'classroom': 'bg-primary/10 text-primary border-primary/20',
      'lab': 'bg-success/10 text-success border-success/20',
      'hall': 'bg-warning/10 text-warning border-warning/20',
      'library': 'bg-accent/20 text-accent-foreground border-accent/30',
    };
    return (
      <Badge variant="outline" className={colors[type] || ''}>
        {type}
      </Badge>
    );
  };

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          PHYSICAL FACILITIES & CLASSES
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{roomList.length}</p>
              <p className="text-xs text-muted-foreground">Total Classes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-success/10">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{availableCount}</p>
              <p className="text-xs text-muted-foreground">Available</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-warning/10">
              <Wrench className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{maintenanceCount}</p>
              <p className="text-xs text-muted-foreground">Maintenance</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent/20">
              <Users className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-xl font-bold font-serif">{totalCapacity}</p>
              <p className="text-xs text-muted-foreground">Total Capacity</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search classes by name, building or type..."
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
                onClick={() => setEditingRoom(null)}
              >
                <Plus className="w-4 h-4 mr-2" />
                CLASSES DASHBOARD
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[450px] bg-white text-blue-900 border-blue-200 p-5 animate-in fade-in zoom-in duration-300">
              <DialogHeader className="pb-3 border-b border-border/50">
                <DialogTitle className="text-xl font-bold text-blue-700 uppercase">
                  {editingRoom ? 'Edit Class Data' : 'New Class Registration'}
                </DialogTitle>
                <DialogDescription className="text-blue-600/70">
                  Update the physical infrastructure records of the school.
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
                    <Building2 className="w-4 h-4" /> Room Name / Number
                  </label>
                  <Input name="name" defaultValue={editingRoom?.name} required className="border-blue-200 h-9" placeholder="e.g. Science Lab 1" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <Layers className="w-4 h-4" /> Building Name
                    </label>
                    <Input name="building" defaultValue={editingRoom?.building} required className="border-blue-200 h-9" placeholder="e.g. Main Block" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                      <Users className="w-4 h-4" /> Capacity
                    </label>
                    <Input name="capacity" type="number" defaultValue={editingRoom?.capacity} required className="border-blue-200 h-9" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Room Type</label>
                    <Select name="type" defaultValue={editingRoom?.type || 'classroom'}>
                      <SelectTrigger className="border-blue-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="classroom">Classroom</SelectItem>
                        <SelectItem value="lab">Science/Computer Lab</SelectItem>
                        <SelectItem value="hall">Assembly Hall</SelectItem>
                        <SelectItem value="library">Library / Study Room</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-800 uppercase">Status</label>
                    <Select name="status" defaultValue={editingRoom?.status || 'available'}>
                      <SelectTrigger className="border-blue-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="occupied">Occupied</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-800 uppercase flex items-center gap-2">
                    <Wrench className="w-4 h-4" /> Facilities (comma separated)
                  </label>
                  <Input name="facilities" defaultValue={editingRoom?.facilities?.join(', ') || ''} required className="border-blue-200 h-9" placeholder="Projector, Computers, AC" />
                </div>
                <DialogFooter className="pt-3 border-t border-border/50">
                  <Button type="button" variant="outline" size="sm" onClick={() => setIsDialogOpen(false)} className="border-blue-200 text-blue-700 hover:bg-blue-50 uppercase font-bold">Cancel</Button>
                  <Button type="submit" size="sm" className="bg-blue-700 text-white hover:bg-blue-800 uppercase font-bold">Save Class</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Rooms Table */}
      <Card className="data-table">
        <CardHeader>
          <CardTitle className="text-lg font-serif">ALL SCHOOL CLASSES & FACILITIES</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Class</TableHead>
                <TableHead>Building</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-center">Capacity</TableHead>
                <TableHead>Facilities</TableHead>
                <TableHead>Status</TableHead>
                {isAdmin && <TableHead className="w-12"></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRooms.map((room) => (
                <TableRow key={room.id} className="hover:bg-blue-50/50 border-blue-50">
                  <TableCell>
                    <Badge variant="outline" className="font-mono font-medium">
                      {room.name}
                    </Badge>
                  </TableCell>
                  <TableCell>{room.building}</TableCell>
                  <TableCell>{getTypeBadge(room.type)}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{room.capacity}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap max-w-xs">
                      {room.facilities.slice(0, 3).map(facility => (
                        <Badge key={facility} variant="secondary" className="text-xs">
                          {facility}
                        </Badge>
                      ))}
                      {room.facilities.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{room.facilities.length - 3}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(room.status)}</TableCell>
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
                              setEditingRoom(room);
                              setIsDialogOpen(true);
                            }}
                          >
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">View Schedule</DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-blue-50 cursor-pointer text-blue-800">Assign Maintenance</DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive hover:bg-red-50 cursor-pointer"
                            onClick={() => handleDelete(room.id)}
                          >
                            Remove Class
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

export default Rooms;
