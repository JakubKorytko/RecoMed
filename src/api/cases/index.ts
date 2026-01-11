// ============ Cases API ============
import { simulateAPIOperation } from '@api/helpers';
import userApi from '@api/user';
import cases from '@api/db/cases';
import type MedicalCase from './models/MedicalCase.model';
import type { API } from '@api/internal.types';

const currentUser = userApi._currentUser;

const casesApi = {
  $getAllCases: async (): Promise<MedicalCase[]> => {
    await simulateAPIOperation(600);
    return cases.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },

  $getCaseById: async (caseId: string): Promise<MedicalCase | null> => {
    await simulateAPIOperation(400);
    return cases.find((c) => c.id === caseId) || null;
  },

  $getUrgentCases: async (): Promise<MedicalCase[]> => {
    await simulateAPIOperation(400);
    return cases.filter((c) => c.isUrgent);
  },

  $getCasesBySpecialization: async (
    specialization: string,
  ): Promise<MedicalCase[]> => {
    await simulateAPIOperation(500);
    return cases.filter((c) =>
      c.tags.some((tag) =>
        tag.toLowerCase().includes(specialization.toLowerCase()),
      ),
    );
  },

  $getMyCases: async (): Promise<MedicalCase[]> => {
    await simulateAPIOperation(400);
    return cases.filter((c) => c.author.id === currentUser.id);
  },

  $createCase: async (caseData: Partial<MedicalCase>): Promise<MedicalCase> => {
    await simulateAPIOperation(800);
    const newCase: MedicalCase = {
      id: `case-${Date.now()}`,
      title: caseData.title || '',
      description: caseData.description || '',
      patientAge: caseData.patientAge || 0,
      patientGender: caseData.patientGender || 'other',
      symptoms: caseData.symptoms || [],
      diagnosis: caseData.diagnosis,
      currentMedications: caseData.currentMedications || [],
      proposedTreatment: caseData.proposedTreatment,
      images: caseData.images || [],
      status: 'open',
      author: currentUser,
      contributors: [],
      comments: [],
      tags: caseData.tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      likes: 0,
      isUrgent: caseData.isUrgent || false,
    };
    return newCase;
  },

  $addComment: async (caseId: string, content: string): Promise<boolean> => {
    await simulateAPIOperation(400, caseId, content);
    return true;
  },

  $likeCase: async (caseId: string): Promise<boolean> => {
    await simulateAPIOperation(200, caseId);
    return true;
  },
} as const satisfies API;

export default casesApi;
export type * as CasesTypes from './models';
