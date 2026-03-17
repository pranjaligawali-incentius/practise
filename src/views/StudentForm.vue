<template>
    <h1>Welcome to the Student form</h1>
    <form>
        <input v-model="student.name" placeholder="Enter your name">
       
        <input v-model="student.age" placeholder="Enter your age">
        <br>
        <div>Select class:{{ student.class }}</div>
        <select v-model="student.class">
            <option value="MCA">MCA</option>
            <option value="MBA">MBA</option>
            <option value="BTech">BTech</option>
        </select>
     <div>Select Gender:{{ student.gender }}</div>
     <lable>Male</lable>
     <input type="radio" value="Male" v-model="student.gender">
     <lable>Female</lable>
    <input type="radio" value="Female" v-model="student.gender">

    <lable>Internship:{{ student.internship }}</lable>
    <input type="checkbox"
     v-model="student.internship"
     true-value="Yes"
     false-value="No">
     <button  @click.prevent="submit">Submit</button>
     <button @click="editItem()">Save</button>
      </form>


       
        <table> 
            <table>
    <thead>
      <tr>
        <th v-for="header in headers" :key="header">{{ header }}</th>
      </tr>
    </thead>
    <tbody>
    
      <tr v-for="(info, index) in FormData" :key="index">
        
        <td>{{ info.name }}</td>
        <td>{{info.age}}</td>
        <td>{{ info.class }}</td>
        <td>{{ info.gender }}</td>
        <td>{{ info.internship }}</td>
       <button @click="edit(index)">Edit</button>
      
      
       
      </tr>
    </tbody>
  </table>
        </table>
</template>
<script>
export default{
    data(){
        return{
            headers:['Name','Age','Class','Gender','Internship'],
            student:{
               name:"",
               age:"",
               class:"",
               gender:"",
               internship:"no"
          },
          FormData:[],
          currentidx:null,
          studtemp:"",
          count:0
        }
    },
    
    methods:{
        submit(){
          
              if(this.student!=""){
                 this.FormData.push(this.student) 
                
                 this.student=""
                 
                 //console.log(this.FormData)
                 
              }
            
        },
        edit(index){
        
          
          this.student=this.FormData[index]
          this.currentidx=index
          console.log(this.currentidx)
       

        },
       editStudent(){
        this.studtemp=this.student
        this.FormData[currentidx]=this.studtemp
        this.student=""
        this.studtemp=""
        this.currentidx=null
       }
        

    }
}
</script>