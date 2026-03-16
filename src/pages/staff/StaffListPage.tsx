import React from 'react';
import { Users, Search, Filter, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const StaffListPage: React.FC = () => {
  const staffMembers = [
    { id: 1, name: 'John Doe', role: 'Manager', department: 'Operations', email: 'john@example.com', phone: '+1234567890', status: 'Active' },
    { id: 2, name: 'Jane Smith', role: 'Technician', department: 'Maintenance', email: 'jane@example.com', phone: '+1234567891', status: 'Active' },
    { id: 3, name: 'Mike Johnson', role: 'Supervisor', department: 'Safety', email: 'mike@example.com', phone: '+1234567892', status: 'On Leave' },
    { id: 4, name: 'Sarah Wilson', role: 'Technician', department: 'Maintenance', email: 'sarah@example.com', phone: '+1234567893', status: 'Active' },
    { id: 5, name: 'Tom Brown', role: 'Admin', department: 'HR', email: 'tom@example.com', phone: '+1234567894', status: 'Active' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Users className="h-6 w-6" />
            All Staff
          </h1>
          <p className="text-muted-foreground">View and manage all staff members</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search staff..."
            className="w-full pl-10 pr-4 py-2 border rounded-md bg-background"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {staffMembers.map((staff) => (
          <div key={staff.id} className="p-4 border rounded-lg bg-card">
            <div className="flex items-start gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={`/avatars/${staff.id}.jpg`} />
                <AvatarFallback>{staff.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{staff.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    staff.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {staff.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{staff.role}</p>
                <p className="text-xs text-muted-foreground">{staff.department}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                {staff.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                {staff.phone}
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">View</Button>
              <Button variant="outline" size="sm" className="flex-1">Edit</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffListPage;
