import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Mail, Lock, AlertCircle, User } from "lucide-react";

const Register = () => {
    const navigate = useNavigate();
    const { register, isLoading } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Please enter your full names");
            return;
        }

        if (!email.trim()) {
            setError("Please enter your email address");
            return;
        }

        if (!password) {
            setError("Please enter your password");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        const result = await register(name, email, password);

        if (result.success) {
            // Redirect to dashboard after successful registration
            navigate("/");
        } else {
            setError(result.error || "Registration failed. Please try again.");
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

                {/* Register Card */}
                <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-md">
                    <CardHeader className="space-y-1 pb-4">
                        <h2 className="text-2xl font-semibold text-center mt-2">Create an Account</h2>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <Alert variant="destructive" className="animate-fade-in">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="name">Full Names</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Enter your full names"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="pl-10"
                                        disabled={isLoading}
                                        autoComplete="name"
                                    />
                                </div>
                            </div>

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
                                <Label htmlFor="password">Password</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Create a password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="pl-10"
                                        disabled={isLoading}
                                        autoComplete="new-password"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        placeholder="Confirm your password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="pl-10"
                                        disabled={isLoading}
                                        autoComplete="new-password"
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-11 text-base font-medium mt-2"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Creating account...
                                    </>
                                ) : (
                                    "Register"
                                )}
                            </Button>
                        </form>

                        <div className="mt-4 text-center text-sm">
                            Already have an account?{" "}
                            <Link to="/login" className="text-primary hover:underline font-medium">
                                Sign in here
                            </Link>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
};

export default Register;
