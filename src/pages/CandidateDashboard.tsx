import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";  
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import { resumeAnalysisService } from "@/services/resumeAnalysis";
import { getAllInternships } from "@/data/sampleCompanies";
import { User, CheckCircle, Clock, AlertCircle, MapPin, Building2, FileText, Trophy, Upload, Shield } from "lucide-react";

interface CandidateData {
  id: string;
  fullName: string;
  email: string;
  status: string;
  registrationDate: string;
  skills: string;
  qualification: string;
  district: string;
  state: string;
  category: string;
  familyIncome: string;
  preferredSectors?: string[];
  preferredLocations?: string[];
  resume?: File;
  certificates?: File[];
}

interface Allocation {
  internshipId: string;
  companyName: string;
  position: string;
  location: string;
  stipend: string;
  status: "allocated" | "waitlist" | "rejected";
  matchScore?: number;
}

const CandidateDashboard = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [candidate, setCandidate] = useState<CandidateData | null>(null);
  const [allocations, setAllocations] = useState<Allocation[]>([]);
  const [eligibilityScore, setEligibilityScore] = useState(0);
  const [resumeAnalysis, setResumeAnalysis] = useState<any>(null);
  const [eligibleOpportunities, setEligibleOpportunities] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [certificateVerifications, setCertificateVerifications] = useState<any[]>([]);

  useEffect(() => {
    // Load candidate data
    const candidates = JSON.parse(localStorage.getItem("candidates") || "[]");
    const foundCandidate = candidates.find((c: CandidateData) => c.id === id);
    
    if (foundCandidate) {
      setCandidate(foundCandidate);
      calculateEligibilityScore(foundCandidate);
      loadAllocations();
      
      // Analyze resume if available
      if (foundCandidate.resume) {
        analyzeResumeAndFindOpportunities(foundCandidate.resume);
      }
      
      // Verify certificates if available
      if (foundCandidate.certificates && foundCandidate.certificates.length > 0) {
        verifyCertificates(foundCandidate.certificates);
      }
    }
  }, [id]);

  const calculateEligibilityScore = (candidateData: CandidateData) => {
    let score = 60; // Base score
    
    // Education bonus
    if (candidateData.qualification === "postgraduate") score += 15;
    else if (candidateData.qualification === "graduate") score += 10;
    
    // Skills bonus
    if (candidateData.skills && candidateData.skills.split(",").length >= 3) score += 10;
    
    // Social category boost
    if (["sc", "st", "obc"].includes(candidateData.category)) score += 10;
    
    // Income criteria
    const income = parseInt(candidateData.familyIncome || "0");
    if (income < 500000) score += 5;
    
    setEligibilityScore(Math.min(score, 100));
  };

  const analyzeResumeAndFindOpportunities = async (resumeFile: File) => {
    setIsAnalyzing(true);
    try {
      toast({
        title: "Analyzing Resume",
        description: "AI is analyzing your resume to find the best opportunities...",
      });

      const analysis = await resumeAnalysisService.analyzeResume(resumeFile);
      setResumeAnalysis(analysis);

      // Find eligible opportunities based on resume analysis
      const internships = getAllInternships();
      const opportunities = await resumeAnalysisService.findEligibleOpportunities(analysis, internships);
      setEligibleOpportunities(opportunities);

      toast({
        title: "Resume Analysis Complete!",
        description: `Found ${opportunities.length} eligible opportunities based on your profile.`,
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Unable to analyze resume. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const verifyCertificates = async (certificateFiles: File[]) => {
    try {
      const verifications = [];
      for (const file of certificateFiles) {
        const verification = await resumeAnalysisService.verifyCertificate(file);
        verifications.push({ fileName: file.name, ...verification });
      }
      setCertificateVerifications(verifications);
    } catch (error) {
      console.error("Certificate verification failed:", error);
    }
  };

  const loadAllocations = () => {
    // Mock allocations - in real system, this would come from matching engine
    const mockAllocations: Allocation[] = [
      {
        internshipId: "INT001",
        companyName: "TechCorp India",
        position: "Software Development Intern", 
        location: "Bangalore",
        stipend: "₹20,000/month",
        status: "allocated",
        matchScore: 92
      },
      {
        internshipId: "INT002",
        companyName: "FinanceFirst Ltd",
        position: "Data Analysis Intern",
        location: "Mumbai", 
        stipend: "₹18,000/month",
        status: "waitlist",
        matchScore: 78
      }
    ];
    setAllocations(mockAllocations);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "allocated": return <CheckCircle className="w-4 h-4 text-success" />;
      case "waitlist": return <Clock className="w-4 h-4 text-warning" />;
      case "rejected": return <AlertCircle className="w-4 h-4 text-destructive" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "allocated": return "bg-success text-success-foreground";
      case "waitlist": return "bg-warning text-warning-foreground";
      case "rejected": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  if (!candidate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-destructive">Candidate Not Found</h1>
            <p className="text-muted-foreground">Please check your candidate ID and try again.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Welcome, {candidate.fullName}!
          </h1>
          <p className="text-muted-foreground">
            Candidate ID: {candidate.id} • Registered on {new Date(candidate.registrationDate).toLocaleDateString()}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Summary */}
          <div className="lg:col-span-1">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Profile Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge variant="outline" className="mt-1">
                    {candidate.status.replace("_", " ").toUpperCase()}
                  </Badge>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">Eligibility Score</p>
                  <div className="mt-2">
                    <Progress value={eligibilityScore} className="h-2" />
                    <p className="text-sm font-medium mt-1">{eligibilityScore}/100</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Qualification</p>
                  <p className="font-medium capitalize">{candidate.qualification}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium uppercase">{candidate.category}</p>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{candidate.district}, {candidate.state}</span>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Skills</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {candidate.skills.split(",").slice(0, 3).map((skill, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {skill.trim()}
                      </Badge>
                    ))}
                    {candidate.skills.split(",").length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{candidate.skills.split(",").length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Allocation Status */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Internship Allocations
                </CardTitle>
                <CardDescription>
                  Your current internship status and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                {allocations.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No allocations yet. The matching process is ongoing.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {allocations.map((allocation, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-primary" />
                              {allocation.companyName}
                            </h3>
                            <p className="text-sm text-muted-foreground">{allocation.position}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(allocation.status)}
                            <Badge className={getStatusColor(allocation.status)}>
                              {allocation.status.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Location</p>
                            <p className="font-medium">{allocation.location}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Stipend</p>
                            <p className="font-medium">{allocation.stipend}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Match Score</p>
                            <p className="font-medium">{allocation.matchScore}%</p>
                          </div>
                        </div>

                        {allocation.status === "allocated" && (
                          <div className="mt-4 pt-4 border-t">
                            <Button className="w-full gradient-primary">
                              Accept Internship
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Resume Analysis Results */}
            {resumeAnalysis && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="w-5 h-5 text-primary" />
                    Resume Analysis Results
                  </CardTitle>
                  <CardDescription>
                    AI-powered analysis of your resume and skills
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Overall Score</p>
                      <div className="mt-1">
                        <Progress value={resumeAnalysis.overallScore} className="h-2" />
                        <p className="text-sm font-medium mt-1">{resumeAnalysis.overallScore}/100</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Eligibility Status</p> 
                      <Badge 
                        variant={resumeAnalysis.eligibilityStatus === 'eligible' ? 'default' : 'secondary'}
                        className="mt-1"
                      >
                        {resumeAnalysis.eligibilityStatus.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Skills Identified</p>
                      <p className="font-medium">{resumeAnalysis.extractedSkills.length} skills</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Extracted Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {resumeAnalysis.extractedSkills.slice(0, 8).map((skill: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {resumeAnalysis.extractedSkills.length > 8 && (
                        <Badge variant="secondary" className="text-xs">
                          +{resumeAnalysis.extractedSkills.length - 8}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {resumeAnalysis.recommendations.length > 0 && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">AI Recommendations</p>
                      <ul className="text-sm space-y-1">
                        {resumeAnalysis.recommendations.slice(0, 3).map((rec: string, index: number) => (
                          <li key={index} className="flex items-center gap-2">
                            <span className="w-1 h-1 bg-primary rounded-full"></span>
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Certificate Verification */}
            {certificateVerifications.length > 0 && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Certificate Verification
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {certificateVerifications.map((cert, index) => (
                      <div key={index} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{cert.fileName}</h4>
                          <div className="flex items-center gap-2">
                            {cert.isAuthentic ? (
                              <CheckCircle className="w-4 h-4 text-success" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-destructive" />
                            )}
                            <Badge variant={cert.isAuthentic ? 'default' : 'destructive'} className="text-xs">
                              {cert.confidence}% Confidence
                            </Badge>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          <strong>Issuer:</strong> {cert.issuer}
                        </p>
                        {cert.skillsVerified.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs text-muted-foreground mb-1">Skills Verified:</p>
                            <div className="flex flex-wrap gap-1">
                              {cert.skillsVerified.map((skill: string, skillIndex: number) => (
                                <Badge key={skillIndex} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        {cert.redFlags.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs text-destructive">
                              <strong>Red Flags:</strong> {cert.redFlags.join(", ")}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Eligible Opportunities */}
            {eligibleOpportunities.length > 0 && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-success" />
                    Eligible Opportunities ({eligibleOpportunities.length})
                  </CardTitle>
                  <CardDescription>
                    AI-matched internships based on your resume analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {eligibleOpportunities.slice(0, 5).map((opportunity, index) => (
                      <div key={index} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold">{opportunity.title}</h4>
                            <p className="text-sm text-muted-foreground">{opportunity.companyName}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-success">
                              {opportunity.matchScore.toFixed(1)}%
                            </div>
                            <p className="text-xs text-muted-foreground">Match Score</p>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4 text-sm mb-3">
                          <div>
                            <p className="text-muted-foreground">Location</p>
                            <p className="font-medium">{opportunity.location}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Stipend</p>
                            <p className="font-medium">{opportunity.stipend}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Slots</p>
                            <p className="font-medium">{opportunity.slots} available</p>
                          </div>
                        </div>

                        <div className="text-xs text-muted-foreground mb-3">
                          <p><strong>Match Reason:</strong> {opportunity.matchReason}</p>
                        </div>

                        <Button size="sm" className="w-full gradient-primary">
                          Apply Now
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Analysis Status */}
            {isAnalyzing && (
              <Card className="shadow-card">
                <CardContent className="py-6">
                  <div className="text-center">
                    <Clock className="w-8 h-8 text-primary mx-auto mb-4 animate-spin" />
                    <p className="text-sm text-muted-foreground">
                      AI is analyzing your resume and finding the best opportunities...
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Update Profile
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <MapPin className="w-4 h-4 mr-2" />
                    Change Preferences
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <Trophy className="w-4 h-4 mr-2" />
                    View All Opportunities
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Track Application
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;