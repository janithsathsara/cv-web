export const DASHBOARD_QUERY = /* GraphQL */ `
  query DashboardQuery {
    dashboard {
      profile {
        id
        name
        title
        location
        summary
        highlights
      }
      counts {
        experiences
        projects
        skillGroups
        certifications
        highlights
      }
      recentActivity {
        id
        kind
        label
        detail
        at
      }
      lastUpdated
    }
  }
`;

export const PROFILE_QUERY = /* GraphQL */ `
  query ProfileQuery {
    profile {
      id
      name
      title
      location
      email
      phone
      website
      linkedin
      github
      summary
      highlights
    }
  }
`;

export const UPDATE_PROFILE_MUTATION = /* GraphQL */ `
  mutation UpdateProfile($input: ProfileInput!) {
    updateProfile(input: $input) {
      id
      name
      title
      location
      email
      phone
      website
      linkedin
      github
      summary
      highlights
    }
  }
`;

export const EXPERIENCE_QUERY = /* GraphQL */ `
  query ExperienceQuery {
    experiences {
      id
      role
      company
      location
      period
      summary
      achievements
    }
  }
`;

export const CREATE_EXPERIENCE_MUTATION = /* GraphQL */ `
  mutation CreateExperience($input: ExperienceInput!) {
    createExperience(input: $input) {
      id
      role
      company
      location
      period
      summary
      achievements
    }
  }
`;

export const UPDATE_EXPERIENCE_MUTATION = /* GraphQL */ `
  mutation UpdateExperience($id: ID!, $input: ExperienceInput!) {
    updateExperience(id: $id, input: $input) {
      id
      role
      company
      location
      period
      summary
      achievements
    }
  }
`;

export const DELETE_EXPERIENCE_MUTATION = /* GraphQL */ `
  mutation DeleteExperience($id: ID!) {
    deleteExperience(id: $id)
  }
`;

export const PROJECTS_QUERY = /* GraphQL */ `
  query ProjectsQuery {
    projects {
      id
      name
      summary
      impact
      stack
      url
    }
  }
`;

export const CREATE_PROJECT_MUTATION = /* GraphQL */ `
  mutation CreateProject($input: ProjectInput!) {
    createProject(input: $input) {
      id
      name
      summary
      impact
      stack
      url
    }
  }
`;

export const UPDATE_PROJECT_MUTATION = /* GraphQL */ `
  mutation UpdateProject($id: ID!, $input: ProjectInput!) {
    updateProject(id: $id, input: $input) {
      id
      name
      summary
      impact
      stack
      url
    }
  }
`;

export const DELETE_PROJECT_MUTATION = /* GraphQL */ `
  mutation DeleteProject($id: ID!) {
    deleteProject(id: $id)
  }
`;

export const SKILLS_QUERY = /* GraphQL */ `
  query SkillsQuery {
    skillGroups {
      id
      title
      items
    }
    certifications {
      id
      name
      issuer
      period
      note
    }
  }
`;

export const CREATE_SKILL_GROUP_MUTATION = /* GraphQL */ `
  mutation CreateSkillGroup($input: SkillGroupInput!) {
    createSkillGroup(input: $input) {
      id
      title
      items
    }
  }
`;

export const UPDATE_SKILL_GROUP_MUTATION = /* GraphQL */ `
  mutation UpdateSkillGroup($id: ID!, $input: SkillGroupInput!) {
    updateSkillGroup(id: $id, input: $input) {
      id
      title
      items
    }
  }
`;

export const DELETE_SKILL_GROUP_MUTATION = /* GraphQL */ `
  mutation DeleteSkillGroup($id: ID!) {
    deleteSkillGroup(id: $id)
  }
`;

export const CREATE_CERTIFICATION_MUTATION = /* GraphQL */ `
  mutation CreateCertification($input: CertificationInput!) {
    createCertification(input: $input) {
      id
      name
      issuer
      period
      note
    }
  }
`;

export const UPDATE_CERTIFICATION_MUTATION = /* GraphQL */ `
  mutation UpdateCertification($id: ID!, $input: CertificationInput!) {
    updateCertification(id: $id, input: $input) {
      id
      name
      issuer
      period
      note
    }
  }
`;

export const DELETE_CERTIFICATION_MUTATION = /* GraphQL */ `
  mutation DeleteCertification($id: ID!) {
    deleteCertification(id: $id)
  }
`;

export const RESET_RESUME_MUTATION = /* GraphQL */ `
  mutation ResetResume {
    resetResume {
      revision
    }
  }
`;

export const RESUME_QUERY = /* GraphQL */ `
  query ResumeQuery {
    resume {
      profile {
        id
        name
        title
        location
        email
        phone
        website
        linkedin
        github
        summary
        highlights
      }
      experiences {
        id
        role
        company
        location
        period
        summary
        achievements
      }
      projects {
        id
        name
        summary
        impact
        stack
        url
      }
      skillGroups {
        id
        title
        items
      }
      certifications {
        id
        name
        issuer
        period
        note
      }
      activity {
        id
        kind
        label
        detail
        at
      }
      revision
      lastUpdated
    }
  }
`;
