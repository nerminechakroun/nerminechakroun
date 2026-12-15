import { Component } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Conefrence } from '../../models/conefrence';

import { Cybersecurity } from '../cybersecurity/cybersecurity';
import { ArtificialIntelligence } from '../artificial-intelligence/artificial-intelligence';
import { WebDevelopment } from '../web-development/web-development';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [UpperCasePipe, Cybersecurity, ArtificialIntelligence, WebDevelopment, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title: string = 'Home 4 DAS 9';

  // Search
  SearchTitle: string = '';

  listConferences: Conefrence[] = [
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

  constructor() {}

  participate(conference: Conefrence): void {
    if (conference.nbr_Participation < conference.nbr_Max) {
      conference.nbr_Participation++;
    }
  }
}
