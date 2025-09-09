import { User, Course, Assignment, Grade, Attendance, Announcement, Message, Event, Fee } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@robinsacademy.edu',
    password: 'admin123',
    firstName: 'John',
    lastName: 'Smith',
    role: 'admin',
    phone: '+1-555-0101',
    address: '123 Admin Street, Education City',
    employeeId: 'ADM001'
  },
  {
    id: '2',
    email: 'teacher@robinsacademy.edu',
    password: 'teacher123',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'teacher',
    phone: '+1-555-0102',
    address: '456 Teacher Avenue, Education City',
    employeeId: 'TCH001',
    subjects: ['Mathematics', 'Physics']
  },
  {
    id: '3',
    email: 'student@robinsacademy.edu',
    password: 'student123',
    firstName: 'Emily',
    lastName: 'Davis',
    role: 'student',
    phone: '+1-555-0103',
    address: '789 Student Road, Education City',
    studentId: 'STU001',
    grade: '10',
    section: 'A',
    enrollmentDate: '2023-08-15'
  },
  {
    id: '4',
    email: 'parent@robinsacademy.edu',
    password: 'parent123',
    firstName: 'Michael',
    lastName: 'Davis',
    role: 'parent',
    phone: '+1-555-0104',
    address: '789 Student Road, Education City',
    parentOf: ['3']
  }
];

export const mockCourses: Course[] = [
  {
    id: '1',
    name: 'Advanced Mathematics',
    code: 'MATH101',
    description: 'Comprehensive mathematics course covering algebra, calculus, and statistics',
    teacherId: '2',
    grade: '10',
    credits: 4,
    schedule: [
      { day: 'Monday', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
      { day: 'Wednesday', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
      { day: 'Friday', startTime: '09:00', endTime: '10:30', room: 'Room 101' }
    ]
  },
  {
    id: '2',
    name: 'Physics Fundamentals',
    code: 'PHY101',
    description: 'Introduction to physics principles and applications',
    teacherId: '2',
    grade: '10',
    credits: 3,
    schedule: [
      { day: 'Tuesday', startTime: '11:00', endTime: '12:30', room: 'Lab 201' },
      { day: 'Thursday', startTime: '11:00', endTime: '12:30', room: 'Lab 201' }
    ]
  }
];

export const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Quadratic Equations Practice',
    description: 'Complete exercises 1-20 from Chapter 5',
    courseId: '1',
    dueDate: '2024-01-15',
    totalMarks: 100,
    submissions: [
      {
        studentId: '3',
        submittedAt: '2024-01-14T10:30:00Z',
        marks: 85,
        feedback: 'Good work! Minor calculation errors in questions 15-17.'
      }
    ]
  }
];

export const mockGrades: Grade[] = [
  {
    id: '1',
    studentId: '3',
    courseId: '1',
    examType: 'assignment',
    marks: 85,
    totalMarks: 100,
    date: '2024-01-14',
    feedback: 'Good understanding of concepts'
  },
  {
    id: '2',
    studentId: '3',
    courseId: '2',
    examType: 'quiz',
    marks: 78,
    totalMarks: 100,
    date: '2024-01-12',
    feedback: 'Need more practice with momentum calculations'
  }
];

export const mockAttendance: Attendance[] = [
  {
    id: '1',
    studentId: '3',
    courseId: '1',
    date: '2024-01-15',
    status: 'present'
  },
  {
    id: '2',
    studentId: '3',
    courseId: '2',
    date: '2024-01-15',
    status: 'present'
  }
];

export const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Winter Break Schedule',
    content: 'School will be closed from December 20th to January 3rd. Classes resume on January 4th.',
    author: 'John Smith',
    authorRole: 'admin',
    targetAudience: ['student', 'teacher', 'parent'],
    priority: 'high',
    createdAt: '2023-12-01T09:00:00Z'
  },
  {
    id: '2',
    title: 'Parent-Teacher Conference',
    content: 'Annual parent-teacher conferences will be held on January 20th-22nd. Please schedule your appointments.',
    author: 'John Smith',
    authorRole: 'admin',
    targetAudience: ['parent', 'teacher'],
    priority: 'medium',
    createdAt: '2023-12-05T14:30:00Z'
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '2',
    receiverId: '4',
    subject: 'Emily\'s Progress Update',
    content: 'I wanted to update you on Emily\'s excellent progress in Mathematics. She has shown significant improvement.',
    timestamp: '2024-01-10T16:30:00Z',
    read: false
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Science Fair',
    description: 'Annual science fair showcasing student projects and innovations',
    startDate: '2024-02-15T09:00:00Z',
    endDate: '2024-02-15T17:00:00Z',
    location: 'Main Auditorium',
    organizer: 'Science Department',
    attendees: ['1', '2', '3', '4'],
    category: 'academic'
  },
  {
    id: '2',
    title: 'Sports Day',
    description: 'Inter-house sports competition',
    startDate: '2024-03-10T08:00:00Z',
    endDate: '2024-03-10T18:00:00Z',
    location: 'Sports Complex',
    organizer: 'Physical Education Department',
    attendees: ['1', '2', '3', '4'],
    category: 'sports'
  }
];

export const mockFees: Fee[] = [
  {
    id: '1',
    studentId: '3',
    type: 'tuition',
    amount: 1500,
    dueDate: '2024-01-31',
    status: 'pending',
    description: 'Monthly tuition fee for January 2024'
  },
  {
    id: '2',
    studentId: '3',
    type: 'library',
    amount: 50,
    dueDate: '2024-01-31',
    paidDate: '2024-01-15',
    status: 'paid',
    description: 'Library fee for semester'
  }
];