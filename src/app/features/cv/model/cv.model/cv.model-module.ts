export interface Cv{
  name: string;
  imageUrl: string;
  profesion: string;
  phone: string;
  email: string;
  location: string;
  likendln: string;
  aboutMe : string;
  experience: Experience[];
  skills : string[];
   
}

export interface Experience{
  title: string;
  description : string;
}