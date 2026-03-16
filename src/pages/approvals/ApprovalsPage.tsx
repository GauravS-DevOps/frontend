import React from 'react';
import { CheckSquare, Clock, CheckCircle2, XCircle, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ApprovalsPage: React.FC = () => {
  const approvals = [
    { id: 'APR-001', type: 'Purchase Request', title: 'Safety Equipment', requester: 'Jane Smith', amount: '$850', date: '2024-01-12', urgency: 'Normal' },
    { id: 'APR-002', type: 'Leave Request', title: '3 Days Annual Leave', requester: 'Mike Johnson', amount: '-', date: '2024-01-13', urgency: 'Low' },
    { id: 'APR-003', type: 'Purchase Request', title: 'Cable Materials', requester: 'Mike Johnson', amount: '$3,200', date: '2024-01-14', urgency: 'High' },
    { id: 'APR-004', type: 'Expense Claim', title: 'Travel Reimbursement', requester: 'Tom Brown', amount: '$420', date: '2024-01-15', urgency: 'Normal' },
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Normal': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Low': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <CheckSquare className="h-6 w-6" />
            Approval Workflow
          </h1>
          <p className="text-muted-foreground">Manage pending approvals and workflow</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-lg bg-card flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
            <Clock className="h-6 w-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold">{approvals.length}</p>
          </div>
        </div>
        <div className="p-4 border rounded-lg bg-card flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Approved Today</p>
            <p className="text-2xl font-bold">8</p>
          </div>
        </div>
        <div className="p-4 border rounded-lg bg-card flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
            <XCircle className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Rejected Today</p>
            <p className="text-2xl font-bold">2</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Pending Approvals</h2>
        {approvals.map((approval) => (
          <div key={approval.id} className={`p-4 border rounded-lg bg-card ${approval.urgency === 'High' ? 'border-l-4 border-l-red-500' : ''}`}>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono text-muted-foreground">{approval.id}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${getUrgencyColor(approval.urgency)}`}>
                    {approval.urgency}
                  </span>
                </div>
                <h3 className="font-semibold">{approval.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {approval.type} • Requested by {approval.requester}
                </p>
                {approval.amount !== '-' && (
                  <p className="text-sm font-medium">Amount: {approval.amount}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-1">
                  <Eye className="h-3 w-3" />
                  Review
                </Button>
                <Button variant="default" size="sm" className="gap-1 bg-green-600 hover:bg-green-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Approve
                </Button>
                <Button variant="destructive" size="sm" className="gap-1">
                  <XCircle className="h-3 w-3" />
                  Reject
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApprovalsPage;
