import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Search,
  Phone,
  MessageCircle,
  Mail,
  FileText,
  Download,
  Users,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Application } from "@shared/schema";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const pipelineStages = [
  { key: "new", label: "New", color: "bg-blue-500" },
  { key: "to_review", label: "To Review", color: "bg-yellow-500" },
  { key: "shortlisted", label: "Shortlisted", color: "bg-purple-500" },
  { key: "interview", label: "Interview", color: "bg-orange-500" },
  { key: "hired", label: "Hired", color: "bg-green-500" },
  { key: "rejected", label: "Rejected", color: "bg-red-500" },
];

const demoNames = [
  "Rahul Sharma", "Priya Patel", "Amit Kumar", "Sneha Gupta", "Vikram Singh",
  "Anita Reddy", "Rohit Jain", "Kavita Mishra", "Deepak Verma", "Pooja Nair",
  "Arjun Mehta", "Neha Agarwal",
];

const demoSkills = [
  ["Communication", "Sales", "CRM"],
  ["Excel", "Data Entry", "Typing"],
  ["Telecalling", "Lead Gen", "Hindi"],
  ["Digital Marketing", "Social Media"],
  ["HR", "Recruitment", "Interview"],
  ["Sales", "Negotiation", "B2B"],
];

export default function EmployerCandidates() {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const { data: applications, isLoading } = useQuery<Application[]>({
    queryKey: ["/api/applications"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await apiRequest("PATCH", `/api/applications/${id}`, { status });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/applications"] });
      toast({ title: "Status Updated", description: "Candidate status has been updated." });
    },
  });

  const getStageApplications = (stage: string) => {
    return (applications || []).filter(a => a.status === stage);
  };

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between gap-2 flex-shrink-0">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" data-testid="text-candidates-title">Candidate CRM</h1>
          <p className="text-sm text-muted-foreground">{applications?.length || 0} total candidates</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" data-testid="button-bulk-whatsapp">
            <MessageCircle className="w-3 h-3 mr-1" /> Bulk WhatsApp
          </Button>
          <Button variant="outline" size="sm" data-testid="button-bulk-email">
            <Mail className="w-3 h-3 mr-1" /> Bulk Email
          </Button>
          <Button variant="outline" size="sm" data-testid="button-export-excel">
            <Download className="w-3 h-3 mr-1" /> Export
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search candidates..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-candidates"
          />
        </div>
        <Button variant="outline" size="sm" data-testid="button-filter-candidates">
          <Filter className="w-3 h-3 mr-1" /> Filter
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-3 min-w-max h-full pb-4">
          {pipelineStages.map((stage) => {
            const stageApps = getStageApplications(stage.key);
            return (
              <div key={stage.key} className="w-72 flex-shrink-0 flex flex-col" data-testid={`column-${stage.key}`}>
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                  <h3 className="text-sm font-semibold">{stage.label}</h3>
                  <Badge variant="secondary" className="text-xs ml-auto">{stageApps.length}</Badge>
                </div>
                <ScrollArea className="flex-1">
                  <div className="space-y-2 pr-2">
                    {isLoading ? (
                      Array.from({ length: 2 }).map((_, i) => (
                        <Card key={i} className="p-3"><Skeleton className="h-16" /></Card>
                      ))
                    ) : stageApps.length === 0 ? (
                      <div className="p-4 text-center text-xs text-muted-foreground border border-dashed rounded-md">
                        No candidates
                      </div>
                    ) : (
                      stageApps.map((app, idx) => {
                        const name = demoNames[idx % demoNames.length];
                        const skills = demoSkills[idx % demoSkills.length];
                        return (
                          <Card key={app.id} className="p-3 hover-elevate cursor-pointer" data-testid={`card-candidate-${app.id}`}>
                            <div className="flex items-start gap-2">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                                  {getInitials(name)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-xs font-semibold truncate">{name}</h4>
                                <p className="text-[10px] text-muted-foreground">
                                  {(idx % 5) + 1}yr exp • Delhi
                                </p>
                                <div className="flex gap-1 mt-1 flex-wrap">
                                  {skills.slice(0, 2).map((s) => (
                                    <Badge key={s} variant="outline" className="text-[10px] px-1 py-0">{s}</Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 mt-2 pt-2 border-t">
                              <Button size="icon" variant="ghost" className="w-6 h-6" data-testid={`button-call-${app.id}`}>
                                <Phone className="w-3 h-3" />
                              </Button>
                              <Button size="icon" variant="ghost" className="w-6 h-6" data-testid={`button-whatsapp-candidate-${app.id}`}>
                                <MessageCircle className="w-3 h-3" />
                              </Button>
                              <Button size="icon" variant="ghost" className="w-6 h-6" data-testid={`button-cv-${app.id}`}>
                                <FileText className="w-3 h-3" />
                              </Button>
                              <div className="ml-auto">
                                {stage.key !== "hired" && stage.key !== "rejected" && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-6 text-[10px] px-2"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      const nextStage = pipelineStages[pipelineStages.findIndex(s => s.key === stage.key) + 1];
                                      if (nextStage) {
                                        updateStatusMutation.mutate({ id: app.id, status: nextStage.key });
                                      }
                                    }}
                                    data-testid={`button-advance-${app.id}`}
                                  >
                                    Move Next
                                  </Button>
                                )}
                              </div>
                            </div>
                          </Card>
                        );
                      })
                    )}
                  </div>
                </ScrollArea>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
