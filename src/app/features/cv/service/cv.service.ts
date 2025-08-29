import { effect, Injectable, signal } from '@angular/core';
import { Cv } from '../model/cv.model/cv.model-module';

@Injectable({
  providedIn: 'root'
})
export class CvService {
   
  profile = signal<Cv | undefined>(undefined);

  constructor(){
    effect(()=>{
    
    if(!this.profile()){
        this.profile.set(this.loadProfile());
    }
  })
  }

  private loadProfile(){
    return ({
      name : 'Juan Pablo Morales Artunduaga',
      imageUrl : '/images/yotas.png',
      profesion : 'Java Full Stack Senior',
      email : 'jpamora147@gmail.com',
      likendln : 'https://www.linkedin.com/in/juan-pa-morales/',
      location : 'Colombia',
      phone : '+57 3138176076',
      skills: [
        'Java','Spring Boot', 'Angular', 'TypeScript', 'SQL', 'Docker', 'AWS'
      ],
      experience:[{
        title : 'Sistema de Gestión Empresarial',
        description: 'Desarrollé un sistema integral para la gestión de procesos empresariales, integrando frontend y backend con tecnologías modernas.'
      },
      {
        title: 'Plataforma de E-commerce',
        description: 'Implementé una plataforma de ventas en línea con pasarela de pagos y panel de administración personalizado.'
      },
      {
        title:'API de Integración Financiera',
        description:'Diseñé y desarrollé una API robusta para la integración de servicios financieros con alta seguridad y rendimiento.'
      }
    ]
      ,
      aboutMe: 'Soy un desarrollador Full Stack Senior apasionado por la tecnología y la creación de soluciones innovadoras. Tengo experiencia en proyectos de alto impacto y disfruto trabajar en equipos multidisciplinarios.'

    })
  }
  getProfile():Cv{
    return this.profile()!;
  }

  updateProfile(profile:Cv){
    this.profile.set(profile);
  }
  
}
