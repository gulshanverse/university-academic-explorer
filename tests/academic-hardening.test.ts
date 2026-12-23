import { describe, expect, it } from 'vitest';
import { academicYearInputSchema, programmeInputSchema, schoolInputSchema } from '../src/lib/academic';
import { AuthError, requireRole } from '../src/lib/auth';
import { AcademicServiceError, serviceErrorResponse } from '../src/lib/academic-service';
import { POST as createSchool } from '../src/app/api/academic/schools/route';

describe('academic hardening', () => {
  it('rejects invalid academic-year ranges', () => { expect(() => academicYearInputSchema.parse({label:'2025-26',startYear:2025,endYear:2027})).toThrow(); });
  it('allows programme durations and flexible structures', () => { const data=programmeInputSchema.parse({name:'Flexible Programme',slug:'flexible-programme',schoolId:'school',departmentId:'department',durationYears:3.5}); expect(data.durationYears).toBe(3.5); });
  it('does not authorize a missing session', async () => { await expect(requireRole(new Request('http://localhost'),['ADMIN'])).rejects.toMatchObject({status:401}); });
  it('returns 401 for an unauthenticated academic write', async () => { const response=await createSchool(new Request('http://localhost/api/academic/schools',{method:'POST',body:JSON.stringify({name:'Arts School',slug:'arts-school'})})); expect(response.status).toBe(401); });
  it('distinguishes database unavailability from not found', () => { expect(serviceErrorResponse(new AcademicServiceError('DATABASE_UNAVAILABLE','down')).status).toBe(503); expect(serviceErrorResponse(new AcademicServiceError('NOT_FOUND','missing')).status).toBe(404); });
  it('validates unique-safe school input shape', () => { expect(schoolInputSchema.safeParse({name:'School',slug:'not valid'}).success).toBe(false); });
});
