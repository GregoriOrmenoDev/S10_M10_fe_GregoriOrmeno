import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  standalone: false,
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {

  games = [
    { name: 'Elden Ring', genre: 'RPG', description: 'Un vasto mundo abierto lleno de peligros y secretos por descubrir.', price: '199.90', platform: 'PC / PS5' },
    { name: 'FIFA 25', genre: 'Deportes', description: 'La experiencia de fútbol más realista con equipos y ligas actualizadas.', price: '149.90', platform: 'PS5 / Xbox' },
    { name: 'Call of Duty', genre: 'Acción', description: 'Combate intenso en múltiples modos: campaña, multijugador y zombies.', price: '179.90', platform: 'PC / PS5' },
    { name: 'Minecraft', genre: 'Sandbox', description: 'Construye, explora y sobrevive en un mundo infinito de bloques.', price: '89.90', platform: 'PC / Móvil' },
    { name: 'God of War', genre: 'Aventura', description: 'Kratos y Atreus enfrentan a los dioses nórdicos en una épica travesía.', price: '159.90', platform: 'PS5 / PC' },
    { name: 'Fortnite', genre: 'Battle Royale', description: 'Battle royale gratuito con construcción y eventos especiales únicos.', price: 'Gratis', platform: 'PC / PS5 / Xbox' },
  ];

}
