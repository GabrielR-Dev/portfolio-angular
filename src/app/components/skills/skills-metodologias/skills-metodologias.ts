import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio.service';

@Component({
  selector: 'app-skills-metodologias',
  standalone: true,
  imports: [],
  templateUrl: './skills-metodologias.html',
  styleUrl: './skills-metodologias.scss',
})
export class SkillsMetodologias {
  private portfolioService = inject(PortfolioService);
  protected methodologies = this.portfolioService.methodologies;
}
