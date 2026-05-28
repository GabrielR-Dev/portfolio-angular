import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio.service';

@Component({
  selector: 'app-skills-tecnologias',
  standalone: true,
  imports: [],
  templateUrl: './skills-tecnologias.html',
  styleUrl: './skills-tecnologias.scss',
})
export class SkillsTecnologias {
  private portfolioService = inject(PortfolioService);
  protected techSkills = this.portfolioService.techSkills;
  protected tools = this.portfolioService.tools;
}
