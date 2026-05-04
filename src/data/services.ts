import type { Component } from 'vue'
import {
	Sparkles,
	Dumbbell,
	Utensils,
	Waves,
	Wine,
	ConciergeBell,
	Bed,
	CalendarHeart,
} from 'lucide-vue-next'
import spaImage from '@/assets/photo/services/spa.webp'
import gymImage from '@/assets/photo/services/gym.webp'
import restaurantImage from '@/assets/photo/services/restaurant.webp'
import piscineImage from '@/assets/photo/services/piscine.webp'

export interface ServiceHighlight {
	icon: Component
	title: string
	subtitle: string
	description: string
	hours: string
	image: string
}

export interface ServiceAmenity {
	icon: Component
	title: string
	description: string
}

export const serviceHighlights: ServiceHighlight[] = [
	{
		icon: Sparkles,
		title: 'Spa & Bien-être',
		subtitle: 'Une parenthèse de sérénité',
		description:
			"Plongez dans un univers dédié à la détente. Notre spa propose des soins du visage et du corps signés par des marques d'excellence, un hammam, un sauna et un bassin sensoriel.",
		hours: 'Tous les jours, 9h – 21h',
		image: spaImage,
	},
	{
		icon: Dumbbell,
		title: 'Salle de sport',
		subtitle: 'Espace fitness premium',
		description:
			'Un espace fitness lumineux, équipé Technogym, ouvert en accès libre 24h/24 pour les résidents. Coachs personnels disponibles sur réservation.',
		hours: 'Accès résidents 24h/24',
		image: gymImage,
	},
	{
		icon: Utensils,
		title: 'Restaurant gastronomique',
		subtitle: 'Une cuisine de saison',
		description:
			'Notre chef compose une carte vivante autour des produits du marché et des herbes du jardin. Menu dégustation et carte à la française dans une salle baignée de lumière.',
		hours: 'Déjeuner 12h – 14h · Dîner 19h – 22h',
		image: restaurantImage,
	},
	{
		icon: Waves,
		title: 'Piscine intérieure',
		subtitle: 'Bassin chauffé toute l’année',
		description:
			'Un bassin de 18 mètres chauffé à 29°C, entouré de transats, ouvert sur le patio. Serviettes et peignoirs fournis à l’entrée.',
		hours: 'Tous les jours, 7h – 22h',
		image: piscineImage,
	},
]

export const serviceAmenities: ServiceAmenity[] = [
	{
		icon: Wine,
		title: 'Bar & Lounge',
		description:
			'Cocktails d’auteur, sélection de vins du Sud-Ouest et planches du terroir, dans un salon feutré ouvert jusqu’à minuit.',
	},
	{
		icon: ConciergeBell,
		title: 'Conciergerie',
		description:
			'Une équipe à votre écoute pour réservations de spectacles, transferts privés, excursions et recommandations sur mesure.',
	},
	{
		icon: Bed,
		title: 'Room service',
		description:
			'Une carte courte servie en chambre 24h/24, du petit-déjeuner continental au dîner léger.',
	},
	{
		icon: CalendarHeart,
		title: 'Événements privés',
		description:
			"Mariages, séminaires, dîners privatifs : nos salons et notre jardin se prêtent à toutes les célébrations, jusqu'à 120 convives.",
	},
]
