import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  stats = [
    {
      number: "500K+",
      title: "Students Worldwide"
    },
    {
      number: "2000+",
      title: "Online Courses"
    },
    {
      number: "500+",
      title: "Expert Instructors"
    },
    {
      number: "100+",
      title: "Countries"
    }
  ];


  benefits = [
    {
      icon: "🎓",
      title: "Industry Experts",
      description:
      "Learn from professionals working in top technology companies."
    },

    {
      icon: "💻",
      title: "Practical Projects",
      description:
      "Build real-world projects and improve your portfolio."
    },

    {
      icon: "🏆",
      title: "Certified Learning",
      description:
      "Earn certificates that showcase your skills and achievements."
    },

    {
      icon: "🌍",
      title: "Learn Anywhere",
      description:
      "Access courses anytime from mobile, tablet or desktop."
    }
  ];


  testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Developer",
      message:
      "LearnHub helped me transition from a beginner to a confident developer."
    },

    {
      name: "Rahul Kumar",
      role: "Data Scientist",
      message:
      "The courses are practical, easy to understand and industry focused."
    },

    {
      name: "Sarah Johnson",
      role: "UI/UX Designer",
      message:
      "Amazing instructors and excellent course quality. Highly recommended!"
    }
  ];

}