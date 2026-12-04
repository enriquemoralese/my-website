// Fotos de portada del sitio. Cada 30 s pasa a la siguiente del grupo visible (día o noche).
// Encuadre vertical: 0% muestra la parte de arriba de la foto y 100% la de abajo.
// `pos` es para la foto a pantalla completa y `posClasico` para el diseño anterior (tecla "r").
// Las fotos viven en src/assets/hero: Astro las reduce y las pasa a WebP en tres anchos, y salen en /_astro/
// con un nombre que cambia con cada versión, así que el navegador y CloudFront las guardan un año.
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import hero from "@/assets/hero/hero.jpg";
import heroDark from "@/assets/hero/hero-dark.jpg";
import heroNocheCiudad from "@/assets/hero/hero-noche-ciudad.jpg";
import heroPosts from "@/assets/hero/hero-posts.jpg";

export interface Foto {
	src: ImageMetadata;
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
		{ src: hero, pos: 60, posClasico: 100 },
		{ src: heroPosts, pos: 93, posClasico: 50 },
	],
	noche: [{ src: heroNocheCiudad, pos: 60, posClasico: 60 }],
};

// Posts y About: de día el atardecer con la barda; de noche la calle nublada
export const fotosPosts: FotosHero = {
	dia: [{ src: hero, pos: 60 }],
	noche: [{ src: heroDark, pos: 86 }],
};

/** Versiones reducidas de una foto de portada: `src` de respaldo y `srcset` con tres anchos. */
export async function versionesFoto(foto: Foto) {
	const img = await getImage({ src: foto.src, widths: [960, 1600, 2400], format: "webp", quality: 75 });
	return { src: img.src, srcset: img.srcSet.attribute };
}

export const TAMANOS_HERO = "100vw";
