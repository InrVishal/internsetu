import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import { User, GraduationCap, MapPin, FileText, Upload } from "lucide-react";

const CandidateRegister = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    category: "",
    qualification: "",
    institution: "",
    percentage: "",
    graduationYear: "",
    skills: "",
    familyIncome: "",
    address: "",
    district: "",
    state: "",
    preferredSectors: [] as string[],
    preferredLocations: [] as string[],
    hasGovernmentJob: false,
    previousParticipation: false,
    resume: null as File | null,
    certificates: [] as File[]
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Store candidate data in localStorage (mock database)
    const candidateId = `CAND${Date.now()}`;
    const candidateData = {
      id: candidateId,
      ...formData,
      registrationDate: new Date().toISOString(),
      status: "pending_verification"
    };

    const existingCandidates = JSON.parse(localStorage.getItem("candidates") || "[]");
    existingCandidates.push(candidateData);
    localStorage.setItem("candidates", JSON.stringify(existingCandidates));

    toast({
      title: "Registration Successful!",
      description: `Your candidate ID is ${candidateId}. Please note it for future reference.`,
    });

    // Navigate to candidate dashboard
    navigate(`/candidate/${candidateId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Candidate Registration</h1>
            <p className="text-muted-foreground">Join the PM Internship Scheme - Your Gateway to Excellence</p>
          </div>

          <Card className="shadow-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Personal Information
              </CardTitle>
              <CardDescription>
                Please provide accurate information for eligibility verification
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Social Category</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General</SelectItem>
                        <SelectItem value="sc">SC</SelectItem>
                        <SelectItem value="st">ST</SelectItem>
                        <SelectItem value="obc">OBC</SelectItem>
                        <SelectItem value="ews">EWS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Education Details */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Educational Qualification
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="qualification">Highest Qualification</Label>
                      <Select value={formData.qualification} onValueChange={(value) => handleInputChange("qualification", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select qualification" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="graduate">Graduate</SelectItem>
                          <SelectItem value="postgraduate">Post Graduate</SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                          <SelectItem value="diploma">Diploma</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="institution">Institution/University</Label>
                      <Input
                        id="institution"
                        value={formData.institution}
                        onChange={(e) => handleInputChange("institution", e.target.value)}
                        placeholder="Name of your institution"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="percentage">Percentage/CGPA</Label>
                      <Input
                        id="percentage"
                        value={formData.percentage}
                        onChange={(e) => handleInputChange("percentage", e.target.value)}
                        placeholder="e.g., 75% or 8.5 CGPA"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="graduationYear">Year of Graduation</Label>
                      <Input
                        id="graduationYear"
                        value={formData.graduationYear}
                        onChange={(e) => handleInputChange("graduationYear", e.target.value)}
                        placeholder="e.g., 2024"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="skills">Skills (comma separated)</Label>
                      <Input
                        id="skills"
                        value={formData.skills}
                        onChange={(e) => handleInputChange("skills", e.target.value)}
                        placeholder="e.g., Python, Data Analysis, Communication, Project Management"
                      />
                    </div>
                  </div>
                </div>

                {/* Resume & Certificates Upload */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <Upload className="w-5 h-5 text-primary" />
                    Resume & Certificates
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="resume">Upload Resume *</Label>
                      <Input
                        id="resume"
                        type="file"
                        accept=".jpg,.jpeg,.png,.txt,.pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleInputChange("resume", file);
                          }
                        }}
                        className="cursor-pointer"
                      />
                      <p className="text-xs text-muted-foreground">
                        Supported formats: JPG, JPEG, PNG, TXT, PDF, DOC, DOCX
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="certificates">Upload Certificates (Optional)</Label>
                      <Input
                        id="certificates"
                        type="file"
                        multiple
                        accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []);
                          handleInputChange("certificates", files);
                        }}
                        className="cursor-pointer"
                      />
                      <p className="text-xs text-muted-foreground">
                        Upload educational/skill certificates for verification
                      </p>
                    </div>
                  </div>
                </div>

                {/* Location & Income */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-primary" />
                    Location & Background
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="familyIncome">Annual Family Income (₹)</Label>
                      <Input
                        id="familyIncome"
                        value={formData.familyIncome}
                        onChange={(e) => handleInputChange("familyIncome", e.target.value)}
                        placeholder="e.g., 300000"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="district">District</Label>
                      <Input
                        id="district"
                        value={formData.district}
                        onChange={(e) => handleInputChange("district", e.target.value)}
                        placeholder="Your district"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={formData.state}
                        onChange={(e) => handleInputChange("state", e.target.value)}
                        placeholder="Your state"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        placeholder="Complete address"
                      />
                    </div>
                  </div>
                </div>

                {/* Eligibility Checks */}
                <div className="border-t pt-6 space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Eligibility Declaration
                  </h3>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasGovernmentJob"
                      checked={formData.hasGovernmentJob}
                      onCheckedChange={(checked) => handleInputChange("hasGovernmentJob", checked)}
                    />
                    <Label htmlFor="hasGovernmentJob" className="text-sm">
                      Does any family member have a government job?
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="previousParticipation"
                      checked={formData.previousParticipation}
                      onCheckedChange={(checked) => handleInputChange("previousParticipation", checked)}
                    />
                    <Label htmlFor="previousParticipation" className="text-sm">
                      Have you previously participated in PM Internship Scheme?
                    </Label>
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => navigate("/")}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 gradient-primary">
                    Register & Continue
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CandidateRegister;