import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPatientSchema, searchPatientSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }

      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      res.json({ user: { id: user.id, username: user.username } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Patient routes
  app.post("/api/patients", async (req, res) => {
    try {
      const validatedData = insertPatientSchema.parse(req.body);
      
      // Check if MR number already exists
      const existingPatient = await storage.getPatientByMrNumber(validatedData.mrNumber);
      if (existingPatient) {
        return res.status(400).json({ message: "MR Number already exists" });
      }

      const patient = await storage.createPatient(validatedData);
      res.status(201).json(patient);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      console.error("Create patient error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/patients", async (req, res) => {
    try {
      const patients = await storage.getAllPatients();
      res.json(patients);
    } catch (error) {
      console.error("Get patients error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/patients/:mrNumber", async (req, res) => {
    try {
      const { mrNumber } = req.params;
      const patient = await storage.getPatientByMrNumber(mrNumber);
      
      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }

      res.json(patient);
    } catch (error) {
      console.error("Get patient error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/patients/search", async (req, res) => {
    try {
      const validatedCriteria = searchPatientSchema.parse(req.body);
      const patients = await storage.searchPatients(validatedCriteria);
      res.json(patients);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      console.error("Search patients error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getPatientStats();
      res.json(stats);
    } catch (error) {
      console.error("Get stats error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/patients/export/csv", async (req, res) => {
    try {
      const patients = await storage.getAllPatients();
      
      const csvHeader = "MR Number,Name,Age,Gender,Mobile,Exam Date,Address,Chief Complaint,Right Eye Power,Left Eye Power,Add Power,Diagnosis\n";
      const csvRows = patients.map(p => 
        `"${p.mrNumber}","${p.name}","${p.age}","${p.gender}","${p.mobile}","${p.examDate}","${p.address}","${p.chiefComplaint || ''}","${p.rightEyePower || ''}","${p.leftEyePower || ''}","${p.addPower || ''}","${p.diagnosis || ''}"`
      ).join('\n');
      
      const csv = csvHeader + csvRows;
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="patients.csv"');
      res.send(csv);
    } catch (error) {
      console.error("Export CSV error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
