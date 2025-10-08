import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PublicLayout } from "@/components/PublicLayout";
import { FeedbackButton } from "@/components/FeedbackButton";
import { Brain, Target, TrendingUp, Zap, GraduationCap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-image.jpg";
import quizAbstract from "@/assets/quiz-abstract.jpg";
import analyticsAbstract from "@/assets/analytics-abstract.jpg";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const Landing = () => {
  return (
    <PublicLayout>
      <FeedbackButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-background pointer-events-none" />
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.h1
                variants={fadeIn}
                className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight"
              >
                Master Any Exam
                <span className="block gradient-text">With AI Precision</span>
              </motion.h1>
              <motion.p
                variants={fadeIn}
                className="text-xl text-muted-foreground max-w-lg leading-relaxed"
              >
                Generate personalized quizzes and mock tests for JEE, NEET, coding interviews, and any topic.
                Track your progress with intelligent analytics.
              </motion.p>
              <motion.div
                variants={fadeIn}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/auth/signup">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button size="lg" className="text-lg px-8 py-6 rounded-2xl w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow">
                      Start Learning Free
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link to="/dashboard">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-lg px-8 py-6 rounded-2xl glass w-full sm:w-auto border-2"
                    >
                      View Demo
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="premium-card p-4 overflow-hidden border-2 border-border/50">
                <img
                  src={heroImage}
                  alt="Educational platform"
                  className="rounded-xl w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-accent/10 border-y border-border/50">
        <div className="container mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16 space-y-4"
          >
            <motion.h2 variants={fadeIn} className="text-4xl lg:text-5xl font-bold tracking-tight">
              Everything You Need to Excel
            </motion.h2>
            <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful tools designed for serious learners
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Brain,
                title: "AI-Powered Quizzes",
                description: "Intelligent question generation tailored to your level",
              },
              {
                icon: Target,
                title: "Mock Tests",
                description: "Exam-realistic environment with timers and analysis",
              },
              {
                icon: TrendingUp,
                title: "Performance Analytics",
                description: "Track weak areas and monitor improvement over time",
              },
              {
                icon: Zap,
                title: "Instant Explanations",
                description: "Detailed solutions with text, video, and animations",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="premium-card p-8 space-y-4 border-2 border-border/50"
              >
                  <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-xl bg-blue-accent-light flex items-center justify-center"
                >
                  <feature.icon className="w-7 h-7 text-blue-accent" />
                </motion.div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Simple, Effective Learning
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {[
              {
                step: "01",
                title: "Choose Your Topic",
                description: "Select from JEE, NEET, coding, or any custom subject",
                image: quizAbstract,
              },
              {
                step: "02",
                title: "Take Tests",
                description: "Practice with AI-generated quizzes and realistic mock exams",
                image: analyticsAbstract,
              },
              {
                step: "03",
                title: "Analyze & Improve",
                description: "Review detailed analytics and focus on weak areas",
                image: analyticsAbstract,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="space-y-6"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="premium-card overflow-hidden border-2 border-border/50"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover"
                  />
                </motion.div>
                <div className="space-y-3">
                  <div className="text-5xl font-bold text-muted-foreground/20">{item.step}</div>
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Exam Categories */}
      <section className="py-20 px-6 bg-accent/10 border-y border-border/50">
        <div className="container mx-auto">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Prepare for Any Exam
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {["JEE", "NEET", "Coding", "SAT", "UPSC", "Banking"].map((exam, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="premium-card p-8 text-center cursor-pointer border-2 border-border/50"
              >
                <div className="text-2xl font-semibold">{exam}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-background pointer-events-none" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="container mx-auto text-center relative z-10 space-y-8"
        >
          <motion.h2
            variants={fadeIn}
            className="text-4xl lg:text-6xl font-bold tracking-tight"
          >
            Ready to Ace Your Exams?
          </motion.h2>
          <motion.p
            variants={fadeIn}
            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Join thousands of students who have improved their scores with QuizMaster
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth/signup">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="text-lg px-8 py-6 rounded-2xl shadow-xl">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-16"
          >
            {[
              { value: "10K+", label: "Active Students" },
              { value: "50K+", label: "Quizzes Taken" },
              { value: "95%", label: "Success Rate" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="space-y-2"
              >
                <div className="text-5xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-border/50 py-12 px-6 bg-accent/5">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-6 h-6" />
              <span className="font-semibold">QuizMaster</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 QuizMaster. All rights reserved.
            </div>
          </motion.div>
        </div>
      </footer>
    </PublicLayout>
  );
};

export default Landing;
