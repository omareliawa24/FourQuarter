
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogPost } from '../../models/blog-post.model';
import { BlogService } from '../../services/blog';


@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blogs.html',
  styleUrls: ['./blogs.css']
})
export class BlogComponent implements OnInit {
  posts: (BlogPost & { expanded?: boolean })[] = [];
  isLoading = true;

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.isLoading = true;
 this.blogService.getPosts().subscribe({
  next: (posts) => {
    console.log('Posts in component:', posts);  // <--- اضف هذا
    this.posts = posts.map(post => ({ ...post, expanded: false }));
    this.isLoading = false;
  },
  error: (error) => {
    console.error('Error loading posts:', error);
    this.isLoading = false;
  }
});


  }

  formatDate(date: Date | any): string {
    if (!date) return '';
    const d = date.toDate ? date.toDate() : new Date(date);

    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return d.toLocaleDateString('ar-SA', options);
  }

  getExcerpt(content: string): string {
    if (!content) return '';
    return content.length > 150 ? content.substring(0, 150) + '...' : content;
  }

  toggleExpand(post: BlogPost & { expanded?: boolean }) {
    post.expanded = !post.expanded;
  }
}

