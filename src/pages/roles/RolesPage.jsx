import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Label } from "../../components/ui/label";
import { addRole, addRoleAccess, updateRoleAccess, deleteRoleAccess } from "../../store/features/erp/erpSlice";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Plus, Check, Edit, Trash2, Search } from "lucide-react";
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

const roleSchema = z.object({
  name: z.string().min(2, { message: "Role name must be at least 2 characters." }),
  description: z.string().min(5, { message: "Description must be at least 5 characters." }),
});

const accessSchema = z.object({
  roleName: z.string().min(1, { message: "Select a role." }),
  branch: z.string().min(1, { message: "Branch is required." }),
  canView: z.boolean(),
  canAdd: z.boolean(),
  canEdit: z.boolean(),
  canDelete: z.boolean(),
});

export default function RolesPage() {
  const dispatch = useDispatch();
  const { roles, roleAccess } = useSelector((state) => state.erp);

  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);
  const [isAccessDialogOpen, setIsAccessDialogOpen] = useState(false);
  const [editingAccess, setEditingAccess] = useState(null);
  const [roleSearch, setRoleSearch] = useState("");
  const [accessSearch, setAccessSearch] = useState("");

  const roleForm = useForm({
    resolver: zodResolver(roleSchema),
    defaultValues: { name: "", description: "" },
  });

  const accessForm = useForm({
    resolver: zodResolver(accessSchema),
    defaultValues: {
      roleName: "",
      branch: "",
      canView: false,
      canAdd: false,
      canEdit: false,
      canDelete: false,
    },
  });

  const onRoleSubmit = (data) => {
    dispatch(addRole(data));
    toast.success("New Role Created", {
      description: `Role '${data.name}' has been added to the system directory.`,
    });
    setIsRoleDialogOpen(false);
    roleForm.reset();
  };

  const onAccessSubmit = (data) => {
    if (editingAccess) {
      dispatch(updateRoleAccess(data));
      toast.success("Access Permissions Updated", {
        description: `Authorization matrix for ${data.roleName} in ${data.branch} updated.`,
      });
    } else {
      dispatch(addRoleAccess(data));
      toast.success("Branch Access Assigned", {
        description: `New permission set assigned to ${data.roleName} for branch ${data.branch}.`,
      });
    }
    setIsAccessDialogOpen(false);
    setEditingAccess(null);
    accessForm.reset();
  };

  const handleEditAccess = (ra) => {
    setEditingAccess(ra);
    accessForm.reset(ra);
    setIsAccessDialogOpen(true);
  };

  const handleDeleteAccess = (ra) => {
    if (window.confirm(`Delete access for ${ra.roleName} in ${ra.branch}?`)) {
      dispatch(deleteRoleAccess({ roleName: ra.roleName, branch: ra.branch }));
    }
  };

  const filteredRoles = roles.filter(r =>
    r.name.toLowerCase().includes(roleSearch.toLowerCase()) ||
    r.description.toLowerCase().includes(roleSearch.toLowerCase())
  );

  const filteredAccess = roleAccess.filter(ra =>
    ra.roleName.toLowerCase().includes(accessSearch.toLowerCase()) ||
    ra.branch.toLowerCase().includes(accessSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Roles & Permissions</h2>
          <p className="text-muted-foreground">Manage roles and branch-wise access levels.</p>
        </div>
      </div>

      <Tabs defaultValue="roles" className="w-full">
        <TabsList className="grid w-full max-w-[400px] grid-cols-2">
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="access">Branch Access</TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="mt-4 space-y-4">
          <div className="flex justify-end">
            <Dialog open={isRoleDialogOpen} onOpenChange={setIsRoleDialogOpen}>
              <DialogTrigger asChild>
                <Button><Plus className="mr-2 h-4 w-4" /> Create Role</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Role</DialogTitle>
                </DialogHeader>
                <Form {...roleForm}>
                  <form onSubmit={roleForm.handleSubmit(onRoleSubmit)} className="space-y-4 py-4">
                    <FormField
                      control={roleForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Role Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Supervisor" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={roleForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Input placeholder="Role scope and purpose" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />
                    <div className="pt-4 flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setIsRoleDialogOpen(false)}>Cancel</Button>
                      <Button type="submit">Save Role</Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="shadow-2xl border-none overflow-hidden bg-white">
            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
            <CardHeader className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:items-center sm:justify-between pb-4 border-b">
              <div>
                <CardTitle className="text-xl font-bold text-slate-900">System Governance Roles</CardTitle>
                <CardDescription className="text-xs font-medium text-slate-500">Define administrative and operational roles for the entire platform.</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search roles..."
                  className="pl-8"
                  value={roleSearch}
                  onChange={(e) => setRoleSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto max-h-[300px] overflow-y-auto">
                <Table className="relative">
                  <TableHeader className="sticky top-0 bg-secondary z-10 shadow-sm">
                    <TableRow>
                      <TableHead>Role Name</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRoles.map((r) => (
                      <TableRow key={r.name}>
                        <TableCell className="font-medium">{r.name}</TableCell>
                        <TableCell>{r.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="access" className="mt-4 space-y-4">
          <div className="flex justify-end">
            <Dialog open={isAccessDialogOpen} onOpenChange={setIsAccessDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => {
                  setEditingAccess(null);
                  accessForm.reset({
                    roleName: "",
                    branch: "",
                    canView: false,
                    canAdd: false,
                    canEdit: false,
                    canDelete: false,
                  });
                }}>
                  <Plus className="mr-2 h-4 w-4" /> Assign Access
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>{editingAccess ? "Edit Branch Access" : "Branch-wise Role Access"}</DialogTitle>
                </DialogHeader>
                <Form {...accessForm}>
                  <form onSubmit={accessForm.handleSubmit(onAccessSubmit)} className="space-y-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={accessForm.control}
                        name="roleName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Role</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              disabled={!!editingAccess}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Role" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {roles.map((r) => <SelectItem key={r.name} value={r.name}>{r.name}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-red-500" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={accessForm.control}
                        name="branch"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Branch</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. HQ" {...field} disabled={!!editingAccess} />
                            </FormControl>
                            <FormMessage className="text-red-500" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="space-y-4 pt-4 border-t">
                      <Label className="text-base font-semibold">Permissions</Label>
                      <div className="grid grid-cols-2 gap-4">
                        {['canView', 'canAdd', 'canEdit', 'canDelete'].map((perm) => (
                          <FormField
                            key={perm}
                            control={accessForm.control}
                            name={perm}
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                <FormControl>
                                  <input
                                    type="checkbox"
                                    checked={field.value}
                                    onChange={field.onChange}
                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                  />
                                </FormControl>
                                <FormLabel className="capitalize font-normal cursor-pointer">
                                  {perm.replace('can', '')}
                                </FormLabel>
                              </FormItem>
                            )}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setIsAccessDialogOpen(false)}>Cancel</Button>
                      <Button type="submit">Save Access</Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="shadow-2xl border-none overflow-hidden bg-white">
            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
            <CardHeader className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:items-center sm:justify-between pb-4 border-b">
              <div>
                <CardTitle className="text-xl font-bold text-slate-900">Branch Authorization Matrix</CardTitle>
                <CardDescription className="text-xs font-medium text-slate-500">Configure granular access permissions across multiple logistical branches.</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search permission branch/role..."
                  className="pl-8"
                  value={accessSearch}
                  onChange={(e) => setAccessSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto max-h-[400px] overflow-y-auto">
                <Table className="relative">
                  <TableHeader className="sticky top-0 bg-secondary z-10 shadow-sm">
                    <TableRow>
                      <TableHead>Role</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead className="text-center">View</TableHead>
                      <TableHead className="text-center">Add</TableHead>
                      <TableHead className="text-center">Edit</TableHead>
                      <TableHead className="text-center">Delete</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAccess.length > 0 ? (
                      filteredAccess.map((ra, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">{ra.roleName}</TableCell>
                          <TableCell>{ra.branch}</TableCell>
                          <TableCell className="text-center">
                            {ra.canView && (
                              <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 shadow-sm">
                                <Check className="h-3 w-3 text-emerald-600 font-bold" />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {ra.canAdd && (
                              <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 shadow-sm">
                                <Check className="h-3 w-3 text-emerald-600 font-bold" />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {ra.canEdit && (
                              <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 shadow-sm">
                                <Check className="h-3 w-3 text-emerald-600 font-bold" />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {ra.canDelete && (
                              <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 shadow-sm">
                                <Check className="h-3 w-3 text-emerald-600 font-bold" />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                onClick={() => handleEditAccess(ra)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => handleDeleteAccess(ra)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow><TableCell colSpan={7} className="text-center h-24 text-muted-foreground">No branch access defined yet.</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
