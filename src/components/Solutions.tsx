import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import skillsIcon from "@/assets/skills-icon.png";
import collaborationIcon from "@/assets/collaboration-icon.png";
import startupIcon from "@/assets/startup-icon.png";
import platformIcon from "@/assets/platform-icon.png";
import partnershipIcon from "@/assets/partnership-icon.png";

const solutions = [
  {
    icon: skillsIcon,
    title: "Skill Development & Vocational Training",
    description: "Partner with industries to train youth in real-world, high-demand skills. Promote coding, digital marketing, green energy, and soft skills courses.",
    features: ["Industry-aligned curriculum", "Hands-on projects", "Certification programs", "Mentorship support"]
  },
  {
    icon: collaborationIcon,
    title: "Industry-Academia Collaboration",
    description: "Update curriculum with the involvement of companies. Embed internships and live projects into college education.",
    features: ["Corporate partnerships", "Live project integration", "Industry expert sessions", "Career guidance"]
  },
  {
    icon: startupIcon,
    title: "Startup & Entrepreneurship Support",
    description: "Provide seed funding, mentoring, and incubation centers. Encourage youth-led innovation in local economies.",
    features: ["Seed funding access", "Business mentoring", "Incubation programs", "Innovation labs"]
  },
  {
    icon: platformIcon,
    title: "Online Platforms for Jobs & Internships",
    description: "Build AI-based job-matching platforms for rural and urban youth. Enable virtual internships and remote working roles.",
    features: ["AI-powered matching", "Remote opportunities", "Skill assessments", "Career tracking"]
  },
  {
    icon: partnershipIcon,
    title: "Government & NGO Partnerships",
    description: "Launch employment guarantee schemes focused on youth. Conduct regular job fairs, skill expos, and awareness drives.",
    features: ["Government schemes", "Regular job fairs", "Community outreach", "Policy advocacy"]
  }
];

const Solutions = () => {
  return (
    <section id="solutions" className="py-20 bg-muted/30">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Comprehensive Solutions for{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Youth Employment
            </span>
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our integrated approach addresses every aspect of the youth unemployment challenge through proven, scalable solutions.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <Card key={index} className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-16 h-16 mb-4 bg-gradient-primary rounded-lg p-3 group-hover:scale-110 transition-transform">
                  <img 
                    src={solution.icon} 
                    alt={solution.title}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <CardTitle className="text-xl">{solution.title}</CardTitle>
                <CardDescription className="text-base">
                  {solution.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;