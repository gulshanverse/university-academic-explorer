import { NextResponse } from 'next/server'; import { getSchool } from '@/lib/academic-service';
export async function GET(_: Request,{params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const school=await getSchool(slug); return school?NextResponse.json({data:school}):NextResponse.json({error:'School not found'},{status:404}); }
