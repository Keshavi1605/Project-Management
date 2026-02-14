/**
 * File: lib/mock-data.ts
 * Purpose: Shared mock data aligned to required PDF modules.
 * Security: Demo-only data; never treat it as authorization source.
 */

export type ProjectStatus = "active" | "completed" | "amc";
export type KanbanStatus = "backlog" | "in_progress" | "review" | "done";

export interface WorkspaceProject {
  id: string;
  name: string;
  customerName: string;
  managerName: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
}

export interface WorkspaceTask {
  id: string;
  projectId: string;
  title: string;
  status: KanbanStatus;
  priority: "low" | "medium" | "high";
  assignee: string;
  estimateHours: number;
}

export interface InternalUserAccount {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Project Manager" | "Consultant";
  department: string;
  onboardingStatus: "Completed" | "Welcome sent" | "Password pending";
  visibilityScope: string;
}

export interface CustomerAccount {
  id: string;
  company: string;
  contact: string;
  email: string;
  activeProjects: number;
  visibilityRules: string;
  onboardingStatus: "Completed" | "In progress";
  priority: "High" | "Medium" | "Low";
}

export interface DeliveryModule {
  id: string;
  projectId: string;
  name: string;
  owner: string;
  deadline: string;
  progress: number;
}

export interface TimeLogEntry {
  id: string;
  projectId: string;
  expert: string;
  module: string;
  hours: number;
  state: "logged" | "approved" | "missing";
}

export interface InvoiceRecord {
  id: string;
  projectId: string;
  billingModel: "hourly" | "module" | "milestone" | "full-project" | "amc";
  amount: string;
  status: "draft" | "pending" | "paid";
  dueDate: string;
}

export interface SlaAlert {
  id: string;
  projectId: string;
  event: string;
  status: "open" | "resolved";
}

export interface AmcTicket {
  id: string;
  projectId: string;
  issue: string;
  priority: "high" | "medium" | "low";
  status: "open" | "in_progress" | "done";
}

export const workspaceProjects: WorkspaceProject[] = [
  {
    id: "atlas-erp",
    name: "Atlas ERP Revamp",
    customerName: "Northline Retail",
    managerName: "Anaya Singh",
    status: "active",
    progress: 62,
    dueDate: "2026-03-15"
  },
  {
    id: "nova-mobile",
    name: "Nova Field App",
    customerName: "Nova Energy",
    managerName: "Rohan Patel",
    status: "active",
    progress: 38,
    dueDate: "2026-04-02"
  },
  {
    id: "meridian-amc",
    name: "Meridian AMC Support",
    customerName: "Meridian Hospitals",
    managerName: "Anaya Singh",
    status: "amc",
    progress: 81,
    dueDate: "2026-12-31"
  },
  {
    id: "pixelpay-migrate",
    name: "PixelPay Migration",
    customerName: "PixelPay",
    managerName: "Rohan Patel",
    status: "completed",
    progress: 100,
    dueDate: "2026-01-28"
  }
];

export const workspaceTasks: WorkspaceTask[] = [
  {
    id: "task-1",
    projectId: "atlas-erp",
    title: "Define module-level RBAC matrix",
    status: "review",
    priority: "high",
    assignee: "Nisha Kapoor",
    estimateHours: 4
  },
  {
    id: "task-2",
    projectId: "atlas-erp",
    title: "Implement project timeline widget",
    status: "in_progress",
    priority: "medium",
    assignee: "Kabir Sharma",
    estimateHours: 8
  },
  {
    id: "task-3",
    projectId: "atlas-erp",
    title: "Finalize invoice PDF template",
    status: "backlog",
    priority: "medium",
    assignee: "Asha Rao",
    estimateHours: 5
  },
  {
    id: "task-4",
    projectId: "atlas-erp",
    title: "Configure SLA reminder rules",
    status: "done",
    priority: "high",
    assignee: "Nisha Kapoor",
    estimateHours: 3
  },
  {
    id: "task-5",
    projectId: "nova-mobile",
    title: "Design offline sync conflict flow",
    status: "in_progress",
    priority: "high",
    assignee: "Harsh Bhat",
    estimateHours: 6
  },
  {
    id: "task-6",
    projectId: "nova-mobile",
    title: "Customer chat transcript export",
    status: "backlog",
    priority: "low",
    assignee: "Meera Das",
    estimateHours: 4
  },
  {
    id: "task-7",
    projectId: "meridian-amc",
    title: "Quarterly AMC health-check report",
    status: "review",
    priority: "medium",
    assignee: "Aditya Jain",
    estimateHours: 2
  }
];

export const internalUserAccounts: InternalUserAccount[] = [
  {
    id: "USR-001",
    name: "Anaya Singh",
    email: "anaya@projman.local",
    role: "Admin",
    department: "Operations",
    onboardingStatus: "Completed",
    visibilityScope: "All departments"
  },
  {
    id: "USR-014",
    name: "Rohan Patel",
    email: "rohan@projman.local",
    role: "Project Manager",
    department: "Engineering",
    onboardingStatus: "Welcome sent",
    visibilityScope: "Assigned projects"
  },
  {
    id: "USR-029",
    name: "Nisha Kapoor",
    email: "nisha@projman.local",
    role: "Consultant",
    department: "Engineering",
    onboardingStatus: "Password pending",
    visibilityScope: "Assigned modules"
  }
];

export const customerAccounts: CustomerAccount[] = [
  {
    id: "CUS-114",
    company: "Northline Retail",
    contact: "Priya Shah",
    email: "priya@northline.example",
    activeProjects: 2,
    visibilityRules: "Progress + customer files",
    onboardingStatus: "Completed",
    priority: "High"
  },
  {
    id: "CUS-203",
    company: "Nova Energy",
    contact: "Akash Menon",
    email: "akash@nova.example",
    activeProjects: 1,
    visibilityRules: "Project overview only",
    onboardingStatus: "In progress",
    priority: "Medium"
  },
  {
    id: "CUS-356",
    company: "Meridian Hospitals",
    contact: "Leena Varghese",
    email: "leena@meridian.example",
    activeProjects: 1,
    visibilityRules: "AMC tickets + selected docs",
    onboardingStatus: "Completed",
    priority: "High"
  }
];

export const deliveryModules: DeliveryModule[] = [
  {
    id: "MOD-01",
    projectId: "atlas-erp",
    name: "RBAC and claims",
    owner: "Nisha Kapoor",
    deadline: "2026-02-18",
    progress: 80
  },
  {
    id: "MOD-02",
    projectId: "atlas-erp",
    name: "Time tracking approvals",
    owner: "Kabir Sharma",
    deadline: "2026-02-21",
    progress: 45
  },
  {
    id: "MOD-03",
    projectId: "nova-mobile",
    name: "Customer file visibility",
    owner: "Meera Das",
    deadline: "2026-02-24",
    progress: 35
  }
];

export const timeLogEntries: TimeLogEntry[] = [
  {
    id: "TL-4021",
    projectId: "atlas-erp",
    expert: "Nisha Kapoor",
    module: "RBAC and claims",
    hours: 6,
    state: "approved"
  },
  {
    id: "TL-4022",
    projectId: "atlas-erp",
    expert: "Kabir Sharma",
    module: "Time tracking approvals",
    hours: 4,
    state: "logged"
  },
  {
    id: "TL-4023",
    projectId: "nova-mobile",
    expert: "Meera Das",
    module: "Customer file visibility",
    hours: 0,
    state: "missing"
  }
];

export const invoiceRecords: InvoiceRecord[] = [
  {
    id: "INV-402",
    projectId: "atlas-erp",
    billingModel: "milestone",
    amount: "$14,000",
    status: "pending",
    dueDate: "2026-02-20"
  },
  {
    id: "INV-403",
    projectId: "nova-mobile",
    billingModel: "hourly",
    amount: "$4,800",
    status: "draft",
    dueDate: "2026-02-27"
  },
  {
    id: "INV-390",
    projectId: "meridian-amc",
    billingModel: "amc",
    amount: "$2,500",
    status: "paid",
    dueDate: "2026-02-05"
  }
];

export const slaAlerts: SlaAlert[] = [
  {
    id: "SLA-91",
    projectId: "atlas-erp",
    event: "Manager approval overdue for task-1",
    status: "open"
  },
  {
    id: "SLA-92",
    projectId: "nova-mobile",
    event: "Missing consultant timelog for module MOD-03",
    status: "open"
  }
];

export const amcTickets: AmcTicket[] = [
  {
    id: "AMC-1001",
    projectId: "meridian-amc",
    issue: "Night backup latency",
    priority: "high",
    status: "in_progress"
  },
  {
    id: "AMC-1002",
    projectId: "meridian-amc",
    issue: "Monthly patch deployment",
    priority: "medium",
    status: "open"
  }
];
