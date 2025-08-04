import { type Cattle, type InsertCattle, type Assessment, type InsertAssessment, type CattleWithAssessment, type AssessmentWithCattle } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Cattle operations
  getAllCattle(): Promise<Cattle[]>;
  getCattle(id: string): Promise<Cattle | undefined>;
  createCattle(cattle: InsertCattle): Promise<Cattle>;
  
  // Assessment operations
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getAssessmentsByCattleId(cattleId: string): Promise<Assessment[]>;
  getAllAssessments(): Promise<Assessment[]>;
  getAssessmentsWithCattle(): Promise<AssessmentWithCattle[]>;
  
  // Combined operations
  getCattleWithAssessments(): Promise<CattleWithAssessment[]>;
}

export class MemStorage implements IStorage {
  private cattle: Map<string, Cattle>;
  private assessments: Map<string, Assessment>;

  constructor() {
    this.cattle = new Map();
    this.assessments = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize with sample cattle data
    const sampleCattle: InsertCattle[] = [
      {
        breed: "Holstein",
        sex: "Female",
        age: 3.5,
        originalWeight: 1250,
        imageUrl: "https://cdn.pixabay.com/photo/2021/02/19/08/59/simmental-cattle-6029601_1280.jpg"
      },
      {
        breed: "Angus",
        sex: "Male",
        age: 2.8,
        originalWeight: 1340,
        imageUrl: "https://cdn.pixabay.com/photo/2019/08/02/21/23/cow-4380646_1280.jpg"
      },
      {
        breed: "Hereford",
        sex: "Female",
        age: 4.2,
        originalWeight: 1150,
        imageUrl: "https://cdn.pixabay.com/photo/2017/10/28/17/18/cow-2897589_1280.jpg"
      },
      {
        breed: "Charolais",
        sex: "Male",
        age: 0.6,
        originalWeight: 420,
        imageUrl: "https://cdn.pixabay.com/photo/2022/03/25/10/50/calf-7090761_1280.jpg"
      },
      {
        breed: "Jersey",
        sex: "Female",
        age: 2.5,
        originalWeight: 950,
        imageUrl: "https://cdn.pixabay.com/photo/2020/04/16/02/26/calf-5048794_1280.jpg"
      },
      {
        breed: "Limousin",
        sex: "Male",
        age: 4.5,
        originalWeight: 1380,
        imageUrl: "https://cdn.pixabay.com/photo/2020/01/28/20/56/cow-4801009_1280.jpg"
      }
      // {
      //   breed: "Simmental",
      //   sex: "Female",
      //   age: 3.8,
      //   originalWeight: 1200,
      //   imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Brahman",
      //   sex: "Male",
      //   age: 5.2,
      //   originalWeight: 1480,
      //   imageUrl: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Gelbvieh",
      //   sex: "Female",
      //   age: 2.9,
      //   originalWeight: 1100,
      //   imageUrl: "https://images.unsplash.com/photo-1572194731641-4d9797d73d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Red Angus",
      //   sex: "Male",
      //   age: 3.6,
      //   originalWeight: 1320,
      //   imageUrl: "https://images.unsplash.com/photo-1588170647854-8e69d9e4c0f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Shorthorn",
      //   sex: "Female",
      //   age: 4.1,
      //   originalWeight: 1180,
      //   imageUrl: "https://images.unsplash.com/photo-1546238232-20216dec9f72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Maine-Anjou",
      //   sex: "Male",
      //   age: 3.4,
      //   originalWeight: 1450,
      //   imageUrl: "https://images.unsplash.com/photo-1562059390-a761a084768e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Chianina",
      //   sex: "Female",
      //   age: 2.7,
      //   originalWeight: 1080,
      //   imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Piedmontese",
      //   sex: "Male",
      //   age: 4.8,
      //   originalWeight: 1350,
      //   imageUrl: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Belted Galloway",
      //   sex: "Female",
      //   age: 3.3,
      //   originalWeight: 1120,
      //   imageUrl: "https://images.unsplash.com/photo-1572194731641-4d9797d73d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Dexter",
      //   sex: "Male",
      //   age: 2.6,
      //   originalWeight: 780,
      //   imageUrl: "https://images.unsplash.com/photo-1588170647854-8e69d9e4c0f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Highland",
      //   sex: "Female",
      //   age: 5.1,
      //   originalWeight: 1050,
      //   imageUrl: "https://images.unsplash.com/photo-1546238232-20216dec9f72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // },
      // {
      //   breed: "Texas Longhorn",
      //   sex: "Male",
      //   age: 4.3,
      //   originalWeight: 1290,
      //   imageUrl: "https://images.unsplash.com/photo-1562059390-a761a084768e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=800"
      // }
    ];

    sampleCattle.forEach(cattleData => {
      this.createCattle(cattleData);
    });
  }

  async getAllCattle(): Promise<Cattle[]> {
    return Array.from(this.cattle.values());
  }

  async getCattle(id: string): Promise<Cattle | undefined> {
    return this.cattle.get(id);
  }

  async createCattle(insertCattle: InsertCattle): Promise<Cattle> {
    const id = randomUUID();
    const cattle: Cattle = { ...insertCattle, id };
    this.cattle.set(id, cattle);
    return cattle;
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const id = randomUUID();
    const assessment: Assessment = { 
      ...insertAssessment, 
      id,
      createdAt: new Date()
    };
    this.assessments.set(id, assessment);
    return assessment;
  }

  async getAssessmentsByCattleId(cattleId: string): Promise<Assessment[]> {
    return Array.from(this.assessments.values()).filter(
      assessment => assessment.cattleId === cattleId
    );
  }

  async getAllAssessments(): Promise<Assessment[]> {
    return Array.from(this.assessments.values());
  }

  async getAssessmentsWithCattle(): Promise<AssessmentWithCattle[]> {
    const assessments = await this.getAllAssessments();
    const result: AssessmentWithCattle[] = [];
    
    for (const assessment of assessments) {
      const cattle = await this.getCattle(assessment.cattleId);
      if (cattle) {
        result.push({ ...assessment, cattle });
      }
    }
    
    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getCattleWithAssessments(): Promise<CattleWithAssessment[]> {
    const allCattle = await this.getAllCattle();
    const result: CattleWithAssessment[] = [];
    
    for (const cattle of allCattle) {
      const assessments = await this.getAssessmentsByCattleId(cattle.id);
      const latestAssessment = assessments[assessments.length - 1];
      
      result.push({
        ...cattle,
        userWeight: latestAssessment?.userWeight,
        assessed: assessments.length > 0
      });
    }
    
    return result;
  }
}

export const storage = new MemStorage();
