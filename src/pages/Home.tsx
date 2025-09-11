import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Users, Building2, BarChart3, Shield, Zap, Target } from "lucide-react";
import Header from "@/components/Header";
import AIMatchingDemo from "@/components/AIMatchingDemo";

const Home = () => {
  const navigate = useNavigate();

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