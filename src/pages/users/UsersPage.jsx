import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, updateUserRole, updateUser, deleteUser } from "../../store/features/erp/erpSlice";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Plus, Check, X, Shield, Edit, Trash2, Search } from "lucide-react";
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
import { PageHeader } from "../../components/layout/PageHeader";
import { PremiumPagination } from "../../components/common/PremiumPagination";

const userSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  username: z.string().min(3, { message: "Username must be at least 3 characters." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  branch: z.string().min(1, { message: "Select a branch." }),
  active: z.boolean().default(true),
});

const mappingSchema = z.object({
  userId: z.string().min(1, { message: "Select a user." }),
  roleName: z.string().min(1, { message: "Select a role." }),
});

export default function UsersPage() {
  const dispatch = useDispatch();
  const { users, roles } = useSelector((state) => state.erp);
  const currentUser = useSelector((state) => state.auth.user);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("users");
  const [editingUser, setEditingUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 5;

  // Search logic
  const filteredUsers = users.filter(u => {
    const s = searchTerm.toLowerCase().trim();
    return !s ||
      u.name.toLowerCase().includes(s) ||
      u.email.toLowerCase().includes(s) ||
      u.username.toLowerCase().includes(s);
  });

  // Reset pagination on search
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const userForm = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: { name: "", email: "", username: "", password: "", branch: "", active: true },
  });

  const mappingForm = useForm({
    resolver: zodResolver(mappingSchema),
    defaultValues: { userId: "", roleName: "" },
  });

  const onUserSubmit = (data) => {
    if (editingUser) {
      dispatch(updateUser({ ...data, id: editingUser.id }));
      toast.success("User Updated", {
        description: `Account details for ${data.name} have been updated.`,
      });
    } else {
      const newUser = {
        ...data,
        id: `U-${Math.floor(100 + Math.random() * 900)}`,
        role: "Viewer",
      };
      dispatch(addUser(newUser));
      toast.success("User Created", {
        description: `${newUser.name} has been added to the system as a Viewer.`,
      });
    }
    setIsDialogOpen(false);
    setEditingUser(null);
    userForm.reset();
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    userForm.reset(user);
    setIsDialogOpen(true);
  };

  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(id));
      toast.error("User Deleted", {
        description: "The user account has been permanently removed.",
      });
    }
  };

  const onMappingSubmit = (data) => {
    const user = users.find(u => u.id === data.userId);
    if (user?.role === "Admin" || user?.username === currentUser?.username) {
      toast.error("Permission Denied", {
        description: "Protected accounts cannot have their roles reassigned.",
      });
      return;
    }
    dispatch(updateUserRole({ id: data.userId, role: data.roleName }));
    toast.success("Role Mapping Updated", {
      description: `Security role '${data.roleName}' assigned to ${user?.name}.`,
    });
    mappingForm.reset();
  };

  return (
    <div className="space-y-6 relative">
      <PageHeader
        title="User Management"
        subtitle="Securely manage system accounts, branch assignments, and security protocols."
        actions={
          activeTab === "users" && (
            <Dialog open={isDialogOpen} onOpenChange={(val) => {
              setIsDialogOpen(val);
              if (!val) setEditingUser(null);
            }}>
              <DialogTrigger asChild>
                <Button className="shadow-lg h-12 px-6 rounded-xl font-bold transition-all hover:scale-105 active:scale-95">
                  <Plus className="mr-2 h-5 w-5" /> New User
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
                </DialogHeader>
                <Form {...userForm}>
                  <form onSubmit={userForm.handleSubmit(onUserSubmit)} className="space-y-4 py-4">
                    <FormField
                      control={userForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={userForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl><Input type="email" placeholder="john@example.com" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={userForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl><Input placeholder="john_d" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={userForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl><Input type="password" placeholder="******" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={userForm.control}
                        name="branch"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Branch</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="HQ">HQ</SelectItem>
                                <SelectItem value="Mumbai">Mumbai</SelectItem>
                                <SelectItem value="Delhi">Delhi</SelectItem>
                                <SelectItem value="Bangalore">Bangalore</SelectItem>
                                <SelectItem value="Chennai">Chennai</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={userForm.control}
                      name="active"
                      render={({ field }) => (
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="active"
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <label htmlFor="active" className="text-sm font-medium leading-none">Active Account</label>
                        </div>
                      )}
                    />
                    <div className="pt-4 flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                      <Button type="submit">{editingUser ? 'Update User' : 'Create User'}</Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <Tabs defaultValue="users" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-[400px] grid-cols-2">
          <TabsTrigger value="users">User List</TabsTrigger>
          <TabsTrigger value="mapping">Role Mapping</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="mt-4">
          <Card className="shadow-2xl border-none overflow-hidden bg-white">
            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
            <CardHeader className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:items-center sm:justify-between pb-4 border-b">
              <div>
                <CardTitle className="text-xl font-bold text-slate-900">System Access Directory</CardTitle>
                <CardDescription className="text-xs font-medium text-slate-500">View and manage system credentials for all staff members.</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search users..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto max-h-[400px] overflow-y-auto">
                <Table className="relative">
                  <TableHeader className="sticky top-0 bg-secondary z-10 shadow-sm">
                    <TableRow>
                      <TableHead>User ID</TableHead>
                      <TableHead>Name & Email</TableHead>
                      <TableHead>Username</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedUsers.map((u) => (
                      <TableRow key={u.id} className={u.username === currentUser?.username ? "bg-primary/5" : ""}>
                        <TableCell className="font-medium">{u.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div>
                              <p className="font-semibold">{u.name} {u.username === currentUser?.username && <span className="ml-1 text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full uppercase tracking-tighter font-bold">You</span>}</p>
                              <p className="text-xs text-muted-foreground">{u.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{u.username}</TableCell>
                        <TableCell>{u.branch}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                            <Shield className="mr-1 h-3 w-3" /> {u.role || 'None'}
                          </span>
                        </TableCell>
                        <TableCell>
                          {u.active ? (
                            <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                              <Check className="mr-1 h-3 w-3" /> Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                              <X className="mr-1 h-3 w-3" /> Inactive
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50 disabled:opacity-30"
                              onClick={() => handleEditUser(u)}
                              disabled={u.role === "Admin" || u.username === currentUser?.username}
                              title={u.role === "Admin" ? "Admin accounts cannot be edited" : "You cannot edit your own account here"}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50 disabled:opacity-30"
                              onClick={() => handleDeleteUser(u.id)}
                              disabled={u.role === "Admin" || u.username === currentUser?.username}
                              title={u.role === "Admin" ? "Admin accounts cannot be deleted" : "You cannot delete your own account"}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredUsers.length === 0 && (
                      <TableRow><TableCell colSpan={7} className="text-center py-4">No users found matching your search.</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Controls */}
              <PremiumPagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                itemsPerPage={itemsPerPage}
                totalItems={filteredUsers.length}
                startIndex={startIndex}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mapping" className="mt-6 flex justify-center">
          <Card className="w-full max-w-2xl shadow-2xl border-none overflow-hidden bg-white">
            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary"></div>
            <CardHeader className="text-center pb-2">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 ring-8 ring-primary/5">
                <Shield className="h-8 w-8 text-primary shadow-sm" />
              </div>
              <CardTitle className="text-3xl font-extrabold tracking-tight text-slate-900">Assign Security Role</CardTitle>
              <CardDescription className="text-base max-w-sm mx-auto mt-2">
                Elevate or restrict user access permissions with a single click.
              </CardDescription>
            </CardHeader>
            <Form {...mappingForm}>
              <form onSubmit={mappingForm.handleSubmit(onMappingSubmit)}>
                <CardContent className="space-y-8 px-8 py-6">
                  <FormField
                    control={mappingForm.control}
                    name="userId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-bold text-slate-700 uppercase tracking-wider">Target System User</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-14 border-slate-200 focus:ring-primary/20 shadow-sm text-lg">
                              <SelectValue placeholder="Search and select a user..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="max-h-[300px]">
                            {users.filter(u => u.username !== currentUser?.username && u.role !== "Admin").map((u) => (
                              <SelectItem key={u.id} value={u.id}>
                                <div className="flex flex-col py-1">
                                  <span className="font-bold text-slate-900">{u.name}</span>
                                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">
                                    ID: {u.id} • {u.username} • {u.branch}
                                  </span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-500 font-medium mt-1" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={mappingForm.control}
                    name="roleName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-bold text-slate-700 uppercase tracking-wider">Access Privilege Role</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-14 border-slate-200 focus:ring-primary/20 shadow-sm text-lg">
                              <SelectValue placeholder="Select access level..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {roles.map((r) => (
                              <SelectItem key={r.name} value={r.name}>
                                <div className="flex flex-col py-1">
                                  <span className="font-bold text-primary">{r.name}</span>
                                  <span className="text-xs text-muted-foreground truncate max-w-[400px]">
                                    {r.description}
                                  </span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-500 font-medium mt-1" />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <div className="p-8 pt-0">
                  <Button
                    type="submit"
                    className="w-full h-14 text-lg font-bold shadow-xl bg-primary hover:bg-primary/90 transition-all transform active:scale-[0.98]"
                  >
                    Confirm & Update Mapping
                  </Button>
                  <p className="text-center text-[10px] text-muted-foreground mt-4 uppercase tracking-[0.2em] font-bold opacity-50">
                    Changes take effect immediately across all system modules
                  </p>
                </div>
              </form>
            </Form>
          </Card>
        </TabsContent>
      </Tabs>
    </div >
  );
}
