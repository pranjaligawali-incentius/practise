<template>
    <h1>Welcome to the TODO</h1>
    <input v-model="newTask" placeholder="Enter your task">
    <button @click="addTask">Add Task</button>
    <button @click="deleteTask">Delete Task</button>
    <li v-for="task in tasks">
        {{ task }}
    </li>
</template>
<script>
export default{
    data(){
        return{
             tasks:[],
             newTask:""
        }
    },
    
    methods:{
        addTask(){
            if(newTask!=""){
                this.task.push(this.newTask)
                this.newTask=''
            }
          
        }
    }

}
</script>