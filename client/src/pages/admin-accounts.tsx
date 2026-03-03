import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Search,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  FileText,
  Download,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const categories = ["All Categories", "Subscription", "Credits", "Boost", "Refund", "Service"];
const types = ["All Types", "Income", "Expense"];
const accountTypes = ["All Accounts", "Razorpay", "Bank Transfer", "UPI", "Cash"];

const summaryCards = [
  { label: "TOTAL INCOME", value: "₹4,82,500.00", icon: TrendingUp, color: "text-green-600 dark:text-green-400", arrow: ArrowUpRight },
  { label: "TOTAL EXPENSE", value: "₹1,23,800.00", icon: TrendingDown, color: "text-red-600 dark:text-red-400", arrow: ArrowDownRight },
  { label: "NET BALANCE", value: "₹3,58,700.00", icon: IndianRupee, color: "text-blue-600 dark:text-blue-400", arrow: ArrowUpRight },
  { label: "TOTAL RECORDS", value: "342", icon: FileText, color: "text-foreground", arrow: null },
];

const transactions = [
  { id: 1, date: "22-02-2026", name: "TechStar Solutions", description: "Gold Plan Subscription", category: "Subscription", type: "Income", amount: "₹7,999.00", method: "Razorpay" },
  { id: 2, date: "22-02-2026", name: "Server Hosting", description: "Monthly hosting charges", category: "Service", type: "Expense", amount: "₹12,500.00", method: "Bank Transfer" },
  { id: 3, date: "21-02-2026", name: "QuickHire India", description: "Silver Plan Subscription", category: "Subscription", type: "Income", amount: "₹2,999.00", method: "Razorpay" },
  { id: 4, date: "21-02-2026", name: "Waasol Energy", description: "Enterprise Plan", category: "Subscription", type: "Income", amount: "₹19,999.00", method: "Razorpay" },
  { id: 5, date: "20-02-2026", name: "Meta Ads", description: "Lead generation campaign", category: "Service", type: "Expense", amount: "₹25,000.00", method: "Bank Transfer" },
  { id: 6, date: "20-02-2026", name: "LeadMax Digital", description: "Gold Plan Subscription", category: "Subscription", type: "Income", amount: "₹7,999.00", method: "UPI" },
  { id: 7, date: "19-02-2026", name: "Credit Purchase", description: "500 credits - UrbanConnect", category: "Credits", type: "Income", amount: "₹2,500.00", method: "Razorpay" },
  { id: 8, date: "19-02-2026", name: "Google Ads", description: "Job promotion campaign", category: "Service", type: "Expense", amount: "₹18,000.00", method: "Bank Transfer" },
  { id: 9, date: "18-02-2026", name: "Staff Salary", description: "Feb salary - 5 employees", category: "Service", type: "Expense", amount: "₹1,50,000.00", method: "Bank Transfer" },
  { id: 10, date: "18-02-2026", name: "Job Boost", description: "Boost fee - 3 listings", category: "Boost", type: "Income", amount: "₹1,500.00", method: "UPI" },
];

function parseDate(dateStr: string): Date {
  const [day, month, year] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export default function AdminAccounts() {
  const { toast } = useToast();
  const [searchText, setSearchText] = useState("");
  const [source, setSource] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [type, setType] = useState("All Types");
  const [accountType, setAccountType] = useState("All Accounts");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [appliedCategory, setAppliedCategory] = useState("All Categories");
  const [appliedType, setAppliedType] = useState("All Types");
  const [appliedAccountType, setAppliedAccountType] = useState("All Accounts");
  const [appliedFromDate, setAppliedFromDate] = useState("");
  const [appliedToDate, setAppliedToDate] = useState("");
  const [appliedSource, setAppliedSource] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      if (searchText) {
        const q = searchText.toLowerCase();
        const matchesSearch =
          tx.name.toLowerCase().includes(q) ||
          tx.description.toLowerCase().includes(q) ||
          tx.amount.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q) ||
          tx.method.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      if (appliedCategory !== "All Categories" && tx.category !== appliedCategory) return false;
      if (appliedType !== "All Types" && tx.type !== appliedType) return false;
      if (appliedAccountType !== "All Accounts" && tx.method !== appliedAccountType) return false;

      if (appliedSource) {
        const s = appliedSource.toLowerCase();
        if (!tx.description.toLowerCase().includes(s) && !tx.name.toLowerCase().includes(s)) return false;
      }

      if (appliedFromDate || appliedToDate) {
        const txDate = parseDate(tx.date);
        if (appliedFromDate) {
          const from = new Date(appliedFromDate);
          if (txDate < from) return false;
        }
        if (appliedToDate) {
          const to = new Date(appliedToDate);
          if (txDate > to) return false;
        }
      }

      return true;
    });
  }, [searchText, appliedCategory, appliedType, appliedAccountType, appliedFromDate, appliedToDate, appliedSource]);

  const handleSearch = () => {
    setAppliedCategory(category);
    setAppliedType(type);
    setAppliedAccountType(accountType);
    setAppliedFromDate(fromDate);
    setAppliedToDate(toDate);
    setAppliedSource(source);
    const count = transactions.filter((tx) => {
      const q = searchText.toLowerCase();
      if (q && !tx.name.toLowerCase().includes(q) && !tx.description.toLowerCase().includes(q) && !tx.amount.includes(q) && !tx.category.toLowerCase().includes(q) && !tx.method.toLowerCase().includes(q)) return false;
      if (category !== "All Categories" && tx.category !== category) return false;
      if (type !== "All Types" && tx.type !== type) return false;
      if (accountType !== "All Accounts" && tx.method !== accountType) return false;
      return true;
    }).length;
    toast({
      title: "Filters Applied",
      description: `Found ${count} matching transactions`,
    });
  };

  const handleExport = () => {
    const headers = ["ID", "Date", "Name", "Description", "Category", "Type", "Amount", "Method"];
    const csvRows = [
      headers.join(","),
      ...filteredTransactions.map((tx) =>
        [tx.id, tx.date, `"${tx.name}"`, `"${tx.description}"`, tx.category, tx.type, `"${tx.amount}"`, tx.method].join(",")
      ),
    ];
    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "transactions_export.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Export Complete",
      description: `${filteredTransactions.length} transactions exported as CSV`,
    });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto h-full">
      <Card className="p-4">
        <div className="p-3 bg-primary rounded-lg mb-4">
          <h2 className="text-lg font-semibold text-primary-foreground flex items-center gap-2" data-testid="text-accounts-title">
            <Search className="w-5 h-5" /> Search & Filter Accounts
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <div>
            <Label className="text-xs font-medium mb-1.5 block">From Date</Label>
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              data-testid="input-from-date"
            />
          </div>
          <div>
            <Label className="text-xs font-medium mb-1.5 block">To Date</Label>
            <Input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              data-testid="input-to-date"
            />
          </div>
          <div>
            <Label className="text-xs font-medium mb-1.5 block">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger data-testid="select-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-medium mb-1.5 block">Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger data-testid="select-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {types.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-medium mb-1.5 block">Account Type</Label>
            <Select value={accountType} onValueChange={setAccountType}>
              <SelectTrigger data-testid="select-account-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {accountTypes.map((a) => (
                  <SelectItem key={a} value={a}>{a}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div>
            <Label className="text-xs font-medium mb-1.5 block">Search Text</Label>
            <Input
              placeholder="Name, Company, Amount..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              data-testid="input-search-text"
            />
          </div>
          <div>
            <Label className="text-xs font-medium mb-1.5 block">Source</Label>
            <Input
              placeholder="Source of Income/Expense"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              data-testid="input-source"
            />
          </div>
          <div className="flex items-end">
            <Button className="w-full" onClick={handleSearch} data-testid="button-search-accounts">
              <Search className="w-4 h-4 mr-2" /> Search Accounts
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {summaryCards.map((card) => (
          <Card key={card.label} className="p-4 text-center" data-testid={`card-${card.label.toLowerCase().replace(/ /g, '-')}`}>
            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
            <div className="flex items-center justify-center gap-1 mt-1">
              {card.arrow && <card.arrow className={`w-3 h-3 ${card.color}`} />}
              <p className="text-xs text-muted-foreground font-medium">{card.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="p-4 border-b flex items-center justify-between gap-2 bg-primary rounded-t-lg">
          <h3 className="font-semibold text-sm text-primary-foreground flex items-center gap-2">
            <Wallet className="w-4 h-4" /> Account Transactions
          </h3>
          <div className="flex gap-2">
            <Badge variant="secondary" className="text-xs" data-testid="badge-results-count">Total {filteredTransactions.length} Results</Badge>
            <Button size="sm" variant="secondary" className="text-xs" onClick={handleExport} data-testid="button-export-transactions">
              <Download className="w-3 h-3 mr-1" /> Export
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">#</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground py-8" data-testid="text-no-results">
                    No transactions found matching your criteria
                  </TableCell>
                </TableRow>
              ) : (
                filteredTransactions.map((tx) => (
                  <TableRow key={tx.id} data-testid={`row-transaction-${tx.id}`}>
                    <TableCell className="text-xs text-muted-foreground">{tx.id}</TableCell>
                    <TableCell className="text-xs">{tx.date}</TableCell>
                    <TableCell className="text-sm font-medium">{tx.name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{tx.description}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px]">{tx.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={tx.type === "Income" ? "secondary" : "outline"}
                        className={`text-[10px] ${tx.type === "Income" ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"}`}
                      >
                        {tx.type === "Income" ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                        {tx.type}
                      </Badge>
                    </TableCell>
                    <TableCell className={`text-sm font-semibold ${tx.type === "Income" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                      {tx.type === "Income" ? "+" : "-"}{tx.amount}
                    </TableCell>
                    <TableCell className="text-xs">{tx.method}</TableCell>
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
