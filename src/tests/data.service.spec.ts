import { TestBed } from '@angular/core/testing';
import { DataService } from '../app/services/data.service';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';

describe('DataService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DataService,
        provideFirebaseApp(() => initializeApp({ apiKey: 'test', projectId: 'test' } as any)),
        provideFirestore(() => getFirestore())
      ]
    });
  });

  it('should be created', () => {
    const service = TestBed.inject(DataService);
    expect(service).toBeTruthy();
  });
});
