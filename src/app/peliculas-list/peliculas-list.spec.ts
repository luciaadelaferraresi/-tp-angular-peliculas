import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeliculasList } from './peliculas-list';

describe('PeliculasList', () => {
  let component: PeliculasList;
  let fixture: ComponentFixture<PeliculasList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PeliculasList],
    }).compileComponents();

    fixture = TestBed.createComponent(PeliculasList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
