export type Profile = {
  id: string;
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  github: string;
  summary: string;
  highlights: string[];
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  impact: string;
  stack: string[];
  url: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  period: string;
  note: string;
};

export type ActivityEntry = {
  id: string;
  kind: 'profile' | 'experience' | 'project' | 'skill' | 'certification' | 'system';
  label: string;
  detail: string;
  at: string;
};

export type ResumeState = {
  profile: Profile;
  experiences: Experience[];
  projects: Project[];
  skillGroups: SkillGroup[];
  certifications: Certification[];
  activity: ActivityEntry[];
  revision: number;
  updatedAt: string;
};

export type ProfileInput = Omit<Profile, 'id'>;
export type ExperienceInput = Omit<Experience, 'id'>;
export type ProjectInput = Omit<Project, 'id'>;
export type SkillGroupInput = Omit<SkillGroup, 'id'>;
export type CertificationInput = Omit<Certification, 'id'>;
