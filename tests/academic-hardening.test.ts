import { afterEach, describe, expect, it, vi } from 'vitest';
import { academicYearInputSchema, programmeInputSchema, schoolInputSchema } from '../src/lib/academic';
import { AuthError, requireRole } from '../src/lib/auth';
import { AcademicServiceError, serviceErrorResponse } from '../src/lib/academic-service';
import { POST as createSchool } from '../src/app/api/academic/schools/route';
import { apiError } from '../src/lib/api-errors';

afterEach(() => vi.unstubAllEnvs());

describe('academic hardening', () => {
  it('rejects invalid academic-year ranges', () => { expect(() => academicYearInputSchema.parse({label:'2025-26',startYear:2025,endYear:2027})).toThrow(); });
  it('allows programme durations and flexible structures', () => { const data=programmeInputSchema.parse({name:'Flexible Programme',slug:'flexible-programme',schoolId:'school',departmentId:'department',durationYears:3.5}); expect(data.durationYears).toBe(3.5); });
  it('does not authorize a missing session', async () => { await expect(requireRole(new Request('http://localhost'),['ADMIN'])).rejects.toMatchObject({status:401}); });
  it('returns 401 for an unauthenticated academic write', async () => { const response=await createSchool(new Request('http://localhost/api/academic/schools',{method:'POST',body:JSON.stringify({name:'Arts School',slug:'arts-school'})})); expect(response.status).toBe(401); });
  it('allows the explicit development adapter only outside production and still enforces roles', async () => { vi.stubEnv('AUTH_DEV_BYPASS','true'); vi.stubEnv('NODE_ENV','test'); const student=new Request('http://localhost',{headers:{'x-development-role':'STUDENT'}}); await expect(requireRole(student,['ADMIN'])).rejects.toMatchObject({status:403}); const admin=new Request('http://localhost',{headers:{'x-development-role':'ADMIN'}}); await expect(requireRole(admin,['ADMIN'])).resolves.toMatchObject({role:'ADMIN'}); });
  it('rejects the development role header in production', async () => { vi.stubEnv('AUTH_DEV_BYPASS','true'); vi.stubEnv('NODE_ENV','production'); await expect(requireRole(new Request('http://localhost',{headers:{'x-development-role':'ADMIN'}}),['ADMIN'])).rejects.toMatchObject({status:401}); });
  it('maps database connectivity failures to 503', async () => { const error=Object.assign(new Error('database unavailable'),{code:'P1001'}); expect(apiError(error).status).toBe(503); });
  it('distinguishes database unavailability from not found', () => { expect(serviceErrorResponse(new AcademicServiceError('DATABASE_UNAVAILABLE','down')).status).toBe(503); expect(serviceErrorResponse(new AcademicServiceError('NOT_FOUND','missing')).status).toBe(404); });
  it('validates unique-safe school input shape', () => { expect(schoolInputSchema.safeParse({name:'School',slug:'not valid'}).success).toBe(false); });
});
