import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  faqs = [

    {
      question: "How do I enroll in a course?",
      answer:
      "Create an account, explore courses and click the Enroll button to start learning."
    },

    {
      question: "Do I receive a certificate?",
      answer:
      "Yes. Certificates are provided after successful completion of eligible courses."
    },

    {
      question: "Can I learn on mobile devices?",
      answer:
      "Yes. LearnHub works perfectly on mobile, tablet and desktop devices."
    },

    {
      question: "How can I become an instructor?",
      answer:
      "You can apply through our instructor program and share your knowledge with learners worldwide."
    }

  ];

}