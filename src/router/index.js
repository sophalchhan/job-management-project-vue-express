import { createRouter,createWebHistory } from "vue-router";

import Dashboardlaout from "@/view/Dashboard/Dashboardlaout.vue";
import Homepage from "@/view/Dashboard/page/Homepage.vue";
import job from "@/view/Dashboard/page/job.vue";
import categary from "@/view/Dashboard/page/categary.vue";
import company from "@/view/Dashboard/page/company.vue";
import location from "@/view/Dashboard/page/location.vue";

const routes=[
    {
        path:'/dashboard',
        component:Dashboardlaout,
        children:[
            {path:'',component:Homepage},
            {path:'/job',component:job},
            {path:'/categary',component:categary},
            {path:'/location',component:location},
            {path:'/company',component:company},
        ]
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;