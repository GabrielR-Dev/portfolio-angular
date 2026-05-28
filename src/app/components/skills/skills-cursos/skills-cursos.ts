import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio.service';

@Component({
  selector: 'app-skills-cursos',
  standalone: true,
  imports: [],
  templateUrl: './skills-cursos.html',
  styleUrl: './skills-cursos.scss',
})
export class SkillsCursos {
  private portfolioService = inject(PortfolioService);
  protected courses = this.portfolioService.courses;
}
