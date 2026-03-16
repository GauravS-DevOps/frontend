# Complete API Summary - Task Management System

## Base URL
```
/api/v1/tasks
```

---

## 📋 TASK MANAGEMENT APIs

### 1. **Create Task**
```http
POST /api/v1/tasks
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Routine Inspection - DT-001",
  "description": "Monthly inspection",
  "taskType": "routine_inspection",
  "assetId": "507f1f77bcf86cd799439011",
  "assignedTo": "507f1f77bcf86cd799439012",
  "priority": "high",
  "dueDate": "2025-01-20",
  "dueTime": "14:00",
  "estimatedDuration": 2,
  "adminInstructions": "Check oil levels",
  "healthScoreBefore": 75,
  
  // Optional: Add health report data during creation
  "visualInspection": {
    "oilLeakage": true,
    "rustingDamage": "minor",
    "customField": "any value"
  },
  "workLogs": [
    {
      "actionType": "repair",
      "description": "Fixed leak",
      "manHours": 2
    }
  ]
}
```

**Response:** `201 Created`
```json
{
  "statusCode": 201,
  "data": {
    "_id": "...",
    "taskCode": "TSK-0001",
    "title": "...",
    "status": "pending",
    "createdAt": "2025-01-15T10:00:00Z"
  }
}
```

---

### 2. **Get All Tasks (with filters)**
```http
GET /api/v1/tasks?page=1&items_per_page=10&status=pending&priority=high&search=DT-001
Authorization: Bearer <token>
```

**Query Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `page` | number | Page number | `1` |
| `items_per_page` | number | Items per page | `10` |
| `status` | string | Filter by status | `pending`, `in_progress`, `completed` |
| `priority` | string | Filter by priority | `low`, `medium`, `high`, `critical` |
| `taskType` | string | Filter by task type | `routine_inspection`, `maintenance` |
| `assignedTo` | string | Filter by engineer ID | `507f1f77bcf86cd799439012` |
| `search` | string | Search in title/description | `DT-001` |
| `startDate` | date | Filter by start date | `2025-01-01` |
| `endDate` | date | Filter by end date | `2025-01-31` |
| `sorts` | string | Sort order | `-createdAt`, `dueDate` |

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "results": [
      {
        "_id": "...",
        "taskCode": "TSK-0001",
        "title": "...",
        "status": "pending",
        "assetCode": "DT-001",
        "assetName": "25 kVA Transformer",
        "assignedToName": "John Doe",
        "hasHealthReport": true
      }
    ],
    "pagination": {
      "total": 100,
      "page": 1,
      "items_per_page": 10,
      "total_pages": 10
    }
  }
}
```

---

### 3. **Get Single Task**
```http
GET /api/v1/tasks/:taskId
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "_id": "...",
    "taskCode": "TSK-0001",
    "title": "...",
    "description": "...",
    "taskType": "routine_inspection",
    "status": "in_progress",
    "priority": "high",
    "assetCode": "DT-001",
    "assetName": "25 kVA Transformer",
    "assignedTo": { "_id": "...", "name": "John Doe" },
    "createdBy": { "_id": "...", "name": "Admin" },
    "dueDate": "2025-01-20",
    "startedAt": "2025-01-15T10:00:00Z",
    "healthScoreBefore": 75,
    "hasHealthReport": true,
    "healthReport": {
      "visualInspection": { ... },
      "workLogs": [ ... ]
    }
  }
}
```

---

### 4. **Get Tasks by User**
```http
GET /api/v1/tasks/user?userId=507f1f77bcf86cd799439012&page=1&items_per_page=10
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "results": [
      {
        "_id": "...",
        "taskCode": "TSK-0001",
        "title": "...",
        "assignedTransformer": "DT-001",
        "location": { "latitude": 28.4595, "longitude": 77.0266 }
      }
    ],
    "pagination": { ... }
  }
}
```

---

### 5. **Update Task**
```http
PATCH /api/v1/tasks/:taskId
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated title",
  "priority": "critical",
  "dueDate": "2025-01-25",
  "adminInstructions": "New instructions"
}
```

**Response:** `200 OK`

---

### 6. **Update Task Status**
```http
PATCH /api/v1/tasks/:taskId/status
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "in_progress",
  "remarks": "Started working on it"
}
```

**Status Values:** `pending`, `in_progress`, `completed`, `cancelled`, `on_hold`

**Response:** `200 OK`

---

### 7. **Reassign Task**
```http
PATCH /api/v1/tasks/:taskId/reassign
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "assignedTo": "507f1f77bcf86cd799439013",
  "reason": "Original engineer on leave"
}
```

**Response:** `200 OK`

---

### 8. **Delete Task**
```http
DELETE /api/v1/tasks/:taskId
Authorization: Bearer <token>
```

**Response:** `204 No Content`

---

### 9. **Get Task Statistics**
```http
GET /api/v1/tasks/stats?assignedTo=507f1f77bcf86cd799439012
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "all": 89,
    "today": 28,
    "pending": 15,
    "inProgress": 12,
    "completed": 55,
    "overdue": 7
  }
}
```

---

### 10. **Get Available Engineers**
```http
GET /api/v1/tasks/engineers/available
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+91 98765 43210",
      "systemCode": "EMP-001"
    }
  ]
}
```

---

### 11. **Get Task Completion Percentage**
```http
GET /api/v1/tasks/:taskId/completion
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "percentage": 66,
    "completed": ["visualInspection", "electricalTest"],
    "pending": ["oilAnalysis"],
    "required": ["visualInspection", "electricalTest", "oilAnalysis"]
  }
}
```

---

## 🏥 HEALTH REPORT APIs (Dynamic)

### 12. **Get Complete Health Report**
```http
GET /api/v1/tasks/:taskId/health-report
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "_id": "...",
    "taskId": "...",
    "visualInspection": {
      "oilLeakage": true,
      "rustingDamage": "minor",
      "customField": "any value",
      "performedBy": "...",
      "submittedAt": "2025-01-15T10:00:00Z"
    },
    "electricalTest": { ... },
    "oilAnalysis": { ... },
    "workLogs": [ ... ],
    "spareParts": [ ... ],
    "incidentReport": { ... },
    "customSections": {
      "thermalAnalysis": { ... }
    },
    "isDraft": false,
    "submittedBy": "...",
    "submittedAt": "2025-01-15T12:00:00Z"
  }
}
```

---

### 13. **Submit Health Report (Final)**
```http
POST /api/v1/tasks/:taskId/health-report
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body (Fully Dynamic):**
```json
{
  "visualInspection": {
    "oilLeakage": false,
    "rustingDamage": "none",
    "bushingCondition": "intact",
    "earthingCondition": "connected",
    "silicaGelColor": "blue",
    "bodyHeat": "normal",
    "remarks": "All good",
    "photoUrls": ["url1", "url2"],
    "customField1": "any value",
    "customField2": 123
  },
  "electricalTest": {
    "irValuePrimary": 520.5,
    "irValueSecondary": 480.2,
    "windingResistance": 0.45,
    "voltageRatio": 27.5,
    "magneticBalance": 1.2,
    "oilBDV": 45,
    "notes": "All values normal",
    "anyCustomKey": "allowed"
  },
  "oilAnalysis": {
    "sampleTaken": true,
    "oilLevel": "high",
    "oilColor": "clear",
    "oilClarity": "transparent",
    "isToppedUp": false,
    "labReferenceNumber": "LAB-2025-0456"
  },
  "workLogs": [
    {
      "actionType": "repair",
      "description": "Fixed leak",
      "manHours": 2,
      "photoBeforeUrl": "url1",
      "photoAfterUrl": "url2",
      "status": "completed",
      "customData": { "tools": ["wrench"] }
    }
  ],
  "spareParts": [
    {
      "partName": "Gasket",
      "partCode": "GK-01",
      "quantity": 2,
      "unit": "pcs",
      "reason": "wear_tear",
      "disposalMethod": "scrap"
    }
  ],
  "incidentReport": {
    "hasIncident": false
  },
  
  // Custom sections (not predefined)
  "thermalAnalysis": {
    "maxTemperature": 85,
    "hotspots": ["bushing", "terminal"]
  },
  "vibrationTest": {
    "frequency": 50,
    "amplitude": 0.5
  },
  
  "healthScoreAfter": 92
}
```

**Response:** `201 Created`

---

### 14. **Save Draft Health Report**
```http
POST /api/v1/tasks/:taskId/health-report/draft
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body (Partial data allowed):**
```json
{
  "visualInspection": {
    "oilLeakage": true,
    "rustingDamage": "minor"
  }
}
```

**Response:** `200 OK`

---

### 15. **Get Specific Section**
```http
GET /api/v1/tasks/:taskId/health-report/:sectionName
Authorization: Bearer <token>
```

**Examples:**
- `GET /api/v1/tasks/:taskId/health-report/visualInspection`
- `GET /api/v1/tasks/:taskId/health-report/electricalTest`
- `GET /api/v1/tasks/:taskId/health-report/oilAnalysis`
- `GET /api/v1/tasks/:taskId/health-report/incidentReport`
- `GET /api/v1/tasks/:taskId/health-report/thermalAnalysis` (custom)

**Response:** `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "oilLeakage": true,
    "rustingDamage": "minor",
    "performedBy": "...",
    "submittedAt": "2025-01-15T10:00:00Z"
  }
}
```

---

### 16. **Update Specific Section**
```http
PUT /api/v1/tasks/:taskId/health-report/:sectionName
Authorization: Bearer <token>
Content-Type: application/json
```

**Examples:**
```http
PUT /api/v1/tasks/:taskId/health-report/visualInspection
```

**Request Body:**
```json
{
  "oilLeakage": false,
  "rustingDamage": "none",
  "newCustomField": "any value"
}
```

**Response:** `200 OK`

---

### 17. **Add Item to Array Section**
```http
POST /api/v1/tasks/:taskId/health-report/:sectionName/items
Authorization: Bearer <token>
Content-Type: application/json
```

**Examples:**
```http
POST /api/v1/tasks/:taskId/health-report/workLogs/items
POST /api/v1/tasks/:taskId/health-report/spareParts/items
```

**Request Body:**
```json
{
  "actionType": "cleaning",
  "description": "Cleaned cooling fins",
  "manHours": 1.5,
  "customField": "allowed"
}
```

**Response:** `201 Created`
```json
{
  "statusCode": 201,
  "data": {
    "_id": "...",
    "actionType": "cleaning",
    "description": "...",
    "performedBy": "...",
    "submittedAt": "2025-01-15T10:00:00Z"
  }
}
```

---

### 18. **Update Item in Array Section**
```http
PATCH /api/v1/tasks/:taskId/health-report/:sectionName/items/:itemId
Authorization: Bearer <token>
Content-Type: application/json
```

**Examples:**
```http
PATCH /api/v1/tasks/:taskId/health-report/workLogs/items/507f1f77bcf86cd799439015
```

**Request Body:**
```json
{
  "description": "Updated description",
  "manHours": 2,
  "status": "pending_followup"
}
```

**Response:** `200 OK`

---

### 19. **Delete Item from Array Section**
```http
DELETE /api/v1/tasks/:taskId/health-report/:sectionName/items/:itemId
Authorization: Bearer <token>
```

**Examples:**
```http
DELETE /api/v1/tasks/:taskId/health-report/workLogs/items/507f1f77bcf86cd799439015
DELETE /api/v1/tasks/:taskId/health-report/spareParts/items/507f1f77bcf86cd799439016
```

**Response:** `204 No Content`

---

## 📊 CONSTANTS & ENUMS

### Task Types
```
routine_inspection
maintenance
installation
emergency
oil_topup
decommission
```

### Task Status
```
pending
in_progress
completed
cancelled
on_hold
overdue
```

### Priority Levels
```
low
medium
high
critical
```

### Rusting Damage
```
none
minor
major
severe
```

### Bushing Condition
```
intact
cracked
damaged
broken
```

### Earthing Condition
```
connected
disconnected
corroded
```

### Silica Gel Color
```
blue
pink
colorless
```

### Body Heat
```
normal
warm
hot
very_hot
```

### Oil Level
```
low
medium
high
full
```

### Oil Color
```
clear
light
dark
black
```

### Oil Clarity
```
transparent
hazy
cloudy
opaque
```

### Work Action Type
```
repair
cleaning
tightening
replacement
adjustment
testing
other
```

### Work Status
```
completed
pending_followup
deferred
```

### Spare Part Unit
```
pcs
ltr
kg
mtr
set
```

### Spare Part Reason
```
wear_tear
broken
obsolete
preventive
upgrade
```

### Disposal Method
```
scrap
refurbish
recycle
store
```

### Incident Type
```
fire
explosion
oil_spill
electrical_fault
overheating
structural_damage
other
```

### Incident Severity
```
low
medium
high
critical
```

---

## 🔐 Authentication

All endpoints require JWT authentication:
```http
Authorization: Bearer <your_jwt_token>
```

---

## 📝 Notes

1. **Dynamic Health Report Sections**: 
   - All health report sections accept **any custom keys**
   - You can add new sections without schema changes
   - Example: `thermalAnalysis`, `vibrationTest`, etc.

2. **Array Sections**: 
   - `workLogs`, `spareParts` can have unlimited items
   - You can create custom array sections dynamically

3. **Metadata Auto-Addition**:
   - `performedBy` and `submittedAt` are automatically added to all sections
   - User info is taken from JWT token

4. **Pagination**:
   - Default: `page=1`, `items_per_page=10`
   - Max items per page: 100

5. **Date Formats**:
   - Use ISO 8601 format: `2025-01-20T14:00:00Z`
   - Date-only fields: `2025-01-20`

---

## ✅ Success Response Format
```json
{
  "statusCode": 200,
  "data": { ... }
}
```

## ❌ Error Response Format
```json
{
  "statusCode": 400,
  "message": "Error message here",
  "stack": "..." // only in development
}
```

---

**Total Endpoints: 19**

Let me know if you need any clarifications! 🚀