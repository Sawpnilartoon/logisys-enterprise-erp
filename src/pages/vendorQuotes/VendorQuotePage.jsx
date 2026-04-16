import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addQuote, updateQuoteStatus } from "../../store/features/erp/erpSlice";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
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

import { toast } from "sonner";

const quoteSchema = z.object({
  inquiryId: z.string().min(1, { message: "Select an inquiry." }),
  vendorName: z.string().min(2, { message: "Vendor name is required." }),
  quotedAmount: z.string().min(1, { message: "Enter quoted amount." }),
  transitDays: z.string().min(1, { message: "Enter transit days." }),
  notes: z.string().optional(),
});

export default function VendorQuotePage() {
  const dispatch = useDispatch();
  const { inquiries, quotes, roleAccess } = useSelector((state) => state.erp);
  const user = useSelector((state) => state.auth.user);

  const userAccess = roleAccess.find(
    (ra) => ra.roleName === user?.role && (ra.branch === "any" || ra.branch === user?.branch)
  );

  const canAdd = user?.role === "Admin" || userAccess?.canAdd;
  const canEdit = user?.role === "Admin" || userAccess?.canEdit;

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const form = useForm({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      inquiryId: "",
      vendorName: "",
      quotedAmount: "",
      transitDays: "",
      notes: "",
    },
  });

  const onSubmit = (data) => {
    const newQuote = {
      ...data,
      id: `Q-${Math.floor(100 + Math.random() * 899)}`,
      status: "Pending",
      quotedAmount: Number(data.quotedAmount),
      transitDays: Number(data.transitDays),
    };
    dispatch(addQuote(newQuote));
    toast.success("Quote Submitted", {
      description: `New quote ${newQuote.id} from ${newQuote.vendorName} added successfully.`,
    });
    setIsDialogOpen(false);
    form.reset();
  };

  const handleStatusUpdate = (id, newStatus) => {
    dispatch(updateQuoteStatus({ id, status: newStatus }));
    if (newStatus === 'Approved') {
      toast.success("Quote Approved", {
        description: `Quote ${id} has been marked as approved.`,
      });
    } else if (newStatus === 'Rejected') {
      toast.error("Quote Rejected", {
        description: `Quote ${id} has been marked as rejected.`,
      });
    }
  };

  const filteredQuotes = quotes.filter((q) => {
    const search = searchTerm.toLowerCase().trim();
    return !search ||
      q.inquiryId.toLowerCase().includes(search) ||
      q.vendorName.toLowerCase().includes(search) ||
      q.status.toLowerCase().includes(search);
  });

  const totalPages = Math.ceil(filteredQuotes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedQuotes = filteredQuotes.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Vendor Quotes</h2>
          <p className="text-muted-foreground">Manage and track all vendor price submissions.</p>
        </div>
        {canAdd && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-md">
                <Plus className="mr-2 h-4 w-4" /> Add Vendor Quote
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[550px]">
              <DialogHeader>
                <DialogTitle>Entry Vendor Quote</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                  <FormField
                    control={form.control}
                    name="inquiryId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Inquiry</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose an inquiry" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {inquiries.filter(i => i.status !== 'Approved').map((inq) => (
                              <SelectItem key={inq.id} value={inq.id}>{inq.id} - {inq.customerName}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="vendorName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vendor Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter vendor name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="quotedAmount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quoted Amount (₹)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="50000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="transitDays"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Transit Days</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="5" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Remarks / Transit Notes</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g. Include insurance, direct route..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="pt-4 flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                    <Button type="submit">Submit Quote</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Card className="shadow-2xl border-none overflow-hidden bg-white">
        <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
        <CardHeader className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:items-center sm:justify-between pb-4 border-b">
          <div>
            <CardTitle className="text-xl font-bold text-slate-900">Quotes Overview Repository</CardTitle>
            <CardDescription className="text-xs font-medium text-slate-500 text-slate-500">Review and compare commercial quotes from verified vendors.</CardDescription>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search quotes..."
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
                  <TableHead>Quote Id</TableHead>
                  <TableHead>Inquiry Id</TableHead>
                  <TableHead>Vendor Name</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Transit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedQuotes.length > 0 ? (
                  paginatedQuotes.map((q) => (
                    <TableRow key={q.id}>
                      <TableCell className="font-medium">{q.id}</TableCell>
                      <TableCell>{q.inquiryId}</TableCell>
                      <TableCell className="font-semibold">{q.vendorName}</TableCell>
                      <TableCell className="font-mono">₹{q.quotedAmount?.toLocaleString()}</TableCell>
                      <TableCell>{q.transitDays} Days</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${q.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                          q.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                          {q.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-1">
                          {canEdit && q.status === 'Pending' && (
                            <>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                                onClick={() => handleStatusUpdate(q.id, 'Approved')}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 text-red-600 border-red-200 hover:bg-red-50"
                                onClick={() => handleStatusUpdate(q.id, 'Rejected')}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-primary"
                            onClick={() => {
                              setSelectedQuote(q);
                              setIsViewOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">No quotes matching your search.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between space-x-2 py-4">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredQuotes.length)} of {filteredQuotes.length} entries
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center justify-center text-sm font-medium w-8 h-8 rounded-md bg-primary text-primary-foreground">
                  {currentPage}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quote View Modal */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Quote Details: {selectedQuote?.id}</DialogTitle>
          </DialogHeader>
          {selectedQuote && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="col-span-2 border p-3 rounded-lg bg-muted/30">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase">Vendor</p>
                  <p className="text-lg font-bold">{selectedQuote.vendorName}</p>
                </div>
                <div className="p-3 bg-secondary/20 rounded-lg">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase">Inquiry ID</p>
                  <p className="font-semibold">{selectedQuote.inquiryId}</p>
                </div>
                <div className="p-3 bg-secondary/20 rounded-lg">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase">Status</p>
                  <p className={`font-bold ${selectedQuote.status === 'Approved' ? 'text-emerald-600' : 'text-amber-600'}`}>{selectedQuote.status}</p>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase">Quoted Amount</p>
                  <p className="text-xl font-bold text-primary">₹{selectedQuote.quotedAmount?.toLocaleString()}</p>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="text-muted-foreground font-medium text-xs mb-1 uppercase">Transit Time</p>
                  <p className="text-lg font-semibold">{selectedQuote.transitDays} Business Days</p>
                </div>
                {selectedQuote.notes && (
                  <div className="col-span-2 pt-2">
                    <p className="text-muted-foreground font-medium text-xs mb-1 uppercase">Vendor Remarks</p>
                    <p className="p-3 bg-muted rounded-md text-slate-700 italic border-l-4 border-primary/20">"{selectedQuote.notes}"</p>
                  </div>
                )}
              </div>
              <div className="flex justify-end pt-4 space-x-2">
                <Button variant="outline" onClick={() => window.print()} className="flex items-center">
                  <Printer className="h-4 w-4 mr-2" /> Print Details
                </Button>
                <Button onClick={() => setIsViewOpen(false)}>Close Window</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
