import React from 'react';
import { Users, Search, Filter, Plus, Mail, Phone, MoreVertical } from 'lucide-react';

const staff = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1 555-0101', role: 'admin', department: 'Operations', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1 555-0102', role: 'manager', department: 'Maintenance', status: 'active' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+1 555-0103', role: 'technician', department: 'Field Operations', status: 'active' },
  { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', phone: '+1 555-0104', role: 'technician', department: 'Maintenance', status: 'inactive' },
  { id: 5, name: 'Tom Brown', email: 'tom@example.com', phone: '+1 555-0105', role: 'manager', department: 'Operations', status: 'active' },
];

const roleColors = {
  admin: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  manager: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  technician: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
};

export const StaffPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Staff Management</h1>
          <p className="text-muted-foreground">Manage your team members</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Add Staff
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search staff..."
            className="w-full pl-10 pr-4 py-2 bg-input-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-muted transition-colors">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map((person) => (
          <div key={person.id} className="bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">{person.name}</h3>
                  <p className="text-sm text-muted-foreground">{person.department}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>{person.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>{person.phone}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className={`text-xs px-2 py-1 rounded ${roleColors[person.role as keyof typeof roleColors]}`}>
                {person.role}
              </span>
              <span className={`text-xs px-2 py-1 rounded ${
                person.status === 'active' 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              }`}>
                {person.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffPage;
