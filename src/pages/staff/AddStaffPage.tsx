import React from 'react';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AddStaffPage: React.FC = () => {
  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <UserPlus className="h-6 w-6" />
          Add Staff Member
        </h1>
        <p className="text-muted-foreground">Add a new staff member to the system</p>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">First Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded-md bg-background"
              placeholder="Enter first name"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Last Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded-md bg-background"
              placeholder="Enter last name"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded-md bg-background"
            placeholder="Enter email address"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Phone</label>
          <input
            type="tel"
            className="w-full px-3 py-2 border rounded-md bg-background"
            placeholder="Enter phone number"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Department</label>
            <select className="w-full px-3 py-2 border rounded-md bg-background">
              <option value="">Select department</option>
              <option value="operations">Operations</option>
              <option value="maintenance">Maintenance</option>
              <option value="safety">Safety</option>
              <option value="hr">HR</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Role</label>
            <select className="w-full px-3 py-2 border rounded-md bg-background">
              <option value="">Select role</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="supervisor">Supervisor</option>
              <option value="technician">Technician</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Address</label>
          <textarea
            className="w-full px-3 py-2 border rounded-md bg-background"
            rows={3}
            placeholder="Enter address"
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit">Add Staff Member</Button>
          <Button type="button" variant="outline">Cancel</Button>
        </div>
      </form>
    </div>
  );
};

export default AddStaffPage;
