import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { Notfound } from './notfound/notfound';
import { UserList } from './pages/user-list/user-list';
import { DetailConference } from './pages/detail-conference/detail-conference';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'ListConf', component: ListConf },
  { path: 'ListConf/:id', component: DetailConference },
  { path: 'users', component: UserList },
  { path: '**', component: Notfound },
];
