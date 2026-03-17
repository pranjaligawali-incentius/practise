import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Counter from '../views/Counter.vue'
import StudentForm from '../views/StudentForm.vue'
import Todo from '../views/Todo.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
   
    {
      path:'/counter',
      name:'counter',
      component:Counter,
    },
    {
      path:'/studentform',
      name:'studentform',
      component:StudentForm,
    },
    {
      path:'/todo',
      name:'todo',
      component:Todo,
    },
  ],

})

export default router
