import { z } from 'zod';
export const slugSchema = z.string().trim().min(2).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const idSchema = z.string().trim().min(1).max(80);
export const schoolInputSchema = z.object({ name: z.string().trim().min(3).max(180), slug: slugSchema, sourceUrl: z.string().url().optional().nullable(), isVerified: z.boolean().default(false), isActive: z.boolean().default(true) });
export const departmentInputSchema = schoolInputSchema.extend({ schoolId: idSchema });
export const programmeInputSchema = schoolInputSchema.extend({ departmentId: idSchema, code: z.string().trim().max(40).optional().nullable(), level: z.string().trim().max(60).optional().nullable(), durationYears: z.coerce.number().positive().max(20).optional().nullable() });
const academicYearFields = { label: z.string().trim().regex(/^\d{4}-\d{2}$/), startYear: z.coerce.number().int().min(1900).max(2200), endYear: z.coerce.number().int().min(1900).max(2200), isActive: z.boolean().default(true) };
export const academicYearInputSchema = z.object(academicYearFields).refine((v)=>v.endYear===v.startYear+1,{message:'Academic year must span consecutive years',path:['endYear']});
export const academicYearUpdateSchema = z.object(academicYearFields).partial();
export const programmeAcademicYearInputSchema = z.object({ programmeId:idSchema, academicYearId:idSchema });
export const semesterInputSchema = z.object({ programmeId:idSchema, academicYearId:idSchema.optional().nullable(), number:z.coerce.number().int().positive().max(20), label:z.string().trim().min(2).max(80) });
export const subjectInputSchema = z.object({ semesterId:idSchema, name:z.string().trim().min(2).max(180), code:z.string().trim().max(40).optional().nullable(), credits:z.coerce.number().positive().max(100).optional().nullable(), isActive:z.boolean().default(true) });
export const hierarchySearchSchema = z.object({ q: z.string().trim().max(120).optional(), activeOnly: z.coerce.boolean().default(true) });
export type SchoolInput = z.infer<typeof schoolInputSchema>;
export function matchesSearch(value: string, query?: string) { return !query || value.toLocaleLowerCase().includes(query.toLocaleLowerCase()); }
export function filterSchools<T extends { name: string; isActive: boolean }>(schools: T[], query?: string, activeOnly = true) { return schools.filter((school) => (!activeOnly || school.isActive) && matchesSearch(school.name, query)); }
