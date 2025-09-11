import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import { Building2, Plus, Users, Star, MapPin, DollarSign, Calendar, Target } from "lucide-react";

interface CompanyData {
  id: string;
  companyName: string;
  email: string;
  industry: string;
  status: string;
  registrationDate: string;
  internships: Internship[];
}

interface Internship {
  id: string;
  title: string;
  description: string;
  skills: string;
  location: string;
  stipend: string;
  duration: string;
  slots: number;
  filledSlots: number;
  qualificationRequired: string;
  status: "active" | "draft" | "closed";
  applications: number;
}

interface RecommendedCandidate {
  id: string;
  name: string;
  qualification: string;
  skills: string[];
  location: string;
  matchScore: number;
  category: string;
}

const CompanyDashboard = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [company, setCompany] = useState<CompanyData | null>(null);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [recommendations, setRecommendations] = useState<RecommendedCandidate[]>([]);
  const [showNewInternship, setShowNewInternship] = useState(false);
  
  const [newInternship, setNewInternship] = useState({
    title: "",
    description: "",
    skills: "",
    location: "",
    stipend: "",
    duration: "",
    slots: "",
    qualificationRequired: ""
  });

  useEffect(() => {
    // Load company data
    const companies = JSON.parse(localStorage.getItem("companies") || "[]");
    const foundCompany = companies.find((c: CompanyData) => c.id === id);
    
    if (foundCompany) {
      setCompany(foundCompany);
      setInternships(foundCompany.internships || []);
      loadRecommendations();
    }
  }, [id]);

  const loadRecommendations = () => {
    // Mock candidate recommendations
    const mockRecommendations: RecommendedCandidate[] = [
      {
        id: "CAND001",
        name: "Priya Sharma",
        qualification: "B.Tech Computer Science",
        skills: ["Python", "React", "Data Analysis"],
        location: "Delhi",
        matchScore: 94,
        category: "General"
      },
      {
        id: "CAND002",
        name: "Rahul Kumar",
        qualification: "MCA",
        skills: ["Java", "Spring Boot", "MySQL"],
        location: "Mumbai",
        matchScore: 89,
        category: "OBC"
      },
      {
        id: "CAND003",
        name: "Anjali Singh",
        qualification: "B.Com with IT Certification",
        skills: ["Excel", "Accounting", "Data Entry"],
        location: "Bangalore",
        matchScore: 85,
        category: "SC"
      }
    ];
    setRecommendations(mockRecommendations);
  };

  const handleCreateInternship = () => {
    if (!newInternship.title || !newInternship.location || !newInternship.slots) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const internship: Internship = {
      id: `INT${Date.now()}`,
      ...newInternship,
      slots: parseInt(newInternship.slots),
      filledSlots: 0,
      status: "active",
      applications: 0
    };

    const updatedInternships = [...internships, internship];
    setInternships(updatedInternships);

    // Update localStorage
    const companies = JSON.parse(localStorage.getItem("companies") || "[]");
    const updatedCompanies = companies.map((c: CompanyData) => 
      c.id === id ? { ...c, internships: updatedInternships } : c
    );
    localStorage.setItem("companies", JSON.stringify(updatedCompanies));

    toast({
      title: "Internship Posted!",
      description: "Your internship has been successfully posted and is now live.",
    });

    setNewInternship({
      title: "",
      description: "",
      skills: "",
      location: "",
      stipend: "",
      duration: "",
      slots: "",
      qualificationRequired: ""
    });
    setShowNewInternship(false);
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 75) return "text-warning";
    return "text-muted-foreground";
  };

  if (!company) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-destructive">Company Not Found</h1>
            <p className="text-muted-foreground">Please check your company ID and try again.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
              <Building2 className="w-8 h-8" />
              {company.companyName}
            </h1>
            <p className="text-muted-foreground">
              Company ID: {company.id} • {company.industry}
            </p>
          </div>
          
          <Dialog open={showNewInternship} onOpenChange={setShowNewInternship}>
            <DialogTrigger asChild>
              <Button className="gradient-primary">
                <Plus className="w-4 h-4 mr-2" />
                Post New Internship
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Post New Internship</DialogTitle>
                <DialogDescription>
                  Create a new internship opportunity for talented candidates
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Internship Title *</Label>
                    <Input
                      id="title"
                      value={newInternship.title}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g., Software Development Intern"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={newInternship.location}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="e.g., Mumbai, Remote"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stipend">Stipend</Label>
                    <Input
                      id="stipend"
                      value={newInternship.stipend}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, stipend: e.target.value }))}
                      placeholder="e.g., ₹20,000/month"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      value={newInternship.duration}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, duration: e.target.value }))}
                      placeholder="e.g., 6 months"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="slots">Number of Slots *</Label>
                    <Input
                      id="slots"
                      type="number"
                      value={newInternship.slots}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, slots: e.target.value }))}
                      placeholder="e.g., 5"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qualification">Required Qualification</Label>
                    <Select value={newInternship.qualificationRequired} onValueChange={(value) => 
                      setNewInternship(prev => ({ ...prev, qualificationRequired: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select qualification" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="graduate">Graduate</SelectItem>
                        <SelectItem value="postgraduate">Post Graduate</SelectItem>
                        <SelectItem value="any">Any Qualification</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills">Required Skills</Label>
                  <Input
                    id="skills"
                    value={newInternship.skills}
                    onChange={(e) => setNewInternship(prev => ({ ...prev, skills: e.target.value }))}
                    placeholder="e.g., Python, React, Communication"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Job Description</Label>
                  <Textarea
                    id="description"
                    value={newInternship.description}
                    onChange={(e) => setNewInternship(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the internship role, responsibilities, and requirements..."
                    rows={4}
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowNewInternship(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleCreateInternship} className="flex-1">
                  Post Internship
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Posted Internships */}
          <div className="lg:col-span-2">
            <Card className="shadow-card mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Your Internships
                </CardTitle>
                <CardDescription>
                  Manage your posted internship opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                {internships.length === 0 ? (
                  <div className="text-center py-8">
                    <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No internships posted yet.</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => setShowNewInternship(true)}
                    >
                      Post Your First Internship
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {internships.map((internship, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">{internship.title}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                              <MapPin className="w-3 h-3" />
                              {internship.location}
                            </p>
                          </div>
                          <Badge variant="outline" className="capitalize">
                            {internship.status}
                          </Badge>
                        </div>
                        
                        <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Slots</p>
                            <p className="font-medium">{internship.filledSlots}/{internship.slots}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Applications</p>
                            <p className="font-medium">{internship.applications}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Stipend</p>
                            <p className="font-medium">{internship.stipend || "Not specified"}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Duration</p>
                            <p className="font-medium">{internship.duration || "Not specified"}</p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">View Applications</Button>
                          <Button variant="outline" size="sm">Edit</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recommended Candidates */}
          <div className="lg:col-span-1">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Recommended Candidates
                </CardTitle>
                <CardDescription>
                  AI-matched candidates for your internships
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendations.map((candidate, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{candidate.name}</h4>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-warning fill-warning" />
                          <span className={`text-xs font-medium ${getMatchScoreColor(candidate.matchScore)}`}>
                            {candidate.matchScore}%
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-2">{candidate.qualification}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-2">
                        {candidate.skills.slice(0, 3).map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {candidate.location}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {candidate.category}
                        </Badge>
                      </div>
                      
                      <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                        View Profile
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;