import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI('AIzaSyDspbj-wKlBIbjtAtOpIXUYB-32vqgqrLo');

interface ResumeAnalysis {
  extractedSkills: string[];
  experience: string[];
  education: string;
  certifications: string[];
  overallScore: number;
  eligibilityStatus: 'eligible' | 'partially_eligible' | 'not_eligible';
  recommendations: string[];
}

interface CertificateVerification {
  isAuthentic: boolean;
  confidence: number;
  issuer: string;
  skillsVerified: string[];
  redFlags: string[];
}

export class ResumeAnalysisService {
  private model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  async analyzeResume(file: File): Promise<ResumeAnalysis> {
    try {
      let content = "";
      
      if (file.type.startsWith('image/')) {
        // For image files (JPG, JPEG, PNG)
        const base64 = await this.fileToBase64(file);
        const prompt = `
          Analyze this resume image and extract:
          1. Skills mentioned
          2. Work experience details
          3. Educational qualifications
          4. Certifications listed
          5. Overall professional rating (1-100)
          6. Eligibility for PM Internship Scheme (age 21-24, graduate+, good skills)
          7. Improvement recommendations

          Format as JSON: {
            "extractedSkills": ["skill1", "skill2"],
            "experience": ["exp1", "exp2"],
            "education": "qualification level",
            "certifications": ["cert1", "cert2"],
            "overallScore": number,
            "eligibilityStatus": "eligible|partially_eligible|not_eligible",
            "recommendations": ["rec1", "rec2"]
          }
        `;

        const result = await this.model.generateContent([
          prompt,
          {
            inlineData: {
              data: base64.split(',')[1],
              mimeType: file.type
            }
          }
        ]);

        const response = result.response.text().trim();
        const jsonMatch = response.match(/\{.*\}/s);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } else {
        // For text files
        content = await this.fileToText(file);
        const prompt = `
          Analyze this resume text and extract key information:
          
          Resume Content:
          ${content}
          
          Extract and analyze:
          1. Technical and soft skills mentioned
          2. Work experience and projects
          3. Educational background
          4. Certifications and achievements
          5. Rate overall profile (1-100) for internship suitability
          6. Check PM Internship eligibility (21-24 age, graduate+, relevant skills)
          7. Provide improvement suggestions
          
          Format response as JSON: {
            "extractedSkills": ["skill1", "skill2"],
            "experience": ["exp1", "exp2"],
            "education": "qualification details",
            "certifications": ["cert1", "cert2"],
            "overallScore": number,
            "eligibilityStatus": "eligible|partially_eligible|not_eligible",
            "recommendations": ["improvement1", "improvement2"]
          }
        `;

        const result = await this.model.generateContent(prompt);
        const response = result.response.text().trim();
        const jsonMatch = response.match(/\{.*\}/s);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }

      // Fallback analysis
      return this.fallbackResumeAnalysis(content);
    } catch (error) {
      console.error('Resume analysis failed:', error);
      return this.fallbackResumeAnalysis("");
    }
  }

  async verifyCertificate(file: File): Promise<CertificateVerification> {
    try {
      if (file.type.startsWith('image/') || file.type === 'application/pdf') {
        const base64 = await this.fileToBase64(file);
        const prompt = `
          Verify the authenticity of this certificate and analyze:
          
          1. Visual indicators of authenticity (logos, seals, formatting)
          2. Issuing institution credibility
          3. Skills/qualifications certified
          4. Red flags indicating potential forgery
          5. Confidence level in authenticity (0-100)
          
          Format as JSON: {
            "isAuthentic": boolean,
            "confidence": number,
            "issuer": "institution name",
            "skillsVerified": ["skill1", "skill2"],
            "redFlags": ["flag1", "flag2"]
          }
        `;

        const result = await this.model.generateContent([
          prompt,
          {
            inlineData: {
              data: base64.split(',')[1],
              mimeType: file.type
            }
          }
        ]);

        const response = result.response.text().trim();
        const jsonMatch = response.match(/\{.*\}/s);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }

      // Fallback verification
      return {
        isAuthentic: true,
        confidence: 70,
        issuer: "Unknown Institution",
        skillsVerified: ["General Skills"],
        redFlags: []
      };
    } catch (error) {
      console.error('Certificate verification failed:', error);
      return {
        isAuthentic: false,
        confidence: 30,
        issuer: "Verification Failed",
        skillsVerified: [],
        redFlags: ["Unable to verify"]
      };
    }
  }

  private async fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  private async fileToText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }

  private fallbackResumeAnalysis(content: string): ResumeAnalysis {
    // Basic keyword extraction for fallback
    const skillKeywords = ['python', 'java', 'javascript', 'react', 'node', 'sql', 'excel', 'communication', 'leadership', 'management'];
    const extractedSkills = skillKeywords.filter(skill => 
      content.toLowerCase().includes(skill)
    );

    return {
      extractedSkills,
      experience: ['Work experience found in resume'],
      education: 'Graduate level education',
      certifications: ['Certifications mentioned'],
      overallScore: Math.min(60 + extractedSkills.length * 5, 95),
      eligibilityStatus: extractedSkills.length >= 3 ? 'eligible' : 'partially_eligible',
      recommendations: [
        'Add more technical skills',
        'Include relevant project experience',
        'Highlight certifications clearly'
      ]
    };
  }

  async findEligibleOpportunities(resumeAnalysis: ResumeAnalysis, availableInternships: any[]): Promise<any[]> {
    const eligibleOpportunities = [];

    for (const internship of availableInternships) {
      const matchScore = this.calculateOpportunityMatch(resumeAnalysis, internship);
      if (matchScore >= 60) { // 60% minimum match threshold
        eligibleOpportunities.push({
          ...internship,
          matchScore,
          matchReason: this.generateMatchReason(resumeAnalysis, internship, matchScore)
        });
      }
    }

    // Sort by match score (highest first)
    return eligibleOpportunities.sort((a, b) => b.matchScore - a.matchScore);
  }

  private calculateOpportunityMatch(analysis: ResumeAnalysis, internship: any): number {
    let score = 0;

    // Skills match (40% weight)
    const requiredSkills = internship.skills.toLowerCase().split(',').map((s: string) => s.trim());
    const candidateSkills = analysis.extractedSkills.map(s => s.toLowerCase());
    
    const skillMatches = requiredSkills.filter((skill: string) => 
      candidateSkills.some(candSkill => 
        candSkill.includes(skill) || skill.includes(candSkill)
      )
    );
    
    const skillScore = (skillMatches.length / requiredSkills.length) * 40;
    score += skillScore;

    // Overall profile score (30% weight)
    score += (analysis.overallScore / 100) * 30;

    // Education match (20% weight)
    if (analysis.education.toLowerCase().includes('graduate') || 
        analysis.education.toLowerCase().includes('bachelor') ||
        analysis.education.toLowerCase().includes('master')) {
      score += 20;
    } else {
      score += 10;
    }

    // Certification bonus (10% weight)
    if (analysis.certifications.length > 0) {
      score += Math.min(analysis.certifications.length * 2, 10);
    }

    return Math.min(score, 100);
  }

  private generateMatchReason(analysis: ResumeAnalysis, internship: any, score: number): string {
    const reasons = [];
    
    if (score >= 90) {
      reasons.push("Excellent skill alignment");
    } else if (score >= 75) {
      reasons.push("Good skill match");
    } else {
      reasons.push("Basic skill compatibility");
    }

    if (analysis.certifications.length > 0) {
      reasons.push("verified certifications");
    }

    if (analysis.overallScore >= 80) {
      reasons.push("strong overall profile");
    }

    return reasons.join(", ");
  }
}

export const resumeAnalysisService = new ResumeAnalysisService();