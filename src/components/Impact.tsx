import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    number: "10,000+",
    label: "Youth Trained",
    description: "Across diverse skill programs"
  },
  {
    number: "85%",
    label: "Job Placement Rate",
    description: "Within 6 months of completion"
  },
  {
    number: "500+",
    label: "Partner Companies",
    description: "Hiring our graduates"
  },
  {
    number: "₹4.2L",
    label: "Average Starting Salary",
    description: "40% above industry average"
  }
];

const Impact = () => {
  return (
    <section id="impact" className="py-20 bg-muted/30">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Measuring Our{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Real results that demonstrate our commitment to solving youth unemployment.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center group hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                  {stat.number}
                </CardTitle>
                <p className="text-xl font-semibold text-foreground">{stat.label}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-hero rounded-2xl p-8 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your Career?
            </h3>
            <p className="text-lg mb-6 text-white/90">
              Join thousands of youth who have already started their journey to meaningful employment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
                onClick={() => window.location.href = '/assessment'}
              >
                Start Your Assessment
              </button>
              <button 
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                onClick={() => window.location.href = '#contact'}
              >
                Learn More
              </button>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      </div>
    </section>
  );
};

export default Impact;