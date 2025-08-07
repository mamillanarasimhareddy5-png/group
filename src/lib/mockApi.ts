// Mock API service for simulating backend functionality
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  skills: string[];
  experience: string;
  location: string;
  enrolledCourses: string[];
  completedAssessments: number;
  jobMatches: JobMatch[];
  createdAt: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  enrolled: number;
  rating: number;
  price: number;
  instructor: string;
  skills: string[];
}

export interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchPercentage: number;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Remote';
  skills: string[];
  description: string;
}

export interface Assessment {
  id: string;
  title: string;
  category: string;
  questions: AssessmentQuestion[];
  timeLimit: number; // in minutes
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'text' | 'rating';
  options?: string[];
  correctAnswer?: string;
}

// Mock data storage
let mockUsers: User[] = [];
let mockCourses: Course[] = [
  {
    id: '1',
    title: 'Full Stack Web Development',
    description: 'Learn React, Node.js, and MongoDB to become a full-stack developer',
    duration: '12 weeks',
    level: 'Intermediate',
    category: 'Technology',
    enrolled: 1250,
    rating: 4.8,
    price: 15000,
    instructor: 'Priya Sharma',
    skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'HTML/CSS']
  },
  {
    id: '2',
    title: 'Digital Marketing Mastery',
    description: 'Master SEO, social media marketing, and analytics',
    duration: '8 weeks',
    level: 'Beginner',
    category: 'Marketing',
    enrolled: 980,
    rating: 4.6,
    price: 8000,
    instructor: 'Rahul Verma',
    skills: ['SEO', 'Social Media', 'Google Analytics', 'Content Marketing']
  },
  {
    id: '3',
    title: 'Data Science & Analytics',
    description: 'Learn Python, machine learning, and data visualization',
    duration: '16 weeks',
    level: 'Advanced',
    category: 'Technology',
    enrolled: 750,
    rating: 4.9,
    price: 25000,
    instructor: 'Dr. Anita Singh',
    skills: ['Python', 'Machine Learning', 'SQL', 'Tableau', 'Statistics']
  },
  {
    id: '4',
    title: 'Green Energy Technology',
    description: 'Solar panel installation and renewable energy systems',
    duration: '10 weeks',
    level: 'Intermediate',
    category: 'Green Energy',
    enrolled: 420,
    rating: 4.7,
    price: 12000,
    instructor: 'Suresh Kumar',
    skills: ['Solar Installation', 'Energy Systems', 'Electrical Safety', 'Maintenance']
  }
];

let mockJobMatches: JobMatch[] = [
  {
    id: '1',
    title: 'Junior Frontend Developer',
    company: 'TechCorp India',
    location: 'Bangalore',
    salary: '₹4-6 LPA',
    matchPercentage: 92,
    type: 'Full-time',
    skills: ['React', 'JavaScript', 'CSS'],
    description: 'Build responsive web applications using modern frontend technologies'
  },
  {
    id: '2',
    title: 'Digital Marketing Intern',
    company: 'StartupHub',
    location: 'Mumbai',
    salary: '₹15,000/month',
    matchPercentage: 88,
    type: 'Internship',
    skills: ['SEO', 'Social Media', 'Content Creation'],
    description: 'Work on real marketing campaigns and learn from industry experts'
  },
  {
    id: '3',
    title: 'Data Analyst',
    company: 'Analytics Pro',
    location: 'Delhi',
    salary: '₹5-8 LPA',
    matchPercentage: 85,
    type: 'Full-time',
    skills: ['Python', 'SQL', 'Excel'],
    description: 'Analyze business data and create insights for decision making'
  }
];

// Simulate API delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export const mockApi = {
  // Authentication
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    await delay(1000);
    
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      throw new Error('User not found');
    }
    
    // In real app, check password hash
    return {
      user,
      token: 'mock-jwt-token-' + Date.now()
    };
  },

  async register(userData: Omit<User, 'id' | 'createdAt' | 'enrolledCourses' | 'completedAssessments' | 'jobMatches'>): Promise<User> {
    await delay(1200);
    
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      ...userData,
      id: 'user-' + Date.now(),
      enrolledCourses: [],
      completedAssessments: 0,
      jobMatches: [],
      createdAt: new Date()
    };

    mockUsers.push(newUser);
    return newUser;
  },

  // Courses
  async getCourses(): Promise<Course[]> {
    await delay(800);
    return mockCourses;
  },

  async getCourse(id: string): Promise<Course | null> {
    await delay(500);
    return mockCourses.find(c => c.id === id) || null;
  },

  async enrollInCourse(userId: string, courseId: string): Promise<boolean> {
    await delay(1000);
    
    const user = mockUsers.find(u => u.id === userId);
    const course = mockCourses.find(c => c.id === courseId);
    
    if (!user || !course) {
      throw new Error('User or course not found');
    }

    if (user.enrolledCourses.includes(courseId)) {
      throw new Error('Already enrolled in this course');
    }

    user.enrolledCourses.push(courseId);
    course.enrolled += 1;
    
    return true;
  },

  // Job matching
  async getJobMatches(userId: string): Promise<JobMatch[]> {
    await delay(1000);
    
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Filter jobs based on user skills
    const matchedJobs = mockJobMatches.filter(job => 
      job.skills.some(skill => user.skills.includes(skill))
    );

    return matchedJobs;
  },

  async applyForJob(userId: string, jobId: string): Promise<boolean> {
    await delay(800);
    
    const user = mockUsers.find(u => u.id === userId);
    const job = mockJobMatches.find(j => j.id === jobId);
    
    if (!user || !job) {
      throw new Error('User or job not found');
    }

    // Simulate application submission
    return true;
  },

  // Skills assessment
  async getAssessment(category: string): Promise<Assessment> {
    await delay(600);
    
    const assessments: Assessment[] = [
      {
        id: 'tech-assessment',
        title: 'Technical Skills Assessment',
        category: 'Technology',
        timeLimit: 30,
        questions: [
          {
            id: '1',
            question: 'What is React primarily used for?',
            type: 'multiple-choice',
            options: ['Backend development', 'Database management', 'Frontend UI development', 'Server configuration'],
            correctAnswer: 'Frontend UI development'
          },
          {
            id: '2',
            question: 'Rate your proficiency in JavaScript (1-5)',
            type: 'rating'
          },
          {
            id: '3',
            question: 'Describe a project you\'ve worked on',
            type: 'text'
          }
        ]
      }
    ];

    return assessments[0]; // Return first assessment for demo
  },

  async submitAssessment(userId: string, assessmentId: string, answers: Record<string, any>): Promise<{ score: number; feedback: string }> {
    await delay(1500);
    
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Simulate scoring
    const score = Math.floor(Math.random() * 40) + 60; // 60-100
    user.completedAssessments += 1;

    // Update job matches based on assessment
    user.jobMatches = mockJobMatches.slice(0, 3);

    return {
      score,
      feedback: score >= 80 
        ? 'Excellent! You\'re ready for advanced opportunities.' 
        : score >= 70 
        ? 'Good performance! Consider taking additional courses to improve.'
        : 'You have potential! We recommend starting with our beginner courses.'
    };
  },

  // Contact form
  async submitContactForm(data: { name: string; email: string; message: string; phone?: string }): Promise<boolean> {
    await delay(1000);
    
    // Simulate form submission
    console.log('Contact form submitted:', data);
    return true;
  },

  // Newsletter
  async subscribeNewsletter(email: string): Promise<boolean> {
    await delay(800);
    
    // Simulate newsletter subscription
    console.log('Newsletter subscription:', email);
    return true;
  },

  // Analytics (fake usage data)
  async getAnalytics(): Promise<{ totalUsers: number; totalCourses: number; totalPlacements: number; monthlyGrowth: number }> {
    await delay(500);
    
    return {
      totalUsers: 10847,
      totalCourses: 156,
      totalPlacements: 8932,
      monthlyGrowth: 12.5
    };
  }
};

// Local storage helpers for persistence
export const storage = {
  setUser(user: User) {
    localStorage.setItem('youthbridge_user', JSON.stringify(user));
  },
  
  getUser(): User | null {
    const stored = localStorage.getItem('youthbridge_user');
    return stored ? JSON.parse(stored) : null;
  },
  
  removeUser() {
    localStorage.removeItem('youthbridge_user');
  },
  
  setToken(token: string) {
    localStorage.setItem('youthbridge_token', token);
  },
  
  getToken(): string | null {
    return localStorage.getItem('youthbridge_token');
  },
  
  removeToken() {
    localStorage.removeItem('youthbridge_token');
  }
};