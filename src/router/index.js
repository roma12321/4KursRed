import { createWebHistory, createRouter } from 'vue-router'

const routes = [
    {
        path:'/',
        name:"home",
        component:HomeViews

    },
    {
        path:'/contacts',
        name:"contacts",
        component:ContactsView

    },
    {
        path:'/users',
        name:"users",
        component:UsersView

    },
    {
        path:'/users/:id',
        name:"user",
        component:UserView

    },
    {
        path:"/products",
        name:'products',
        component:ProductsView
    }
]

import { createRouter, createWebHashHistory } from 'vue-router'
const router = createRouter({
 history: createWebHashHistory(import.meta.env.BASE_URL),
 routes,
})

export default router