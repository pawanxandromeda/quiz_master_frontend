import { Link } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Brain, Clock, TrendingUp, Target, ChevronRight, MessageCircleQuestion, Sparkles, Award, Flame, Star } from "lucide-react";
import { motion } from "framer-motion";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const Dashboard = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 600);
  }, []);

  const recentQuizzes = [
    { id: 1, title: "JEE Physics - Mechanics", score: 85, total: 100, date: "2 hours ago" },
    { id: 2, title: "NEET Biology - Cell Structure", score: 92, total: 100, date: "1 day ago" },
    { id: 3, title: "General Maths - Algebra", score: 88, total: 100, date: "2 days ago" },
  ];

  const stats = [
    { label: "Quizzes Taken", value: "47", icon: Brain, change: "+12%", positive: true, color: "from-blue-500 to-blue-600" },
    { label: "Avg Score", value: "84%", icon: Target, change: "+5%", positive: true, color: "from-green-500 to-emerald-600" },
    { label: "Study Streak", value: "12 days", icon: Flame, change: "Keep it up!", positive: true, color: "from-orange-500 to-red-600" },
    { label: "Achievement", value: "Level 7", icon: Star, change: "+1", positive: true, color: "from-purple-500 to-pink-600" },
  ];

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner size="lg" text="Loading your dashboard..." />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen">
        <DashboardHeader
          title="Dashboard"
          description="Welcome back! Ready to continue your learning journey?"
        />

        <main className="px-6 lg:px-12 pb-12 space-y-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="premium-card p-6 space-y-4 border-2 border-border/50 overflow-hidden relative"
              >
                <div className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-5 rounded-full blur-2xl`} />
                <div className="flex items-center justify-between relative">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} opacity-10 flex items-center justify-center`}
                  >
                    <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                  </motion.div>
                  <span className={`text-sm font-medium ${stat.positive ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                    {stat.change}
                  </span>
                </div>
                <div className="relative">
                  <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { to: "/quiz/generator", icon: Brain, title: "Generate Quiz", desc: "Create personalized practice", cta: "Start now", gradient: "from-blue-500 to-cyan-500" },
              { to: "/quiz/test", icon: Clock, title: "Mock Test", desc: "Full-length exam simulation", cta: "Begin test", gradient: "from-purple-500 to-pink-500" },
              { to: "/analytics", icon: TrendingUp, title: "Analytics", desc: "Track your performance", cta: "View insights", gradient: "from-green-500 to-emerald-500" },
              { to: "/doubt-solver", icon: MessageCircleQuestion, title: "Doubt Solver", desc: "AI-powered assistance", cta: "Ask question", gradient: "from-orange-500 to-red-500" },
            ].map((action, index) => (
              <Link key={index} to={action.to}>
                <motion.div
                  variants={fadeIn}
                  whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                  className="premium-card p-6 group border-2 border-border/50 h-full relative overflow-hidden"
                >
                  <div className={`absolute -right-12 -bottom-12 w-32 h-32 bg-gradient-to-br ${action.gradient} opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity`} />
                  <div className="space-y-4 relative">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.gradient} p-[1px]`}
                    >
                      <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                        <action.icon className="w-7 h-7 text-foreground" />
                      </div>
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{action.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{action.desc}</p>
                    </div>
                    <div className="flex items-center text-sm font-medium group-hover:translate-x-1 transition-transform">
                      {action.cta} <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight">Recent Activity</h2>
              <Button variant="ghost" className="rounded-xl hover:bg-accent/50">
                View All <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="space-y-4">
              {recentQuizzes.map((quiz, index) => (
                <motion.div
                  key={quiz.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="premium-card p-6 border-2 border-border/50 group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-lg">{quiz.title}</h3>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">{quiz.date}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-3">
                      <div className="text-4xl font-bold">
                        {quiz.score}
                        <span className="text-muted-foreground text-lg">/{quiz.total}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="rounded-xl group-hover:bg-accent">
                        Review <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.01 }}
            className="premium-card p-8 border-2 border-blue-accent/20 bg-gradient-to-br from-blue-accent-light/20 via-purple-500/5 to-pink-500/5 relative overflow-hidden"
          >
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-blue-accent/20 to-purple-500/20 rounded-full blur-3xl" />
            <div className="flex items-center gap-4 relative">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-accent to-purple-500 flex items-center justify-center flex-shrink-0"
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">AI Doubt Solver is Here!</h3>
                <p className="text-muted-foreground mb-4">Get instant, detailed explanations for any question. Available 24/7.</p>
                <Link to="/doubt-solver">
                  <Button className="rounded-2xl shadow-lg bg-gradient-to-r from-blue-accent to-purple-500 hover:shadow-xl transition-all">
                    Try It Now <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
