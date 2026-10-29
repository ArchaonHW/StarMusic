import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { Watch } from './watch';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';
import { Video } from '../../models';
import { environment } from '../../../environments/environment';

describe('Watch route requests', () => {
  const originalMode = environment.staticData;
  afterEach(() => { environment.staticData = originalMode; });

  function setup() {
    environment.staticData = true;
    const videos: Subject<Video>[] = [];
    const related: Subject<Video[]>[] = [];
    const api = {
      video: jasmine.createSpy('video').and.callFake(() => {
        const request = new Subject<Video>(); videos.push(request); return request;
      }),
      videos: jasmine.createSpy('videos').and.callFake(() => {
        const request = new Subject<Video[]>(); related.push(request); return request;
      })
    };
    TestBed.configureTestingModule({
      imports: [Watch],
      providers: [provideRouter([]), { provide: ApiService, useValue: api },
        { provide: AuthService, useValue: { member: signal(null) } }]
    });
    return { fixture: TestBed.createComponent(Watch), api, videos, related };
  }
  function video(id: number): Video {
    return { id, title: `影片 ${id}`, category: '音樂', cover: '', description: '',
      duration: '01:00', views: 1, tags: [], hot: false, videoUrl: null,
      vip: false, featured: false, updateNote: null };
  }

  it('cancels old video and recommendation requests on navigation and destruction', () => {
    const { fixture, videos, related } = setup();
    fixture.componentRef.setInput('id', '1'); fixture.detectChanges();
    videos[0].next(video(1)); fixture.detectChanges();
    fixture.componentRef.setInput('id', '2'); fixture.detectChanges();
    expect(videos[0].observed).toBeFalse();
    expect(related[0].observed).toBeFalse();
    expect(fixture.nativeElement.querySelector('h1')).toBeNull();
    videos[0].next(video(1));
    videos[1].next(video(2)); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('影片 2');
    fixture.destroy();
    expect(videos[1].observed).toBeFalse();
    expect(related[1].observed).toBeFalse();
  });

  it('keeps the current video when recommendations fail', () => {
    const { fixture, videos, related } = setup();
    fixture.componentRef.setInput('id', '1'); fixture.detectChanges();
    videos[0].next(video(1));
    related[0].error(new Error('offline')); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('影片 1');
  });

  it('rejects invalid IDs and recovers after a failed video request', () => {
    const { fixture, api, videos } = setup();
    fixture.componentRef.setInput('id', 'bad'); fixture.detectChanges();
    expect(api.video).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain('找不到這部影片');
    fixture.componentRef.setInput('id', '1'); fixture.detectChanges();
    videos[0].error(new Error('not found')); fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('找不到這部影片');
    fixture.componentRef.setInput('id', '2'); fixture.detectChanges();
    videos[1].next(video(2)); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('影片 2');
  });
});
