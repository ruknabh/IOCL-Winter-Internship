import React, { useState } from "react";
import { IdCard, User, LogIn } from "lucide-react";
import api from "@/api/axios";
import { useAuth } from "@/context/AuthContext";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const LoginForm = ({ onSuccess }) => {
  const { login } = useAuth();

  const [userId, setUserId] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/users/login", {
        user_id: userId,
        full_name: fullName,
      });

      login({
        userId: res.data.data.userId,
        role: res.data.data.role,
        fullName: res.data.data.fullName,
      });

      onSuccess();
    } catch {
      setError("Invalid User ID or Full Name");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* User ID */}
      <div className="space-y-1.5">
        <Label htmlFor="userId">User ID</Label>
        <div className="relative">
          <IdCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="userId"
            placeholder="Enter your user ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="pl-10"
            required
          />
        </div>
      </div>

      {/* Full Name */}
      <div className="space-y-1.5">
        <Label htmlFor="fullName">Full Name</Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="fullName"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="pl-10"
            required
          />
        </div>
      </div>

      <Button type="submit" className="w-full">
        <LogIn className="mr-2 h-4 w-4" />
        Login
      </Button>
    </form>
  );
};

export default LoginForm;
