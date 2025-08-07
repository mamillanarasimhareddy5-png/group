import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    step: "01",
    title: "Skills Assessment",
    description: "Take our comprehensive assessment to identify your current skills and career interests.",
    details: "AI-powered evaluation covering technical skills, soft skills, and career preferences"
  },
  {
    step: "02", 
    title: "Personalized Learning Path",
    description: "Get a customized training program based on market demand and your goals.",
    details: "Industry-aligned curriculum with flexible scheduling and multiple delivery formats"
  },
  {
    step: "03",
    title: "Hands-on Experience",
    description: "Work on real projects with industry partners and build your professional portfolio.",
    details: "Live projects, internships, and mentorship from experienced professionals"
  },
  {
    step: "04",
    title: "Job Matching & Placement",
    description: "Our AI platform connects you with relevant opportunities and supports your application process.",
    details: "Continuous support through interviews, negotiations, and career progression"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            How{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              YouthBridge
            </span>{" "}
            Works
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our proven 4-step process transforms education into employment opportunities.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full group hover:shadow-medium transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                  <CardDescription className="text-base">
                    {step.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-center">
                    {step.details}
                  </p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-gradient-primary"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;