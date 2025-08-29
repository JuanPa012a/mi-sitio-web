import { Component, effect, signal } from '@angular/core';
import { Cv } from '../../model/cv.model/cv.model-module';
import { CvService } from '../../service/cv.service';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  loading = signal<boolean>(false);
  error = signal<string | undefined>(undefined);
  cv = signal<Cv | undefined>(undefined);


  constructor(private service: CvService){
    effect(()=>{
      this.loadCv();
    })
    
  }

  private loadCv():void{
    this.loading.set(true);
    const resume = this.service.getProfile();
    this.cv.set(resume);
    this.loading.set(false);
    
  }
}
