import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import { 
  BarChart3, 
  Users, 
  Building2, 
  Target, 
  TrendingUp, 
  MapPin, 
  Award,
  RefreshCw,
  FileText,
  Settings
} from "lucide-react";

interface SystemMetrics {
  totalCandidates: number;
  totalCompanies: number;
  totalInternships: number;
  totalAllocations: number;
  ruralCandidates: number;
  urbanCandidates: number;
  categoryBreakdown: {
    general: number;
    sc: number;
    st: number;
    obc: number;
    ews: number;
  };
  sectorDemand: {
    technology: number;
    finance: number;
    healthcare: number;
    manufacturing: number;
    education: number;
  };
  allocationRate: number;
  fairnessScore: number;
}

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    totalCandidates: 0,
    totalCompanies: 0,
    totalInternships: 0,
    totalAllocations: 0,
    ruralCandidates: 0,
    urbanCandidates: 0,
    categoryBreakdown: {
      general: 0,
      sc: 0,
      st: 0,
      obc: 0,
      ews: 0
    },
    sectorDemand: {
      technology: 0,
      finance: 0,
      healthcare: 0,
      manufacturing: 0,
      education: 0
    },
    allocationRate: 0,
    fairnessScore: 85
  });

  const [isRunningMatch, setIsRunningMatch] = useState(false);

  useEffect(() => {
    calculateMetrics();
  }, []);

  const calculateMetrics = () => {
    // Load data from localStorage
    const candidates = JSON.parse(localStorage.getItem("candidates") || "[]");
    const companies = JSON.parse(localStorage.getItem("companies") || "[]");

    let totalInternships = 0;
    let sectorCount = {
      technology: 0,
      finance: 0,
      healthcare: 0,
      manufacturing: 0,
      education: 0
    };

    companies.forEach((company: any) => {
      totalInternships += company.internships?.length || 0;
      if (company.industry && sectorCount.hasOwnProperty(company.industry)) {
        sectorCount[company.industry as keyof typeof sectorCount]++;
      }
    });

    // Calculate category breakdown
    const categoryBreakdown = candidates.reduce((acc: any, candidate: any) => {
      const category = candidate.category || "general";
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, { general: 0, sc: 0, st: 0, obc: 0, ews: 0 });

    // Mock rural/urban classification (in real system, based on district data)
    const ruralDistricts = ["rural_district1", "rural_district2"];
    const ruralCandidates = candidates.filter((c: any) => 
      ruralDistricts.some(district => 
        c.district?.toLowerCase().includes("rural") || 
        c.district?.toLowerCase().includes("village")
      )
    ).length;

    setMetrics({
      totalCandidates: candidates.length,
      totalCompanies: companies.length,
      totalInternships,
      totalAllocations: Math.floor(candidates.length * 0.3), // Mock 30% allocation rate
      ruralCandidates,
      urbanCandidates: candidates.length - ruralCandidates,
      categoryBreakdown,
      sectorDemand: sectorCount,
      allocationRate: candidates.length > 0 ? (Math.floor(candidates.length * 0.3) / candidates.length) * 100 : 0,
      fairnessScore: 85
    });
  };

  const runAIMatching = async () => {
    setIsRunningMatch(true);
    
    // Mock AI matching process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Update allocation metrics
    setMetrics(prev => ({
      ...prev,
      totalAllocations: prev.totalAllocations + Math.floor(Math.random() * 10),
      allocationRate: Math.min(prev.allocationRate + Math.random() * 5, 100),
      fairnessScore: 85 + Math.random() * 10
    }));
    
    setIsRunningMatch(false);
  };

  const getProgressColor = (value: number, threshold: number = 70) => {
    return value >= threshold ? "bg-success" : value >= 50 ? "bg-warning" : "bg-destructive";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
              <BarChart3 className="w-8 h-8" />
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">
              Monitor system performance and ensure fair allocation
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" onClick={calculateMetrics}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Data
            </Button>
            <Button 
              className="gradient-primary" 
              onClick={runAIMatching}
              disabled={isRunningMatch}
            >
              {isRunningMatch ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Target className="w-4 h-4 mr-2" />
              )}
              {isRunningMatch ? "Running Match..." : "Run AI Matching"}
            </Button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
              <Users className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{metrics.totalCandidates.toLocaleString()}</div>
              <p className="text-xs text-success">+12% from last week</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Partner Companies</CardTitle>
              <Building2 className="w-4 h-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{metrics.totalCompanies.toLocaleString()}</div>
              <p className="text-xs text-success">+8% from last week</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Internships</CardTitle>
              <Target className="w-4 h-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{metrics.totalInternships.toLocaleString()}</div>
              <p className="text-xs text-success">+15% from last week</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Successful Allocations</CardTitle>
              <Award className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{metrics.totalAllocations.toLocaleString()}</div>
              <p className="text-xs text-success">+22% from last week</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Analytics */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="demographics">Demographics</TabsTrigger>
            <TabsTrigger value="sectors">Sectors</TabsTrigger>
            <TabsTrigger value="fairness">Fairness</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Allocation Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Overall Allocation Rate</span>
                      <span className="font-medium">{metrics.allocationRate.toFixed(1)}%</span>
                    </div>
                    <Progress value={metrics.allocationRate} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Fairness Score</span>
                      <span className="font-medium">{metrics.fairnessScore.toFixed(1)}/100</span>
                    </div>
                    <Progress value={metrics.fairnessScore} className="h-2" />
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-3">Key Metrics</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Avg. Match Score</p>
                        <p className="font-bold text-primary">87.3%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Time to Allocation</p>
                        <p className="font-bold text-success">2.1 days</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Geographic Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Rural Candidates</span>
                        <span className="font-medium">{metrics.ruralCandidates} ({((metrics.ruralCandidates / metrics.totalCandidates) * 100).toFixed(1)}%)</span>
                      </div>
                      <Progress 
                        value={(metrics.ruralCandidates / metrics.totalCandidates) * 100} 
                        className="h-2"
                      />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Urban Candidates</span>
                        <span className="font-medium">{metrics.urbanCandidates} ({((metrics.urbanCandidates / metrics.totalCandidates) * 100).toFixed(1)}%)</span>
                      </div>
                      <Progress 
                        value={(metrics.urbanCandidates / metrics.totalCandidates) * 100} 
                        className="h-2"
                      />
                    </div>

                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-2">Target: 30% Rural Representation</p>
                      <Badge 
                        variant={((metrics.ruralCandidates / metrics.totalCandidates) * 100) >= 30 ? "default" : "destructive"}
                      >
                        {((metrics.ruralCandidates / metrics.totalCandidates) * 100) >= 30 ? "Target Met" : "Below Target"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="demographics" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Social Category Distribution</CardTitle>
                <CardDescription>
                  Representation across different social categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(metrics.categoryBreakdown).map(([category, count]) => (
                    <div key={category}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="capitalize">{category === "sc" ? "SC" : category === "st" ? "ST" : category === "obc" ? "OBC" : category === "ews" ? "EWS" : "General"}</span>
                        <span className="font-medium">
                          {count} ({metrics.totalCandidates > 0 ? ((count / metrics.totalCandidates) * 100).toFixed(1) : 0}%)
                        </span>
                      </div>
                      <Progress 
                        value={metrics.totalCandidates > 0 ? (count / metrics.totalCandidates) * 100 : 0} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sectors" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Sector-wise Demand</CardTitle>
                <CardDescription>
                  Distribution of internship opportunities by industry sector
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(metrics.sectorDemand).map(([sector, count]) => (
                    <div key={sector}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="capitalize">{sector}</span>
                        <span className="font-medium">{count} companies</span>
                      </div>
                      <Progress 
                        value={metrics.totalCompanies > 0 ? (count / metrics.totalCompanies) * 100 : 0} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fairness" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-primary" />
                    Fairness Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Rural Boost Weight</label>
                    <Progress value={15} className="h-2 mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">15% weightage</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">SC/ST/OBC Boost</label>
                    <Progress value={20} className="h-2 mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">20% weightage</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Income-based Boost</label>
                    <Progress value={10} className="h-2 mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">10% weightage</p>
                  </div>

                  <Button variant="outline" className="w-full mt-4">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure Weights
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Fairness Report
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Overall Fairness Score</span>
                      <Badge variant="default">{metrics.fairnessScore.toFixed(1)}/100</Badge>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Rural Representation</span>
                      <Badge variant={((metrics.ruralCandidates / metrics.totalCandidates) * 100) >= 25 ? "default" : "destructive"}>
                        {((metrics.ruralCandidates / metrics.totalCandidates) * 100).toFixed(1)}%
                      </Badge>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm">Gender Balance</span>
                      <Badge variant="default">45% Female</Badge>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm">Category Distribution</span>
                      <Badge variant="default">Balanced</Badge>
                    </div>

                    <Button variant="outline" className="w-full mt-4">
                      <FileText className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;