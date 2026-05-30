
import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { CommonModule } from '@angular/common';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  category: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'] // Optionnel si vous souhaitez ajouter des styles personnalisés
})
export class BlogComponent implements OnInit {
  isDark = false;

  posts: BlogPost[] = [
    {
      id: 1,
      title: 'Les bases de l’architecture multi‑tenant',
      excerpt: 'Découvrez comment structurer une application SaaS avec isolation des données par locataire.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
      author: 'Sophie Martin',
      date: '15 Mars 2025',
      category: 'Architecture'
    },
    {
      id: 2,
      title: 'Optimiser les performances avec Redis',
      excerpt: 'Mise en cache, sessions, et queues : le couteau suisse du développeur moderne.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      author: 'Lucas Durant',
      date: '10 Mars 2025',
      category: 'Performance'
    },
    {
      id: 3,
      title: 'Tailwind CSS 4 : ce qui change vraiment',
      excerpt: 'Un tour d’horizon des nouvelles fonctionnalités et de la configuration simplifiée.',
      image: 'https://images.unsplash.com/photo-1610986602538-431d65df4385?w=600&h=400&fit=crop',
      author: 'Emma Leroy',
      date: '5 Mars 2025',
      category: 'CSS'
    },
    {
      id: 4,
      title: 'Sécuriser une API REST avec Laravel Sanctum',
      excerpt: 'Authentification SPA, tokens et bonnes pratiques pour une API robuste.',
      image: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=600&h=400&fit=crop',
      author: 'Hugo Petit',
      date: '28 Février 2025',
      category: 'Sécurité'
    }
  ];

  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    // Détecte la préférence système au chargement
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.isDark = prefersDark;
    this.applyTheme();
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    this.applyTheme();
  }

  private applyTheme(): void {
    const html = this.document.documentElement;
    if (this.isDark) {
      this.renderer.addClass(html, 'dark');
    } else {
      this.renderer.removeClass(html, 'dark');
    }
  }
}
