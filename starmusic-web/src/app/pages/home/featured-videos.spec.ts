import { TestBed } from '@angular/core/testing';
import { FeaturedVideos } from './featured-videos';

describe('FeaturedVideos', () => {
  it('defers players until a click and replaces the previous player on selection', () => {
    TestBed.configureTestingModule({ imports: [FeaturedVideos] });
    const fixture = TestBed.createComponent(FeaturedVideos);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelectorAll('iframe').length).toBe(0);
    expect(element.querySelectorAll('button.preview').length).toBe(4);
    element.querySelector<HTMLButtonElement>('button.preview')!.click();
    fixture.detectChanges();
    expect(element.querySelectorAll('iframe').length).toBe(1);
    expect(element.querySelector('iframe')!.getAttribute('src')).toContain('/HdKAgzTSZFw?autoplay=1');
    element.querySelector<HTMLButtonElement>('button.preview')!.click();
    fixture.detectChanges();
    expect(element.querySelectorAll('iframe').length).toBe(1);
    expect(element.querySelector('iframe')!.getAttribute('src')).toContain('/N3jRp3DEy5o?autoplay=1');
    expect(element.querySelectorAll('a').length).toBe(4);
  });
});
