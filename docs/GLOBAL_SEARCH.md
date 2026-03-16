# Global Search System

A comprehensive search system that allows users to search for pages, modules, sub-modules, components, sub-components, features, settings, and actions across the entire application.

## Quick Start

Press `⌘+K` (Mac) or `Ctrl+K` (Windows/Linux) to open the global search modal.

## Features

- 🔍 **Universal Search** - Search across all parts of the application
- 🎯 **Categorized Results** - Results grouped by type (pages, modules, components, etc.)
- ⌨️ **Keyboard Navigation** - Use arrow keys to navigate, Enter to select
- 🕐 **Recent Searches** - Quick access to your recent search queries
- 🔐 **Role-Based Filtering** - Results filtered based on user permissions
- 🏷️ **Keyword Matching** - Search by title, description, or keywords
- ⚡ **Keyboard Shortcuts** - Jump to actions directly via shortcuts

## Search Categories

| Category | Description | Example |
|----------|-------------|---------|
| `page` | Main application pages | Dashboard, Settings |
| `module` | Feature modules | User Management, Reporting |
| `sub-module` | Module sub-sections | User Roles, Analytics Dashboard |
| `component` | Reusable UI components | Data Table, Form Builder |
| `sub-component` | Component parts | Table Pagination, Date Picker |
| `feature` | Application features | Dark Mode, Export Data |
| `setting` | Configuration options | Profile Settings, Security |
| `action` | Quick actions | Create Task, Logout |

## Configuration

All search items are defined in `src/config/search.config.ts`. This is a JSON-based configuration that makes it easy to add, remove, or modify searchable items.

### Search Item Structure

```typescript
interface SearchItem {
  id: string;           // Unique identifier
  title: string;        // Display title
  description: string;  // Brief description
  keywords: string[];   // Search keywords
  category: 'page' | 'module' | 'sub-module' | 'feature' | 'component' | 'sub-component' | 'setting' | 'action';
  path: string;         // Navigation path
  icon: string;         // Lucide icon name
  access?: string[];    // Allowed roles (optional)
  shortcut?: string;    // Keyboard shortcut (optional)
  parent?: string;      // Parent item ID for sub-items (optional)
}
```

### Adding a New Search Item

```typescript
// In src/config/search.config.ts

export const searchConfig: SearchItem[] = [
  // ... existing items
  
  // Add a new page
  {
    id: 'inventory',
    title: 'Inventory Management',
    description: 'Manage stock and inventory levels',
    keywords: ['inventory', 'stock', 'items', 'warehouse', 'supply'],
    category: 'page',
    path: '/inventory',
    icon: 'Package',
    access: ['admin', 'manager'],
  },
  
  // Add a sub-module
  {
    id: 'inventory-categories',
    title: 'Inventory Categories',
    description: 'Manage inventory categories and classifications',
    keywords: ['categories', 'classification', 'groups'],
    category: 'sub-module',
    path: '/inventory/categories',
    icon: 'Folders',
    parent: 'inventory',
    access: ['admin'],
  },
  
  // Add an action
  {
    id: 'action-add-item',
    title: 'Add Inventory Item',
    description: 'Add a new item to inventory',
    keywords: ['add', 'new', 'item', 'create'],
    category: 'action',
    path: '/inventory?action=create',
    icon: 'Plus',
    shortcut: '⌘+I',
    access: ['admin', 'manager'],
  },
];
```

### Adding a New Component

```typescript
{
  id: 'component-chart-widget',
  title: 'Chart Widget',
  description: 'Interactive chart component for data visualization',
  keywords: ['chart', 'widget', 'graph', 'visualization', 'data'],
  category: 'component',
  path: '/dashboard',
  icon: 'BarChart',
  access: ['admin', 'manager', 'user'],
},

// Add sub-components
{
  id: 'sub-component-chart-legend',
  title: 'Chart Legend',
  description: 'Legend component for chart widget',
  keywords: ['legend', 'labels', 'series'],
  category: 'sub-component',
  path: '/dashboard',
  icon: 'List',
  parent: 'component-chart-widget',
},
```

## Helper Functions

### Search Items

```typescript
import { searchItems } from '@/config/search.config';

// Search with user role
const results = searchItems('dashboard', 'admin');
// Returns: SearchItem[] matching 'dashboard' accessible by admin
```

### Get Grouped Results

```typescript
import { getGroupedSearchResults } from '@/config/search.config';

// Get results grouped by category
const grouped = getGroupedSearchResults('table', 'admin');
// Returns: { component: [...], 'sub-component': [...] }
```

### Filter by Role

```typescript
import { getSearchItemsForRole } from '@/config/search.config';

// Get all items accessible by a role
const adminItems = getSearchItemsForRole('admin');
```

### Recent Searches

```typescript
import { 
  getRecentSearches, 
  saveRecentSearch, 
  clearRecentSearches 
} from '@/config/search.config';

// Get recent searches
const recent = getRecentSearches();

// Save a search
saveRecentSearch('dashboard');

// Clear all recent searches
clearRecentSearches();
```

## Available Icons

The search system uses Lucide icons. Here are some commonly used icons:

| Icon Name | Usage |
|-----------|-------|
| `LayoutDashboard` | Dashboard pages |
| `Users` | User-related pages |
| `Settings` | Settings pages |
| `FileText` | Documents/Reports |
| `Package` | Inventory/Items |
| `Shield` | Security/Permissions |
| `Bell` | Notifications |
| `Calendar` | Calendar/Scheduling |
| `BarChart` | Analytics/Charts |
| `Table` | Data tables |
| `Plus` | Create actions |
| `Download` | Export features |
| `Upload` | Import features |

## Role-Based Access

Items can be restricted to specific roles:

```typescript
{
  id: 'admin-settings',
  title: 'Admin Settings',
  // ... other fields
  access: ['admin'], // Only visible to admins
}
```

Omit `access` or use `['*']` for items visible to all users.

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘+K` / `Ctrl+K` | Open search |
| `↑` / `↓` | Navigate results |
| `Enter` | Select item |
| `Esc` | Close search |

## Styling

The search modal uses theme colors from CSS variables:

```css
/* Light mode */
--background: #ffffff;
--foreground: oklch(0.145 0 0);
--muted: #ececf0;
--primary: #030213;

/* Dark mode */
--background: oklch(0.145 0 0);
--foreground: oklch(0.985 0 0);
--muted: oklch(0.269 0 0);
--primary: oklch(0.985 0 0);
```

## Best Practices

1. **Use descriptive keywords** - Add multiple relevant keywords for better search matches
2. **Group related items** - Use parent-child relationships for sub-modules and sub-components
3. **Add shortcuts for frequent actions** - Keyboard shortcuts improve power user experience
4. **Keep descriptions concise** - 5-10 words is ideal
5. **Use consistent naming** - Follow naming conventions across categories

## Example: Complete Module Setup

```typescript
// Main module
{
  id: 'module-crm',
  title: 'CRM Module',
  description: 'Customer relationship management',
  keywords: ['crm', 'customer', 'relationship', 'management', 'sales'],
  category: 'module',
  path: '/crm',
  icon: 'Users',
  access: ['admin', 'manager'],
},

// Sub-modules
{
  id: 'sub-module-crm-contacts',
  title: 'Contacts',
  description: 'Manage customer contacts',
  keywords: ['contacts', 'people', 'customers'],
  category: 'sub-module',
  path: '/crm/contacts',
  icon: 'Contact',
  parent: 'module-crm',
  access: ['admin', 'manager'],
},
{
  id: 'sub-module-crm-deals',
  title: 'Deals',
  description: 'Track sales deals and opportunities',
  keywords: ['deals', 'sales', 'opportunities', 'pipeline'],
  category: 'sub-module',
  path: '/crm/deals',
  icon: 'DollarSign',
  parent: 'module-crm',
  access: ['admin', 'manager'],
},

// Components used in CRM
{
  id: 'component-crm-pipeline',
  title: 'Sales Pipeline',
  description: 'Visual pipeline component for deals',
  keywords: ['pipeline', 'kanban', 'stages', 'funnel'],
  category: 'component',
  path: '/crm/deals',
  icon: 'GitBranch',
  access: ['admin', 'manager'],
},

// Actions
{
  id: 'action-crm-add-contact',
  title: 'Add Contact',
  description: 'Add a new customer contact',
  keywords: ['add', 'new', 'contact', 'customer', 'create'],
  category: 'action',
  path: '/crm/contacts?action=create',
  icon: 'UserPlus',
  shortcut: '⌘+Shift+C',
  access: ['admin', 'manager'],
},
```
