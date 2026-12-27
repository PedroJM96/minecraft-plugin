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
			description: 'Official documentation for SuperLobbyDeluxe, SuperCredits, and CoreLibBukkit.',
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
						{ label: 'Configuration (config.yml)', translations: { es: 'Configuración (config.yml)' }, slug: 'superlobbydeluxe/configuracion' },
						{ label: 'GUI Menus (menus.yml)', translations: { es: 'Menús GUI (menus.yml)' }, slug: 'superlobbydeluxe/menus' },
						{ label: 'Announcer (announcer.yml)', translations: { es: 'Anuncios (announcer.yml)' }, slug: 'superlobbydeluxe/announcer' },
						{ label: 'Scoreboard (board.yml)', translations: { es: 'Scoreboard (board.yml)' }, slug: 'superlobbydeluxe/board' },
						{ label: 'Chat (chat.yml)', translations: { es: 'Chat (chat.yml)' }, slug: 'superlobbydeluxe/chat' },
						{ label: 'Custom Events (customevents.yml)', translations: { es: 'Eventos personalizados (customevents.yml)' }, slug: 'superlobbydeluxe/customevents' },
						{ label: 'First Join (firstjoin.yml)', translations: { es: 'Primer ingreso (firstjoin.yml)' }, slug: 'superlobbydeluxe/firstjoin' },
						{ label: 'Info Commands (infocommands.yml)', translations: { es: 'Comandos informativos (infocommands.yml)' }, slug: 'superlobbydeluxe/infocommands' },
						{ label: 'Lobby Items (items.yml)', translations: { es: 'Ítems de lobby (items.yml)' }, slug: 'superlobbydeluxe/items' },
						{ label: 'Commands & Permissions', translations: { es: 'Comandos y Permisos' }, slug: 'superlobbydeluxe/comandos-permisos' },
					],
				},
				{
					label: 'SuperCredits',
					translations: { es: 'SuperCredits' },
					items: [
						{ label: 'Overview', translations: { es: 'Introducción' }, slug: 'supercredits' },
						{ label: 'Configuration (config.yml)', translations: { es: 'Configuración (config.yml)' }, slug: 'supercredits/configuration' },
						{ label: 'Commands & Permissions', translations: { es: 'Comandos y Permisos' }, slug: 'supercredits/commands' },
						{ label: 'Placeholders', translations: { es: 'Placeholders' }, slug: 'supercredits/placeholders' },
						{ label: 'Shops & MysteryBoxes', translations: { es: 'Tiendas y MysteryBoxes' }, slug: 'supercredits/shops-and-mysterybox' },
					],
				},
				{
					label: 'CoreLibBukkit',
					translations: { es: 'CoreLibBukkit' },
					items: [
						{ label: 'Overview', translations: { es: 'Introducción' }, slug: 'corelibbukkit' },
						{ label: 'Installation & Maven', translations: { es: 'Instalación y Maven' }, slug: 'corelibbukkit/installation' },
						{ label: 'Database & Safe SQL', translations: { es: 'Base de Datos y SQL Seguro' }, slug: 'corelibbukkit/sql' },
						{ label: 'Multi-Version Compatibility', translations: { es: 'Compatibilidad Multi-Versión' }, slug: 'corelibbukkit/compatibility' },
						{ label: 'Utilities, Cache & Bridges', translations: { es: 'Utilidades, Caché y Bridges' }, slug: 'corelibbukkit/utilities-and-bridges' },
						{ label: 'Tab-Complete', translations: { es: 'Tab-Complete' }, slug: 'corelibbukkit/tab-complete' },
						{ label: 'Scoreboard (CoreBoard)', translations: { es: 'Scoreboard (CoreBoard)' }, slug: 'corelibbukkit/scoreboard' },
					],
				},
			],
		}),
	],
});
