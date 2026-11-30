import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  list: Conference[] = [
    {
      id: 1,
      title: 'Artificial Intelligence',
      description: 'Discover the latest innovations in AI and machine learning.',
      date: '25-11-2026',
      nbrMax: 50,
      nbrReservation: 20,
      picture: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600',
    },
    {
      id: 2,
      title: 'Web Development',
      description: 'Learn modern web development technologies and frameworks.',
      date: '28-11-2026',
      nbrMax: 40,
      nbrReservation: 15,
      picture: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600',
    },
    {
      id: 3,
      title: 'Data Science',
      description: 'Explore data analysis, visualization and predictive models.',
      date: '02-12-2026',
      nbrMax: 35,
      nbrReservation: 10,
      picture: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
    },
    {
      id: 4,
      title: 'Cyber Security',
      description: 'Understand cybersecurity and modern protection techniques.',
      date: '05-12-2026',
      nbrMax: 30,
      nbrReservation: 30,
      picture: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600',
    },
    {
      id: 5,
      title: 'Cloud Computing',
      description: 'Discover cloud platforms, infrastructure and services.',
      date: '10-12-2026',
      nbrMax: 45,
      nbrReservation: 12,
      picture: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
    },
  ];
}
