import { type CodeRequest, type InsertCodeRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createCodeRequest(request: InsertCodeRequest): Promise<CodeRequest>;
  getCodeRequest(id: string): Promise<CodeRequest | undefined>;
  getRecentCodeRequests(limit?: number): Promise<CodeRequest[]>;
}

export class MemStorage implements IStorage {
  private codeRequests: Map<string, CodeRequest>;

  constructor() {
    this.codeRequests = new Map();
  }

  async createCodeRequest(insertRequest: InsertCodeRequest): Promise<CodeRequest> {
    const id = randomUUID();
    const request: CodeRequest = {
      ...insertRequest,
      id,
      response: null,
      createdAt: new Date(),
      language: insertRequest.language || null,
    };
    this.codeRequests.set(id, request);
    return request;
  }

  async getCodeRequest(id: string): Promise<CodeRequest | undefined> {
    return this.codeRequests.get(id);
  }

  async getRecentCodeRequests(limit = 10): Promise<CodeRequest[]> {
    return Array.from(this.codeRequests.values())
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0))
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
