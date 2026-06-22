import HomePage from "@/pages/HomePage.vue"
import MovicePage from "@/pages/MovicePage.vue"
import NotFound from "@/pages/NotFound.vue"

export const routes = [
    {
        path: '/',
        name: 'Welcome',
        component: HomePage
    },
    {
        path: '/movie',
        name: 'Movie',
        component: MovicePage
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'Not Fount',
        component: NotFound
    }
]