import { Injectable } from '@angular/core';

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  client: string;
  date: string;
}

export interface StatItem {
  id: number;
  title: string;
  count: number;
  icon: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {
  private portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: 'Corporate Brand Video',
      description: 'A promotional video for a tech company showcasing their products and culture',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Corporate',
      client: 'TechCorp Inc.',
      date: 'Jan 2024'
    },
    {
      id: 2,
      title: 'Music Video Production',
      description: 'Full production of a music video for an independent artist',
      imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Music',
      client: 'Independent Artist',
      date: 'Dec 2023'
    },
    {
      id: 3,
      title: 'Wedding Highlights',
      description: 'Emotional wedding day highlights with cinematic storytelling',
      imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Wedding',
      client: 'Private Client',
      date: 'Nov 2023'
    },
    {
      id: 4,
      title: 'Product Launch Commercial',
      description: 'High-energy commercial for a new smartphone launch',
      imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Commercial',
      client: 'MobileTech Ltd.',
      date: 'Oct 2023'
    },
    {
      id: 5,
      title: 'Documentary Film',
      description: 'Short documentary about environmental conservation efforts',
      imageUrl: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Documentary',
      client: 'Eco Foundation',
      date: 'Sep 2023'
    },
    {
      id: 6,
      title: 'Social Media Ad Campaign',
      description: 'Series of short-form videos for Instagram and TikTok campaigns',
      imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Social Media',
      client: 'Fashion Brand',
      date: 'Aug 2023'
    }
  ];

  private stats: StatItem[] = [
    {
      id: 1,
      title: 'Projects Completed',
      count: 156,
      icon: 'fa-video',
      description: 'Video editing projects delivered'
    },
    {
      id: 2,
      title: 'Happy Clients',
      count: 89,
      icon: 'fa-user-check',
      description: 'Satisfied customers worldwide'
    },
    {
      id: 3,
      title: 'In Progress',
      count: 12,
      icon: 'fa-spinner',
      description: 'Current active projects'
    },
    {
      id: 4,
      title: 'Awards Won',
      count: 7,
      icon: 'fa-trophy',
      description: 'Industry recognition'
    }
  ];

  getPortfolioItems(): PortfolioItem[] {
    return this.portfolioItems;
  }

  getStats(): StatItem[] {
    return this.stats;
  }

  getFeaturedItems(): PortfolioItem[] {
    return this.portfolioItems.slice(0, 4);
  }
}
