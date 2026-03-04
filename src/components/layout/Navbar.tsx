import { useState, useEffect, useRef } from "react";
import { Bell, Search, Menu, ChevronDown, User, BookOpen, Building2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { teachers, subjects, rooms } from "@/lib/mockData";

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<{ id: string; name: string; type: 'teacher' | 'subject' | 'room' }[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const query = searchQuery.toLowerCase();
      const filteredTeachers = teachers
        .filter(t => t.name.toLowerCase().includes(query))
        .map(t => ({ id: t.id, name: t.name, type: 'teacher' as const }));

      const filteredSubjects = subjects
        .filter(s => s.name.toLowerCase().includes(query))
        .map(s => ({ id: s.id, name: s.name, type: 'subject' as const }));

      const filteredRooms = rooms
        .filter(r => r.name.toLowerCase().includes(query))
        .map(r => ({ id: r.id, name: r.name, type: 'room' as const }));

      setResults([...filteredTeachers, ...filteredSubjects, ...filteredRooms].slice(0, 8));
    } else {
      setResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.querySelector("input")?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleDisplay = (role: string) => {
    const roleMap: Record<string, string> = {
      admin: "Administrator",
      department_head: "Head Teacher",
      lecturer: "Teacher",
      student: "Pupil",
    };
    return roleMap[role] || role;
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <SidebarTrigger className="navbar-trigger" />
        <div className="navbar-search relative" ref={searchRef}>
          <Search className="navbar-search-icon" />
          <Input
            placeholder="Search teachers, subjects, classes..."
            className="navbar-search-input pr-12"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-40 pointer-events-none hidden md:flex">
            <kbd className="h-5 min-w-[20px] items-center justify-center rounded border bg-muted px-1.5 font-sans text-[10px] font-medium text-muted-foreground flex">
              Ctrl+K
            </kbd>
          </div>

          {/* Search Results Dropdown */}
          {isSearchFocused && results.length > 0 && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl border border-blue-100 shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200 backdrop-blur-md bg-white/95">
              <div className="py-2">
                {results.map((result) => (
                  <button
                    key={`${result.type}-${result.id}`}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 transition-colors text-left group"
                    onClick={() => {
                      const path = result.type === 'teacher' ? '/teachers' :
                        result.type === 'subject' ? '/subjects' : '/rooms';
                      navigate(path);
                      setSearchQuery("");
                      setIsSearchFocused(false);
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-white transition-colors">
                      {result.type === 'teacher' && <User className="w-4 h-4 text-blue-600" />}
                      {result.type === 'subject' && <BookOpen className="w-4 h-4 text-blue-600" />}
                      {result.type === 'room' && <Building2 className="w-4 h-4 text-blue-600" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-blue-900 leading-none">{result.name}</p>
                      <p className="text-[10px] font-bold text-blue-500 uppercase tracking-wider mt-1">{result.type}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="navbar-right">
        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="navbar-icon-btn"
          onClick={() => navigate("/notifications")}
        >
          <Bell className="w-5 h-5" />
          <Badge className="navbar-notification-badge">
            3
          </Badge>
        </Button>

        {/* Term Info */}
        <div className="navbar-term-info">
          <p className="navbar-term-title">Term 1, 2027</p>
          <p className="navbar-term-subtitle">Week 8 of 12</p>
        </div>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="navbar-user-btn">
              <Avatar className="navbar-avatar border border-blue-100">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="navbar-avatar-fallback">
                  {user ? getInitials(user.name) : "U"}
                </AvatarFallback>
              </Avatar>
              <div className="navbar-user-info">
                <span className="navbar-user-name">{user?.name || "User"}</span>
                <span className="navbar-user-role">{user ? getRoleDisplay(user.role) : ""}</span>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("/settings")}>
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/notifications")}>
              Notifications
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="text-destructive">
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
