import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../services/data.service';

interface Post {
  userId: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.css'] 
})
export class PostsComponent implements OnInit {

  userId!: number;

  posts: Post[] = [];

  filteredPosts: Post[] = [];

  selectedPost: Post | null = null; 
  
  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  // filterd posts
  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('userId'));

    this.dataService.getPosts().subscribe(posts => {
      this.posts = posts;
      this.filteredPosts = this.posts.filter(p => p.userId === this.userId);
    });
  }

  openPopup(post: Post): void {
    this.selectedPost = post;
  }

  closePopup(): void {
    this.selectedPost = null;
  }
}