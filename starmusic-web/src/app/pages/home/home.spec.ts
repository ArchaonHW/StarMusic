import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEVER, Subject } from 'rxjs';
import { Home } from './home';
import { ApiService } from '../../core/api.service';
import { Banner } from '../../models';

describe('Home banners', () => {
  function setup() {
    const banners = new Subject<Banner[]>();
    const requests = new Subject<never>();
    TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), { provide: ApiService, useValue: {
        banners: () => banners, breakingNews: () => requests,
        videoHome: () => NEVER, channels: () => NEVER,
        latestMagazines: () => NEVER, news: () => NEVER, products: () => NEVER
      } }]
    });
    spyOn(HTMLMediaElement.prototype, 'play').and.returnValue(Promise.resolve());
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    const slides = [1, 2].map(id => ({ id, title: `Banner ${id}`, imageUrl: '',
      linkUrl: `/news/${id}` } as Banner));
    return { fixture, banners, requests, slides };
  }

  it('makes only the visible banner interactive and labels navigation', () => {
    const { fixture, banners, slides } = setup();
    banners.next(slides); fixture.detectChanges();
    const links = fixture.nativeElement.querySelectorAll('.banner-slide') as NodeListOf<HTMLElement>;
    expect(links[0].hasAttribute('inert')).toBeFalse();
    expect(links[1].hasAttribute('inert')).toBeTrue();
    const buttons = fixture.nativeElement.querySelectorAll('.banner-dots button') as NodeListOf<HTMLButtonElement>;
    expect(buttons[1].getAttribute('aria-label')).toBe('切換至橫幅 2');
    buttons[1].click(); fixture.detectChanges();
    expect(links[0].hasAttribute('inert')).toBeTrue();
    expect(links[1].hasAttribute('inert')).toBeFalse();
    expect(buttons[1].getAttribute('aria-current')).toBe('true');
    fixture.destroy();
  });

  it('replaces the rotation timer and cancels pending requests on destruction', fakeAsync(() => {
    const { fixture, banners, requests, slides } = setup();
    banners.next(slides);
    tick(2000);
    banners.next(slides);
    tick(3000); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.banner-slide').classList.contains('active')).toBeTrue();
    tick(2000); fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.banner-slide')[1].classList.contains('active')).toBeTrue();
    fixture.destroy();
    expect(banners.observed).toBeFalse();
    expect(requests.observed).toBeFalse();
    tick(5000);
  }));
});
