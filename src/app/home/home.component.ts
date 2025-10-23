import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';
import { Router } from '@angular/router';



interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: { name: string };
}

interface Post {
  userId: number;
  title: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  users: User[] = [];
  posts: Post[] = [];

  constructor(
    private dataService: DataService,
    private router: Router 
  ) {}

  ngOnInit(): void {
    this.dataService.getUsers().subscribe(users => {
      this.users = users;
    });

    this.dataService.getPosts().subscribe(posts => {
      this.posts = posts;
    });
  }

// to split full name to name and lastname


  getFirstName(fullName: string): string {
    return fullName.split(' ')[0];
  }

  getLastName(fullName: string): string {
    return fullName.split(' ')[1] || '';
  }

// get users id

  getUserNameById(id: number): string {
    const user = this.users.find(u => u.id === id);
    return user ? this.getFirstName(user.name) : 'unknown user';
  }

// get posts by user id

   goToPosts(userId: number) {
    this.router.navigate(['/posts', userId]);
    console.log(this.posts);
    
  }
}
