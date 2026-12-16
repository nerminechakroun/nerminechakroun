import { Component, OnInit } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conefrence } from '../../models/conefrence';
import { ConferenceService } from '../../services/conference-service';

import { Cybersecurity } from '../cybersecurity/cybersecurity';
import { ArtificialIntelligence } from '../artificial-intelligence/artificial-intelligence';
import { WebDevelopment } from '../web-development/web-development';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    UpperCasePipe,
    FormsModule,
    Cybersecurity,
    ArtificialIntelligence,
    WebDevelopment,
    RouterLink,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  title: string = 'Home 4 DAS 9';

  SearchTitle: string = '';

  listConferences: Conefrence[] = [];

  constructor(private confService: ConferenceService) {}

  ngOnInit(): void {
    this.listConferences = this.confService.list;
  }

  participate(conference: Conefrence): void {
    if (conference.nbr_Participation < conference.nbr_Max) {
      conference.nbr_Participation++;
    }
  }
}
