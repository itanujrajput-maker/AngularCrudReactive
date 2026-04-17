import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveCrud } from './reactive-crud';

describe('ReactiveCrud', () => {
  let component: ReactiveCrud;
  let fixture: ComponentFixture<ReactiveCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveCrud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReactiveCrud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
