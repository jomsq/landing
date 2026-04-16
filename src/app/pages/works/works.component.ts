import { Component, OnInit, AfterViewInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS, Project } from '../../core/data/portfolio.data';

declare const AOS: any;

type CategoryFilter = 'All' | Project['category'];

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './works.component.html',
  styleUrl: './works.component.scss',
})
export class WorksComponent implements AfterViewInit {
  readonly allProjects = PROJECTS;
  readonly categories: CategoryFilter[] = ['All', 'Full Stack', 'Web App', 'API', 'Backend', 'Mobile'];

  activeFilter = signal<CategoryFilter>('All');

  get filteredProjects(): Project[] {
    const filter = this.activeFilter();
    if (filter === 'All') return this.allProjects;
    return this.allProjects.filter(p => p.category === filter);
  }

  setFilter(cat: CategoryFilter): void {
    this.activeFilter.set(cat);
    if (typeof AOS !== 'undefined') {
      setTimeout(() => AOS.refreshHard(), 50);
    }
  }

  ngAfterViewInit(): void {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: false,
        offset: 40,
      });
    }
  }
}
