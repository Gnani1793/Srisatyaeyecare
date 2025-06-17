import { MongoClient, Db, Collection } from "mongodb";
import { type User, type InsertUser, type Patient, type InsertPatient, type SearchPatient } from "@shared/schema";

const MONGODB_URI = process.env.DATABASE_URL || "mongodb+srv://gnani:gnani1744@cluster0.xxj1qwm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getPatient(id: number): Promise<Patient | undefined>;
  getPatientByMrNumber(mrNumber: string): Promise<Patient | undefined>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  getAllPatients(): Promise<Patient[]>;
  searchPatients(criteria: SearchPatient): Promise<Patient[]>;
  getPatientStats(): Promise<{
    totalPatients: number;
    todayPatients: number;
    monthlyPatients: number;
    commonDiagnoses: { diagnosis: string; count: number }[];
  }>;
}

export class MongoStorage implements IStorage {
  private client: MongoClient;
  private db: Db;
  private users: Collection<User>;
  private patients: Collection<Patient>;
  private connected: boolean = false;

  constructor() {
    this.client = new MongoClient(MONGODB_URI);
    this.db = this.client.db("clinic");
    this.users = this.db.collection("users");
    this.patients = this.db.collection("patients");
  }

  private async connect() {
    if (!this.connected) {
      await this.client.connect();
      this.connected = true;
      console.log("Connected to MongoDB");
    }
  }

  async getUser(id: number): Promise<User | undefined> {
    await this.connect();
    const user = await this.users.findOne({ id });
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    await this.connect();
    const user = await this.users.findOne({ username });
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    await this.connect();
    const userCount = await this.users.countDocuments();
    const user: User = { ...insertUser, id: userCount + 1 };
    await this.users.insertOne(user);
    return user;
  }

  async getPatient(id: number): Promise<Patient | undefined> {
    await this.connect();
    const patient = await this.patients.findOne({ id });
    return patient || undefined;
  }

  async getPatientByMrNumber(mrNumber: string): Promise<Patient | undefined> {
    await this.connect();
    const patient = await this.patients.findOne({ mrNumber });
    return patient || undefined;
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    await this.connect();
    const patientCount = await this.patients.countDocuments();
    const patient: Patient = {
      ...insertPatient,
      id: patientCount + 1,
      createdAt: new Date().toISOString(),
      chiefComplaint: insertPatient.chiefComplaint || null,
      rightEyePower: insertPatient.rightEyePower || null,
      leftEyePower: insertPatient.leftEyePower || null,
      addPower: insertPatient.addPower || null,
      diagnosis: insertPatient.diagnosis || null,
    };
    await this.patients.insertOne(patient);
    return patient;
  }

  async getAllPatients(): Promise<Patient[]> {
    await this.connect();
    const patients = await this.patients.find({}).sort({ createdAt: -1 }).toArray();
    return patients;
  }

  async searchPatients(criteria: SearchPatient): Promise<Patient[]> {
    await this.connect();
    const query: any = {};

    if (criteria.name) {
      query.name = { $regex: criteria.name, $options: "i" };
    }
    if (criteria.mrNumber) {
      query.mrNumber = { $regex: criteria.mrNumber, $options: "i" };
    }
    if (criteria.mobile) {
      query.mobile = { $regex: criteria.mobile, $options: "i" };
    }
    if (criteria.gender) {
      query.gender = criteria.gender;
    }
    if (criteria.diagnosis) {
      query.diagnosis = criteria.diagnosis;
    }
    if (criteria.dateFrom || criteria.dateTo) {
      query.examDate = {};
      if (criteria.dateFrom) {
        query.examDate.$gte = criteria.dateFrom;
      }
      if (criteria.dateTo) {
        query.examDate.$lte = criteria.dateTo;
      }
    }

    const patients = await this.patients.find(query).sort({ createdAt: -1 }).toArray();
    return patients;
  }

  async getPatientStats(): Promise<{
    totalPatients: number;
    todayPatients: number;
    monthlyPatients: number;
    commonDiagnoses: { diagnosis: string; count: number }[];
  }> {
    await this.connect();
    
    const totalPatients = await this.patients.countDocuments();
    
    const today = new Date().toISOString().split('T')[0];
    const todayPatients = await this.patients.countDocuments({ examDate: today });
    
    const firstDayOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
    const monthlyPatients = await this.patients.countDocuments({ 
      examDate: { $gte: firstDayOfMonth } 
    });

    const diagnosisAggregation = await this.patients.aggregate([
      { $match: { diagnosis: { $ne: null, $ne: "" } } },
      { $group: { _id: "$diagnosis", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]).toArray();

    const commonDiagnoses = diagnosisAggregation.map(item => ({
      diagnosis: item._id,
      count: item.count
    }));

    return {
      totalPatients,
      todayPatients,
      monthlyPatients,
      commonDiagnoses
    };
  }
}

// Create default admin user if not exists
const createDefaultUser = async () => {
  const storage = new MongoStorage();
  const existingUser = await storage.getUserByUsername("gnani");
  if (!existingUser) {
    await storage.createUser({ username: "gnani", password: "gnani@1744" });
    console.log("Default admin user created");
  }
};

createDefaultUser().catch(console.error);

export const storage = new MongoStorage();
