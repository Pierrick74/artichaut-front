<script lang="ts">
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
import interieurHotel from '@/assets/photo/interieur_hotel.jpeg'
import spaImage from '@/assets/photo/services/spa.jpeg'
import gymImage from '@/assets/photo/services/gym.jpeg'
import restaurantImage from '@/assets/photo/services/restaurant.jpeg'
import piscineImage from '@/assets/photo/services/piscine.jpeg'
import { Button } from '@/components/ui/button'

interface Service {
	icon: unknown
	title: string
	subtitle: string
	description: string
	hours?: string
	image?: string
}

export default {
	name: 'ServicesView',
	components: { Button },
	data() {
		return {
			interieurHotel,
			highlights: [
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
			] as Service[],
			amenities: [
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
			] as Service[],
		}
	},
	methods: {
		goToBooking() {
			this.$router.push('/booking/selection-date')
		},
	},
}
</script>

<template>
	<div class="-mx-6 -my-6 flex w-screen max-w-none flex-col">
		<!-- Hero -->
		<section class="relative flex h-[60vh] min-h-96 w-full items-end overflow-hidden">
			<img
				:src="interieurHotel"
				alt="Intérieur de l'Hôtel Artichaut"
				class="absolute inset-0 h-full w-full object-cover"
			/>
			<div
				class="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_75%,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.55)_50%,rgba(0,0,0,0.2)_100%)]"
			></div>
			<div
				class="relative z-10 flex w-full flex-col items-center gap-4 px-6 pb-20 text-center text-white"
			>
				<span
					class="text-[0.75rem] tracking-[0.35em] uppercase [text-shadow:0_2px_8px_rgba(0,0,0,0.95)]"
				>
					Nos Services
				</span>
				<h1
					class="font-serif text-5xl leading-tight font-light [text-shadow:0_4px_24px_rgba(0,0,0,0.9)] md:text-7xl"
				>
					L’art de recevoir
				</h1>
				<p
					class="max-w-xl font-serif text-lg italic [text-shadow:0_2px_12px_rgba(0,0,0,0.95)] md:text-xl"
				>
					Une attention discrète, des espaces dédiés au plaisir et au repos.
				</p>
			</div>
		</section>

		<!-- Intro -->
		<section class="flex w-full items-center justify-center px-6 py-24 md:py-32">
			<div class="flex max-w-3xl flex-col items-center gap-8 text-center">
				<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
					Hôtel Artichaut
				</span>
				<p
					class="font-serif text-2xl leading-normal font-light text-neutral-800 italic md:text-3xl"
				>
					Au-delà des chambres, l’Artichaut cultive un art de vivre — du premier café à l’aube
					jusqu’au dernier verre au lounge, chaque service prolonge la même intention : prendre soin
					de vous.
				</p>
				<div class="bg-brand-primary/40 h-px w-16"></div>
			</div>
		</section>

		<!-- Highlights : alternating layout -->
		<section class="w-full px-6 pb-24">
			<div class="mx-auto flex max-w-6xl flex-col gap-24 md:gap-32">
				<div
					v-for="(service, i) in highlights"
					:key="service.title"
					class="flex flex-col items-center gap-10 md:gap-20"
					:class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
				>
					<div class="flex flex-1 flex-col items-start justify-center gap-5 md:max-w-md">
						<component :is="service.icon" class="text-brand-primary h-9 w-9" :stroke-width="1.2" />
						<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
							{{ service.subtitle }}
						</span>
						<h2 class="font-serif text-3xl font-light text-neutral-900 md:text-4xl">
							{{ service.title }}
						</h2>
						<p class="text-base leading-relaxed text-neutral-600">
							{{ service.description }}
						</p>
						<p v-if="service.hours" class="text-sm tracking-wide text-neutral-500 italic">
							{{ service.hours }}
						</p>
					</div>
					<div
						class="flex flex-1 items-center justify-center"
						:class="i % 2 === 0 ? 'md:justify-end' : 'md:justify-start'"
					>
						<img
							v-if="service.image"
							:src="service.image"
							:alt="service.title"
							class="aspect-4/5 w-full max-w-sm object-cover md:max-w-md"
						/>
					</div>
				</div>
			</div>
		</section>

		<!-- Amenities grid -->
		<section class="min-h-[80vh] w-full bg-white px-6 py-24 md:py-32">
			<div class="mx-auto mt-6 flex max-w-6xl flex-col items-center gap-16">
				<div class="flex flex-col items-center gap-4 text-center">
					<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase"> Et aussi </span>
					<h2 class="font-serif text-4xl font-light text-neutral-900 md:text-5xl">
						Toutes les attentions du quotidien
					</h2>
				</div>
				<div class="grid w-full grid-cols-1 gap-px bg-neutral-200 md:grid-cols-2 lg:grid-cols-4">
					<div
						v-for="amenity in amenities"
						:key="amenity.title"
						class="flex flex-col items-center gap-4 bg-white px-6 py-10 text-center"
					>
						<component :is="amenity.icon" class="text-brand-primary h-7 w-7" :stroke-width="1.2" />
						<h3 class="font-serif text-xl font-normal text-neutral-900">{{ amenity.title }}</h3>
						<p class="text-sm leading-relaxed text-neutral-500">{{ amenity.description }}</p>
					</div>
				</div>
			</div>
		</section>

		<!-- CTA -->
		<section class="bg-brand-fond w-full px-6 py-24 md:py-32">
			<div class="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
				<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
					Réserver votre séjour
				</span>
				<h2 class="font-serif text-3xl font-light text-neutral-900 md:text-4xl">
					Profitez de tous nos services lors de votre prochain séjour
				</h2>
				<Button
					class="bg-brand-primary hover:bg-brand-hover rounded-md px-8 py-3 text-sm font-medium tracking-[0.2em] text-white uppercase"
					@click="goToBooking"
				>
					Réserver
				</Button>
			</div>
		</section>
	</div>
</template>
