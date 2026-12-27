// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// TODO: reemplaza "tu-usuario" por tu usuario de GitHub (no hay remoto Git configurado aún).
// Nota: no se usan los caracteres < > porque Astro valida `site` como URL.
export default defineConfig({
	site: 'https://pedrojm96.github.io',
	base: '/minecraft-plugin',
	integrations: [
		starlight({
			title: 'Minecraft Plugins Docs',
			description: 'Official documentation for SuperLobbyDeluxe and CoreLibBukkit.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				es: { label: 'Español', lang: 'es' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/pedrojm96/minecraft-plugin' },
			],
			sidebar: [
				{
					label: 'SuperLobbyDeluxe',
					translations: { es: 'SuperLobbyDeluxe' },
					items: [
						{ label: 'Introduction', translations: { es: 'Introducción' }, slug: 'superlobbydeluxe/introduccion' },
						{ label: 'Installation', translations: { es: 'Instalación' }, slug: 'superlobbydeluxe/instalacion' },
						{ label: 'Compatibility', translations: { es: 'Compatibilidad' }, slug: 'superlobbydeluxe/compatibilidad' },
						{ label: 'Configuration', translations: { es: 'Configuración' }, slug: 'superlobbydeluxe/configuracion' },
						{ label: 'GUI Menus (menus.yml)', translations: { es: 'Menús GUI (menus.yml)' }, slug: 'superlobbydeluxe/menus' },
						{ label: 'Commands & Permissions', translations: { es: 'Comandos y Permisos' }, slug: 'superlobbydeluxe/comandos-permisos' },
					],
				},
				{
					label: 'CoreLibBukkit',
					translations: { es: 'CoreLibBukkit' },
					items: [
						{ label: 'Quick Start', translations: { es: 'Inicio rápido' }, slug: 'corelibbukkit/inicio-rapido' },
						{ label: 'Compatibility Utilities', translations: { es: 'Utilidades de compatibilidad' }, slug: 'corelibbukkit/compatibilidad' },
						{ label: 'Tab-Complete', translations: { es: 'Tab-Complete' }, slug: 'corelibbukkit/tab-complete' },
						{ label: 'Scoreboard (CoreBoard)', translations: { es: 'Scoreboard (CoreBoard)' }, slug: 'corelibbukkit/scoreboard' },
						{ label: 'Vault (CoreVault)', translations: { es: 'Vault (CoreVault)' }, slug: 'corelibbukkit/vault' },
					],
				},
			],
		}),
	],
});
