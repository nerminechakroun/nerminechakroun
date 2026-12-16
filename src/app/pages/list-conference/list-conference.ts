import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Conefrence } from '../../models/conefrence';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-list-conference',
  imports: [],
  standalone: true,
  templateUrl: './list-conference.html',
  styleUrl: './list-conference.css',
})
export class ListConference implements OnInit {
  Conefrences: Conefrence[];

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    let list: Conefrence[] = this.conferenceService.list;

    let id: any = this.currentRoute.snapshot.params['id'];

  }
}
