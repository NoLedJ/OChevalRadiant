import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Partenaires } from './partenaires';

describe('Partenaires', () => {
  let component: Partenaires;
  let fixture: ComponentFixture<Partenaires>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Partenaires],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Partenaires);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('places NoLedJ after Niofar and before the final call to action', () => {
    const page: HTMLElement = fixture.nativeElement;
    const sections = Array.from(page.querySelectorAll('h2'));
    expect(sections.map((heading) => heading.textContent?.trim())).toEqual([
      'Association Niofar',
      'NoLedJ Développement',
      'Travailler ensemble'
    ]);
    const partner = sections[1].closest('section')!;
    const link = partner.querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://noledj.fr/');
    expect(link?.textContent?.trim()).toBe('Découvrir NoLedJ Développement');
    expect(partner.querySelector('img')?.getAttribute('src')).toBe(
      '/images/partenaires/noledj-symbole-bleu.svg'
    );
    expect(page.querySelectorAll('.photos-container img').length).toBe(6);
    expect(partner.querySelector('.photos-container')).toBeNull();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
