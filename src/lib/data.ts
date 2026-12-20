export type School = { name: string; shortName: string; description: string; status: 'setup' | 'active'; };
export const schools: School[] = [
  { name: 'School of Studies in Engineering and Technology', shortName: 'SOSET', description: 'Engineering and technology resources will be organized here once verified academic data is configured.', status: 'setup' },
  { name: 'School of Studies in Sciences', shortName: 'Science', description: 'A structured home for science programmes and question papers.', status: 'setup' },
  { name: 'School of Studies in Humanities and Social Sciences', shortName: 'Humanities', description: 'A structured home for humanities and social science programmes.', status: 'setup' },
  { name: 'School of Studies in Commerce and Management', shortName: 'Commerce', description: 'A structured home for commerce and management programmes.', status: 'setup' },
  { name: 'School of Studies in Law', shortName: 'Law', description: 'A structured home for law programmes and resources.', status: 'setup' },
  { name: 'School of Studies in Pharmacy', shortName: 'Pharmacy', description: 'A structured home for pharmacy programmes and resources.', status: 'setup' },
  { name: 'School of Studies in Education', shortName: 'Education', description: 'A structured home for education programmes and resources.', status: 'setup' },
  { name: 'School of Studies in Technology', shortName: 'Technology', description: 'A structured home for technology programmes and resources.', status: 'setup' },
  { name: 'School of Studies in Applied Psychology', shortName: 'Psychology', description: 'A structured home for applied psychology programmes and resources.', status: 'setup' }
];
export const stats = [{ label: 'Schools supported', value: '09' }, { label: 'Verified papers', value: '—' }, { label: 'Student contributors', value: '—' }];
