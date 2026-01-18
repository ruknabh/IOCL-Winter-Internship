import React, { useState } from "react";
import { UserPlus, Mail, Phone, Briefcase, IdCard } from "lucide-react";
import api from "@/api/axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SignupForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    user_id: "",
    full_name: "",
    department: "",
    designation: "",
    contact_no: "",
    email: "",
    role: "USER",
  });

  const [error, setError] = useState("");

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/users/signup", form);
      onSuccess();
    } catch {
      setError("Signup failed. Please check details and try again.");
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
        <Label>User ID</Label>
        <div className="relative">
          <IdCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={form.user_id}
            onChange={(e) => handleChange("user_id", e.target.value)}
            placeholder="Enter user ID"
            className="pl-10"
            required
          />
        </div>
      </div>

      {/* Full Name */}
      <div className="space-y-1.5">
        <Label>Full Name</Label>
        <div className="relative">
          <UserPlus className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={form.full_name}
            onChange={(e) => handleChange("full_name", e.target.value)}
            placeholder="Enter full name"
            className="pl-10"
            required
          />
        </div>
      </div>

      {/* Department */}
      <div className="space-y-1.5">
        <Label>Department</Label>
        <div className="relative">
          <Briefcase className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={form.department}
            onChange={(e) => handleChange("department", e.target.value)}
            placeholder="Department"
            className="pl-10"
          />
        </div>
      </div>

      {/* Designation */}
      <div className="space-y-1.5">
        <Label>Designation</Label>
        <Input
          value={form.designation}
          onChange={(e) => handleChange("designation", e.target.value)}
          placeholder="Designation"
        />
      </div>

      {/* Contact */}
      <div className="space-y-1.5">
        <Label>Contact Number</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={form.contact_no}
            onChange={(e) => handleChange("contact_no", e.target.value)}
            placeholder="Contact number"
            className="pl-10"
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <Label>Email</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="Email address"
            className="pl-10"
          />
        </div>
      </div>

      {/* Role */}
      <div className="space-y-1.5">
        <Label>Role</Label>
        <Select
          value={form.role}
          onValueChange={(value) => handleChange("role", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="USER">User</SelectItem>
            <SelectItem value="MAINTAINER">Maintainer</SelectItem>
            <SelectItem value="ADMIN">Admin</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full">
        Create Account
      </Button>
    </form>
  );
};

export default SignupForm;
