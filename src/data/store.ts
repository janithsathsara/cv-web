import { createSeedState } from './seed';
import type {
  ActivityEntry,
  Certification,
  CertificationInput,
  Experience,
  ExperienceInput,
  Project,
  ProjectInput,
  Profile,
  ProfileInput,
  ResumeState,
  SkillGroup,
  SkillGroupInput,
} from './types';

const STORAGE_KEY = 'cv-studio-state-v1';
const CHANGE_EVENT = 'cv-studio:change';

let memoryState: ResumeState | null = null;

function clone<T>(value: T): T {
  if (typeof structuredClone === 'function') {
    return structuredClone(value);
  }

  return JSON.parse(JSON.stringify(value)) as T;
}

function normalizeState(state: Partial<ResumeState> | null | undefined): ResumeState {
  const seed = createSeedState();

  if (!state) {
    return seed;
  }

  return {
    profile: (state.profile ?? seed.profile) as Profile,
    experiences: (state.experiences ?? seed.experiences) as Experience[],
    projects: (state.projects ?? seed.projects) as Project[],
    skillGroups: (state.skillGroups ?? seed.skillGroups) as SkillGroup[],
    certifications: (state.certifications ?? seed.certifications) as Certification[],
    activity: (state.activity ?? seed.activity) as ActivityEntry[],
    revision: state.revision ?? seed.revision,
    updatedAt: state.updatedAt ?? seed.updatedAt,
  };
}

function readState(): ResumeState {
  if (typeof window === 'undefined') {
    return createSeedState();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return createSeedState();
  }

  try {
    return normalizeState(JSON.parse(raw) as Partial<ResumeState>);
  } catch {
    return createSeedState();
  }
}

function writeState(state: ResumeState): ResumeState {
  memoryState = state;

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return state;
}

export function getState(): ResumeState {
  if (!memoryState) {
    memoryState = readState();
  }

  return memoryState;
}

export function subscribe(listener: () => void) {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  const onChange = () => listener();
  const onStorage = () => {
    memoryState = null;
    listener();
  };

  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onStorage);

  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

export function getRevision() {
  return getState().revision;
}

export function replaceState(next: ResumeState) {
  return writeState({
    ...next,
    revision: next.revision,
    updatedAt: next.updatedAt,
  });
}

function recordActivity(
  state: ResumeState,
  kind: ActivityEntry['kind'],
  label: string,
  detail: string,
) {
  state.activity = [
    {
      id: `act-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      kind,
      label,
      detail,
      at: new Date().toISOString(),
    },
    ...state.activity,
  ].slice(0, 8);
}

function commit<R>(mutator: (state: ResumeState) => R) {
  const current = getState();
  const next = clone(current);

  const result = mutator(next);
  next.revision = current.revision + 1;
  next.updatedAt = new Date().toISOString();

  writeState(next);
  return result;
}

function upsertById<T extends { id: string }>(items: T[], id: string, nextItem: T) {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return [nextItem, ...items];
  }

  const next = [...items];
  next[index] = nextItem;
  return next;
}

export function resetResume() {
  const seed = createSeedState();
  seed.revision = getState().revision + 1;
  seed.updatedAt = new Date().toISOString();
  return writeState(seed);
}

export function updateProfile(input: ProfileInput) {
  return commit((state) => {
    const nextProfile = { ...state.profile, ...input, id: state.profile.id };
    state.profile = nextProfile;
    recordActivity(state, 'profile', 'Profile updated', state.profile.name);
    return nextProfile;
  });
}

export function createExperience(input: ExperienceInput) {
  return commit((state) => {
    const item: Experience = {
      id: `exp-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      ...input,
    };

    state.experiences = [item, ...state.experiences];
    recordActivity(state, 'experience', 'Experience added', item.role);
    return item;
  });
}

export function updateExperience(id: string, input: ExperienceInput) {
  return commit((state) => {
    const nextItem: Experience = { id, ...input };
    state.experiences = upsertById(state.experiences, id, nextItem);
    recordActivity(state, 'experience', 'Experience updated', nextItem.role);
    return nextItem;
  });
}

export function deleteExperience(id: string) {
  return commit((state) => {
    const item = state.experiences.find((entry) => entry.id === id);
    state.experiences = state.experiences.filter((entry) => entry.id !== id);
    recordActivity(state, 'experience', 'Experience deleted', item?.role ?? id);
  });
}

export function createProject(input: ProjectInput) {
  return commit((state) => {
    const item: Project = {
      id: `proj-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      ...input,
    };

    state.projects = [item, ...state.projects];
    recordActivity(state, 'project', 'Project added', item.name);
    return item;
  });
}

export function updateProject(id: string, input: ProjectInput) {
  return commit((state) => {
    const nextItem: Project = { id, ...input };
    state.projects = upsertById(state.projects, id, nextItem);
    recordActivity(state, 'project', 'Project updated', nextItem.name);
    return nextItem;
  });
}

export function deleteProject(id: string) {
  return commit((state) => {
    const item = state.projects.find((entry) => entry.id === id);
    state.projects = state.projects.filter((entry) => entry.id !== id);
    recordActivity(state, 'project', 'Project deleted', item?.name ?? id);
  });
}

export function createSkillGroup(input: SkillGroupInput) {
  return commit((state) => {
    const item: SkillGroup = {
      id: `skill-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      ...input,
    };

    state.skillGroups = [item, ...state.skillGroups];
    recordActivity(state, 'skill', 'Skill group added', item.title);
    return item;
  });
}

export function updateSkillGroup(id: string, input: SkillGroupInput) {
  return commit((state) => {
    const nextItem: SkillGroup = { id, ...input };
    state.skillGroups = upsertById(state.skillGroups, id, nextItem);
    recordActivity(state, 'skill', 'Skill group updated', nextItem.title);
    return nextItem;
  });
}

export function deleteSkillGroup(id: string) {
  return commit((state) => {
    const item = state.skillGroups.find((entry) => entry.id === id);
    state.skillGroups = state.skillGroups.filter((entry) => entry.id !== id);
    recordActivity(state, 'skill', 'Skill group deleted', item?.title ?? id);
  });
}

export function createCertification(input: CertificationInput) {
  return commit((state) => {
    const item: Certification = {
      id: `cert-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      ...input,
    };

    state.certifications = [item, ...state.certifications];
    recordActivity(state, 'certification', 'Certification added', item.name);
    return item;
  });
}

export function updateCertification(id: string, input: CertificationInput) {
  return commit((state) => {
    const nextItem: Certification = { id, ...input };
    state.certifications = upsertById(state.certifications, id, nextItem);
    recordActivity(state, 'certification', 'Certification updated', nextItem.name);
    return nextItem;
  });
}

export function deleteCertification(id: string) {
  return commit((state) => {
    const item = state.certifications.find((entry) => entry.id === id);
    state.certifications = state.certifications.filter((entry) => entry.id !== id);
    recordActivity(state, 'certification', 'Certification deleted', item?.name ?? id);
  });
}
