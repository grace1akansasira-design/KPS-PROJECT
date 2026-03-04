import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GraduationCap, Loader2, Mail, Lock, AlertCircle } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!password) {
      setError("Please enter your password");
      return;
    }

    const result = await login(email, password);

    if (result.success) {
      // Redirect to dashboard after successful login
      navigate("/");
    } else {
      setError(result.error || "Login failed. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: "url('/school-background-high-quality.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Light overlay for readability while keeping the image bright */}
      <div className="absolute inset-0 bg-white/40"></div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <img src="/logo-nobg.png" alt="Kabale Preparatory School Badge" className="w-40 h-40 object-contain drop-shadow-lg" />
          </div>
          <h1 className="text-3xl font-bold font-serif tracking-tight text-blue-900 uppercase drop-shadow-md">
            KABALE PREPARATORY SCHOOL
          </h1>
          <p className="text-xl font-bold text-blue-800 uppercase drop-shadow-sm">TIMETABLE MANAGEMENT SYSTEM</p>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-md">
          <CardHeader className="space-y-1 pb-4">
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              {error && (
                <Alert variant="destructive" className="animate-fade-in">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@kps.ac.ug"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" className="px-0 h-auto text-xs text-muted-foreground">
                    Forgot password?
                  </Button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="current-password"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-11 text-base font-medium"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            {/* Role quick selection - Sets username only for security */}
            <div className="mt-6 pt-6 border-t border-border/50">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => { setEmail("admin@kps.ac.ug"); setPassword(""); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Admin</p>
                  <p className="text-muted-foreground">admin@kps.ac.ug</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail("depthead@kps.ac.ug"); setPassword(""); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Dept Head</p>
                  <p className="text-muted-foreground">depthead@kps.ac.ug</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail("teacher@kps.ac.ug"); setPassword(""); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Teacher</p>
                  <p className="text-muted-foreground">teacher@kps.ac.ug</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail("student@kps.ac.ug"); setPassword(""); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Pupils</p>
                  <p className="text-muted-foreground">student@kps.ac.ug</p>
                </button>
              </div>
            </div>

            <div className="mt-4 text-center text-sm">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary hover:underline font-medium">
                Create one now
              </Link>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default Login;
