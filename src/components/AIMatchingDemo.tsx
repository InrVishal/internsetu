import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { aiMatchingService } from "@/services/aiMatching";
import { Zap, Users, Building2, Target, CheckCircle, Clock } from "lucide-react";

interface DemoCandidate {
  id: string;
  fullName: string;
  skills: string;
  qualification: string;
  district: string;
  state: string;
  category: string;
  familyIncome: string;
  hasGovernmentJob: boolean;
  previousParticipation: boolean;
  percentage: string;
  graduationYear: string;
}

interface DemoInternship {
  id: string;
  title: string;
  description: string;
  skills: string;
  location: string;
  qualificationRequired: string;
  slots: number;
  filledSlots: number;
  companyName: string;
}

const AIMatchingDemo = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [matches, setMatches] = useState<any[]>([]);
  const { toast } = useToast();

  // Demo data - 3 candidates and 2 companies as requested
  const demoCandidates: DemoCandidate[] = [
    {
      id: "DEMO_CAND_001",
      fullName: "Priya Sharma",
      skills: "Python, Data Analysis, Machine Learning, Communication",
      qualification: "graduate",
      district: "Patna",
      state: "Bihar",
      category: "sc",
      familyIncome: "250000",
      hasGovernmentJob: false,
      previousParticipation: false,
      percentage: "78",
      graduationYear: "2023"
    },
    {
      id: "DEMO_CAND_002", 
      fullName: "Rahul Kumar",
      skills: "Java, Spring Boot, MySQL, Problem Solving",
      qualification: "postgraduate",
      district: "Mumbai",
      state: "Maharashtra", 
      category: "general",
      familyIncome: "450000",
      hasGovernmentJob: false,
      previousParticipation: false,
      percentage: "85",
      graduationYear: "2024"
    },
    {
      id: "DEMO_CAND_003",
      fullName: "Anjali Singh",
      skills: "Digital Marketing, Content Writing, Excel, Social Media",
      qualification: "graduate",
      district: "Jaipur",
      state: "Rajasthan",
      category: "obc", 
      familyIncome: "180000",
      hasGovernmentJob: false,
      previousParticipation: false,
      percentage: "72",
      graduationYear: "2023"
    }
  ];

  const demoInternships: DemoInternship[] = [
    {
      id: "DEMO_INT_001",
      title: "Software Development Intern",
      description: "Work on cutting-edge technology projects",
      skills: "Python, Java, Data Analysis, Problem Solving",
      location: "Bangalore",
      qualificationRequired: "graduate",
      slots: 2,
      filledSlots: 0,
      companyName: "TechCorp India"
    },
    {
      id: "DEMO_INT_002", 
      title: "Digital Marketing Intern",
      description: "Create and manage digital marketing campaigns",
      skills: "Digital Marketing, Content Writing, Social Media, Analytics",
      location: "Delhi",
      qualificationRequired: "graduate", 
      slots: 1,
      filledSlots: 0,
      companyName: "MarketPro Solutions"
    }
  ];

  const runDemoMatching = async () => {
    setIsRunning(true);
    setMatches([]);

    try {
      toast({
        title: "Starting AI Matching",
        description: "Running intelligent allocation algorithm with fairness considerations...",
      });

      // Simulate progressive matching
      const matchResults = await aiMatchingService.runMatchingEngine(demoCandidates, demoInternships);
      
      // Add some demo details for display
      const enrichedMatches = matchResults.map(match => {
        const candidate = demoCandidates.find(c => c.id === match.candidateId);
        const internship = demoInternships.find(i => i.id === match.internshipId);
        
        return {
          ...match,
          candidateName: candidate?.fullName,
          candidateCategory: candidate?.category,
          candidateLocation: `${candidate?.district}, ${candidate?.state}`,
          internshipTitle: internship?.title,
          companyName: internship?.companyName,
          internshipLocation: internship?.location
        };
      });

      setMatches(enrichedMatches);

      toast({
        title: "Matching Complete!",
        description: `Successfully allocated ${matchResults.length} candidates using AI-powered fair allocation.`,
      });

    } catch (error) {
      toast({
        title: "Matching Failed",
        description: "An error occurred during the matching process.",
        variant: "destructive"
      });
    } finally {
      setIsRunning(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 75) return "text-warning";
    return "text-muted-foreground";
  };

  const getCategoryBadgeVariant = (category: string) => {
    if (["sc", "st", "obc"].includes(category.toLowerCase())) {
      return "default";
    }
    return "secondary";
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <Card className="shadow-elevated">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            AI Matching Engine Demo
          </CardTitle>
          <CardDescription className="text-base">
            Experience intelligent internship allocation with 3 candidates and 2 companies
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Demo Candidates */}
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-primary" />
                Demo Candidates (3)
              </h3>
              <div className="space-y-3">
                {demoCandidates.map((candidate, index) => (
                  <div key={index} className="border rounded-lg p-3 bg-card/50">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{candidate.fullName}</h4>
                      <Badge variant={getCategoryBadgeVariant(candidate.category)} className="text-xs">
                        {candidate.category.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">
                      {candidate.qualification} • {candidate.percentage}% • {candidate.district}
                    </p>
                    <p className="text-xs">
                      <strong>Skills:</strong> {candidate.skills.split(",").slice(0, 3).join(", ")}
                      {candidate.skills.split(",").length > 3 && "..."}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Demo Internships */}
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-success" />
                Demo Internships (2)
              </h3>
              <div className="space-y-3">
                {demoInternships.map((internship, index) => (
                  <div key={index} className="border rounded-lg p-3 bg-card/50">
                    <h4 className="font-medium text-sm mb-1">{internship.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      {internship.companyName} • {internship.location} • {internship.slots} slots
                    </p>
                    <p className="text-xs">
                      <strong>Required:</strong> {internship.skills.split(",").slice(0, 3).join(", ")}
                      {internship.skills.split(",").length > 3 && "..."}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Run Demo Button */}
          <div className="text-center mb-6">
            <Button 
              onClick={runDemoMatching}
              disabled={isRunning}
              size="lg"
              className="gradient-primary"
            >
              {isRunning ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Running AI Matching...
                </>
              ) : (
                <>
                  <Target className="w-4 h-4 mr-2" />
                  Run AI Matching Demo
                </>
              )}
            </Button>
          </div>

          {/* Matching Progress */}
          {isRunning && (
            <div className="mb-6">
              <div className="text-center mb-4">
                <p className="text-sm text-muted-foreground mb-2">AI Matching Progress</p>
                <Progress value={75} className="h-2" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="space-y-1">
                  <CheckCircle className="w-6 h-6 text-success mx-auto" />
                  <p className="text-xs text-success font-medium">Eligibility Check</p>
                </div>
                <div className="space-y-1">
                  <Clock className="w-6 h-6 text-warning mx-auto animate-pulse" />
                  <p className="text-xs text-warning font-medium">Score Calculation</p>
                </div>
                <div className="space-y-1">
                  <Clock className="w-6 h-6 text-muted-foreground mx-auto" />
                  <p className="text-xs text-muted-foreground">Final Allocation</p>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {matches.length > 0 && (
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-success" />
                Matching Results ({matches.length} allocations)
              </h3>
              <div className="space-y-4">
                {matches.map((match, index) => (
                  <div key={index} className="border rounded-lg p-4 bg-success/5 border-success/20">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-success">{match.candidateName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {match.candidateCategory.toUpperCase()} • {match.candidateLocation}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getScoreColor(match.score)}`}>
                          {match.score.toFixed(1)}%
                        </div>
                        <p className="text-xs text-muted-foreground">Match Score</p>
                      </div>
                    </div>
                    
                    <div className="bg-card rounded-lg p-3 mb-3">
                      <h5 className="font-medium text-sm">{match.internshipTitle}</h5>
                      <p className="text-xs text-muted-foreground">
                        {match.companyName} • {match.internshipLocation}
                      </p>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      <p><strong>AI Reasoning:</strong> {match.reasoning}</p>
                      {match.fairnessBoost > 0 && (
                        <p className="text-success mt-1">
                          <strong>Fairness Boost:</strong> +{match.fairnessBoost} points for inclusive allocation
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Demo Info */}
          <div className="mt-8 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold text-sm mb-2">Demo Features Demonstrated:</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>✓ AI-powered eligibility verification</li>
              <li>✓ Multi-factor skill and qualification matching</li>
              <li>✓ Fair allocation with affirmative action boosts</li>
              <li>✓ Conflict resolution (one candidate, one internship)</li>
              <li>✓ Transparent scoring with reasoning</li>
              <li>✓ Category-wise representation balancing</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIMatchingDemo;