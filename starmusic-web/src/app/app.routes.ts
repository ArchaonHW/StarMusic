import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home), title: '星光全球娛樂台' },
  { path: 'videos', loadComponent: () => import('./pages/videos/videos').then((m) => m.Videos), title: '影視 - 星光全球娛樂台' },
  { path: 'videos/:id', loadComponent: () => import('./pages/watch/watch').then((m) => m.Watch), title: '觀看 - 星光全球娛樂台' },
  { path: 'radio', loadComponent: () => import('./pages/radio/radio').then((m) => m.Radio), title: '星光電台 - 星光全球娛樂台' },
  { path: 'news', loadComponent: () => import('./pages/news/news').then((m) => m.News), title: '新聞 - 星光全球娛樂台' },
  { path: 'news/:id', loadComponent: () => import('./pages/news-detail/news-detail').then((m) => m.NewsDetail), title: '新聞 - 星光全球娛樂台' },
  { path: 'magazines', loadComponent: () => import('./pages/magazines/magazines').then((m) => m.Magazines), title: '電子雜誌 - 星光全球娛樂台' },
  { path: 'shop', loadComponent: () => import('./pages/shop/shop').then((m) => m.Shop), title: '星光購物 - 星光全球娛樂台' },
  { path: 'cart', loadComponent: () => import('./pages/cart/cart').then((m) => m.CartPage), title: '購物車 - 星光全球娛樂台' },
  { path: 'member', loadComponent: () => import('./pages/member/member').then((m) => m.MemberPage), title: '會員中心 - 星光全球娛樂台' },
  { path: 'search', loadComponent: () => import('./pages/search/search').then((m) => m.SearchPage), title: '搜尋 - 星光全球娛樂台' },
  { path: 'posts', loadComponent: () => import('./pages/posts/posts').then((m) => m.PostsPage), title: '會員投稿 - 星光全球娛樂台' },
  { path: 'posts/:id', loadComponent: () => import('./pages/post-detail/post-detail').then((m) => m.PostDetail), title: '投稿 - 星光全球娛樂台' },
  { path: 'admin', loadComponent: () => import('./pages/admin/admin').then((m) => m.AdminPage), title: '管理後台 - 星光全球娛樂台' },
  { path: '**', redirectTo: '' }
];
