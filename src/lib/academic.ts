import { z } from 'zod';
export const slugSchema = z.string().trim().min(2).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const schoolInputSchema = z.object({ name: z.string().trim().min(3).max(180), slug: slugSchema, sourceUrl: z.string().url().optional(), isVerified: z.boolean().default(false), isActive: z.boolean().default(true) });
export const hierarchySearchSchema = z.object({ q: z.string().trim().max(120).optional(), activeOnly: z.coerce.boolean().default(true) });
export type SchoolInput = z.infer<typeof schoolInputSchema>;
export function matchesSearch(value: string, query?: string) { return !query || value.toLocaleLowerCase().includes(query.toLocaleLowerCase()); }
export function filterSchools<T extends { name: string; isActive: boolean }>(schools: T[], query?: string, activeOnly = true) { return schools.filter((school) => (!activeOnly || school.isActive) && matchesSearch(school.name, query)); }
