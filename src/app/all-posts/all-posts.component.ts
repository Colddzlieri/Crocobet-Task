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
  selector: 'app-all-posts',
  templateUrl: './all-posts.component.html',
  styleUrl: './all-posts.component.css'
})

export class AllPostsComponent implements OnInit {

  users: User[] = [];
  posts: Post[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getUsers().subscribe(users => this.users = users);
    this.dataService.getPosts().subscribe(posts => this.posts = posts);
  }

  getUserNameById(id: number): string {
    const user = this.users.find(u => u.id === id);
    return user ? user.name : 'unknown user';
  }
}
