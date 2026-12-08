import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import AppLayout from "@/components/AppLayout";
const Auth = lazy(() => import("./pages/Auth"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Tasks = lazy(() => import("./pages/Tasks"));
const Notes = lazy(() => import("./pages/Notes"));
const Timer = lazy(() => import("./pages/Timer"));
const Schedule = lazy(() => import("./pages/Schedule"));
const Subjects = lazy(() => import("./pages/Subjects"));
const Flashcards = lazy(() => import("./pages/Flashcards"));
const Coach = lazy(() => import("./pages/Coach"));
const AIMLRoadmap = lazy(() => import("./pages/AIMLRoadmap"));
const AIMLCapstones = lazy(() => import("./pages/AIMLCapstones"));
const Gamification = lazy(() => import("./pages/Gamification"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Settings = lazy(() => import("./pages/Settings"));
const Careers = lazy(() => import("./pages/Careers"));
const CareerTrack = lazy(() => import("./pages/CareerTrack"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<div role="status" className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">Opening StudyOS…</div>}>
            <Routes>
              <Route path="/auth" element={<Auth />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/terms" element={<Terms />} />
              <Route element={<AppLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/tasks" element={<Tasks mode="homework" />} />
                <Route path="/exams" element={<Tasks mode="exams" />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/timer" element={<Timer />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/subjects" element={<Subjects />} />
                <Route path="/flashcards" element={<Flashcards />} />
                <Route path="/coach" element={<Coach />} />
                <Route path="/aiml-roadmap" element={<AIMLRoadmap />} />
                <Route path="/aiml-capstones" element={<AIMLCapstones />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/careers/:slug" element={<CareerTrack />} />
                <Route path="/gamification" element={<Gamification />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
