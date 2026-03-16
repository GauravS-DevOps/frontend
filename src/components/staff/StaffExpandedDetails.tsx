import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '../ui/badge';
import { Mail, Phone, MapPin, Calendar, Shield } from 'lucide-react';
import { Staff } from '../../hooks/useStaffController';

interface StaffExpandedDetailsProps {
  staff: Staff;
}

export const StaffExpandedDetails: React.FC<StaffExpandedDetailsProps> = ({ staff }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 bg-muted/50 rounded-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Information */}
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Contact Information
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4" />
              {staff.email}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              {staff.phone}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {staff.location}
            </div>
          </div>
        </div>

        {/* Employment Details */}
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Employment Details
          </h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div>Join Date: {new Date(staff.joinDate).toLocaleDateString()}</div>
            <div>Salary: ${staff.salary.toLocaleString()}/year</div>
            <div>Last Active: {new Date(staff.lastActive).toLocaleString()}</div>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            {staff.skills.map((skill, index) => (
              <Badge key={index} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StaffExpandedDetails;
