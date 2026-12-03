// Fotos de portada del sitio. Cada 30 s pasa a la siguiente del grupo visible (día o noche).
// Encuadre vertical: 0% muestra la parte de arriba de la foto y 100% la de abajo.
// `pos` es para la foto a pantalla completa y `posClasico` para el diseño anterior (tecla "r").
export interface Foto {
	src: string;
	pos: number;
	posClasico?: number;
}

export interface FotosHero {
	dia: Foto[];
	noche: Foto[];
}

// Home: de día empieza con el atardecer con la barda y pasa al cerro de la Silla; de noche la ciudad iluminada desde el cerro
export const fotosHome: FotosHero = {
	dia: [
		{ src: "/hero.jpg", pos: 60, posClasico: 100 },
		{ src: "/hero-posts.jpg", pos: 93, posClasico: 50 },
	],
	noche: [{ src: "/hero-noche-ciudad.jpg", pos: 60, posClasico: 60 }],
};

// Posts y About: de día el atardecer con la barda; de noche la calle nublada
export const fotosPosts: FotosHero = {
	dia: [{ src: "/hero.jpg", pos: 60 }],
	noche: [{ src: "/hero-dark.jpg", pos: 86 }],
};
