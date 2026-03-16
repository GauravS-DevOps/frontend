import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ComponentErrorBoundary } from '../../components/ErrorBoundary';

const PurchasePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Purchase Requests</h1>
        <p className="text-muted-foreground">Manage and track purchase requests</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ComponentErrorBoundary componentName="Pending Card">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending</CardDescription>
              <CardTitle className="text-3xl">12</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Awaiting approval</p>
            </CardContent>
          </Card>
        </ComponentErrorBoundary>

        <ComponentErrorBoundary componentName="Approved Card">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Approved</CardDescription>
              <CardTitle className="text-3xl">45</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </ComponentErrorBoundary>

        <ComponentErrorBoundary componentName="In Progress Card">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>In Progress</CardDescription>
              <CardTitle className="text-3xl">8</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Being processed</p>
            </CardContent>
          </Card>
        </ComponentErrorBoundary>

        <ComponentErrorBoundary componentName="Completed Card">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Completed</CardDescription>
              <CardTitle className="text-3xl">156</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Total completed</p>
            </CardContent>
          </Card>
        </ComponentErrorBoundary>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Purchase Requests</CardTitle>
          <CardDescription>Your latest purchase requests and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: 'PR-001', item: 'Office Supplies', amount: '$250', status: 'Pending' },
              { id: 'PR-002', item: 'Computer Equipment', amount: '$1,500', status: 'Approved' },
              { id: 'PR-003', item: 'Safety Gear', amount: '$800', status: 'In Progress' },
              { id: 'PR-004', item: 'Tools & Hardware', amount: '$450', status: 'Completed' },
            ].map((request) => (
              <div
                key={request.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div>
                  <p className="font-medium">{request.id}</p>
                  <p className="text-sm text-muted-foreground">{request.item}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{request.amount}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      request.status === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : request.status === 'Approved'
                        ? 'bg-blue-100 text-blue-700'
                        : request.status === 'Pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {request.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PurchasePage;
