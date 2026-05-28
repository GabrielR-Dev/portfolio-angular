import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { trigger, transition, style, animate, query, group } from '@angular/animations';
import { filter } from 'rxjs';
import { Navbar } from './components/navbar/navbar';
import { PortfolioService } from './services/portfolio.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class App {
  protected animState = 0;
  private lastUrl = '';

  constructor(
    private router: Router,
    private portfolio: PortfolioService,
  ) {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
    ).subscribe((e: NavigationEnd) => {
      const isSkill = (u: string) => u.startsWith('/skills');
      if (!isSkill(this.lastUrl) || !isSkill(e.url)) {
        this.animState++;
      }
      this.lastUrl = e.url;
    });
  }

  protected get info() {
    return this.portfolio.personalInfo;
  }
}
