import { Component } from '@angular/core';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class Wishlist {

  courses = [
    {
      title: "Angular 21 Masterclass",
      instructor: "Michael Scott",
      price: "₹899",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
    },

    {
      title: "Java Spring Boot Microservices",
      instructor: "James Wilson",
      price: "₹1299",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
    }
  ];

}