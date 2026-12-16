import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';import { Conefrence } from '../../models/conefrence';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detailconference',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detailconference.html',
  styleUrl: './detailconference.css',
})
export class Detailconference implements OnInit {
  conference!: Conefrence;

  constructor(
    private confService: ConferenceService,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    console.log(this.confService.list);
    console.log(this.currentRoute.snapshot.params['id']);

    let id = this.currentRoute.snapshot.params['id'];

    this.conference = this.confService.list.find((c) => c.id == id)!;
  }
}
