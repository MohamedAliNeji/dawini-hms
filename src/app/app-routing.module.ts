import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { RoomsComponent } from './features/rooms/rooms.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent, // This loads the Navbar & Footer [cite: 107]
    children: [
      {
        path: '',
        component: HomeComponent // This loads the "DAWINI" hero section
      },
      { path: 'rooms', component: RoomsComponent }

      // Your team will add their lazy-loaded features here later
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
