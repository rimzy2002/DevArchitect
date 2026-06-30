export interface UserMetadata {
  name: string;
  role: string;
  location: string;
  yearsOfExperience: number;
  availability: 'available' | 'employed' | 'open-to-offers';
  tagline: string;
  articlesCount: number;
}

export async function getUserMetadata(): Promise<UserMetadata> {
  await new Promise(resolve => setTimeout(resolve, 150));
  return {
    name: 'Senior React Developer',
    role: 'Principal Frontend Engineer',
    location: 'Remote / Global',
    yearsOfExperience: 8,
    availability: 'open-to-offers',
    tagline: 'Building high-performance web applications with modern engineering best practices.',
    articlesCount: 24,
  };
}
