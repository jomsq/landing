import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { SKILL_CATEGORIES, STATS, PROJECTS } from '../../core/data/portfolio.data';

declare const AOS: any;

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
})
export class LandingComponent implements OnInit, AfterViewInit, OnDestroy {
  readonly skillCategories = SKILL_CATEGORIES;
  readonly stats = STATS;
  readonly featuredProjects = PROJECTS.filter(p => p.featured).slice(0, 3);

  readonly roles = [
    'Full Stack Developer',
    'Angular Specialist',
    'Laravel Expert',
    'API Architect',
  ];

  currentRoleIndex = 0;
  currentRole = this.roles[0];
  roleVisible = true;
  private roleInterval: any;

  ngOnInit(): void {
    this.startRoleCycle();
  }

  ngAfterViewInit(): void {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
      });
    }
  }

  private startRoleCycle(): void {
    this.roleInterval = setInterval(() => {
      this.roleVisible = false;
      setTimeout(() => {
        this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
        this.currentRole = this.roles[this.currentRoleIndex];
        this.roleVisible = true;
      }, 250);
    }, 2800);
  }

  ngOnDestroy(): void {
    clearInterval(this.roleInterval);
  }
}
