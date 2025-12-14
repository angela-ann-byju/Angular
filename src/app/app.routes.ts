import { Routes } from '@angular/router';
import { Cloud } from './pages/cloud/cloud';
import { Cyber } from './pages/cyber/cyber';
import { Data } from './pages/data/data';
import { Devops } from './pages/devops/devops';
import { Contact } from './pages/contact/contact';
import { Home } from './pages/home/home';   // ✅ Add this

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },  // DEFAULT PAGE = HOME
  { path: 'home', component: Home },                    // NEW HOME ROUTE
  { path: 'cloud', component: Cloud },
  { path: 'cyber', component: Cyber },
  { path: 'data', component: Data },
  { path: 'devops', component: Devops },
  { path: 'contact', component: Contact },
];

