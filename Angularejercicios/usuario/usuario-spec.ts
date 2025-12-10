import { ComponentFixture, TestBed } from '@angular/core/testing';

import { usuario } from './usuario-spec';

describe('usuario', () => {
  let component: usuario;
  let fixture: ComponentFixture<usuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [usuario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(usuario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
