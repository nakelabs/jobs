import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Navbar, Footer, AppShell } from './components/layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FEATURE_PAGES } from './data/featurePages';
import {
  HomePage,
  FeaturePage,
  SignupPage,
  LoginPage,
  ForgotPasswordPage,
  OnboardingPage,
  WorkspaceView,
  ExploreRolesPage,
  RoleDetailPage,
  TalentProfilePage,
  TalentDashboardPage,
  VettingRoomPage,
  EmployerDashboardPage,
  PostRolePage,
  RoleShortlistPage,
} from './pages';

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-black">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function AdaptiveJobsLayout() {
  const { isAuthenticated, role } = useAuth();
  if (isAuthenticated && role === 'talent') {
    return <AppShell />;
  }
  return <PublicLayout />;
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Marketing & Editorial Feature Pages */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/employers/post-a-role"
              element={<FeaturePage data={FEATURE_PAGES['/employers/post-a-role']} />}
            />
            <Route
              path="/talent/interview-once"
              element={<FeaturePage data={FEATURE_PAGES['/talent/interview-once']} />}
            />
            <Route
              path="/employers/review-shortlists"
              element={<FeaturePage data={FEATURE_PAGES['/employers/review-shortlists']} />}
            />
            <Route
              path="/talent/verified-income"
              element={<FeaturePage data={FEATURE_PAGES['/talent/verified-income']} />}
            />
          </Route>

          {/* Explore Roles & Role Detail (Publicly browsable, or inside AppShell for signed-in Talent) */}
          <Route element={<AdaptiveJobsLayout />}>
            <Route path="/jobs" element={<ExploreRolesPage />} />
            <Route path="/jobs/:id" element={<RoleDetailPage />} />
          </Route>

          {/* Auth & Onboarding Flows */}
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/onboarding" element={<OnboardingPage />} />
          </Route>

          {/* Talent Authenticated App Shell */}
          <Route element={<ProtectedRoute allowedRole="talent" />}>
            <Route path="/interview/:domain" element={<VettingRoomPage />} />
            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<TalentDashboardPage />} />
              <Route path="/profile" element={<TalentProfilePage />} />
              <Route
                path="/dashboard/income"
                element={
                  <WorkspaceView
                    tag="CONNECTED TO KOBO"
                    isKobo
                    title="Verified Income & Kobo Score"
                    description="Consistent salary and contract payouts processed through Jobs by Pillar automatically build your Kobo credit profile."
                  />
                }
              />
            </Route>
          </Route>

          {/* Employer Authenticated App Shell */}
          <Route element={<ProtectedRoute allowedRole="employer" />}>
            <Route element={<AppShell />}>
              <Route path="/employer/dashboard" element={<EmployerDashboardPage />} />
              <Route path="/employer/post" element={<PostRolePage />} />
              <Route path="/employer/roles" element={<EmployerDashboardPage />} />
              <Route path="/employer/roles/:id" element={<RoleShortlistPage />} />
              <Route path="/employer/shortlists" element={<RoleShortlistPage />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
