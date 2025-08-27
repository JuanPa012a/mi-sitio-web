import { Component, effect, signal } from '@angular/core';
import { Cv } from '../../model/cv.model/cv.model-module';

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


  constructor(){
    effect(()=>{
      this.loadCv();
    })
  }

  private loadCv():void{
    this.loading.set(true);
    const resume:Cv = {
      name : 'Juan Pablo Morales Artunduaga',
      imageUrl : '/images/yotas.jpg',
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

    }
    this.cv.set(resume);
    this.loading.set(false);
  }
}
