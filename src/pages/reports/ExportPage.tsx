import React from 'react';
import { Download, FileText, FileSpreadsheet, File } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ExportPage: React.FC = () => {
  const exportFormats = [
    { id: 'pdf', name: 'PDF Document', description: 'Export as PDF file', icon: FileText },
    { id: 'excel', name: 'Excel Spreadsheet', description: 'Export as XLSX file', icon: FileSpreadsheet },
    { id: 'csv', name: 'CSV File', description: 'Export as CSV file', icon: File },
  ];

  const reportTypes = [
    { id: 'summary', name: 'Summary Report', description: 'Overview of all activities' },
    { id: 'detailed', name: 'Detailed Report', description: 'Comprehensive analysis' },
    { id: 'financial', name: 'Financial Report', description: 'Revenue and expenses' },
    { id: 'performance', name: 'Performance Report', description: 'KPIs and metrics' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Download className="h-6 w-6" />
          Export Reports
        </h1>
        <p className="text-muted-foreground">Export reports in various formats</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Select Report Type</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportTypes.map((report) => (
            <label key={report.id} className="flex items-start gap-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
              <input type="radio" name="reportType" value={report.id} className="mt-1" />
              <div>
                <p className="font-medium">{report.name}</p>
                <p className="text-sm text-muted-foreground">{report.description}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Date Range</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Start Date</label>
            <input type="date" className="w-full px-3 py-2 border rounded-md bg-background" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">End Date</label>
            <input type="date" className="w-full px-3 py-2 border rounded-md bg-background" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Export Format</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {exportFormats.map((format) => {
            const Icon = format.icon;
            return (
              <label key={format.id} className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                <input type="radio" name="format" value={format.id} />
                <Icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{format.name}</p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      <div className="pt-4 flex gap-4">
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Generate & Download
        </Button>
        <Button variant="outline">Preview Report</Button>
      </div>
    </div>
  );
};

export default ExportPage;
