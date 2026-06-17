import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  user = {
    name: "Narmadha",
    role: "Student",
    learningHours: 120,
    completedCourses: 5,
    certificates: 4
  };


  myCourses = [

    {
      title: "Angular 21 Masterclass",
      progress: 75,
      image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
    },

    {
      title: "Java Spring Boot Microservices",
      progress: 45,
      image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
    },

    {
      title: "AWS Cloud Practitioner",
      progress: 20,
      image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa"
    }

  ];

}