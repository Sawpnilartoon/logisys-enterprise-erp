import React from "react";
import { useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";

export default function ProfilePage() {
  const { user } = useSelector((state) => state.auth);

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Your Profile</h2>
        <p className="text-muted-foreground">Manage your account information and preferences.</p>
      </div>

      <Card className="shadow-2xl border-none overflow-hidden bg-white">
        <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
        <CardHeader className="text-center pb-4 pt-8">
          <div className="flex justify-center mb-4">
            <Avatar className="h-28 w-28 border-4 border-white shadow-2xl ring-4 ring-blue-50">
              <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-4xl font-bold">
                {user.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </div>
          <CardTitle className="text-3xl font-black tracking-tight text-slate-900">{user.name}</CardTitle>
          <CardDescription className="text-sm font-semibold text-slate-500">@{user.username}</CardDescription>
          <div className="flex justify-center mt-3">
            <Badge className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-full uppercase text-[10px] font-black tracking-[0.2em] shadow-lg shadow-blue-200">
              {user.role}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-8 px-8 pb-10 pt-6 border-t border-slate-100 bg-slate-50/30">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-muted-foreground">Email Address</Label>
              <p className="font-medium">{user.email}</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Assigned Branch</Label>
              <p className="font-medium">{user.branch}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-muted-foreground">User ID</Label>
              <p className="font-medium">{user.id}</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Account Status</Label>
              <p>
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                  Active
                </span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Keep your account secure.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <p className="text-sm text-muted-foreground italic">Password management is disabled in session-based demo mode.</p>
        </CardContent>
      </Card> */}
    </div>
  );
}
