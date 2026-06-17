import { Component } from '@angular/core';

@Component({
  selector: 'app-instructors',
  standalone: true,
  imports: [],
  templateUrl: './instructors.html',
  styleUrl: './instructors.css'
})
export class Instructors {

  instructors = [
    {
      name: "John Anderson",
      role: "Full Stack Developer",
      experience: "15 Years Experience",
      students: "120K Students",
      courses: "45 Courses",
      rating: "4.9",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      skills: "Angular • React • Spring Boot"
    },

    {
      name: "Michael Scott",
      role: "Angular Expert",
      experience: "12 Years Experience",
      students: "90K Students",
      courses: "30 Courses",
      rating: "4.8",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      skills: "Angular • TypeScript • RxJS"
    },

    {
      name: "Emma Watson",
      role: "AI & Data Scientist",
      experience: "10 Years Experience",
      students: "85K Students",
      courses: "25 Courses",
      rating: "4.9",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      skills: "Machine Learning • Python • AI"
    },

    {
      name: "Emily Davis",
      role: "UI/UX Designer",
      experience: "8 Years Experience",
      students: "75K Students",
      courses: "20 Courses",
      rating: "4.7",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      skills: "Figma • Adobe XD • Design Systems"
    },

    {
      name: "James Wilson",
      role: "Java Architect",
      experience: "18 Years Experience",
      students: "150K Students",
      courses: "60 Courses",
      rating: "5.0",
      image: "https://randomuser.me/api/portraits/men/20.jpg",
      skills: "Java • Spring Boot • Microservices"
    },

    {
      name: "Sarah Johnson",
      role: "Cloud Engineer",
      experience: "11 Years Experience",
      students: "95K Students",
      courses: "28 Courses",
      rating: "4.8",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
      skills: "AWS • Azure • DevOps"
    },
    {
 name:"David Miller",
 role:"React Developer",
 experience:"9 Years Experience",
 students:"65K Students",
 courses:"18 Courses",
 rating:"4.8",
 image:"https://randomuser.me/api/portraits/men/55.jpg",
 skills:"React • Next.js • JavaScript"
},


{
 name:"Olivia Brown",
 role:"Data Analyst",
 experience:"7 Years Experience",
 students:"52K Students",
 courses:"15 Courses",
 rating:"4.7",
 image:"https://randomuser.me/api/portraits/women/55.jpg",
 skills:"Python • SQL • Tableau"
},


{
 name:"Robert Taylor",
 role:"Cyber Security Expert",
 experience:"14 Years Experience",
 students:"110K Students",
 courses:"35 Courses",
 rating:"4.9",
 image:"https://randomuser.me/api/portraits/men/66.jpg",
 skills:"Ethical Hacking • Security"
},


{
 name:"Sophia Wilson",
 role:"Cloud Architect",
 experience:"13 Years Experience",
 students:"95K Students",
 courses:"32 Courses",
 rating:"4.9",
 image:"https://randomuser.me/api/portraits/women/60.jpg",
 skills:"AWS • DevOps • Docker"
},


{
 name:"Daniel Clark",
 role:"Mobile Developer",
 experience:"8 Years Experience",
 students:"48K Students",
 courses:"14 Courses",
 rating:"4.7",
 image:"https://randomuser.me/api/portraits/men/70.jpg",
 skills:"Flutter • Android • Kotlin"
},


{
 name:"Mia Thompson",
 role:"Digital Marketing Specialist",
 experience:"10 Years Experience",
 students:"70K Students",
 courses:"22 Courses",
 rating:"4.8",
 image:"https://randomuser.me/api/portraits/women/70.jpg",
 skills:"SEO • Marketing • Analytics"
}
  ];

}