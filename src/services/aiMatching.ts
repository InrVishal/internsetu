import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY ?? '');

interface Candidate {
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

interface Internship {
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

interface MatchResult {
  candidateId: string;
  internshipId: string;
  score: number;
  reasoning: string;
  fairnessBoost: number;
}

export class AIMatchingService {
  private model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  async checkEligibility(candidate: Candidate): Promise<{ eligible: boolean; reason: string; score: number }> {
    try {
      const prompt = `
        Analyze the eligibility of this candidate for PM Internship Scheme:
        
        Candidate Profile:
        - Name: ${candidate.fullName}
        - Age: ${this.calculateAge(candidate.graduationYear)}
        - Qualification: ${candidate.qualification}
        - Family Income: ₹${candidate.familyIncome}
        - Family has govt job: ${candidate.hasGovernmentJob}
        - Previous participation: ${candidate.previousParticipation}
        - Percentage/CGPA: ${candidate.percentage}
        - Category: ${candidate.category}
        
        PM Internship Scheme Eligibility Criteria:
        1. Age: 21-24 years
        2. Annual family income < ₹8 lakh
        3. No family member in government job (some exceptions for categories)
        4. No previous participation in the scheme
        5. Graduate/Post-graduate with minimum 60% marks
        
        Provide:
        1. Eligibility status (true/false)
        2. Brief reason
        3. Eligibility score (0-100)
        
        Format response as JSON: {"eligible": boolean, "reason": "string", "score": number}
      `;

      const result = await this.model.generateContent(prompt);
      const response = result.response.text().trim();
      
      // Try to extract JSON from response
      const jsonMatch = response.match(/\{.*\}/s);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      // Fallback logic if AI response isn't properly formatted
      return this.fallbackEligibilityCheck(candidate);
    } catch (error) {
      console.error('AI eligibility check failed:', error);
      return this.fallbackEligibilityCheck(candidate);
    }
  }

  private fallbackEligibilityCheck(candidate: Candidate): { eligible: boolean; reason: string; score: number } {
    const issues: string[] = [];
    let score = 100;

    // Age check (approximate from graduation year)
    const age = this.calculateAge(candidate.graduationYear);
    if (age < 21 || age > 24) {
      issues.push("Age not in eligible range (21-24)");
      score -= 30;
    }

    // Income check
    const income = parseInt(candidate.familyIncome || "0");
    if (income >= 800000) {
      issues.push("Family income exceeds limit");
      score -= 40;
    }

    // Government job check (with category exceptions)
    if (candidate.hasGovernmentJob && !["sc", "st"].includes(candidate.category.toLowerCase())) {
      issues.push("Family member in government job");
      score -= 25;
    }

    // Previous participation
    if (candidate.previousParticipation) {
      issues.push("Already participated in scheme");
      score -= 50;
    }

    // Minimum marks
    const percentage = parseFloat(candidate.percentage || "0");
    if (percentage < 60) {
      issues.push("Below minimum marks requirement");
      score -= 20;
    }

    const eligible = issues.length === 0;
    const reason = eligible ? "Meets all eligibility criteria" : issues.join(", ");

    return {
      eligible,
      reason,
      score: Math.max(score, 0)
    };
  }

  private calculateAge(graduationYear: string): number {
    const currentYear = new Date().getFullYear();
    const gradYear = parseInt(graduationYear || "2024");
    // Assuming typical graduation age is 21-22
    return Math.min(currentYear - gradYear + 21, 25);
  }

  async calculateMatchScore(candidate: Candidate, internship: Internship): Promise<MatchResult> {
    try {
      const prompt = `
        Calculate match score between candidate and internship for PM Internship Scheme:
        
        Candidate:
        - Skills: ${candidate.skills}
        - Qualification: ${candidate.qualification}
        - Location: ${candidate.district}, ${candidate.state}
        - Category: ${candidate.category}
        - Income: ₹${candidate.familyIncome}
        - Percentage: ${candidate.percentage}
        
        Internship:
        - Title: ${internship.title}
        - Required Skills: ${internship.skills}
        - Location: ${internship.location}
        - Qualification Required: ${internship.qualificationRequired}
        - Company: ${internship.companyName}
        
        Calculate scoring based on:
        1. Skill Match (40%): How well candidate skills match required skills
        2. Qualification Fit (25%): Education level alignment
        3. Location Preference (15%): Distance/preference consideration
        4. Academic Performance (10%): Marks/CGPA consideration
        5. Experience Relevance (10%): Related background
        
        Fairness Boosts:
        - Rural/aspirational districts: +10 points
        - SC/ST/OBC categories: +8 points  
        - Low income (<3 lakh): +5 points
        
        Provide:
        1. Base match score (0-100)
        2. Fairness boost applied
        3. Brief reasoning
        
        Format as JSON: {"baseScore": number, "fairnessBoost": number, "reasoning": "string"}
      `;

      const result = await this.model.generateContent(prompt);
      const response = result.response.text().trim();
      
      const jsonMatch = response.match(/\{.*\}/s);
      if (jsonMatch) {
        const aiResult = JSON.parse(jsonMatch[0]);
        return {
          candidateId: candidate.id,
          internshipId: internship.id,
          score: aiResult.baseScore + aiResult.fairnessBoost,
          reasoning: aiResult.reasoning,
          fairnessBoost: aiResult.fairnessBoost
        };
      }
      
      // Fallback calculation
      return this.fallbackMatchScore(candidate, internship);
    } catch (error) {
      console.error('AI matching failed:', error);
      return this.fallbackMatchScore(candidate, internship);
    }
  }

  private fallbackMatchScore(candidate: Candidate, internship: Internship): MatchResult {
    let score = 0;
    let reasoning = "";
    
    // Skill matching (40%)
    const candidateSkills = candidate.skills.toLowerCase().split(",").map(s => s.trim());
    const requiredSkills = internship.skills.toLowerCase().split(",").map(s => s.trim());
    
    const skillMatches = candidateSkills.filter(skill => 
      requiredSkills.some(required => 
        skill.includes(required) || required.includes(skill)
      )
    );
    
    const skillScore = (skillMatches.length / requiredSkills.length) * 40;
    score += skillScore;
    reasoning += `Skill match: ${skillMatches.length}/${requiredSkills.length} skills. `;

    // Qualification fit (25%)
    let qualScore = 0;
    if (internship.qualificationRequired === "any" || 
        internship.qualificationRequired === candidate.qualification) {
      qualScore = 25;
    } else if (candidate.qualification === "postgraduate" && 
               internship.qualificationRequired === "graduate") {
      qualScore = 25; // Higher qualification is acceptable
    } else {
      qualScore = 10; // Partial match
    }
    score += qualScore;
    reasoning += `Qualification fit: ${qualScore}/25. `;

    // Location preference (15%) - simplified
    const locationScore = candidate.state.toLowerCase().includes(internship.location.toLowerCase()) ? 15 : 5;
    score += locationScore;
    reasoning += `Location alignment: ${locationScore}/15. `;

    // Academic performance (10%)
    const percentage = parseFloat(candidate.percentage || "60");
    const academicScore = Math.min((percentage / 100) * 10, 10);
    score += academicScore;

    // Experience relevance (10%) - basic check
    const experienceScore = 8; // Default assumption
    score += experienceScore;

    // Fairness boosts
    let fairnessBoost = 0;
    
    // Category boost
    if (["sc", "st", "obc"].includes(candidate.category.toLowerCase())) {
      fairnessBoost += 8;
    }
    
    // Income boost
    const income = parseInt(candidate.familyIncome || "500000");
    if (income < 300000) {
      fairnessBoost += 5;
    }

    // Rural district boost (simplified check)
    if (candidate.district.toLowerCase().includes("rural") || 
        candidate.district.toLowerCase().includes("village")) {
      fairnessBoost += 10;
    }

    reasoning += `Fairness boost: +${fairnessBoost} points.`;

    return {
      candidateId: candidate.id,
      internshipId: internship.id,
      score: Math.min(score + fairnessBoost, 100),
      reasoning,
      fairnessBoost
    };
  }

  async runMatchingEngine(candidates: Candidate[], internships: Internship[]): Promise<MatchResult[]> {
    const allMatches: MatchResult[] = [];

    // First, filter eligible candidates
    const eligibleCandidates: Candidate[] = [];
    
    for (const candidate of candidates) {
      const eligibility = await this.checkEligibility(candidate);
      if (eligibility.eligible) {
        eligibleCandidates.push(candidate);
      }
    }

    // Calculate match scores for all eligible candidates against all internships
    for (const candidate of eligibleCandidates) {
      for (const internship of internships) {
        if (internship.filledSlots < internship.slots) {
          const matchResult = await this.calculateMatchScore(candidate, internship);
          allMatches.push(matchResult);
        }
      }
    }

    // Sort matches by score (highest first)
    allMatches.sort((a, b) => b.score - a.score);

    // Resolve conflicts - each candidate gets max one internship
    const finalAllocations: MatchResult[] = [];
    const allocatedCandidates = new Set<string>();
    const internshipSlots = new Map<string, number>();

    // Initialize slot tracking
    internships.forEach(internship => {
      internshipSlots.set(internship.id, internship.slots - internship.filledSlots);
    });

    // Allocate in order of match score
    for (const match of allMatches) {
      const availableSlots = internshipSlots.get(match.internshipId) || 0;
      
      if (availableSlots > 0 && !allocatedCandidates.has(match.candidateId)) {
        finalAllocations.push(match);
        allocatedCandidates.add(match.candidateId);
        internshipSlots.set(match.internshipId, availableSlots - 1);
      }
    }

    return finalAllocations;
  }

  async generateCertificate(candidateId: string, internshipDetails: any): Promise<string> {
    try {
      const prompt = `
        Generate a professional internship completion certificate content for PM Internship Scheme:
        
        Candidate ID: ${candidateId}
        Internship: ${internshipDetails.title}
        Company: ${internshipDetails.companyName}
        Duration: ${internshipDetails.duration || "6 months"}
        
        Create formal certificate text with:
        1. Official header
        2. Certificate statement
        3. Skills/competencies gained
        4. Government endorsement
        5. Date and signatures placeholder
        
        Make it professional and government-standard.
      `;

      const result = await this.model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error('Certificate generation failed:', error);
      return this.generateFallbackCertificate(candidateId, internshipDetails);
    }
  }

  private generateFallbackCertificate(candidateId: string, internshipDetails: any): string {
    return `
GOVERNMENT OF INDIA
MINISTRY OF SKILL DEVELOPMENT & ENTREPRENEURSHIP
PM INTERNSHIP SCHEME

CERTIFICATE OF COMPLETION

This is to certify that

CANDIDATE ID: ${candidateId}

has successfully completed the internship program

"${internshipDetails.title}"

at ${internshipDetails.companyName}

Duration: ${internshipDetails.duration || "6 months"}
Completion Date: ${new Date().toLocaleDateString()}

The candidate has demonstrated proficiency in required skills and has contributed effectively to the organization's objectives under the PM Internship Scheme.

This certificate is issued under the authority of the Ministry of Skill Development & Entrepreneurship, Government of India.

[Digital Signature]
Authorized Officer
PM Internship Scheme
    `.trim();
  }
}

export const aiMatchingService = new AIMatchingService();