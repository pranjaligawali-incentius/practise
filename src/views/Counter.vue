<template>
    <h1>This is counter App</h1>
    <h2 >Increase the value Of counter <button  @click="increase()">Increase</button></h2>
    
    <h2>Decrease the value Of counter <button @click="decrease()">Decrease</button></h2>
    <br><br>
    {{ count }}
</template>
<script>
export default{
    data()
    {
        return{
            count:0,

        }
    },
    methods:{
        increase(){
            this.count++;
        },
        decrease(){
            this.count--;
        }

    }
}
</script>