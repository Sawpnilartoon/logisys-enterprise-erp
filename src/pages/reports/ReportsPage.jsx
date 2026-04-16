import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Input } from "../../components/ui/input";
import { Printer, FileSpreadsheet } from "lucide-react";

export default function ReportsPage() {
  const { inquiries, quotes } = useSelector((state) => state.erp);

  // Filtersd
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState("All");
  const [quoteStatusFilter, setQuoteStatusFilter] = useState("All");
  const [searchInquiry, setSearchInquiry] = useState("");
  const [searchQuote, setSearchQuote] = useState("");

  const filteredInquiries = inquiries.filter((inq) => {
    const search = searchInquiry.trim().toLowerCase();
    const matchStatus = inquiryStatusFilter === "All" || inq.status === inquiryStatusFilter;
    const matchSearch = !search || inq.customerName.toLowerCase().includes(search) || inq.id.toLowerCase().includes(search);
    return matchStatus && matchSearch;
  });

  const filteredQuotes = quotes.filter((q) => {
    const search = searchQuote.trim().toLowerCase();
    const matchStatus = quoteStatusFilter === "All" || q.status === quoteStatusFilter;
    const matchSearch = !search || q.vendorName?.toLowerCase().includes(search) || q.inquiryId.toLowerCase().includes(search);
    return matchStatus && matchSearch;
  });

  const handlePrint = (elementId, title) => {
    const printContent = document.getElementById(elementId);
    if (!printContent) return;

    const windowPrint = window.open('', '', 'width=1000,height=800');
    windowPrint.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
            body { 
              font-family: 'Inter', -apple-system, sans-serif; 
              color: #1e293b;
              line-height: 1.5;
              padding: 40px; 
            }
            .header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #e2e8f0;
              padding-bottom: 20px;
            }
            .logo {
              font-size: 24px;
              font-weight: 700;
              color: #0f172a;
              letter-spacing: -0.025em;
            }
            .report-info {
              text-align: right;
            }
            .report-info p {
              margin: 0;
              font-size: 12px;
              color: #64748b;
            }
            h2 { 
              margin-top: 0; 
              font-size: 20px;
              font-weight: 700;
              color: #0f172a;
            }
            table { 
              width: 100%; 
              border-collapse: separate; 
              border-spacing: 0;
              margin-top: 20px; 
            }
            th { 
              background-color: #f8fafc; 
              color: #475569;
              font-weight: 600;
              font-size: 12px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              padding: 12px 15px;
              text-align: left;
              border-bottom: 1px solid #e2e8f0;
            }
            td { 
              padding: 12px 15px;
              font-size: 13px;
              border-bottom: 1px solid #f1f5f9;
              color: #334155;
            }
            .status {
              display: inline-block;
              padding: 2px 8px;
              border-radius: 9999px;
              font-size: 11px;
              font-weight: 600;
            }
            .status-pending { background: #fef3c7; color: #92400e; }
            .status-quoted { background: #dbeafe; color: #1e40af; }
            .status-approved { background: #d1fae5; color: #065f46; }
            .status-rejected { background: #fee2e2; color: #991b1b; }
            @media print { 
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">🚛 LogiSys ERP</div>
            <div class="report-info">
              <h2>${title}</h2>
              <p>Generated on: ${new Date().toLocaleDateString()}</p>
              <p>System Export</p>
            </div>
          </div>
          ${printContent.outerHTML}
          <div style="margin-top: 40px; font-size: 10px; color: #94a3b8; text-align: center;">
            LogiSys ERP - Enterprise Solutions for Modern Logistics. All rights reserved.
          </div>
        </body>
      </html>
    `);
    windowPrint.document.close();
    windowPrint.focus();
    setTimeout(() => {
      windowPrint.print();
      windowPrint.close();
    }, 500);
  };

  const handleExportCSV = (data, filename) => {
    if (data.length === 0) {
      alert("No data available to export.");
      return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(","),
      ...data.map(row => headers.map(header => {
        let val = row[header] === null || row[header] === undefined ? "" : row[header];
        val = String(val).replace(/,/g, ";"); // Avoid CSV break
        return `"${val}"`;
      }).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Reports & Analytics</h2>
        <p className="text-muted-foreground">Generate, filter, and print reports for inquiries and vendor quotes.</p>
      </div>

      <Tabs defaultValue="inquiries" className="w-full">
        <TabsList className="grid w-full max-w-[400px] grid-cols-2">
          <TabsTrigger value="inquiries">Inquiry Report</TabsTrigger>
          <TabsTrigger value="quotes">Vendor Quotes Report</TabsTrigger>
        </TabsList>

        <TabsContent value="inquiries" className="mt-4 space-y-4">
          <Card className="shadow-2xl border-none overflow-hidden bg-white">
            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
            <CardHeader className="flex flex-col sm:flex-row justify-between sm:items-center pb-4 space-y-2 sm:space-y-0 border-b">
              <div>
                <CardTitle className="text-xl font-bold text-slate-900">Inquiry Master Log</CardTitle>
                <CardDescription className="text-xs font-medium text-slate-500">Comprehensive audit trail of all logistics inquiries.</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => handlePrint('inquiry-report-table', 'Inquiry Report')}>
                  <Printer className="mr-2 h-4 w-4" /> Print
                </Button>
                <Button variant="default" onClick={() => handleExportCSV(filteredInquiries, 'Inquiry_Report')}>
                  <FileSpreadsheet className="mr-2 h-4 w-4" /> Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-2 mb-4">
                <Input
                  placeholder="Search by ID or Customer..."
                  value={searchInquiry}
                  onChange={(e) => setSearchInquiry(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === " " && e.currentTarget.value.length === 0) e.preventDefault();
                  }}
                  className="max-w-[300px]"
                />
                <Select value={inquiryStatusFilter} onValueChange={setInquiryStatusFilter}>
                  <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Status</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Quoted">Quoted</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border p-2 bg-white" id="inquiry-report-table">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Route</TableHead>
                      <TableHead>Material</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInquiries.length > 0 ? (
                      filteredInquiries.map((inq) => (
                        <TableRow key={inq.id}>
                          <TableCell className="font-medium">{inq.id}</TableCell>
                          <TableCell>{inq.date}</TableCell>
                          <TableCell>{inq.customerName}</TableCell>
                          <TableCell>{inq.fromLoc} - {inq.toLoc}</TableCell>
                          <TableCell>{inq.materialType} ({inq.weight})</TableCell>
                          <TableCell>{inq.status}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow><TableCell colSpan={6} className="text-center">No data found</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quotes" className="mt-4 space-y-4">
          <Card className="shadow-2xl border-none overflow-hidden bg-white">
            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-primary opacity-90"></div>
            <CardHeader className="flex flex-col sm:flex-row justify-between sm:items-center pb-4 space-y-2 sm:space-y-0 border-b">
              <div>
                <CardTitle className="text-xl font-bold text-slate-900">Commercial Quote Ledger</CardTitle>
                <CardDescription className="text-xs font-medium text-slate-500">Consolidated history of vendor pricing submissions.</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => handlePrint('quote-report-table', 'Vendor Quote Report')}>
                  <Printer className="mr-2 h-4 w-4" /> Print
                </Button>
                <Button variant="default" onClick={() => handleExportCSV(filteredQuotes, 'Vendor_Quotes_Report')}>
                  <FileSpreadsheet className="mr-2 h-4 w-4" /> Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-2 mb-4">
                <Input
                  placeholder="Search by Vendor or Inquiry ID..."
                  value={searchQuote}
                  onChange={(e) => setSearchQuote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === " " && e.currentTarget.value.length === 0) e.preventDefault();
                  }}
                  className="max-w-[300px]"
                />
                <Select value={quoteStatusFilter} onValueChange={setQuoteStatusFilter}>
                  <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Status</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border p-2 bg-white" id="quote-report-table">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Quote ID</TableHead>
                      <TableHead>Inquiry ref</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQuotes.length > 0 ? (
                      filteredQuotes.map((q) => (
                        <TableRow key={q.id}>
                          <TableCell className="font-medium">{q.id}</TableCell>
                          <TableCell>{q.inquiryId}</TableCell>
                          <TableCell>{q.vendorName}</TableCell>
                          <TableCell>${q.quotedAmount}</TableCell>
                          <TableCell>{q.status}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow><TableCell colSpan={5} className="text-center">No data found</TableCell></TableRow>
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
