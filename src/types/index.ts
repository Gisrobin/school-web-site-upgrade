export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'teacher' | 'admin' | 'parent';
  avatar?: string;
  phone?: string;
  address?: string;
  studentId?: string;
  employeeId?: string;
  parentOf?: string[]; // Array of student IDs
  enrollmentDate?: string;
  grade?: string;
  section?: string;
  subjects?: string[];
}

export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  teacherId: string;
  grade: string;
  credits: number;
  schedule: {
    day: string;
    startTime: string;
    endTime: string;
    room: string;
  }[];
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  totalMarks: number;
  attachments?: string[];
  submissions: {
    studentId: string;
    submittedAt: string;
    file?: string;
    marks?: number;
    feedback?: string;
  }[];
}

export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  examType: 'quiz' | 'assignment' | 'midterm' | 'final';
  marks: number;
  totalMarks: number;
  date: string;
  feedback?: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  remarks?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  authorRole: string;
  targetAudience: string[];
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  attachments?: string[];
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  subject: string;
  content: string;
  timestamp: string;
  read: boolean;
  attachments?: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  organizer: string;
  attendees: string[];
  category: 'academic' | 'sports' | 'cultural' | 'administrative';
}

export interface Fee {
  id: string;
  studentId: string;
  type: 'tuition' | 'library' | 'transport' | 'hostel' | 'activity';
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'paid' | 'overdue';
  description: string;
}