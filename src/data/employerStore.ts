import { MOCK_ROLES, type RoleListing } from './mockRoles';
import {
  MOCK_CANDIDATES,
  type CandidateStatus,
  type VettedCandidate,
} from './mockCandidates';

const ROLES_KEY = 'jobs_by_pillar_employer_roles';
const CANDIDATE_STATUS_KEY = 'jobs_by_pillar_candidate_statuses';

export function getEmployerRoles(): RoleListing[] {
  try {
    const raw = localStorage.getItem(ROLES_KEY);
    if (!raw) return MOCK_ROLES;
    const customRoles = JSON.parse(raw) as RoleListing[];
    return [...customRoles, ...MOCK_ROLES];
  } catch {
    return MOCK_ROLES;
  }
}

export function addEmployerRole(role: RoleListing): void {
  try {
    const raw = localStorage.getItem(ROLES_KEY);
    const existing = raw ? (JSON.parse(raw) as RoleListing[]) : [];
    localStorage.setItem(ROLES_KEY, JSON.stringify([role, ...existing]));
  } catch {
    // Ignore storage errors
  }
}

function getStatusOverrides(): Record<string, CandidateStatus> {
  try {
    const raw = localStorage.getItem(CANDIDATE_STATUS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, CandidateStatus>) : {};
  } catch {
    return {};
  }
}

export function getAllCandidates(): VettedCandidate[] {
  const overrides = getStatusOverrides();
  return MOCK_CANDIDATES.map((c) => ({
    ...c,
    status: overrides[c.id] ?? c.status,
  }));
}

export function getCandidatesForRole(role: RoleListing): VettedCandidate[] {
  const all = getAllCandidates();
  const exact = all.filter((c) => c.roleId === role.id);
  if (exact.length > 0) {
    return [...exact].sort((a, b) => b.overallScore - a.overallScore);
  }
  const byDomain = all.filter((c) => c.domain === role.domain);
  const pool = byDomain.length > 0 ? byDomain : all;
  return [...pool].sort((a, b) => b.overallScore - a.overallScore);
}

export function updateCandidateStatus(
  candidateId: string,
  status: CandidateStatus
): void {
  try {
    const overrides = getStatusOverrides();
    overrides[candidateId] = status;
    localStorage.setItem(CANDIDATE_STATUS_KEY, JSON.stringify(overrides));
  } catch {
    // Ignore storage errors
  }
}
