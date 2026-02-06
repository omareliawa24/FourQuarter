// ============================================
// src/app/components/admin/admin.component.ts
// ============================================
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Timestamp } from 'firebase/firestore';
import { BlogPost } from '../../models/blog-post.model';
import { BlogService } from '../../services/blog';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl:'../adminBlog/admin.html',
  styleUrls: ['../adminBlog/admin.css'],
})
export class AdminComponent implements OnInit {
  posts: BlogPost[] = [];
  currentPost: BlogPost = this.getEmptyPost();
  isEditing = false;
  isLoading = true;
  isSubmitting = false;
  showSuccess = false;
  successMessage = '';

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.isLoading = true;
    this.blogService.getPosts().subscribe({
      next: (posts: BlogPost[]) => {
        this.posts = posts;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading posts:', error);
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    this.isSubmitting = true;

    if (this.isEditing && this.currentPost.id) {
      // Update existing post
      this.blogService.updatePost(this.currentPost.id, this.currentPost).subscribe({
        next: () => {
          this.showSuccessMessage('تم تحديث المقال بنجاح!');
          this.resetForm();
          this.loadPosts();
        },
        error: (error: any) => {
          console.error('Error updating post:', error);
          this.isSubmitting = false;
        }
      });
    } else {
      // Add new post
      this.blogService.addPost(this.currentPost).subscribe({
        next: () => {
          this.showSuccessMessage('تم نشر المقال بنجاح!');
          this.resetForm();
          this.loadPosts();
        },
        error: (error: any) => {
          console.error('Error adding post:', error);
          this.isSubmitting = false;
        }
      });
    }
  }

  editPost(post: BlogPost) {
    this.currentPost = { ...post };
    this.isEditing = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deletePost(post: BlogPost) {
    if (confirm('هل أنت متأكد من حذف هذا المقال؟')) {
      if (post.id) {
        this.blogService.deletePost(post.id).subscribe({
          next: () => {
            this.showSuccessMessage('تم حذف المقال بنجاح!');
            this.loadPosts();
          },
          error: (error: any) => {
            console.error('Error deleting post:', error);
          }
        });
      }
    }
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.currentPost = this.getEmptyPost();
    this.isEditing = false;
    this.isSubmitting = false;
  }

  getEmptyPost(): BlogPost {
  return {
    title: '',
    titleAr: '',
    content: '',
    contentAr: '',
    imageUrl: '',
    createdAt: Timestamp.now()  // ✅ استخدم Timestamp.now()
  };
}

  showSuccessMessage(message: string) {
    this.successMessage = message;
    this.showSuccess = true;
    setTimeout(() => {
      this.showSuccess = false;
    }, 4000);
  }

formatDate(date: any): string {
  if (!date) return '';

  // إذا Firebase Timestamp موجود
  if (date.toDate) {
    return date.toDate().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // لو Date عادي
  if (date instanceof Date) {
    return date.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // لو string أو أي نوع آخر
  return new Date(date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
}


  getExcerpt(content: string): string {
    if (!content) return '';
    return content.length > 100 ? content.substring(0, 100) + '...' : content;
  }
}
