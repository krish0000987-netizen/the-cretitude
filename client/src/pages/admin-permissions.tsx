import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Shield,
  Plus,
  Pencil,
  Trash2,
  CheckCircle,
  XCircle,
  Users,
  Lock,
  Eye,
  Settings,
  Save,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type PermissionSet = Record<string, Record<string, boolean>>;

interface Role {
  id: number;
  name: string;
  description: string;
  staffCount: number;
  isSystem: boolean;
  color: string;
  permissions: PermissionSet;
}

const initialRoles: Role[] = [
  {
    id: 1, name: "Super Admin", description: "Full access to all modules and settings", staffCount: 1, isSystem: true, color: "text-red-600 dark:text-red-400",
    permissions: { dashboard: { view: true, edit: true }, leads: { view: true, edit: true, delete: true, export: true }, analytics: { view: true, edit: true }, jobs: { view: true, edit: true, delete: true, approve: true }, candidates: { view: true, edit: true, delete: true, export: true }, employers: { view: true, edit: true, delete: true, approve: true }, pages: { view: true, edit: true, delete: true }, blog: { view: true, edit: true, delete: true }, accounts: { view: true, edit: true, delete: true, export: true }, staff: { view: true, edit: true, delete: true }, salary: { view: true, edit: true, process: true }, reports: { view: true, export: true }, settings: { view: true, edit: true } }
  },
  {
    id: 2, name: "Admin", description: "Manage leads, jobs, candidates, and content", staffCount: 1, isSystem: false, color: "text-blue-600 dark:text-blue-400",
    permissions: { dashboard: { view: true, edit: false }, leads: { view: true, edit: true, delete: false, export: true }, analytics: { view: true, edit: false }, jobs: { view: true, edit: true, delete: false, approve: true }, candidates: { view: true, edit: true, delete: false, export: true }, employers: { view: true, edit: true, delete: false, approve: false }, pages: { view: true, edit: true, delete: false }, blog: { view: true, edit: true, delete: false }, accounts: { view: false, edit: false, delete: false, export: false }, staff: { view: false, edit: false, delete: false }, salary: { view: false, edit: false, process: false }, reports: { view: true, export: false }, settings: { view: false, edit: false } }
  },
  {
    id: 3, name: "Manager", description: "Team oversight, lead management, and reporting", staffCount: 1, isSystem: false, color: "text-purple-600 dark:text-purple-400",
    permissions: { dashboard: { view: true, edit: false }, leads: { view: true, edit: true, delete: false, export: true }, analytics: { view: true, edit: false }, jobs: { view: true, edit: true, delete: false, approve: false }, candidates: { view: true, edit: true, delete: false, export: true }, employers: { view: true, edit: false, delete: false, approve: false }, pages: { view: false, edit: false, delete: false }, blog: { view: true, edit: false, delete: false }, accounts: { view: false, edit: false, delete: false, export: false }, staff: { view: true, edit: false, delete: false }, salary: { view: false, edit: false, process: false }, reports: { view: true, export: true }, settings: { view: false, edit: false } }
  },
  {
    id: 4, name: "HR Executive", description: "Candidate management and interview coordination", staffCount: 1, isSystem: false, color: "text-green-600 dark:text-green-400",
    permissions: { dashboard: { view: true, edit: false }, leads: { view: true, edit: true, delete: false, export: false }, analytics: { view: false, edit: false }, jobs: { view: true, edit: true, delete: false, approve: false }, candidates: { view: true, edit: true, delete: false, export: true }, employers: { view: false, edit: false, delete: false, approve: false }, pages: { view: false, edit: false, delete: false }, blog: { view: false, edit: false, delete: false }, accounts: { view: false, edit: false, delete: false, export: false }, staff: { view: false, edit: false, delete: false }, salary: { view: false, edit: false, process: false }, reports: { view: false, export: false }, settings: { view: false, edit: false } }
  },
  {
    id: 5, name: "Telecaller", description: "Lead calling, follow-up, and basic lead updates", staffCount: 1, isSystem: false, color: "text-orange-600 dark:text-orange-400",
    permissions: { dashboard: { view: true, edit: false }, leads: { view: true, edit: true, delete: false, export: false }, analytics: { view: false, edit: false }, jobs: { view: true, edit: false, delete: false, approve: false }, candidates: { view: true, edit: false, delete: false, export: false }, employers: { view: false, edit: false, delete: false, approve: false }, pages: { view: false, edit: false, delete: false }, blog: { view: false, edit: false, delete: false }, accounts: { view: false, edit: false, delete: false, export: false }, staff: { view: false, edit: false, delete: false }, salary: { view: false, edit: false, process: false }, reports: { view: false, export: false }, settings: { view: false, edit: false } }
  },
  {
    id: 6, name: "Content Writer", description: "Manage blog posts and page content only", staffCount: 1, isSystem: false, color: "text-teal-600 dark:text-teal-400",
    permissions: { dashboard: { view: true, edit: false }, leads: { view: false, edit: false, delete: false, export: false }, analytics: { view: false, edit: false }, jobs: { view: false, edit: false, delete: false, approve: false }, candidates: { view: false, edit: false, delete: false, export: false }, employers: { view: false, edit: false, delete: false, approve: false }, pages: { view: true, edit: true, delete: false }, blog: { view: true, edit: true, delete: true }, accounts: { view: false, edit: false, delete: false, export: false }, staff: { view: false, edit: false, delete: false }, salary: { view: false, edit: false, process: false }, reports: { view: false, export: false }, settings: { view: false, edit: false } }
  },
];

const modules = [
  { key: "dashboard", label: "Dashboard", actions: ["view", "edit"] },
  { key: "leads", label: "Leads / Appointments", actions: ["view", "edit", "delete", "export"] },
  { key: "analytics", label: "Site Analytics", actions: ["view", "edit"] },
  { key: "jobs", label: "Jobs Management", actions: ["view", "edit", "delete", "approve"] },
  { key: "candidates", label: "Candidates Database", actions: ["view", "edit", "delete", "export"] },
  { key: "employers", label: "Manage Employers", actions: ["view", "edit", "delete", "approve"] },
  { key: "pages", label: "Manage Pages", actions: ["view", "edit", "delete"] },
  { key: "blog", label: "Manage Blog", actions: ["view", "edit", "delete"] },
  { key: "accounts", label: "Manage Accounts", actions: ["view", "edit", "delete", "export"] },
  { key: "staff", label: "Staff Management", actions: ["view", "edit", "delete"] },
  { key: "salary", label: "Salary Management", actions: ["view", "edit", "process"] },
  { key: "reports", label: "Reports", actions: ["view", "export"] },
  { key: "settings", label: "System Settings", actions: ["view", "edit"] },
];

export default function AdminPermissions() {
  const { toast } = useToast();
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [selectedRole, setSelectedRole] = useState(2);
  const [createOpen, setCreateOpen] = useState(false);
  const [formRoleName, setFormRoleName] = useState("");
  const [formRoleDesc, setFormRoleDesc] = useState("");
  const [formCopyFrom, setFormCopyFrom] = useState("none");

  const currentRole = roles.find(r => r.id === selectedRole);

  const handleTogglePermission = (moduleKey: string, action: string) => {
    if (!currentRole || currentRole.isSystem) return;
    setRoles(roles.map(role => {
      if (role.id !== selectedRole) return role;
      const updatedPerms = { ...role.permissions };
      updatedPerms[moduleKey] = { ...updatedPerms[moduleKey], [action]: !updatedPerms[moduleKey][action] };
      return { ...role, permissions: updatedPerms };
    }));
  };

  const getSpecialAction = (mod: typeof modules[0]): string | null => {
    if (mod.actions.includes("export")) return "export";
    if (mod.actions.includes("process")) return "process";
    if (mod.actions.includes("approve")) return "approve";
    return null;
  };

  const handleSavePermissions = () => {
    toast({ title: "Permissions saved", description: `Permissions for "${currentRole?.name}" have been updated` });
  };

  const handleDeleteRole = () => {
    if (!currentRole) return;
    const roleName = currentRole.name;
    setRoles(roles.filter(r => r.id !== selectedRole));
    const remaining = roles.filter(r => r.id !== selectedRole);
    if (remaining.length > 0) {
      setSelectedRole(remaining[0].id);
    }
    toast({ title: "Role deleted", description: `"${roleName}" has been removed` });
  };

  const handleCreateRole = () => {
    if (!formRoleName) {
      toast({ title: "Validation error", description: "Please enter a role name", variant: "destructive" });
      return;
    }
    const newId = Math.max(...roles.map(r => r.id), 0) + 1;
    let permissions: PermissionSet = {};
    if (formCopyFrom !== "none") {
      const sourceRole = roles.find(r => r.id === parseInt(formCopyFrom));
      if (sourceRole) {
        permissions = JSON.parse(JSON.stringify(sourceRole.permissions));
      }
    } else {
      modules.forEach(mod => {
        permissions[mod.key] = {};
        mod.actions.forEach(action => {
          permissions[mod.key][action] = false;
        });
      });
    }
    const newRole: Role = {
      id: newId,
      name: formRoleName,
      description: formRoleDesc || "Custom role",
      staffCount: 0,
      isSystem: false,
      color: "text-foreground",
      permissions,
    };
    setRoles([...roles, newRole]);
    setSelectedRole(newId);
    setFormRoleName("");
    setFormRoleDesc("");
    setFormCopyFrom("none");
    setCreateOpen(false);
    toast({ title: "Role created", description: `"${formRoleName}" has been created` });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-bold" data-testid="text-permissions-title">Staff Permissions</h1>
          <p className="text-sm text-muted-foreground">Define custom roles and granular access control per module</p>
        </div>
        <Dialog open={createOpen} onOpenChange={(open) => { setCreateOpen(open); if (!open) { setFormRoleName(""); setFormRoleDesc(""); setFormCopyFrom("none"); } }}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-role"><Plus className="w-4 h-4 mr-1" /> Create Custom Role</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create Custom Role</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <Label className="text-xs font-medium">Role Name</Label>
                <Input placeholder="e.g., Senior Recruiter" value={formRoleName} onChange={(e) => setFormRoleName(e.target.value)} data-testid="input-role-name" />
              </div>
              <div>
                <Label className="text-xs font-medium">Description</Label>
                <Input placeholder="Brief description of role responsibilities" value={formRoleDesc} onChange={(e) => setFormRoleDesc(e.target.value)} data-testid="input-role-description" />
              </div>
              <div>
                <Label className="text-xs font-medium">Copy Permissions From</Label>
                <Select value={formCopyFrom} onValueChange={setFormCopyFrom}>
                  <SelectTrigger data-testid="select-copy-from"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Start from scratch</SelectItem>
                    {roles.map(r => <SelectItem key={r.id} value={r.id.toString()}>{r.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => { setCreateOpen(false); setFormRoleName(""); setFormRoleDesc(""); setFormCopyFrom("none"); }}>Cancel</Button>
                <Button data-testid="button-save-role" onClick={handleCreateRole}><Save className="w-4 h-4 mr-1" /> Create Role</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" /> Roles
          </h3>
          {roles.map((role) => (
            <Card
              key={role.id}
              className={`p-3 cursor-pointer transition-colors ${selectedRole === role.id ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"}`}
              onClick={() => setSelectedRole(role.id)}
              data-testid={`card-role-${role.id}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className={`text-sm font-semibold ${role.color}`}>{role.name}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{role.description}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Badge variant="secondary" className="text-[10px]">
                    <Users className="w-3 h-3 mr-0.5" /> {role.staffCount}
                  </Badge>
                  {role.isSystem && <Lock className="w-3 h-3 text-muted-foreground" />}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-3">
          {currentRole && (
            <Card>
              <div className="p-4 border-b flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <Settings className="w-4 h-4 text-primary" /> Permissions for: <span className={currentRole.color}>{currentRole.name}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{currentRole.description}</p>
                </div>
                {!currentRole.isSystem && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" data-testid="button-delete-role" onClick={handleDeleteRole}>
                      <Trash2 className="w-3 h-3 mr-1" /> Delete Role
                    </Button>
                    <Button size="sm" data-testid="button-save-permissions" onClick={handleSavePermissions}>
                      <Save className="w-3 h-3 mr-1" /> Save Changes
                    </Button>
                  </div>
                )}
                {currentRole.isSystem && (
                  <Badge variant="outline" className="text-xs">
                    <Lock className="w-3 h-3 mr-1" /> System Role (Read-only)
                  </Badge>
                )}
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-48">Module</TableHead>
                      <TableHead className="text-center">View</TableHead>
                      <TableHead className="text-center">Edit</TableHead>
                      <TableHead className="text-center">Delete</TableHead>
                      <TableHead className="text-center">Export / Process / Approve</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {modules.map((mod) => {
                      const perms = currentRole.permissions[mod.key] || {};
                      const specialAction = getSpecialAction(mod);
                      return (
                        <TableRow key={mod.key} data-testid={`row-permission-${mod.key}`}>
                          <TableCell className="font-medium text-sm">{mod.label}</TableCell>
                          <TableCell className="text-center">
                            {mod.actions.includes("view") && (
                              <div className="flex justify-center">
                                <Switch
                                  checked={perms.view || false}
                                  disabled={currentRole.isSystem}
                                  onCheckedChange={() => handleTogglePermission(mod.key, "view")}
                                  data-testid={`switch-${mod.key}-view`}
                                />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {mod.actions.includes("edit") && (
                              <div className="flex justify-center">
                                <Switch
                                  checked={perms.edit || false}
                                  disabled={currentRole.isSystem}
                                  onCheckedChange={() => handleTogglePermission(mod.key, "edit")}
                                  data-testid={`switch-${mod.key}-edit`}
                                />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {mod.actions.includes("delete") && (
                              <div className="flex justify-center">
                                <Switch
                                  checked={perms.delete || false}
                                  disabled={currentRole.isSystem}
                                  onCheckedChange={() => handleTogglePermission(mod.key, "delete")}
                                  data-testid={`switch-${mod.key}-delete`}
                                />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {specialAction && (
                              <div className="flex justify-center">
                                <Switch
                                  checked={perms[specialAction] || false}
                                  disabled={currentRole.isSystem}
                                  onCheckedChange={() => handleTogglePermission(mod.key, specialAction)}
                                  data-testid={`switch-${mod.key}-special`}
                                />
                              </div>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
