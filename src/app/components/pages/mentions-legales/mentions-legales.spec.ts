import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MentionsLegales } from './mentions-legales';

describe('MentionsLegales', () => {
  let component: MentionsLegales;
  let fixture: ComponentFixture<MentionsLegales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MentionsLegales]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MentionsLegales);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders the approved technical credit with a direct link', () => {
    const page: HTMLElement = fixture.nativeElement;
    const heading = Array.from(page.querySelectorAll('h2')).find(
      element => element.textContent?.trim() === 'Conception et développement du site internet',
    );
    const paragraph = heading?.nextElementSibling;
    expect(paragraph?.tagName).toBe('P');
    expect(paragraph?.textContent?.trim().replace(/\s+/g, ' ')).toBe(
      'Le site internet a été conçu et développé par NoLedJ Développement, entreprise individuelle basée à Saint-Pierre, à La Réunion.',
    );
    expect(paragraph?.querySelector('a')?.getAttribute('href')).toBe('https://noledj.fr/');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
