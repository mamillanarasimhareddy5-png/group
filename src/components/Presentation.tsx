import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Users, Target, Zap, TrendingUp, CheckCircle, ArrowRight, BookOpen, Briefcase, Rocket, Globe } from "lucide-react";

const slides = [
  {
    title: "YouthBridge Platform",
    subtitle: "Empowering Youth Through Skills & Opportunities",
    content: (
      <div className="text-center space-y-8">
        <div className="bg-gradient-primary rounded-2xl p-12 text-white">
          <Users className="w-24 h-24 mx-auto mb-6" />
          <h3 className="text-3xl font-bold mb-4">Bridge the Gap</h3>
          <p className="text-xl">Connecting Education to Employment</p>
        </div>
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-primary">10K+</span>
            </div>
            <p className="text-sm">Youth Trained</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-success">85%</span>
            </div>
            <p className="text-sm">Job Placement</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-accent">500+</span>
            </div>
            <p className="text-sm">Partners</p>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "The Problem",
    subtitle: "Youth Unemployment Crisis",
    content: (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-8">
          <Card className="p-6 border-destructive/20">
            <CardContent className="space-y-4 p-0">
              <Target className="w-12 h-12 text-destructive" />
              <h4 className="text-lg font-semibold">Skills Gap</h4>
              <p className="text-sm text-muted-foreground">Mismatch between education and industry needs</p>
            </CardContent>
          </Card>
          <Card className="p-6 border-destructive/20">
            <CardContent className="space-y-4 p-0">
              <Globe className="w-12 h-12 text-destructive" />
              <h4 className="text-lg font-semibold">Limited Access</h4>
              <p className="text-sm text-muted-foreground">Rural areas lack job opportunities and training</p>
            </CardContent>
          </Card>
        </div>
        <div className="bg-muted/50 rounded-lg p-6">
          <h4 className="font-semibold mb-4">Key Challenges:</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><span className="w-2 h-2 bg-destructive rounded-full"></span>Lack of industry-relevant skills</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 bg-destructive rounded-full"></span>Limited internship opportunities</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 bg-destructive rounded-full"></span>High competition for entry-level roles</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 bg-destructive rounded-full"></span>Mental health impact of unemployment</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    title: "Our Solution",
    subtitle: "Comprehensive 4-Step Process",
    content: (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <Card className="p-4 bg-gradient-primary/10">
            <CardContent className="space-y-3 p-0">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">1</div>
              <h4 className="font-semibold">Skills Assessment</h4>
              <p className="text-xs text-muted-foreground">AI-powered evaluation of current skills and interests</p>
            </CardContent>
          </Card>
          <Card className="p-4 bg-gradient-primary/10">
            <CardContent className="space-y-3 p-0">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">2</div>
              <h4 className="font-semibold">Personalized Learning</h4>
              <p className="text-xs text-muted-foreground">Customized training based on market demand</p>
            </CardContent>
          </Card>
          <Card className="p-4 bg-gradient-primary/10">
            <CardContent className="space-y-3 p-0">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">3</div>
              <h4 className="font-semibold">Hands-on Experience</h4>
              <p className="text-xs text-muted-foreground">Real projects with industry partners</p>
            </CardContent>
          </Card>
          <Card className="p-4 bg-gradient-primary/10">
            <CardContent className="space-y-3 p-0">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">4</div>
              <h4 className="font-semibold">Job Placement</h4>
              <p className="text-xs text-muted-foreground">AI-powered job matching and support</p>
            </CardContent>
          </Card>
        </div>
        <div className="text-center">
          <ArrowRight className="w-8 h-8 mx-auto text-primary" />
          <p className="text-sm text-muted-foreground mt-2">Seamless progression from assessment to employment</p>
        </div>
      </div>
    )
  },
  {
    title: "Core Features",
    subtitle: "Integrated Solutions for Maximum Impact",
    content: (
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <CardContent className="space-y-3 p-0">
            <BookOpen className="w-10 h-10 text-primary mx-auto" />
            <h4 className="font-semibold text-sm">Skill Development</h4>
            <p className="text-xs text-muted-foreground">Industry-aligned curriculum with hands-on projects</p>
          </CardContent>
        </Card>
        <Card className="p-4 text-center">
          <CardContent className="space-y-3 p-0">
            <Briefcase className="w-10 h-10 text-primary mx-auto" />
            <h4 className="font-semibold text-sm">Industry Collaboration</h4>
            <p className="text-xs text-muted-foreground">Live projects and internships with partner companies</p>
          </CardContent>
        </Card>
        <Card className="p-4 text-center">
          <CardContent className="space-y-3 p-0">
            <Rocket className="w-10 h-10 text-primary mx-auto" />
            <h4 className="font-semibold text-sm">Startup Support</h4>
            <p className="text-xs text-muted-foreground">Seed funding and mentoring for entrepreneurs</p>
          </CardContent>
        </Card>
        <Card className="p-4 text-center">
          <CardContent className="space-y-3 p-0">
            <Globe className="w-10 h-10 text-primary mx-auto" />
            <h4 className="font-semibold text-sm">Online Platform</h4>
            <p className="text-xs text-muted-foreground">AI-based job matching for rural and urban youth</p>
          </CardContent>
        </Card>
        <Card className="p-4 text-center">
          <CardContent className="space-y-3 p-0">
            <Users className="w-10 h-10 text-primary mx-auto" />
            <h4 className="font-semibold text-sm">Partnerships</h4>
            <p className="text-xs text-muted-foreground">Government and NGO collaboration</p>
          </CardContent>
        </Card>
        <Card className="p-4 text-center">
          <CardContent className="space-y-3 p-0">
            <TrendingUp className="w-10 h-10 text-primary mx-auto" />
            <h4 className="font-semibold text-sm">Analytics</h4>
            <p className="text-xs text-muted-foreground">Track progress and measure impact</p>
          </CardContent>
        </Card>
      </div>
    )
  },
  {
    title: "Platform Architecture",
    subtitle: "How YouthBridge Works Behind the Scenes",
    content: (
      <div className="space-y-6">
        <div className="bg-muted/30 rounded-lg p-6">
          <h4 className="font-semibold mb-4 text-center">System Flow</h4>
          <div className="flex items-center justify-between">
            <Card className="p-3 text-center flex-1 mx-1">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-xs font-medium">Youth Registration</p>
            </Card>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <Card className="p-3 text-center flex-1 mx-1">
              <Target className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-xs font-medium">AI Assessment</p>
            </Card>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <Card className="p-3 text-center flex-1 mx-1">
              <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-xs font-medium">Learning Path</p>
            </Card>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <Card className="p-3 text-center flex-1 mx-1">
              <Briefcase className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-xs font-medium">Job Matching</p>
            </Card>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h5 className="font-semibold mb-3">Technology Stack</h5>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />AI/ML for skill assessment</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />Cloud-based platform</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />Mobile-responsive design</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />Real-time analytics</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Key Integrations</h5>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />Industry partner APIs</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />Government databases</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />Payment gateways</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success" />Communication tools</li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Impact & Results",
    subtitle: "Measuring Success Through Data",
    content: (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <Card className="p-6 bg-gradient-primary/10">
            <CardContent className="text-center space-y-4 p-0">
              <TrendingUp className="w-16 h-16 text-primary mx-auto" />
              <div>
                <div className="text-4xl font-bold text-primary">₹4.2L</div>
                <p className="text-sm text-muted-foreground">Average Starting Salary</p>
                <p className="text-xs text-success">40% above industry average</p>
              </div>
            </CardContent>
          </Card>
          <Card className="p-6 bg-gradient-success/10">
            <CardContent className="text-center space-y-4 p-0">
              <CheckCircle className="w-16 h-16 text-success mx-auto" />
              <div>
                <div className="text-4xl font-bold text-success">85%</div>
                <p className="text-sm text-muted-foreground">Job Placement Rate</p>
                <p className="text-xs text-success">Within 6 months</p>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="bg-muted/30 rounded-lg p-6">
          <h4 className="font-semibold mb-4">Success Stories</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-xs font-bold">1</div>
              <p className="text-sm">Rural youth in Rajasthan placed in tech companies through remote work programs</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-xs font-bold">2</div>
              <p className="text-sm">50+ youth-led startups launched with our incubation support</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-xs font-bold">3</div>
              <p className="text-sm">Partnership with 100+ colleges to integrate industry curriculum</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Call to Action",
    subtitle: "Join the YouthBridge Movement",
    content: (
      <div className="text-center space-y-8">
        <div className="bg-gradient-hero rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Transform Lives?</h3>
          <p className="text-lg mb-6 text-white/90">
            Be part of the solution to youth unemployment crisis
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg">
              Partner With Us
            </Button>
            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <p className="font-semibold">For Youth</p>
            <p className="text-xs text-muted-foreground">Start your journey today</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Briefcase className="w-8 h-8 text-primary" />
            </div>
            <p className="font-semibold">For Companies</p>
            <p className="text-xs text-muted-foreground">Find skilled talent</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <p className="font-semibold">For Institutions</p>
            <p className="text-xs text-muted-foreground">Partner for impact</p>
          </div>
        </div>
      </div>
    )
  }
];

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">YouthBridge Presentation</h1>
            <p className="text-muted-foreground">Slide {currentSlide + 1} of {slides.length}</p>
          </div>
          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Slide Content */}
        <Card className="min-h-[600px] shadow-large">
          <CardContent className="p-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-2">{slides[currentSlide].title}</h2>
              <p className="text-xl text-muted-foreground">{slides[currentSlide].subtitle}</p>
            </div>
            <div className="h-96 flex items-center justify-center">
              {slides[currentSlide].content}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Use arrow keys to navigate or click the dots above
            </p>
          </div>

          <Button
            variant="outline"
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Presentation;