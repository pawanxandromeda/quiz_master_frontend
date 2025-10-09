import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SidebarProvider } from "@/contexts/SidebarContext";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import QuizGenerator from "./pages/QuizGenerator";
import MockTest from "./pages/MockTest";
import Analytics from "./pages/Analytics";
import AllIndiaMockTest from "./pages/AllIndiaMockTest";
import Profile from "./pages/Profile";
import DoubtSolver from "./pages/DoubtSolver";
import TopicExplanation from "./pages/TopicExplanation";
import UserManual from "./pages/UserManual";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <SidebarProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<About />} />
            <Route path="/user-manual" element={<UserManual />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/auth/signin" element={<SignIn />} />
            <Route path="/auth/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/quiz/generator" element={<QuizGenerator />} />
            <Route path="/quiz/test" element={<MockTest />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/all-india-mock-test" element={<AllIndiaMockTest />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/doubt-solver" element={<DoubtSolver />} />
            <Route path="/topic/:id" element={<TopicExplanation />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </SidebarProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
