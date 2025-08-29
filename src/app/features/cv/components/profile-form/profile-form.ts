import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { Cv, Experience } from '../../model/cv.model/cv.model-module';
import { CvService } from '../../service/cv.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-profile-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.css'
})
export class ProfileForm {

  isEditing = signal<boolean>(false);
  loading = signal<boolean>(false);
  error = signal<string | undefined>(undefined);

  profileForm = new FormGroup({
    name: new FormControl<string>('',Validators.required),
    imageUrl:new FormControl<string>('',Validators.required),
    profesion: new FormControl<string>('',Validators.required),
    phone: new FormControl<string>('',Validators.required),
    email: new FormControl<string>('',Validators.required),
    location: new FormControl<string>('',Validators.required),
    likendln: new FormControl<string>('',Validators.required),
    aboutMe:new FormControl<string>('',Validators.required),
    experience:new FormArray<FormGroup> ([]) as FormArray,
    skills:new FormArray<FormControl<string>>([])

  });
  // Input auxiliar para capturar texto de habilidades separado por comas
  skillInput = new FormControl<string>('');
  profile = signal<Cv | undefined>(undefined);
   
  imagePreviewUrl = signal<string | undefined>(undefined);

  constructor(private service:CvService, private router: Router){
    effect(()=>{
      const cv = this.service.getProfile();
      if (!cv) { return; }
      // Patch scalar fields
      this.profileForm.patchValue({
        name: cv.name,
        imageUrl: cv.imageUrl,
        profesion: cv.profesion,
        phone: cv.phone,
        email: cv.email,
        location: cv.location,
        likendln: cv.likendln,
        aboutMe: cv.aboutMe
      });
      // Populate arrays
      this.experienceArray.clear();
      cv.experience.forEach(e => this.experienceArray.push(this.newExperienceGroup(e)));
      this.skillsArray.clear();
      cv.skills.forEach(s => this.skillsArray.push(new FormControl<string>(s, { nonNullable: true })));
    })
  }

  onUpdate(){
    const updatedCv: Cv = {
      ...(this.profileForm.value as Omit<Cv, 'skills'>),
      skills: (this.profileForm.get('skills') as FormArray).value as string[]
    } as Cv;
    this.service.updateProfile(updatedCv);
    this.goBack()
  }
  goBack(){
    this.router.navigate(['/cv']);
  }

  // Función para crear un nuevo grupo de experiencia (para el FormArray)
  newExperienceGroup(value?: Partial<Experience>) {
    return new FormGroup({
      title: new FormControl<string>(value?.title ?? '', Validators.required),
      description: new FormControl<string>(value?.description ?? '', Validators.required)
    });
  }

  // Método para eliminar una experiencia del FormArray
  get experienceArray(): FormArray<FormGroup> {
    return this.profileForm.get('experience') as FormArray<FormGroup>;
  }

  get skillsArray(): FormArray<FormControl<string>> {
    return this.profileForm.get('skills') as FormArray<FormControl<string>>;
  }

  onSkillKeydown(event: KeyboardEvent) {
    if (event.key === ',' || event.key === 'Enter') {
      event.preventDefault();
      this.addSkillsFromInput();
    }
  }

  addSkillsFromInput() {
    const raw = this.skillInput.value ?? '';
    if (!raw.trim()) {
      return;
    }
    raw.split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0)
      .forEach(token => this.skillsArray.push(new FormControl<string>(token, { nonNullable: true })));
    this.skillInput.setValue('');
  }

  removeSkill(index: number) {
    this.skillsArray.removeAt(index);
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
 
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreviewUrl.set(reader.result as string);
    };
    reader.readAsDataURL(file);
    // Set imageUrl to the future public path
    this.profileForm.get('imageUrl')?.setValue(`/images/${file.name}`);
  }

  clearSelectedImage() {
    
    this.imagePreviewUrl.set(undefined);
    this.profileForm.get('imageUrl')?.setValue('');
  }

}
