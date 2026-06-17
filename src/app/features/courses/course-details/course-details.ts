import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css'
})
export class CourseDetails {

  course: any;

  courses = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp',
    instructor: 'John Anderson',
    rating: '4.9',
    students: '15K',
    duration: '60 Hours',
    price: '₹999',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    description:
      'Master HTML, CSS, JavaScript, Angular, React, backend development and build real-world projects.',

    learn: [
      'Create responsive websites',
      'Master JavaScript',
      'Build Angular applications',
      'Develop REST APIs',
      'Deploy complete projects'
    ],

    curriculum: [
      'HTML & CSS Fundamentals',
      'JavaScript Advanced',
      'Angular Framework',
      'Backend Development',
      'Database Integration',
      'Full Stack Project'
    ],

    video:
      'https://www.youtube.com/embed/3qBXWUpoPHo'
  },

  {
    id: 2,
    title: 'Angular 21 Masterclass',
    instructor: 'Michael Scott',
    rating: '4.8',
    students: '12K',
    duration: '45 Hours',
    price: '₹899',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
    description:
      'Learn modern Angular with components, routing, services, forms and APIs.',

    learn: [
      'Create Angular projects',
      'Build reusable components',
      'Use Routing',
      'Work with REST APIs',
      'Implement Reactive Forms'
    ],

    curriculum: [
      'Angular Introduction',
      'Components & Templates',
      'Services & Dependency Injection',
      'Routing & Guards',
      'Forms & Validation',
      'Final Angular Project'
    ],

    video:
      'https://www.youtube.com/embed/3dHNOWTI7H8'
  },

  {
    id: 3,
    title: 'Java Spring Boot Microservices',
    instructor: 'James Wilson',
    rating: '5.0',
    students: '20K',
    duration: '70 Hours',
    price: '₹1299',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    description:
      'Build enterprise applications using Spring Boot, JPA, Hibernate and Microservices.',

    learn: [
      'Build REST APIs',
      'Use Spring Data JPA',
      'Create Microservices',
      'Connect databases',
      'Deploy Spring applications'
    ],

    curriculum: [
      'Core Java Revision',
      'Spring Boot Basics',
      'REST API Development',
      'JPA & Hibernate',
      'Microservices Architecture',
      'Project Deployment'
    ],

    video:
      'https://www.youtube.com/embed/9SGDpanrc8U'
  },

  {
    id: 4,
    title: 'Machine Learning Complete Guide',
    instructor: 'Emma Watson',
    rating: '4.9',
    students: '14K',
    duration: '65 Hours',
    price: '₹1499',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    description:
      'Learn machine learning algorithms, data analysis and AI applications.',

    learn: [
      'Understand ML concepts',
      'Work with datasets',
      'Build prediction models',
      'Use Python ML libraries',
      'Create AI projects'
    ],

    curriculum: [
      'Introduction to AI',
      'Python for Data Science',
      'Supervised Learning',
      'Unsupervised Learning',
      'Neural Networks',
      'Real World ML Projects'
    ],

    video:
      'https://www.youtube.com/embed/7eh4d6sabA0'
  },

  {
    id: 5,
    title: 'UI/UX Design with Figma',
    instructor: 'Emily Davis',
    rating: '4.9',
    students: '20K',
    duration: '40 Hours',
    price: '₹799',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
    description:
      'Design beautiful interfaces and improve user experience using Figma.',

    learn: [
      'Create wireframes',
      'Design prototypes',
      'Use Figma tools',
      'Understand UX principles',
      'Build modern UI designs'
    ],

    curriculum: [
      'UI/UX Basics',
      'Figma Introduction',
      'Wireframing',
      'Design Systems',
      'Prototyping',
      'Portfolio Project'
    ],

    video:
      'https://www.youtube.com/embed/c9Wg6Cb_YlU'
  },

  {
    id: 6,
    title: 'AWS Cloud Practitioner',
    instructor: 'William Harris',
    rating: '4.8',
    students: '11K',
    duration: '35 Hours',
    price: '₹999',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
    description:
      'Learn AWS cloud services, infrastructure, security and deployment.',

    learn: [
      'Understand Cloud Computing',
      'Learn AWS Services',
      'Manage Cloud Resources',
      'Implement Security',
      'Deploy Applications'
    ],

    curriculum: [
      'Cloud Introduction',
      'AWS Core Services',
      'Storage & Databases',
      'Networking',
      'Security',
      'AWS Project'
    ],

    video:
      'https://www.youtube.com/embed/ulprqHHWlng'
  }
];

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.course = this.courses.find(c => c.id === id);

    if (this.course) {
  this.course.video =
    this.sanitizer.bypassSecurityTrustResourceUrl(this.course.video);
}
  }

}