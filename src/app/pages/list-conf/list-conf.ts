import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-list-conf',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {
  list: Conference[] = [];
  searchTitle: string = ''; // <-- valeur initiale obligatoire

  constructor(private confService: ConferenceService) {}

  ngOnInit() {
    this.list = this.confService.list;
  }

  get filteredList(): Conference[] {
    return this.list.filter((conf) =>
      conf.title.toLowerCase().includes(this.searchTitle.trim().toLowerCase()),
    );
  }

  placesDisponibles(conf: Conference): number {
    return conf.nbrMax - conf.nbrReservation;
  }

  isComplet(conf: Conference): boolean {
    return this.placesDisponibles(conf) <= 0;
  }

  participate(conf: Conference) {
    if (!this.isComplet(conf)) {
      conf.nbrReservation++;
    }
  }
}
