
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Shared/header/header';
import { Footer } from './Shared/footer/footer';
import { ListConference } from './pages/list-conference/list-conference';
import { Detailconference } from './pages/detailconference/detailconference';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, ListConference, Detailconference],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
