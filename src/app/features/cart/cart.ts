import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  courses = [
    {
      title: "Angular 21 Masterclass",
      instructor: "Michael Scott",
      price: 899,
      image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
    },

    {
      title: "Java Spring Boot Microservices",
      instructor: "James Wilson",
      price: 1299,
      image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
    }
  ];


  getTotal() {
    return this.courses.reduce(
      (total, course) => total + course.price, 0
    );
  }

}