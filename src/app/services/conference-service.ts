import { Injectable } from '@angular/core';
import { Conefrence } from '../models/conefrence';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  list: Conefrence[] = [
    {
      id: 1,
      title: 'Angular Conference',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 48,
      date: '10-12-2026',
      picture: 'https://ionic.io/blog/wp-content/uploads/2024/02/angular-feature-image-1.png',
    },
    {
      id: 2,
      title: 'Angular React',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 50,
      date: '10-11-2026',
      picture: 'https://blog.cellenza.com/wp-content/uploads/2015/05/React-JS.png',
    },
  ];
}
