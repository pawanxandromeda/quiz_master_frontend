import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PublicLayout } from "@/components/PublicLayout";
import { Brain, Target, TrendingUp, Zap, GraduationCap, ArrowRight, BookOpen, Clock, Award, Users, Sparkles, CheckCircle2, BarChart3, MessageCircle, Lightbulb, Trophy } from "lucide-react";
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
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-accent-light/30 to-background pointer-events-none" />
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div
                variants={fadeIn}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-accent-light border border-blue-accent/20"
              >
                <Sparkles className="w-4 h-4 text-blue-accent" />
                <span className="text-sm font-medium text-foreground">AI-Powered Learning Platform</span>
              </motion.div>
              <motion.h1
                variants={fadeIn}
                className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight"
              >
                Master Any Subject
                <span className="block mt-2 bg-gradient-to-r from-blue-accent to-blue-accent-dark bg-clip-text text-transparent">
                  With Precision
                </span>
              </motion.h1>
              <motion.p
                variants={fadeIn}
                className="text-xl text-muted-foreground max-w-lg leading-relaxed"
              >
                The ultimate AI-powered study companion for JEE, NEET, coding interviews, general mathematics, and beyond.
                Personalized quizzes, intelligent analytics, and instant doubt solving.
              </motion.p>
              <motion.div
                variants={fadeIn}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/auth/signup">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button size="lg" className="text-lg px-8 py-6 rounded-2xl w-full sm:w-auto shadow-lg hover:shadow-xl transition-all">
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
              <motion.div
                variants={fadeIn}
                className="flex items-center gap-6 pt-4"
              >
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-accent-light to-blue-accent border-2 border-background"
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-semibold">10,000+ Students</div>
                  <div className="text-muted-foreground">Already learning</div>
                </div>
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
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 glass-strong rounded-2xl p-4 border-2 border-border/50"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold">95% Success Rate</div>
                    <div className="text-sm text-muted-foreground">From our students</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 bg-blue-accent-light/10 border-y border-border/50">
        <div className="container mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Brain, label: "AI-Powered" },
              { icon: Target, label: "Personalized" },
              { icon: BarChart3, label: "Analytics" },
              { icon: Award, label: "Certified" }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="text-center space-y-3"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-14 h-14 mx-auto rounded-2xl bg-blue-accent-light flex items-center justify-center"
                >
                  <item.icon className="w-7 h-7 text-blue-accent" />
                </motion.div>
                <div className="font-semibold text-foreground">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6">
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
              Comprehensive tools designed to transform how you study and prepare for exams
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Brain,
                title: "AI Quiz Generator",
                description: "Intelligent question generation tailored to your learning level and exam pattern",
              },
              {
                icon: Target,
                title: "Mock Tests",
                description: "Realistic exam simulations with timers and detailed performance analysis",
              },
              {
                icon: TrendingUp,
                title: "Performance Analytics",
                description: "Track progress, identify weak areas, and monitor improvement trends over time",
              },
              {
                icon: Zap,
                title: "Instant Explanations",
                description: "Comprehensive solutions with text, video tutorials, and interactive animations",
              },
              {
                icon: MessageCircle,
                title: "AI Doubt Solver",
                description: "24/7 AI assistant to answer questions and clarify concepts instantly",
              },
              {
                icon: Lightbulb,
                title: "Topic Mastery",
                description: "Deep-dive learning modules with structured content and practice materials",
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

      <section className="py-20 px-6 bg-gradient-to-br from-blue-accent-light/20 to-background">
        <div className="container mx-auto">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven three-step approach to exam success
            </p>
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
                title: "Learn the Fundamentals",
                description: "Start by studying your topic thoroughly using textbooks, lectures, or our curated learning materials. Build a strong foundation first.",
                image: quizAbstract,
                tip: "Best Practice: Understand concepts before testing"
              },
              {
                step: "02",
                title: "Practice with AI Quizzes",
                description: "Generate personalized quizzes and mock tests. Our AI adapts to your level, creating the perfect challenge to reinforce learning.",
                image: analyticsAbstract,
                tip: "Recommended: 30 minutes daily practice"
              },
              {
                step: "03",
                title: "Master with Analytics",
                description: "Review detailed performance analytics, identify weak areas, and track improvement. Focus your efforts where they matter most.",
                image: analyticsAbstract,
                tip: "Goal: Achieve 85%+ consistent accuracy"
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
                  <div className="p-6">
                    <div className="text-6xl font-bold text-blue-accent/20 mb-4">{item.step}</div>
                    <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">{item.description}</p>
                    <div className="flex items-center space-x-2 text-sm text-blue-accent">
                      <Lightbulb className="w-4 h-4" />
                      <span className="font-medium">{item.tip}</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 border-y border-border/50">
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
            <p className="text-xl text-muted-foreground">
              Comprehensive support for all major competitive exams
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {[
              { name: "JEE", desc: "Engineering" },
              { name: "NEET", desc: "Medical" },
              { name: "Coding", desc: "Tech Jobs" },
              { name: "Maths", desc: "General" },
              { name: "SAT", desc: "College Admissions" },
              { name: "UPSC", desc: "Civil Services" }
            ].map((exam, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="premium-card p-8 text-center cursor-pointer border-2 border-border/50"
              >
                <div className="text-2xl font-bold mb-1">{exam.name}</div>
                <div className="text-sm text-muted-foreground">{exam.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-background to-blue-accent-light/10">
        <div className="container mx-auto">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="premium-card p-12 border-2 border-blue-accent/20 bg-gradient-to-br from-blue-accent-light/30 to-background"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-accent text-white">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">Pro Tip</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold">
                  Study Smart, Not Just Hard
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Research shows that testing yourself after learning (active recall) is significantly more
                  effective than passive reading. Our platform is built on this principle, helping you retain
                  more information in less time.
                </p>
                <div className="space-y-3">
                  {[
                    "Learn concepts from your preferred source",
                    "Test yourself immediately with AI-generated quizzes",
                    "Review mistakes and track improvement",
                    "Achieve mastery through spaced repetition"
                  ].map((step, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="premium-card p-6 border-2 border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-muted-foreground">Success Metrics</span>
                    <Trophy className="w-5 h-5 text-blue-accent" />
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: "Average Score Improvement", value: "+23%" },
                      { label: "Study Time Efficiency", value: "+40%" },
                      { label: "Concept Retention Rate", value: "95%" }
                    ].map((metric, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{metric.label}</span>
                          <span className="font-bold text-blue-accent">{metric.value}</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: metric.value }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            className="h-full bg-blue-accent rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-accent-light/20 to-background pointer-events-none" />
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
            Ready to Transform Your Learning?
          </motion.h2>
          <motion.p
            variants={fadeIn}
            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Join thousands of students who are already mastering their exams with AI-powered precision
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
            <Link to="/user-manual">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 rounded-2xl glass border-2"
                >
                  <BookOpen className="mr-2 w-5 h-5" />
                  Read User Manual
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
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-accent to-blue-accent-dark bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <footer className="border-t-2 border-border/50 py-12 px-6 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-6 h-6 text-blue-accent" />
              <span className="font-semibold">QuizMaster</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/user-manual" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                User Manual
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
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
