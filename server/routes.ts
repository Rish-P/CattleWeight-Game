import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAssessmentSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all cattle
  app.get("/api/cattle", async (req, res) => {
    try {
      const cattle = await storage.getAllCattle();
      res.json(cattle);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cattle" });
    }
  });

  // Get cattle with assessment status
  app.get("/api/cattle/with-assessments", async (req, res) => {
    try {
      const cattle = await storage.getCattleWithAssessments();
      res.json(cattle);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cattle with assessments" });
    }
  });

  // Get single cattle
  app.get("/api/cattle/:id", async (req, res) => {
    try {
      const cattle = await storage.getCattle(req.params.id);
      if (!cattle) {
        return res.status(404).json({ message: "Cattle not found" });
      }
      res.json(cattle);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cattle" });
    }
  });

  // Create assessment
  app.post("/api/assessments", async (req, res) => {
    try {
      const validatedData = insertAssessmentSchema.parse(req.body);
      
      // Verify cattle exists
      const cattle = await storage.getCattle(validatedData.cattleId);
      if (!cattle) {
        return res.status(404).json({ message: "Cattle not found" });
      }

      const assessment = await storage.createAssessment(validatedData);
      res.status(201).json(assessment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid assessment data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create assessment" });
    }
  });

  // Get all assessments with cattle data
  app.get("/api/assessments", async (req, res) => {
    try {
      const assessments = await storage.getAssessmentsWithCattle();
      res.json(assessments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch assessments" });
    }
  });

  // Get dashboard statistics
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const assessments = await storage.getAllAssessments();
      const allCattle = await storage.getAllCattle();
      
      const totalAssessed = assessments.length;
      const totalCattle = allCattle.length;
      const remainingCards = totalCattle - new Set(assessments.map(a => a.cattleId)).size;
      
      let averageWeight = 0;
      let accuracyPercentage = 0;
      
      if (assessments.length > 0) {
        averageWeight = Math.round(
          assessments.reduce((sum, a) => sum + a.userWeight, 0) / assessments.length
        );

        // Calculate accuracy (within 10% of original weight)
        let accurateAssessments = 0;
        for (const assessment of assessments) {
          const cattle = await storage.getCattle(assessment.cattleId);
          if (cattle) {
            const difference = Math.abs(assessment.userWeight - cattle.originalWeight);
            const percentageDifference = (difference / cattle.originalWeight) * 100;
            if (percentageDifference <= 10) {
              accurateAssessments++;
            }
          }
        }
        accuracyPercentage = Math.round((accurateAssessments / assessments.length) * 100);
      }

      res.json({
        totalAssessed,
        averageWeight,
        accuracyPercentage,
        remainingCards
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Get weight distribution data
  app.get("/api/dashboard/weight-distribution", async (req, res) => {
    try {
      const assessments = await storage.getAllAssessments();
      
      const buckets = {
        '400-600': 0,
        '600-800': 0,
        '800-1000': 0,
        '1000-1200': 0,
        '1200-1400': 0,
        '1400-1500': 0
      };

      assessments.forEach(assessment => {
        const weight = assessment.userWeight;
        if (weight >= 400 && weight < 600) buckets['400-600']++;
        else if (weight >= 600 && weight < 800) buckets['600-800']++;
        else if (weight >= 800 && weight < 1000) buckets['800-1000']++;
        else if (weight >= 1000 && weight < 1200) buckets['1000-1200']++;
        else if (weight >= 1200 && weight < 1400) buckets['1200-1400']++;
        else if (weight >= 1400 && weight <= 1500) buckets['1400-1500']++;
      });

      res.json(buckets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch weight distribution" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
