import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../store/features/auth/authSlice";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { Truck, ShieldCheck, Mail, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../components/ui/form";

import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

export default function LoginPage() {
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.erp.users);

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    setError("");
    const user = users.find((u) => u.email === data.email && u.password === data.password);
    if (user) {
      if (!user.active) {
        setError("Your account is inactive. Please contact admin.");
        toast.error("Account Inactive", {
          description: "Please contact your system administrator."
        });
        return;
      }
      dispatch(loginUser(user));
      toast.success("Login Successful", {
        description: `Welcome back, ${user.name}!`,
      });
      navigate("/app/dashboard");
    } else {
      setError("Invalid credentials. Please try again.");
      toast.error("Authentication Failed", {
        description: "Please check your email and password."
      });
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-primary/20 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md px-4 py-8 animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
              <Truck className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white italic uppercase">
              Logi<span className="text-blue-500">sys</span>
            </h1>
          </div>
        </div>

        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-md dark:bg-slate-900/95 border-t-4 border-t-blue-600">
          <CardHeader className="space-y-1 text-center pb-8">
            <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">Welcome Back</CardTitle>
            <CardDescription className="text-slate-500 dark:text-slate-400 font-medium">
              Securely access your logistics dashboard
            </CardDescription>
          </CardHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-5">
                {error && (
                  <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600 font-semibold border border-red-200">
                    <ShieldCheck className="h-4 w-4" />
                    {error}
                  </div>
                )}

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</FormLabel>
                      <FormControl>
                        <div className="relative group">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                          <Input
                            placeholder="admin@logisys.com"
                            className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white focus:ring-blue-500 text-slate-900"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-500 font-medium" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-bold text-slate-700 dark:text-slate-300">Password</FormLabel>
                      <FormControl>
                        <div className="relative group">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                          <Input
                            type="password"
                            placeholder="••••••••"
                            className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white focus:ring-blue-500 text-slate-900"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-500 font-medium" />
                    </FormItem>
                  )}
                />

                {/* <div className="pt-2">
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 dark:bg-slate-800/50 dark:border-slate-700">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Quick Login Access</p>
                    <div className="grid grid-cols-1 gap-2">
                      <div className="flex justify-between items-center bg-white dark:bg-slate-900 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <span className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">Admin: <span className="text-slate-900 dark:text-slate-200">admin@logisys.com</span></span>
                        <span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold border border-blue-100">password</span>
                      </div>
                      <div className="flex justify-between items-center bg-white dark:bg-slate-900 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <span className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">Manager: <span className="text-slate-900 dark:text-slate-200">rahul.m@test.com</span></span>
                        <span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold border border-blue-100">password</span>
                      </div>
                    </div>
                  </div>
                </div> */}
              </CardContent>
              <CardFooter className="pt-2">
                <Button type="submit" className="w-full h-12 text-base font-bold bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 transition-all hover:shadow-xl shadow-slate-900/20">
                  Sign In to Logisys
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        {/* <p className="mt-8 text-center text-xs font-medium text-slate-500 tracking-wide">
          &copy; {new Date().getFullYear()} Logisys ERP Solutions. All rights reserved.
        </p> */}
      </div>
    </div>

  );
}
