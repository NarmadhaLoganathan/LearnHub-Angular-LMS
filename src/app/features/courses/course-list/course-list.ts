import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList {

  courses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      category: 'Development',
      instructor: 'John Anderson',
      rating: '4.9',
      students: '15K',
      duration: '60 Hours',
      price: '₹999',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
      description: 'Master HTML, CSS, JavaScript, Angular and backend technologies.'
    },

    {
      id: 2,
      title: 'Angular 21 Masterclass',
      category: 'Development',
      instructor: 'Michael Scott',
      rating: '4.8',
      students: '12K',
      duration: '45 Hours',
      price: '₹899',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
      description: 'Learn components, routing, services, forms and advanced Angular concepts.'
    },

    {
      id: 3,
      title: 'Java Spring Boot Microservices',
      category: 'Backend',
      instructor: 'James Wilson',
      rating: '5.0',
      students: '20K',
      duration: '70 Hours',
      price: '₹1299',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
      description: 'Build enterprise REST APIs using Spring Boot and Microservices.'
    },

    {
      id: 4,
      title: 'Machine Learning Complete Guide',
      category: 'AI',
      instructor: 'Emma Watson',
      rating: '4.9',
      students: '14K',
      duration: '65 Hours',
      price: '₹1499',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
      description: 'Understand machine learning algorithms and real world AI projects.'
    },

    {
      id: 5,
      title: 'UI/UX Design with Figma',
      category: 'Design',
      instructor: 'Emily Davis',
      rating: '4.9',
      students: '20K',
      duration: '40 Hours',
      price: '₹799',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
      description: 'Create beautiful user interfaces and user experiences.'
    },

    {
      id: 6,
      title: 'AWS Cloud Practitioner',
      category: 'Cloud',
      instructor: 'William Harris',
      rating: '4.8',
      students: '11K',
      duration: '35 Hours',
      price: '₹999',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
      description: 'Learn cloud computing fundamentals and AWS services.'
    }
  ];

}