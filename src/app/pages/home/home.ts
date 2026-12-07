import { Component } from '@angular/core';

import { Cybersecurity } from '../cybersecurity/cybersecurity';
import { ArtificialIntelligence } from '../artificial-intelligence/artificial-intelligence';
import { WebDevelopment } from '../web-development/web-development';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Cybersecurity,
    ArtificialIntelligence,
    WebDevelopment
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}
