import { PublicLayout } from "@/components/PublicLayout";
import { FeedbackButton } from "@/components/FeedbackButton";
import { Users, Target, Zap, Award } from "lucide-react";
import { motion } from "framer-motion";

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

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Empowering students worldwide to achieve their academic goals through AI-powered learning."
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "Constantly pushing boundaries with cutting-edge technology and educational research."
    },
    {
      icon: Users,
      title: "Student-Centric",
      description: "Every feature is designed with one goal: helping students learn better and faster."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering the highest quality educational content and experience."
    }
  ];

  const stats = [
    { value: "100K+", label: "Active Students" },
    { value: "5M+", label: "Quizzes Completed" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "50+", label: "Exam Categories" }
  ];

  const team = [
    { name: "Sarah Johnson", role: "CEO & Founder", image: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=300" },
    { name: "Michael Chen", role: "CTO", image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300" },
    { name: "Emily Rodriguez", role: "Head of Education", image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300" },
    { name: "David Kim", role: "Lead Engineer", image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300" }
  ];

  return (
    <PublicLayout>
      <FeedbackButton />
      <main className="pt-24 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="text-center mb-20"
          >
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              About QuizMaster
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We're on a mission to revolutionize education by making personalized, AI-powered learning accessible to every student around the world.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-6 mb-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="premium-card p-8 text-center border-2 border-border/50"
              >
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="premium-card p-12 border-2 border-border/50">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  QuizMaster was founded in 2023 by a team of educators and technologists who saw the potential of AI to transform how students prepare for exams. We noticed that traditional study methods weren't keeping pace with the way modern students learn.
                </p>
                <p>
                  Starting with a simple quiz generator, we've grown into a comprehensive learning platform that serves over 100,000 students worldwide. Our AI-powered tools adapt to each student's learning style, helping them identify weak areas and track their progress over time.
                </p>
                <p>
                  Today, QuizMaster supports preparation for dozens of standardized tests and competitive exams, from JEE and NEET to coding interviews and professional certifications. But our mission remains the same: to make quality education accessible to everyone.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold mb-10 text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  whileHover={{ y: -4 }}
                  className="premium-card p-8 border-2 border-border/50"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-10 text-center">Meet Our Team</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  whileHover={{ y: -8 }}
                  className="premium-card p-6 text-center border-2 border-border/50"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-2xl mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-bold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </PublicLayout>
  );
};

export default About;
