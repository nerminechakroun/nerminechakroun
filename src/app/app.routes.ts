import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConference } from './pages/list-conference/list-conference';
import { Detailconference } from './pages/detailconference/detailconference';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'conferences',
    component: ListConference,
  },
  {
    path: 'conference/:id',
    component: Detailconference,
  },
];
