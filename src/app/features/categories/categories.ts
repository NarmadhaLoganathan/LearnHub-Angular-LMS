import { Component } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories {

  categories = [

    {
      name: "Web Development",
      icon: "💻",
      courses: "120 Courses",
      students: "50K Students",
      description:
      "Learn HTML, CSS, JavaScript, Angular, React and Full Stack Development."
    },

    {
      name: "Artificial Intelligence",
      icon: "🤖",
      courses: "80 Courses",
      students: "30K Students",
      description:
      "Explore Machine Learning, Deep Learning and Generative AI."
    },

    {
      name: "Cloud Computing",
      icon: "☁️",
      courses: "60 Courses",
      students: "25K Students",
      description:
      "Master AWS, Azure, Google Cloud and DevOps practices."
    },

    {
      name: "Cyber Security",
      icon: "🔐",
      courses: "45 Courses",
      students: "20K Students",
      description:
      "Learn Ethical Hacking, Network Security and Security Testing."
    },

    {
      name: "UI/UX Design",
      icon: "🎨",
      courses: "70 Courses",
      students: "40K Students",
      description:
      "Design beautiful interfaces using Figma and Adobe tools."
    },

    {
      name: "Data Science",
      icon: "📊",
      courses: "90 Courses",
      students: "35K Students",
      description:
      "Analyze data using Python, statistics and visualization tools."
    },

    {
      name: "Business",
      icon: "💼",
      courses: "50 Courses",
      students: "18K Students",
      description:
      "Learn entrepreneurship, management and leadership."
    },

    {
      name: "Digital Marketing",
      icon: "📈",
      courses: "40 Courses",
      students: "22K Students",
      description:
      "Master SEO, social media and online marketing strategies."
    },

    {
      name: "Photography",
      icon: "📸",
      courses: "35 Courses",
      students: "15K Students",
      description:
      "Learn professional photography and editing skills."
    },

    {
      name: "Mobile Development",
      icon: "📱",
      courses: "55 Courses",
      students: "28K Students",
      description:
      "Build Android, iOS and Flutter applications."
    },

    {
      name: "Game Development",
      icon: "🎮",
      courses: "30 Courses",
      students: "12K Students",
      description:
      "Create 2D and 3D games using modern engines."
    },

    {
      name: "Finance",
      icon: "💰",
      courses: "25 Courses",
      students: "10K Students",
      description:
      "Learn accounting, investment and financial planning."
    }

  ];

}