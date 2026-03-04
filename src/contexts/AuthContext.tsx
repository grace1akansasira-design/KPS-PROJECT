import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "admin" | "department_head" | "lecturer" | "student";

interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  department?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration - will be replaced with real auth
const mockUsers: Record<string, { password: string; user: User }> = {
  "admin@kps.ac.ug": {
    password: "admin123",
    user: {
      id: "1",
      email: "admin@kps.ac.ug",
      role: "admin",
      name: "DOS",
    },
  },
  "depthead@kps.ac.ug": {
    password: "dept123",
    user: {
      id: "2",
      email: "depthead@kps.ac.ug",
      role: "department_head",
      name: "Kemigisha Mary",
      department: "Primary Section",
    },
  },
  "teacher@kps.ac.ug": {
    password: "teacher123",
    user: {
      id: "3",
      email: "teacher@kps.ac.ug",
      role: "lecturer",
      name: "Owamsiko Ben",
      department: "Primary Section",
    },
  },
  "student@kps.ac.ug": {
    password: "student123",
    user: {
      id: "4",
      email: "student@kps.ac.ug",
      role: "student",
      name: "John Kato",
      department: "Primary Section",
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const storedUser = localStorage.getItem("timetable_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("timetable_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const normalizedEmail = email.toLowerCase().trim();
    const mockUser = mockUsers[normalizedEmail];

    if (!mockUser) {
      setIsLoading(false);
      return { success: false, error: "No account found with this email address" };
    }

    if (mockUser.password !== password) {
      setIsLoading(false);
      return { success: false, error: "Incorrect password. Please try again." };
    }

    // Successful login
    setUser(mockUser.user);
    localStorage.setItem("timetable_user", JSON.stringify(mockUser.user));
    setIsLoading(false);
    return { success: true };
  };

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const normalizedEmail = email.toLowerCase().trim();
    if (mockUsers[normalizedEmail]) {
      setIsLoading(false);
      return { success: false, error: "An account with this email already exists" };
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: normalizedEmail,
      role: "student", // Default role
      name,
    };

    mockUsers[normalizedEmail] = { password, user: newUser };
    setUser(newUser);
    localStorage.setItem("timetable_user", JSON.stringify(newUser));
    setIsLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("timetable_user");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("timetable_user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
