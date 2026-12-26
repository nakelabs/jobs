import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type UserRole = 'talent' | 'employer';

export interface WorkHistoryItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface TalentProfile {
  fullName: string;
  headline: string;
  domainTrack: string;
  location: string;
  currency: 'NGN' | 'USD';
  monthlyRate: string;
  skills: string[];
  workHistory: WorkHistoryItem[];
  cvFileName?: string;
  vettingStatus: 'Not Started' | 'In Progress' | 'Verified';
  vettingScore?: number;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  companyName?: string;
  domainTrack?: string;
  onboardingComplete?: boolean;
  onboardingData?: Record<string, string>;
  talentProfile?: TalentProfile;
}

interface SignupPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  companyName?: string;
  domainTrack?: string;
}

interface LoginPayload {
  email: string;
  password: string;
  role?: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => AuthUser;
  signup: (payload: SignupPayload) => AuthUser;
  completeOnboarding: (data: Record<string, string>) => void;
  saveTalentProfile: (profile: TalentProfile) => void;
  markVettingVerified: (score?: number) => void;
  logout: () => void;
}

const STORAGE_KEY = 'jobs_by_pillar_auth';

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed?.email || !parsed?.role) return null;
    return parsed;
  } catch {
    return null;
  }
}

function buildDefaultTalentProfile(fullName: string, domainTrack: string): TalentProfile {
  return {
    fullName,
    headline: 'Senior Software Engineer • React, TypeScript & Distributed Systems',
    domainTrack,
    location: 'Lagos, Nigeria',
    currency: 'NGN',
    monthlyRate: '1400000',
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    workHistory: [
      {
        id: 'wh_default_1',
        role: 'Senior Frontend Engineer',
        company: 'Paystack Partner Studio',
        period: '2023 – Present',
        summary: 'Led merchant settlement dashboard architecture and checkout reliability.',
      },
      {
        id: 'wh_default_2',
        role: 'Software Engineer',
        company: 'Lagos Digital Labs',
        period: '2020 – 2023',
        summary: 'Built high-throughput internal tools and customer onboarding workflows.',
      },
    ],
    cvFileName: 'Chinedu_Eze_CV.pdf',
    vettingStatus: 'Not Started',
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const signup = (payload: SignupPayload): AuthUser => {
    const newUser: AuthUser = {
      id: `usr_${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone.trim(),
      role: payload.role,
      companyName: payload.companyName?.trim(),
      domainTrack: payload.domainTrack,
      onboardingComplete: false,
    };
    setUser(newUser);
    return newUser;
  };

  const login = ({ email, role }: LoginPayload): AuthUser => {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = readStoredUser();
    if (existing && existing.email === normalizedEmail && (!role || existing.role === role)) {
      setUser(existing);
      return existing;
    }

    const resolvedRole: UserRole =
      role ?? (normalizedEmail.includes('employer') || normalizedEmail.includes('hire') ? 'employer' : 'talent');

    const fullName = resolvedRole === 'employer' ? 'Adaeze Okafor' : 'Chinedu Eze';
    const domainTrack = resolvedRole === 'talent' ? 'Software & Engineering' : undefined;

    const demoUser: AuthUser = {
      id: `usr_${Date.now()}`,
      fullName,
      email: normalizedEmail,
      phone: '+234 800 000 0000',
      role: resolvedRole,
      companyName: resolvedRole === 'employer' ? 'Pillar Partner Labs' : undefined,
      domainTrack,
      onboardingComplete: true,
      talentProfile:
        resolvedRole === 'talent'
          ? buildDefaultTalentProfile(fullName, domainTrack ?? 'Software & Engineering')
          : undefined,
    };
    setUser(demoUser);
    return demoUser;
  };

  const completeOnboarding = (data: Record<string, string>) => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        onboardingComplete: true,
        onboardingData: { ...(prev.onboardingData ?? {}), ...data },
      };
    });
  };

  const saveTalentProfile = (profile: TalentProfile) => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        fullName: profile.fullName,
        domainTrack: profile.domainTrack,
        onboardingComplete: true,
        talentProfile: profile,
      };
    });
  };

  const markVettingVerified = (score = 88) => {
    setUser((prev) => {
      if (!prev) return prev;
      const existing =
        prev.talentProfile ??
        buildDefaultTalentProfile(
          prev.fullName,
          prev.domainTrack ?? 'Software & Engineering'
        );
      return {
        ...prev,
        talentProfile: {
          ...existing,
          vettingStatus: 'Verified',
          vettingScore: score,
        },
      };
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        isAuthenticated: Boolean(user),
        login,
        signup,
        completeOnboarding,
        saveTalentProfile,
        markVettingVerified,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
