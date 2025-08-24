import React from 'react';
import { Navigation } from '@/components/Navigation';
import { ArrowLeft, Code, Database, Brain, Calculator, Book, Users, Trophy, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

const Courses = () => {
  const navigate = useNavigate();

  const itCourses = [
    {
      title: "Data Structures & Algorithms",
      code: "DSA",
      description: "Master problem-solving with efficient algorithms and data structures",
      icon: <Code className="h-6 w-6" />,
      level: "Intermediate",
      duration: "12 weeks"
    },
    {
      title: "Database Management Systems",
      code: "DBMS", 
      description: "Learn SQL, NoSQL, and database design principles",
      icon: <Database className="h-6 w-6" />,
      level: "Beginner",
      duration: "10 weeks"
    },
    {
      title: "Python Programming",
      code: "Python",
      description: "Complete Python from basics to advanced concepts",
      icon: <Code className="h-6 w-6" />,
      level: "Beginner",
      duration: "8 weeks"
    },
    {
      title: "Artificial Intelligence & ML",
      code: "AI/ML",
      description: "Dive into machine learning algorithms and AI applications",
      icon: <Brain className="h-6 w-6" />,
      level: "Advanced",
      duration: "16 weeks"
    },
    {
      title: "Web Development",
      code: "WebDev",
      description: "Full-stack web development with modern frameworks",
      icon: <Code className="h-6 w-6" />,
      level: "Intermediate",
      duration: "14 weeks"
    },
    {
      title: "System Design",
      code: "SysDesign",
      description: "Learn to design scalable and robust systems",
      icon: <Database className="h-6 w-6" />,
      level: "Advanced",
      duration: "12 weeks"
    }
  ];

  const interviewCourses = [
    {
      title: "Quantitative Aptitude",
      code: "Aptitude",
      description: "Master numerical reasoning and problem-solving",
      icon: <Calculator className="h-6 w-6" />,
      level: "All levels",
      duration: "6 weeks"
    },
    {
      title: "Logical Reasoning",
      code: "Reasoning",
      description: "Develop analytical and logical thinking skills",
      icon: <Brain className="h-6 w-6" />,
      level: "All levels", 
      duration: "6 weeks"
    },
    {
      title: "Verbal Ability",
      code: "Verbal",
      description: "Improve English comprehension and communication",
      icon: <Book className="h-6 w-6" />,
      level: "All levels",
      duration: "5 weeks"
    },
    {
      title: "Mathematics",
      code: "Math",
      description: "Core mathematical concepts for competitive exams",
      icon: <Calculator className="h-6 w-6" />,
      level: "All levels",
      duration: "8 weeks"
    },
    {
      title: "General Knowledge",
      code: "GK",
      description: "Current affairs and general awareness",
      icon: <Book className="h-6 w-6" />,
      level: "All levels",
      duration: "4 weeks"
    },
    {
      title: "Group Discussion",
      code: "GD",
      description: "Communication skills and group interaction",
      icon: <Users className="h-6 w-6" />,
      level: "All levels",
      duration: "3 weeks"
    },
    {
      title: "General Studies",
      code: "GS",
      description: "Comprehensive study for competitive examinations",
      icon: <Book className="h-6 w-6" />,
      level: "All levels",
      duration: "10 weeks"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onLoginClick={() => {}} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">All Courses</h1>
            <p className="text-text-muted mt-2">Explore our comprehensive course catalog</p>
          </div>
        </div>

        {/* IT Courses Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Code className="h-6 w-6 text-brand-share" />
            <h2 className="text-2xl font-semibold text-foreground">IT & Programming Courses</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itCourses.map((course) => (
              <Card key={course.code} className="group hover:shadow-lg transition-all duration-300 border-border bg-surface">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-brand-share/10 text-brand-share group-hover:bg-brand-share group-hover:text-white transition-colors">
                        {course.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <Badge variant="outline" className="mt-1 text-xs">
                          {course.code}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="mt-3">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge className={getLevelColor(course.level)}>
                        {course.level}
                      </Badge>
                      <span className="text-sm text-text-muted">{course.duration}</span>
                    </div>
                    <Button size="sm" className="btn-hero">
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Interview Preparation Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="h-6 w-6 text-accent-coral" />
            <h2 className="text-2xl font-semibold text-foreground">Interview Preparation Courses</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interviewCourses.map((course) => (
              <Card key={course.code} className="group hover:shadow-lg transition-all duration-300 border-border bg-surface">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent-coral/10 text-accent-coral group-hover:bg-accent-coral group-hover:text-white transition-colors">
                        {course.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <Badge variant="outline" className="mt-1 text-xs">
                          {course.code}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="mt-3">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge className={getLevelColor(course.level)}>
                        {course.level}
                      </Badge>
                      <span className="text-sm text-text-muted">{course.duration}</span>
                    </div>
                    <Button size="sm" variant="outline" className="border-accent-coral text-accent-coral hover:bg-accent-coral hover:text-white">
                      Start Prep
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Courses;