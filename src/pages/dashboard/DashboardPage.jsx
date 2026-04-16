import React from "react";
import { useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { FileText, Clock, CheckCircle, Users } from "lucide-react";
import { PageHeader } from "../../components/layout/PageHeader";

export default function DashboardPage() {
  const { inquiries, quotes, vendors } = useSelector((state) => state.erp);

  const totalInquiries = inquiries.length;
  const pendingQuotes = quotes.filter((q) => q.status === "Pending").length;
  const approvedQuotes = quotes.filter((q) => q.status === "Approved").length;
  const totalVendors = vendors.length;

  const stats = [
    {
      title: "Total Inquiries",
      value: totalInquiries,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      borderColor: "border-t-blue-500",
    },
    {
      title: "Pending Quotes",
      value: pendingQuotes,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
      borderColor: "border-t-amber-500",
    },
    {
      title: "Approved Quotes",
      value: approvedQuotes,
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      borderColor: "border-t-emerald-500",
    },
    {
      title: "Vendors Count",
      value: totalVendors,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      borderColor: "border-t-purple-500",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard Overview" 
        subtitle="Real-time summary of logistics inquiries, active vendor quotes, and system performance." 
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-xl border-none overflow-hidden hover:shadow-2xl transition-all duration-300 bg-white group">
            <div className={`h-1.5 w-full ${stat.bgColor.replace('bg-', 'bg-opacity-80 bg-')} ${stat.color.replace('text-', 'bg-')}`}></div>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">
                {stat.title}
              </CardTitle>
              <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.color} transition-transform group-hover:scale-110 duration-300`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
              <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase">Live System Data</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
