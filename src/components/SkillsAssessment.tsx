import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Assessment, mockApi } from "@/lib/mockApi";

const SkillsAssessment = () => {
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState<{ score: number; feedback: string } | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const startAssessment = async () => {
    setIsLoading(true);
    try {
      const assessmentData = await mockApi.getAssessment('Technology');
      setAssessment(assessmentData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load assessment",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const nextQuestion = () => {
    if (assessment && currentQuestion < assessment.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      submitAssessment();
    }
  };

  const submitAssessment = async () => {
    if (!user || !assessment) return;

    setIsLoading(true);
    try {
      const result = await mockApi.submitAssessment(user.id, assessment.id, answers);
      setResults(result);
      setIsCompleted(true);
      toast({
        title: "Assessment Completed!",
        description: `Your score: ${result.score}%`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit assessment",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetAssessment = () => {
    setAssessment(null);
    setCurrentQuestion(0);
    setAnswers({});
    setIsCompleted(false);
    setResults(null);
  };

  if (isCompleted && results) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Assessment Complete!</CardTitle>
            <CardDescription>Here are your results</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="text-6xl font-bold text-primary">{results.score}%</div>
            <p className="text-lg">{results.feedback}</p>
            <div className="space-y-4">
              <Button onClick={resetAssessment} variant="outline">
                Take Another Assessment
              </Button>
              <Button onClick={() => window.location.href = '/dashboard'}>
                View Job Matches
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Skills Assessment</CardTitle>
            <CardDescription>
              Discover your strengths and get personalized job recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">What you'll get:</h3>
              <ul className="text-left space-y-2 max-w-md mx-auto">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Personalized skill evaluation
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Career recommendations
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Learning path suggestions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Job matching opportunities
                </li>
              </ul>
            </div>
            <Button 
              onClick={startAssessment} 
              disabled={isLoading}
              size="lg"
            >
              {isLoading ? "Loading..." : "Start Assessment"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = assessment.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / assessment.questions.length) * 100;

  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{assessment.title}</CardTitle>
            <span className="text-sm text-muted-foreground">
              {currentQuestion + 1} of {assessment.questions.length}
            </span>
          </div>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-4">{question.question}</h3>
            
            {question.type === 'multiple-choice' && question.options && (
              <RadioGroup
                value={answers[question.id] || ""}
                onValueChange={(value) => handleAnswer(question.id, value)}
              >
                {question.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`}>{option}</Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {question.type === 'rating' && (
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <Button
                    key={rating}
                    variant={answers[question.id] === rating ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleAnswer(question.id, rating)}
                    className="w-12 h-12"
                  >
                    {rating}
                  </Button>
                ))}
              </div>
            )}

            {question.type === 'text' && (
              <textarea
                className="w-full p-3 border rounded-md min-h-[100px]"
                placeholder="Type your answer here..."
                value={answers[question.id] || ""}
                onChange={(e) => handleAnswer(question.id, e.target.value)}
              />
            )}
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button
              onClick={nextQuestion}
              disabled={!answers[question.id] || isLoading}
            >
              {currentQuestion === assessment.questions.length - 1 
                ? (isLoading ? "Submitting..." : "Submit") 
                : "Next"
              }
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SkillsAssessment;