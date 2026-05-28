import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected tabs = [
    { label: 'Metodologías', route: '/skills/metodologias' },
    { label: 'Cursos', route: '/skills/cursos' },
    { label: 'Tecnologías', route: '/skills/tecnologias' },
  ];
}
