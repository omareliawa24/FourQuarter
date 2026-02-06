import { Routes } from '@angular/router';
import { About } from '../Components/about/about';
import { BlogComponent } from '../Components/blogs/blogs';
import { Contact } from '../Components/contact/contact';
import { Home } from '../Components/home/home';
import { Notfound } from '../Components/notfound/notfound';
import { AdminComponent } from '../Components/adminBlog/admin';
  // ✅ غيّر الاسم

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'Home', component: Home },
  { path: 'About', component: About },
  { path: 'Contact', component: Contact },
  { path: 'Blogs', component: BlogComponent },
  { path: 'admin', component:AdminComponent   },
  { path: '**', component: Notfound },
];
