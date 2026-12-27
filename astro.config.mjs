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
			description: 'Documentación oficial de SuperLobbyDeluxe y CoreLibBukkit.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Español', lang: 'es' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/pedrojm96/minecraft-plugin' },
			],
			sidebar: [
				{
					label: 'SuperLobbyDeluxe',
					items: [
						{ label: 'Introducción', slug: 'superlobbydeluxe/introduccion' },
						{ label: 'Instalación', slug: 'superlobbydeluxe/instalacion' },
						{ label: 'Compatibilidad', slug: 'superlobbydeluxe/compatibilidad' },
						{ label: 'Configuración', slug: 'superlobbydeluxe/configuracion' },
						{ label: 'Comandos y Permisos', slug: 'superlobbydeluxe/comandos-permisos' },
					],
				},
				{
					label: 'CoreLibBukkit',
					items: [
						{ label: 'Inicio rápido', slug: 'corelibbukkit/inicio-rapido' },
						{ label: 'Utilidades de compatibilidad', slug: 'corelibbukkit/compatibilidad' },
						{ label: 'Tab-Complete', slug: 'corelibbukkit/tab-complete' },
						{ label: 'Scoreboard (CoreBoard)', slug: 'corelibbukkit/scoreboard' },
						{ label: 'Vault (CoreVault)', slug: 'corelibbukkit/vault' },
					],
				},
			],
		}),
	],
});
