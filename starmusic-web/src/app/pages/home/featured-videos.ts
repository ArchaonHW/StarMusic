import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-featured-videos',
  template: `
    <section class="featured-youtube">
      <div class="container">
        <h2 class="section-title">精選影片</h2>
        @for (video of videos; track video.id; let i = $index) {
          <article>
            @if (activeId() === video.id) {
              <iframe [src]="video.embedUrl" [title]="'星光精選影片 ' + (i + 1)"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            } @else {
              <button type="button" class="preview" (click)="activeId.set(video.id)"
                [attr.aria-label]="'播放精選影片 ' + (i + 1)">
                <img [src]="video.thumbnail" alt="" loading="lazy" width="480" height="360" />
                <span class="play" aria-hidden="true">▶</span>
                <span class="caption">播放影片</span>
              </button>
            }
            <a class="btn ghost" [href]="video.watchUrl" target="_blank" rel="noopener">在 YouTube 觀看</a>
          </article>
        }
      </div>
    </section>
    <section class="featured-youtube" aria-labelledby="guest-show-title">
      <div class="container">
        <h2 id="guest-show-title" class="section-title">明星來作客</h2>
        @for (guestShow of guestShows; track guestShow.id) {
        <article>
        <h3>{{ guestShow.title }}</h3>
        @if (activeId() === guestShow.id) {
          <iframe [src]="guestShow.embedUrl" [title]="guestShow.title"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        } @else {
          <button type="button" class="preview" (click)="activeId.set(guestShow.id)" [attr.aria-label]="'播放 ' + guestShow.title">
            <img [src]="guestShow.thumbnail" alt="" loading="lazy" width="480" height="360" />
            <span class="play" aria-hidden="true">▶</span>
            <span class="caption">播放明星來作客</span>
          </button>
        }
        <a class="btn ghost" [href]="guestShow.watchUrl" target="_blank" rel="noopener">在 YouTube 觀看</a>
        </article>
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .featured-youtube { padding: 24px 0; background: var(--bg-soft); border-bottom: 1px solid #2b2652; }
    article + article { margin-top: 24px; }
    iframe, .preview { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0;
      border-radius: 12px; background: #000; margin-bottom: 16px; }
    .preview { position: relative; overflow: hidden; cursor: pointer; padding: 0; color: #fff; }
    .preview img { display: block; width: 100%; height: 100%; object-fit: contain; }
    .play { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      background: #c00; border-radius: 12px; padding: 14px 24px; font-size: 28px; }
    .caption { position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
      background: #000c; padding: 6px 12px; border-radius: 6px; }
    .preview:focus-visible { outline: 3px solid var(--gold); outline-offset: 4px; }
  `
})
export class FeaturedVideos {
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly activeId = signal<string | null>(null);
  protected readonly guestShows = [
    { id: 'hvJGzjXU4D0', title: '台灣有愛系列｜明星來作客 EP9 海軍之星 楊志源' },
    { id: 'AmIRw_PoPEo', title: '明星來作客' }
  ].map(show => ({
    ...show,
    thumbnail: `https://i.ytimg.com/vi/${show.id}/hqdefault.jpg`,
    watchUrl: `https://www.youtube.com/watch?v=${show.id}`,
    embedUrl: this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${show.id}?autoplay=1`)
  }));
  protected readonly videos = ['HdKAgzTSZFw', 'N3jRp3DEy5o', '4gGxACLoAmw', '78IXAfu2gRI'].map(id => ({
    id,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    watchUrl: `https://www.youtube.com/watch?v=${id}`,
    embedUrl: this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${id}?autoplay=1`)
  }));
}
