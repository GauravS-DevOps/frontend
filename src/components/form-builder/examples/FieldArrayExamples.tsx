/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder } from 'src/components/form-builder';
import type { FormField } from 'src/components/form-builder/types/field.types';
import type { SectionConfig, FieldArraySectionConfig } from 'src/components/form-builder/types/layout.types';

// ═══════════════════════════════════════════════════════════════
// 5.1 Basic Field Array
// ═══════════════════════════════════════════════════════════════

const teamSchema = z.object({
  teamName: z.string().min(1, 'Required'),
  members: z.array(z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email'),
    role: z.string().min(1, 'Role is required'),
  })),
});

type TeamData = z.infer<typeof teamSchema>;

const teamFields: FormField<TeamData>[] = [
  { name: 'teamName', label: 'Team Name', component: 'input', placeholder: 'Engineering Team', cy_id: 'team-name' },
  { name: 'members.name' as any, label: 'Member Name', component: 'input', placeholder: 'John Doe', cy_id: 'member-name' },
  { name: 'members.email' as any, label: 'Email', component: 'input', inputType: 'email', placeholder: 'john@example.com', cy_id: 'member-email' },
  { name: 'members.role' as any, label: 'Role', component: 'select', options: [
    { value: 'developer', label: 'Developer' },
    { value: 'designer', label: 'Designer' },
    { value: 'manager', label: 'Manager' },
  ], cy_id: 'member-role' },
];

const teamSections: SectionConfig<TeamData>[] = [
  {
    id: 'team-info',
    type: 'standard',
    title: 'Team Information',
    fields: ['teamName'],
  },
  {
    id: 'members',
    type: 'field-array',
    title: 'Team Members',
    name: 'members',
    fields: ['members.name', 'members.email', 'members.role'],
    layout: { classNames: 'grid grid-cols-3' },
    itemTitlePrefix: 'Member',
    addButtonText: 'Add Member',
    defaultItem: { name: '', email: '', role: '' },
  } as FieldArraySectionConfig<TeamData>,
];

export const BasicFieldArray = () => {
  const form = useForm<TeamData>({
    resolver: zodResolver(teamSchema),
    defaultValues: { teamName: '', members: [] },
  });

  const onSubmit = (data: TeamData) => {
    console.log('Team Data:', data);
    alert(`Team "${data.teamName}" with ${data.members.length} members saved!`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">5.1 Basic Field Array</h2>
      <p className="text-gray-600">A form with a field-array section — add/remove team members</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={teamFields}
          sections={teamSections}
          onSubmit={onSubmit}
          submitButtonText="Save Team"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 5.2 Field Array with Validation
// ═══════════════════════════════════════════════════════════════

const contactItemSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
});

const contactSchema = z.object({
  listName: z.string().min(1, 'Required'),
  contacts: z.array(contactItemSchema).min(1),
});

type ContactData = z.infer<typeof contactSchema>;

const contactFields: FormField<ContactData>[] = [
  { name: 'listName', label: 'Contact List Name', component: 'input', cy_id: 'list-name' },
  { name: 'contacts.fullName' as any, label: 'Full Name', component: 'input', cy_id: 'contact-name' },
  { name: 'contacts.phone' as any, label: 'Phone Number', component: 'input', inputType: 'tel', cy_id: 'contact-phone' },
];

const contactSections: SectionConfig<ContactData>[] = [
  {
    id: 'list-info',
    type: 'standard',
    title: 'List Details',
    fields: ['listName'],
  },
  {
    id: 'contacts',
    type: 'field-array',
    title: 'Contacts',
    name: 'contacts',
    fields: ['contacts.fullName', 'contacts.phone'],
    layout: { classNames: 'grid grid-cols-2' },
    itemTitlePrefix: 'Contact',
    addButtonText: 'Add Contact',
    defaultItem: { fullName: '', phone: '' },
    itemValidationSchema: contactItemSchema,
  } as FieldArraySectionConfig<ContactData>,
];

export const FieldArrayWithValidation = () => {
  const form = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { listName: '', contacts: [] },
  });

  const onSubmit = (data: ContactData) => {
    console.log('Contacts:', data);
    alert(`Saved ${data.contacts.length} contacts`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">5.2 Field Array with Validation</h2>
      <p className="text-gray-600">Cannot add new item until current one is valid (has itemValidationSchema)</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={contactFields}
          sections={contactSections}
          onSubmit={onSubmit}
          submitButtonText="Save Contacts"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 5.3 Field Array with Min/Max Items
// ═══════════════════════════════════════════════════════════════

const skillsSchema = z.object({
  candidateName: z.string().min(1, 'Required'),
  skills: z.array(z.object({
    skillName: z.string().min(1, 'Required'),
    level: z.string().min(1, 'Required'),
  })).min(1).max(5),
});

type SkillsData = z.infer<typeof skillsSchema>;

const skillFields: FormField<SkillsData>[] = [
  { name: 'candidateName', label: 'Candidate Name', component: 'input', cy_id: 'candidate' },
  { name: 'skills.skillName' as any, label: 'Skill', component: 'input', placeholder: 'e.g., JavaScript', cy_id: 'skill-name' },
  { name: 'skills.level' as any, label: 'Proficiency', component: 'select', options: [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'expert', label: 'Expert' },
  ], cy_id: 'skill-level' },
];

const skillSections: SectionConfig<SkillsData>[] = [
  {
    id: 'candidate',
    type: 'standard',
    title: 'Candidate',
    fields: ['candidateName'],
  },
  {
    id: 'skills',
    type: 'field-array',
    title: 'Skills (1-5)',
    name: 'skills',
    fields: ['skills.skillName', 'skills.level'],
    layout: { classNames: 'grid grid-cols-2' },
    itemTitlePrefix: 'Skill',
    addButtonText: 'Add Skill',
    defaultItem: { skillName: '', level: '' },
    minItems: 1,
    maxItems: 5,
  } as FieldArraySectionConfig<SkillsData>,
];

export const FieldArrayWithMinMax = () => {
  const form = useForm<SkillsData>({
    resolver: zodResolver(skillsSchema),
    defaultValues: { candidateName: '', skills: [] },
  });

  const onSubmit = (data: SkillsData) => {
    console.log('Skills:', data);
    alert(`${data.candidateName} has ${data.skills.length} skills`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">5.3 Field Array with Min/Max Items</h2>
      <p className="text-gray-600">minItems: 1 (cannot remove last), maxItems: 5 (cannot add beyond 5)</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={skillFields}
          sections={skillSections}
          onSubmit={onSubmit}
          submitButtonText="Save Skills"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 5.4 Field Array + Standard Sections
// ═══════════════════════════════════════════════════════════════

const orderSchema = z.object({
  customerName: z.string().min(1, 'Required'),
  customerEmail: z.string().email('Invalid email'),
  items: z.array(z.object({
    productName: z.string().min(1, 'Required'),
    quantity: z.number().min(1, 'Min 1'),
    price: z.number().min(0, 'Must be positive'),
  })),
  shippingAddress: z.string().min(1, 'Required'),
  notes: z.string().optional(),
});

type OrderData = z.infer<typeof orderSchema>;

const orderFields: FormField<OrderData>[] = [
  { name: 'customerName', label: 'Customer Name', component: 'input', cy_id: 'cust-name' },
  { name: 'customerEmail', label: 'Customer Email', component: 'input', inputType: 'email', cy_id: 'cust-email' },
  { name: 'items.productName' as any, label: 'Product', component: 'input', cy_id: 'item-product' },
  { name: 'items.quantity' as any, label: 'Qty', component: 'input', inputType: 'number', cy_id: 'item-qty' },
  { name: 'items.price' as any, label: 'Price', component: 'input', inputType: 'number', cy_id: 'item-price' },
  { name: 'shippingAddress', label: 'Shipping Address', component: 'textarea', rows: 2, cy_id: 'shipping' },
  { name: 'notes', label: 'Order Notes', component: 'textarea', rows: 2, cy_id: 'notes' },
];

const orderSections: SectionConfig<OrderData>[] = [
  {
    id: 'customer',
    type: 'standard',
    title: 'Customer Information',
    fields: ['customerName', 'customerEmail'],
    layout: { classNames: 'grid grid-cols-2' },
  },
  {
    id: 'items',
    type: 'field-array',
    title: 'Order Items',
    name: 'items',
    fields: ['items.productName', 'items.quantity', 'items.price'],
    layout: { classNames: 'grid grid-cols-3' },
    itemTitlePrefix: 'Item',
    addButtonText: 'Add Item',
    defaultItem: { productName: '', quantity: 1, price: 0 },
    minItems: 1,
  } as FieldArraySectionConfig<OrderData>,
  {
    id: 'shipping',
    type: 'standard',
    title: 'Shipping & Notes',
    fields: ['shippingAddress', 'notes'],
    layout: { classNames: 'grid grid-cols-2' },
  },
];

export const FieldArrayWithStandardSections = () => {
  const form = useForm<OrderData>({
    resolver: zodResolver(orderSchema),
    defaultValues: { 
      customerName: '', 
      customerEmail: '', 
      items: [],
      shippingAddress: '',
      notes: '',
    },
  });

  const onSubmit = (data: OrderData) => {
    const total = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    console.log('Order:', data);
    alert(`Order for ${data.customerName}: $${total.toFixed(2)}`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">5.4 Field Array + Standard Sections</h2>
      <p className="text-gray-600">2 standard sections + 1 field-array section in between</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={orderFields}
          sections={orderSections}
          onSubmit={onSubmit}
          submitButtonText="Place Order"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 5.5 Multiple Field Arrays
// ═══════════════════════════════════════════════════════════════

const solarPlantSchema = z.object({
  plantName: z.string().min(1, 'Required'),
  panels: z.array(z.object({
    model: z.string().min(1, 'Required'),
    wattage: z.number().min(1, 'Required'),
    count: z.number().min(1, 'Min 1'),
  })),
  inverters: z.array(z.object({
    brand: z.string().min(1, 'Required'),
    capacity: z.number().min(1, 'Required'),
  })),
});

type SolarPlantData = z.infer<typeof solarPlantSchema>;

const solarFields: FormField<SolarPlantData>[] = [
  { name: 'plantName', label: 'Plant Name', component: 'input', cy_id: 'plant-name' },
  { name: 'panels.model' as any, label: 'Panel Model', component: 'input', cy_id: 'panel-model' },
  { name: 'panels.wattage' as any, label: 'Wattage (W)', component: 'input', inputType: 'number', cy_id: 'panel-watt' },
  { name: 'panels.count' as any, label: 'Count', component: 'input', inputType: 'number', cy_id: 'panel-count' },
  { name: 'inverters.brand' as any, label: 'Inverter Brand', component: 'input', cy_id: 'inv-brand' },
  { name: 'inverters.capacity' as any, label: 'Capacity (kW)', component: 'input', inputType: 'number', cy_id: 'inv-capacity' },
];

const solarSections: SectionConfig<SolarPlantData>[] = [
  {
    id: 'plant-info',
    type: 'standard',
    title: 'Plant Details',
    fields: ['plantName'],
  },
  {
    id: 'panels',
    type: 'field-array',
    title: 'Solar Panels',
    name: 'panels',
    fields: ['panels.model', 'panels.wattage', 'panels.count'],
    layout: { classNames: 'grid grid-cols-3' },
    itemTitlePrefix: 'Panel Array',
    addButtonText: 'Add Panel Array',
    defaultItem: { model: '', wattage: 400, count: 10 },
    minItems: 1,
  } as FieldArraySectionConfig<SolarPlantData>,
  {
    id: 'inverters',
    type: 'field-array',
    title: 'Inverters',
    name: 'inverters',
    fields: ['inverters.brand', 'inverters.capacity'],
    layout: { classNames: 'grid grid-cols-2' },
    itemTitlePrefix: 'Inverter',
    addButtonText: 'Add Inverter',
    defaultItem: { brand: '', capacity: 10 },
    minItems: 1,
  } as FieldArraySectionConfig<SolarPlantData>,
];

export const MultipleFieldArrays = () => {
  const form = useForm<SolarPlantData>({
    resolver: zodResolver(solarPlantSchema),
    defaultValues: { 
      plantName: '', 
      panels: [],
      inverters: [],
    },
  });

  const onSubmit = (data: SolarPlantData) => {
    const totalWattage = data.panels.reduce((sum, p) => sum + p.wattage * p.count, 0);
    const totalCapacity = data.inverters.reduce((sum, i) => sum + i.capacity, 0);
    console.log('Solar Plant:', data);
    alert(`Plant: ${data.plantName}\nTotal Panel Wattage: ${totalWattage}W\nTotal Inverter Capacity: ${totalCapacity}kW`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">5.5 Multiple Field Arrays</h2>
      <p className="text-gray-600">Form with 2 different field-array sections (Panels and Inverters)</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={solarFields}
          sections={solarSections}
          onSubmit={onSubmit}
          submitButtonText="Save Plant"
        />
      </div>
    </div>
  );
};
