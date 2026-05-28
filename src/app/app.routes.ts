import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { AboutMe } from './components/about-me/about-me';
import { Experience } from './components/experience/experience';
import { Skills } from './components/skills/skills';
import { SkillsMetodologias } from './components/skills/skills-metodologias/skills-metodologias';
import { SkillsCursos } from './components/skills/skills-cursos/skills-cursos';
import { SkillsTecnologias } from './components/skills/skills-tecnologias/skills-tecnologias';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: Home },
  { path: 'sobre-mi', component: AboutMe },
  { path: 'experiencia', component: Experience },
  {
    path: 'skills',
    component: Skills,
    children: [
      { path: '', redirectTo: 'metodologias', pathMatch: 'full' },
      { path: 'metodologias', component: SkillsMetodologias },
      { path: 'cursos', component: SkillsCursos },
      { path: 'tecnologias', component: SkillsTecnologias },
    ],
  },
  { path: 'contacto', component: Contact },
  { path: '**', redirectTo: '/inicio' },
];
