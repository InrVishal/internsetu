import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Users, Building2, BarChart3, Shield, Zap, Target, Upload, FileText, CheckCircle, AlertCircle } from "lucide-react";
import Header from "@/components/Header";
import AIMatchingDemo from "@/components/AIMatchingDemo";
import { resumeAnalysisService } from "@/services/resumeAnalysis";
import { sampleMNCInternships } from "@/data/sampleCompanies";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Home = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [eligibleOpportunities, setEligibleOpportunities] = useState<any[]>([]);

  const handleResumeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const validTypes = ['application/pdf', 'text/plain', 'image/jpeg', 'image/jpg', 'image/png'];
      if (validTypes.includes(file.type)) {
        setResumeFile(file);
        setAnalysisResult(null);
        setEligibleOpportunities([]);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF, text file, or image (JPG, JPEG, PNG)",
          variant: "destructive"
        });
      }
    }
  };

  const analyzeResume = async () => {
    if (!resumeFile) return;

    setAnalyzing(true);
    try {
      const analysis = await resumeAnalysisService.analyzeResume(resumeFile);
      setAnalysisResult(analysis);
      
      // Find eligible opportunities
      const eligible = await resumeAnalysisService.findEligibleOpportunities(analysis, sampleMNCInternships);
      setEligibleOpportunities(eligible);
      
      toast({
        title: "Resume analyzed successfully!",
        description: `Found ${eligible.length} eligible opportunities for you.`
      });
    } catch (error) {
      console.error('Resume analysis failed:', error);
      toast({
        title: "Analysis failed",
        description: "Please try again later. The AI service might be temporarily unavailable.",
        variant: "destructive"
      });
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
              AI-Powered Fair Internship Allocation
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Connecting talented candidates with meaningful internship opportunities through 
              intelligent matching, ensuring fairness and promoting inclusive growth across all sectors.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Badge variant="secondary" className="px-4 py-2 text-sm">
                <Shield className="w-4 h-4 mr-2" />
                Government Certified
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm">
                <Target className="w-4 h-4 mr-2" />
                Fair Allocation
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm">
                <Zap className="w-4 h-4 mr-2" />
                AI-Driven Matching
              </Badge>
            </div>

            {/* Registration Cards */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20" 
                    onClick={() => navigate("/register/candidate")}>
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">For Candidates</CardTitle>
                  <CardDescription>
                    Register to find your ideal internship opportunity
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button className="w-full bg-gradient-to-r from-primary to-primary-hover hover:opacity-90">
                    Register as Candidate
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Create profile • Set preferences • Get matched
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20" 
                    onClick={() => navigate("/register/company")}>
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
                    <Building2 className="w-8 h-8 text-success" />
                  </div>
                  <CardTitle className="text-xl">For Companies</CardTitle>
                  <CardDescription>
                    Post internships and find the best talent
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button variant="outline" className="w-full border-success text-success hover:bg-success hover:text-success-foreground">
                    Register as Company
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Post opportunities • Review candidates • Hire talent
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20" 
                    onClick={() => navigate("/admin")}>
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                    <BarChart3 className="w-8 h-8 text-warning" />
                  </div>
                  <CardTitle className="text-xl">Admin Portal</CardTitle>
                  <CardDescription>
                    Monitor system performance and analytics
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button variant="outline" className="w-full border-warning text-warning hover:bg-warning hover:text-warning-foreground">
                    Admin Dashboard
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    System analytics • Fairness monitoring • Reports
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Analysis Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              <FileText className="w-8 h-8 inline mr-3" />
              Analyze Your Resume Instantly
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Upload your resume and let our AI analyze your skills, experience, and qualifications. 
              Get instant feedback and see which internships you're eligible for.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-dashed border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  {!resumeFile ? (
                    <div className="space-y-4">
                      <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <Upload className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <p className="text-lg font-medium mb-2">Upload Your Resume</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          Supports PDF, text files, and images (JPG, JPEG, PNG)
                        </p>
                        <input
                          type="file"
                          id="resume-upload"
                          className="hidden"
                          accept=".pdf,.txt,.jpg,.jpeg,.png"
                          onChange={handleResumeUpload}
                        />
                        <label
                          htmlFor="resume-upload"
                          className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg cursor-pointer hover:bg-primary/90 transition-colors"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Choose File
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-center space-x-2 text-success">
                        <CheckCircle className="w-5 h-5" />
                        <span className="font-medium">{resumeFile.name}</span>
                      </div>
                      <Button 
                        onClick={analyzeResume}
                        disabled={analyzing}
                        className="px-8 py-3"
                      >
                        {analyzing ? (
                          <>
                            <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                            Analyzing Resume...
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4 mr-2" />
                            Analyze Resume
                          </>
                        )}
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setResumeFile(null);
                          setAnalysisResult(null);
                          setEligibleOpportunities([]);
                        }}
                        className="ml-4"
                      >
                        Upload Different File
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {analysisResult && (
              <div className="mt-8 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="w-5 h-5 mr-2" />
                      Resume Analysis Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Overall Score</h4>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all duration-500"
                              style={{ width: `${analysisResult.overallScore}%` }}
                            />
                          </div>
                          <span className="font-bold text-lg">{analysisResult.overallScore}%</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Eligibility Status</h4>
                        <Badge 
                          variant={analysisResult.eligibilityStatus === 'eligible' ? 'default' : 
                                   analysisResult.eligibilityStatus === 'partially_eligible' ? 'secondary' : 'destructive'}
                          className="capitalize"
                        >
                          {analysisResult.eligibilityStatus === 'eligible' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {analysisResult.eligibilityStatus === 'not_eligible' && <AlertCircle className="w-3 h-3 mr-1" />}
                          {analysisResult.eligibilityStatus.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Extracted Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.extractedSkills.map((skill: string, index: number) => (
                            <Badge key={index} variant="outline">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Education</h4>
                        <p className="text-sm text-muted-foreground">{analysisResult.education}</p>
                      </div>
                    </div>

                    {analysisResult.recommendations.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-2">Recommendations</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {analysisResult.recommendations.map((rec: string, index: number) => (
                            <li key={index} className="flex items-start">
                              <span className="text-primary mr-2">•</span>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Eligible Opportunities */}
                {eligibleOpportunities.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Building2 className="w-5 h-5 mr-2" />
                        Eligible Opportunities ({eligibleOpportunities.length})
                      </CardTitle>
                      <CardDescription>
                        Based on your resume analysis, here are the internships you're most likely to get:
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {eligibleOpportunities.slice(0, 5).map((opportunity, index) => (
                          <div key={index} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h5 className="font-semibold">{opportunity.role}</h5>
                                <p className="text-sm text-muted-foreground">{opportunity.company}</p>
                              </div>
                              <Badge variant="secondary">
                                {opportunity.matchScore}% match
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{opportunity.location}</p>
                            <p className="text-sm font-medium text-success">₹{opportunity.stipend}/month</p>
                            <p className="text-xs text-muted-foreground mt-2">{opportunity.matchReason}</p>
                          </div>
                        ))}
                      </div>
                      
                      {eligibleOpportunities.length > 5 && (
                        <div className="text-center mt-4">
                          <Button 
                            variant="outline" 
                            onClick={() => navigate("/register/candidate")}
                          >
                            Register to See All {eligibleOpportunities.length} Opportunities
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {eligibleOpportunities.length === 0 && analysisResult && (
                  <Card>
                    <CardContent className="p-6 text-center">
                      <AlertCircle className="w-12 h-12 mx-auto text-warning mb-4" />
                      <h4 className="font-semibold mb-2">No Eligible Opportunities Found</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Based on your current profile, you may need to improve your skills or qualifications.
                        Check the recommendations above for guidance.
                      </p>
                      <Button onClick={() => navigate("/register/candidate")}>
                        Register to Get Personalized Guidance
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AI Matching Demo Section */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Experience AI-Powered Matching
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See how our intelligent system matches candidates with internships using advanced algorithms 
              and fairness considerations. Try the live demo below.
            </p>
          </div>
          
          <AIMatchingDemo />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Intelligent Matching System
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered platform ensures fair and efficient allocation of internship opportunities, 
              promoting diversity and equal access across all demographics.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Skill Matching",
                description: "Advanced algorithms match candidate skills with job requirements",
                icon: Target
              },
              {
                title: "Fair Allocation",
                description: "Affirmative action ensures equal opportunities for all backgrounds",
                icon: Shield
              },
              {
                title: "Real-time Updates",
                description: "Live status tracking and transparent allocation process",
                icon: Zap
              },
              {
                title: "Analytics Dashboard",
                description: "Comprehensive insights for better decision making",
                icon: BarChart3
              }
            ].map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;