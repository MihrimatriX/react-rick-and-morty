import type { ComponentType } from "react";
import type { RouteObject } from "react-router";
import NotFound from "./components/NotFound";
import RootLayout from "./layouts/RootLayout";
import LegacyCharacterRedirect from "./pages/LegacyCharacterRedirect";
import RouteErrorPage from "./pages/RouteErrorPage";

function page(load: () => Promise<{ default: ComponentType }>): RouteObject["lazy"] {
	return async () => ({ Component: (await load()).default });
}

export const routes: RouteObject[] = [
	{
		element: <RootLayout />,
		errorElement: <RouteErrorPage />,
		hydrateFallbackElement: <div className="min-h-dvh" />,
		children: [
			{ index: true, lazy: page(() => import("./pages/CharactersPage")) },
			{ path: "character/:id", lazy: page(() => import("./pages/CharacterPage")) },
			{ path: "char/:id", element: <LegacyCharacterRedirect /> },
			{ path: "episodes", lazy: page(() => import("./pages/EpisodesPage")) },
			{ path: "episodes/:id", lazy: page(() => import("./pages/EpisodePage")) },
			{ path: "locations", lazy: page(() => import("./pages/LocationsPage")) },
			{ path: "locations/:id", lazy: page(() => import("./pages/LocationPage")) },
			{ path: "favorites", lazy: page(() => import("./pages/FavoritesPage")) },
			{ path: "*", element: <NotFound /> },
		],
	},
];
