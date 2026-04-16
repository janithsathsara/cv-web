import { buildSchema, graphql } from 'graphql';
import {
  createCertification,
  createExperience,
  createProject,
  createSkillGroup,
  deleteCertification,
  deleteExperience,
  deleteProject,
  deleteSkillGroup,
  getState,
  resetResume,
  updateCertification,
  updateExperience,
  updateProfile,
  updateProject,
  updateSkillGroup,
} from '../data/store';

const typeDefs = /* GraphQL */ `
  type Profile {
    id: ID!
    name: String!
    title: String!
    location: String!
    email: String!
    phone: String!
    website: String!
    linkedin: String!
    github: String!
    summary: String!
    highlights: [String!]!
  }

  type Experience {
    id: ID!
    role: String!
    company: String!
    location: String!
    period: String!
    summary: String!
    achievements: [String!]!
  }

  type Project {
    id: ID!
    name: String!
    summary: String!
    impact: String!
    stack: [String!]!
    url: String!
  }

  type SkillGroup {
    id: ID!
    title: String!
    items: [String!]!
  }

  type Certification {
    id: ID!
    name: String!
    issuer: String!
    period: String!
    note: String!
  }

  type Activity {
    id: ID!
    kind: String!
    label: String!
    detail: String!
    at: String!
  }

  type Counts {
    experiences: Int!
    projects: Int!
    skillGroups: Int!
    certifications: Int!
    highlights: Int!
  }

  type Dashboard {
    profile: Profile!
    counts: Counts!
    recentActivity: [Activity!]!
    lastUpdated: String!
  }

  type Resume {
    profile: Profile!
    experiences: [Experience!]!
    projects: [Project!]!
    skillGroups: [SkillGroup!]!
    certifications: [Certification!]!
    activity: [Activity!]!
    revision: Int!
    lastUpdated: String!
  }

  input ProfileInput {
    name: String!
    title: String!
    location: String!
    email: String!
    phone: String!
    website: String!
    linkedin: String!
    github: String!
    summary: String!
    highlights: [String!]!
  }

  input ExperienceInput {
    role: String!
    company: String!
    location: String!
    period: String!
    summary: String!
    achievements: [String!]!
  }

  input ProjectInput {
    name: String!
    summary: String!
    impact: String!
    stack: [String!]!
    url: String!
  }

  input SkillGroupInput {
    title: String!
    items: [String!]!
  }

  input CertificationInput {
    name: String!
    issuer: String!
    period: String!
    note: String!
  }

  type Query {
    dashboard: Dashboard!
    resume: Resume!
    profile: Profile!
    experiences: [Experience!]!
    experience(id: ID!): Experience
    projects: [Project!]!
    project(id: ID!): Project
    skillGroups: [SkillGroup!]!
    skillGroup(id: ID!): SkillGroup
    certifications: [Certification!]!
    certification(id: ID!): Certification
  }

  type Mutation {
    updateProfile(input: ProfileInput!): Profile!
    createExperience(input: ExperienceInput!): Experience!
    updateExperience(id: ID!, input: ExperienceInput!): Experience!
    deleteExperience(id: ID!): Boolean!
    createProject(input: ProjectInput!): Project!
    updateProject(id: ID!, input: ProjectInput!): Project!
    deleteProject(id: ID!): Boolean!
    createSkillGroup(input: SkillGroupInput!): SkillGroup!
    updateSkillGroup(id: ID!, input: SkillGroupInput!): SkillGroup!
    deleteSkillGroup(id: ID!): Boolean!
    createCertification(input: CertificationInput!): Certification!
    updateCertification(id: ID!, input: CertificationInput!): Certification!
    deleteCertification(id: ID!): Boolean!
    resetResume: Resume!
  }
`;

const schema = buildSchema(typeDefs);

const rootValue = {
  dashboard: () => {
    const state = getState();

    return {
      profile: state.profile,
      counts: {
        experiences: state.experiences.length,
        projects: state.projects.length,
        skillGroups: state.skillGroups.length,
        certifications: state.certifications.length,
        highlights: state.profile.highlights.length,
      },
      recentActivity: state.activity,
      lastUpdated: state.updatedAt,
    };
  },
  resume: () => {
    const state = getState();

    return {
      profile: state.profile,
      experiences: state.experiences,
      projects: state.projects,
      skillGroups: state.skillGroups,
      certifications: state.certifications,
      activity: state.activity,
      revision: state.revision,
      lastUpdated: state.updatedAt,
    };
  },
  profile: () => getState().profile,
  experiences: () => getState().experiences,
  experience: ({ id }: { id: string }) => getState().experiences.find((item) => item.id === id),
  projects: () => getState().projects,
  project: ({ id }: { id: string }) => getState().projects.find((item) => item.id === id),
  skillGroups: () => getState().skillGroups,
  skillGroup: ({ id }: { id: string }) => getState().skillGroups.find((item) => item.id === id),
  certifications: () => getState().certifications,
  certification: ({ id }: { id: string }) => getState().certifications.find((item) => item.id === id),
  updateProfile: ({ input }: { input: Parameters<typeof updateProfile>[0] }) => updateProfile(input),
  createExperience: ({ input }: { input: Parameters<typeof createExperience>[0] }) => createExperience(input),
  updateExperience: ({ id, input }: { id: string; input: Parameters<typeof updateExperience>[1] }) =>
    updateExperience(id, input),
  deleteExperience: ({ id }: { id: string }) => {
    deleteExperience(id);
    return true;
  },
  createProject: ({ input }: { input: Parameters<typeof createProject>[0] }) => createProject(input),
  updateProject: ({ id, input }: { id: string; input: Parameters<typeof updateProject>[1] }) =>
    updateProject(id, input),
  deleteProject: ({ id }: { id: string }) => {
    deleteProject(id);
    return true;
  },
  createSkillGroup: ({ input }: { input: Parameters<typeof createSkillGroup>[0] }) => createSkillGroup(input),
  updateSkillGroup: ({ id, input }: { id: string; input: Parameters<typeof updateSkillGroup>[1] }) =>
    updateSkillGroup(id, input),
  deleteSkillGroup: ({ id }: { id: string }) => {
    deleteSkillGroup(id);
    return true;
  },
  createCertification: ({ input }: { input: Parameters<typeof createCertification>[0] }) =>
    createCertification(input),
  updateCertification: ({ id, input }: { id: string; input: Parameters<typeof updateCertification>[1] }) =>
    updateCertification(id, input),
  deleteCertification: ({ id }: { id: string }) => {
    deleteCertification(id);
    return true;
  },
  resetResume: () => {
    const next = resetResume();
    return {
      profile: next.profile,
      experiences: next.experiences,
      projects: next.projects,
      skillGroups: next.skillGroups,
      certifications: next.certifications,
      activity: next.activity,
      revision: next.revision,
      lastUpdated: next.updatedAt,
    };
  },
};

export async function executeGraphQL<TData = unknown>(source: string, variables?: Record<string, unknown>) {
  const result = await graphql({
    schema,
    source,
    rootValue,
    variableValues: variables,
  });

  if (result.errors?.length) {
    throw new Error(result.errors.map((error: { message: string }) => error.message).join('\n'));
  }

  return result.data as TData;
}
