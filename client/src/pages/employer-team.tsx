import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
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
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, Search, CreditCard, Activity, MoreHorizontal } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { TeamMember } from "@shared/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const addMemberSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  role: z.string().default("recruiter"),
  credits: z.string().default("10"),
});

type AddMemberForm = z.infer<typeof addMemberSchema>;

const roleColors: Record<string, string> = {
  hr: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  recruiter: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  telecaller: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  manager: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  viewer: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
};

export default function EmployerTeam() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const { data: members, isLoading } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  const form = useForm<AddMemberForm>({
    resolver: zodResolver(addMemberSchema),
    defaultValues: { name: "", email: "", role: "recruiter", credits: "10" },
  });

  const addMemberMutation = useMutation({
    mutationFn: async (values: AddMemberForm) => {
      const res = await apiRequest("POST", "/api/team", {
        ...values,
        credits: parseInt(values.credits),
        employerId: "demo-employer",
      });
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Team Member Added", description: "New member has been added." });
      queryClient.invalidateQueries({ queryKey: ["/api/team"] });
      setOpen(false);
      form.reset();
    },
  });

  const formatDate = (d?: string | Date | null) => {
    if (!d) return "N/A";
    return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  const timeAgo = (d?: string | Date | null) => {
    if (!d) return "N/A";
    const diff = Math.floor((Date.now() - new Date(d).getTime()) / (1000 * 60));
    if (diff < 5) return "Online";
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 overflow-y-auto h-full">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-team-title">Team Management</h1>
          <p className="text-sm text-muted-foreground">{members?.length || 0} team members</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-member">
              <UserPlus className="w-4 h-4 mr-2" /> Add Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Team Member</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((v) => addMemberMutation.mutate(v))} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input placeholder="Enter name" {...field} data-testid="input-member-name" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input placeholder="email@company.com" {...field} data-testid="input-member-email" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="role" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger data-testid="select-member-role"><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="hr">HR</SelectItem>
                        <SelectItem value="recruiter">Recruiter</SelectItem>
                        <SelectItem value="telecaller">Telecaller</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )} />
                <FormField control={form.control} name="credits" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Credits to Assign</FormLabel>
                    <FormControl><Input type="number" placeholder="10" {...field} data-testid="input-member-credits" /></FormControl>
                  </FormItem>
                )} />
                <Button type="submit" className="w-full" disabled={addMemberMutation.isPending} data-testid="button-submit-member">
                  {addMemberMutation.isPending ? "Adding..." : "Add Member"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-3">
          <p className="text-2xl font-bold">{members?.length || 0}</p>
          <p className="text-xs text-muted-foreground">Total Members</p>
        </Card>
        <Card className="p-3">
          <p className="text-2xl font-bold">{members?.filter(m => m.isActive).length || 0}</p>
          <p className="text-xs text-muted-foreground">Active Now</p>
        </Card>
        <Card className="p-3">
          <p className="text-2xl font-bold">{members?.reduce((a, m) => a + (m.credits || 0), 0) || 0}</p>
          <p className="text-xs text-muted-foreground">Total Credits</p>
        </Card>
        <Card className="p-3">
          <p className="text-2xl font-bold">{members?.reduce((a, m) => a + (m.liveJobs || 0), 0) || 0}</p>
          <p className="text-xs text-muted-foreground">Live Jobs</p>
        </Card>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-center">Credits</TableHead>
                <TableHead className="text-center">Live Jobs</TableHead>
                <TableHead className="text-center">Performance</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 8 }).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : members?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-sm text-muted-foreground">
                    No team members yet
                  </TableCell>
                </TableRow>
              ) : (
                members?.map((member) => (
                  <TableRow key={member.id} data-testid={`row-member-${member.id}`}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="text-xs bg-primary/10 text-primary">
                            {member.name.split(" ").map(n => n[0]).join("").toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize ${roleColors[member.role || "viewer"]}`}>
                        {member.role}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <CreditCard className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm font-medium">{member.credits}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-sm">{member.liveJobs}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={member.performanceScore || 0} className="h-1.5 w-16" />
                        <span className="text-xs text-muted-foreground">{member.performanceScore}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{formatDate(member.joinedAt)}</TableCell>
                    <TableCell>
                      <Badge variant={timeAgo(member.lastActive) === "Online" ? "default" : "secondary"} className="text-xs">
                        {timeAgo(member.lastActive)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="icon" variant="ghost">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
