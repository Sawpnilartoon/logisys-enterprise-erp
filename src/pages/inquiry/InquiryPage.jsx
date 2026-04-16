import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addInquiry } from "../../store/features/erp/erpSlice";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Plus, Search, Check, X, Eye, Printer } from "lucide-react";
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

import { PageHeader } from "../../components/layout/PageHeader";
import { PremiumPagination } from "../../components/common/PremiumPagination";
import { toast } from "sonner";

const inquirySchema = z.object({
  date: z.string().min(1, { message: "Date is required." }),
  customerName: z.string().min(2, { message: "Customer name must be at least 2 characters." }),
  fromLoc: z.string().min(2, { message: "Origin is required." }),
  toLoc: z.string().min(2, { message: "Destination is required." }),
  vehicleType: z.string().min(1, { message: "Select a vehicle type." }),
  materialType: z.string().min(2, { message: "Material type is required." }),
  weight: z.string().min(1, { message: "Weight is required." }),
  notes: z.string().optional(),
});

export default function InquiryPage() {
  const dispatch = useDispatch();
  const inquiries = useSelector((state) => state.erp.inquiries);
  const { roleAccess } = useSelector((state) => state.erp);
  const user = useSelector((state) => state.auth.user);

  const userAccess = roleAccess.find(
    (ra) => ra.roleName === user?.role && (ra.branch === "any" || ra.branch === user?.branch)
  );

  const canAdd = user?.role === "Admin" || userAccess?.canAdd;

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const form = useForm({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      customerName: "",
      fromLoc: "",
      toLoc: "",
      vehicleType: "",
      materialType: "",
      weight: "",
      notes: "",
    },
  });

  const onSubmit = (data) => {
    const newInquiry = {
      ...data,
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "Pending",
    };
    dispatch(addInquiry(newInquiry));
    toast.success("Inquiry Created", {
      description: `Inquiry ${newInquiry.id} for ${newInquiry.customerName} has been added successfully.`,
    });
    setIsDialogOpen(false);
    form.reset();
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const search = searchTerm.trim().toLowerCase();
    const matchesSearch = !search ||
      inq.id.toLowerCase().includes(search) ||
      inq.customerName.toLowerCase().includes(search) ||
      inq.fromLoc.toLowerCase().includes(search) ||
      inq.toLoc.toLowerCase().includes(search);

    const matchesStatus = statusFilter === "All" || inq.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredInquiries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedInquiries = filteredInquiries.slice(startIndex, startIndex + itemsPerPage);

  // Reset to page 1 on search or filter
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inquiry Registry"
        subtitle="Manage and track logistical requirements from initial request to final quote."
        actions={
          canAdd && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="shadow-lg h-12 px-6 rounded-xl font-bold transition-all hover:scale-105 active:scale-95">
                  <Plus className="mr-2 h-5 w-5" /> New Inquiry
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create Logistics Inquiry</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Customer Name</FormLabel>
                            <FormControl><Input placeholder="ABC Corp" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date</FormLabel>
                            <FormControl><Input type="date" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="fromLoc"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Origin (From)</FormLabel>
                            <FormControl><Input placeholder="Mumbai" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="toLoc"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Destination (To)</FormLabel>
                            <FormControl><Input placeholder="Delhi" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="vehicleType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Vehicle Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select vehicle" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Truck">Truck</SelectItem>
                                <SelectItem value="Trailer">Trailer</SelectItem>
                                <SelectItem value="Container">Container</SelectItem>
                                <SelectItem value="Van">Van</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="materialType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Material Type</FormLabel>
                            <FormControl><Input placeholder="Steel Coils" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="weight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Weight/Qty</FormLabel>
                          <FormControl><Input placeholder="20 Tons" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Notes (Optional)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Any special instructions..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="pt-4 flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                      <Button type="submit">Create Inquiry</Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <Card className="shadow-2xl border-none overflow-hidden bg-white">
        <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
        <CardHeader className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:items-center sm:justify-between pb-4 border-b">
          <div>
            <CardTitle className="text-xl font-bold text-slate-900">Inquiry Registry</CardTitle>
            <CardDescription className="text-xs font-medium text-slate-500">Track and manage all incoming logistics requirements.</CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search inquiries..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Quoted">Quoted</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto max-h-[400px] overflow-y-auto">
            <Table className="relative">
              <TableHeader className="sticky top-0 bg-secondary z-10 shadow-sm">
                <TableRow>
                  <TableHead>Inquiry No</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedInquiries.length > 0 ? (
                  paginatedInquiries.map((inq) => (
                    <TableRow key={inq.id}>
                      <TableCell className="font-medium">{inq.id}</TableCell>
                      <TableCell>{inq.customerName}</TableCell>
                      <TableCell>{inq.fromLoc} → {inq.toLoc}</TableCell>
                      <TableCell>{inq.vehicleType}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${inq.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                            inq.status === 'Quoted' ? 'bg-blue-100 text-blue-800' :
                              'bg-emerald-100 text-emerald-800'
                          }`}>
                          {inq.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 flex items-center text-primary"
                          onClick={() => {
                            setSelectedInquiry(inq);
                            setIsViewOpen(true);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-1" /> View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">No inquiries found.</TableCell>
                  </TableRow>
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
            totalItems={filteredInquiries.length}
            startIndex={startIndex}
          />
        </CardContent>
      </Card>

      {/* Inquiry Detail View Modal */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Inquiry Details: {selectedInquiry?.id}</DialogTitle>
          </DialogHeader>
          {selectedInquiry && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">Date</p>
                  <p className="font-semibold">{selectedInquiry.date}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">Status</p>
                  <p className={`font-semibold ${selectedInquiry.status === 'Approved' ? 'text-emerald-600' : 'text-amber-600'}`}>{selectedInquiry.status}</p>
                </div>
                <div className="col-span-2 border p-3 rounded-lg">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">Customer</p>
                  <p className="text-lg font-bold">{selectedInquiry.customerName}</p>
                </div>
                <div className="p-3">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">From Location</p>
                  <p className="font-semibold">{selectedInquiry.fromLoc}</p>
                </div>
                <div className="p-3">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">To Location</p>
                  <p className="font-semibold">{selectedInquiry.toLoc}</p>
                </div>
                <div className="p-3">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">Vehicle Type</p>
                  <p className="font-semibold">{selectedInquiry.vehicleType}</p>
                </div>
                <div className="p-3">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">Material / Weight</p>
                  <p className="font-semibold">{selectedInquiry.materialType} ({selectedInquiry.weight})</p>
                </div>
                {selectedInquiry.notes && (
                  <div className="col-span-2 pt-2 border-t">
                    <p className="text-muted-foreground font-medium text-xs mb-1 uppercase tracking-wider">Special Instructions</p>
                    <p className="italic text-muted-foreground">"{selectedInquiry.notes}"</p>
                  </div>
                )}
              </div>
              <div className="flex justify-end pt-4 space-x-2">
                <Button variant="outline" onClick={() => window.print()} className="flex items-center">
                  <Printer className="h-4 w-4 mr-2" /> Print
                </Button>
                <Button onClick={() => setIsViewOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
