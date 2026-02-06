import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  orderBy,
  Timestamp
} from '@angular/fire/firestore';
import { Observable, from, map } from 'rxjs';
import { BlogPost } from '../models/blog-post.model';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private collectionName = 'blog-posts';

  constructor(private firestore: Firestore) {}

  // ✅ جلب جميع المقالات
  // getPosts(): Observable<BlogPost[]> {
  //   const postsCollection = collection(this.firestore, this.collectionName);
  //   const q = query(postsCollection, orderBy('createdAt', 'desc'));

  //   return from(getDocs(q)).pipe(
  //     map(snapshot =>
  //       snapshot.docs.map(doc => ({
  //         id: doc.id,
  //         ...doc.data()
  //       } as BlogPost))
  //     )
  //   );
  // }
getPosts(): Observable<BlogPost[]> {
  const postsCollection = collection(this.firestore, this.collectionName);

  return from(getDocs(postsCollection)).pipe(
    map(snapshot => snapshot.docs.map(doc => {
      const data = doc.data() as any;
      console.log('Doc data:', data); // <--- اضف هذي السطر
      return {
        id: doc.id,
        title: data.title || '',
        titleAr: data.titleAr || '',
        content: data.content || '',
        contentAr: data.contentAr || '',
        imageUrl: data.imageUrl || '',
        createdAt: data.createdAt || new Date(),
      } as BlogPost;
    }))
  );
}


  // ✅ إضافة مقال جديد
  addPost(post: BlogPost): Observable<any> {
    const postsCollection = collection(this.firestore, this.collectionName);

    const postData = {
      title: post.title || '',
      titleAr: post.titleAr || '',
      content: post.content || '',
      contentAr: post.contentAr || '',
      imageUrl: post.imageUrl || '',
      createdAt: Timestamp.now()  // ✅ استخدم Timestamp.now()
    };

    return from(addDoc(postsCollection, postData));
  }

  // ✅ تعديل مقال
  updatePost(id: string, post: Partial<BlogPost>): Observable<void> {
    const postDoc = doc(this.firestore, `${this.collectionName}/${id}`);

    const updateData: any = {
      title: post.title,
      titleAr: post.titleAr,
      content: post.content,
      contentAr: post.contentAr,
      imageUrl: post.imageUrl,
      updatedAt: Timestamp.now()  // ✅ استخدم Timestamp.now()
    };

    return from(updateDoc(postDoc, updateData));
  }

  // ✅ حذف مقال
  deletePost(id: string): Observable<void> {
    const postDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    return from(deleteDoc(postDoc));
  }
}
