import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference: Conference | undefined;

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    const id = Number(this.currentRoute.snapshot.params['id']);
    this.conference = this.conferenceService.list.find((c) => c.id === id);
  }

  placesDisponibles(): number {
    return this.conference ? this.conference.nbrMax - this.conference.nbrReservation : 0;
  }

  isComplet(): boolean {
    return this.placesDisponibles() <= 0;
  }

  tauxRemplissage(): number {
    if (!this.conference) return 0;
    return Math.round((this.conference.nbrReservation / this.conference.nbrMax) * 100);
  }

  participate() {
    if (this.conference && !this.isComplet()) {
      this.conference.nbrReservation++;
    }
  }
}
