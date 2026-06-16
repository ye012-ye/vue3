import { defineStore } from "pinia";


export const useCountStore = defineStore('count',{

    //处理数据
    actions: {
        increment(n: number) {
            this.sum += n
        }
    },
    //放数据
    state(){
        return {
            sum:6
        }
    },
    getters:{
        //什么是getters？
        // 它是一个计算属性，类似于vue中的computed。
        // 它的作用是对state中的数据进行加工处理，返回一个新的数据。
        // 它的使用方法是：在组件中通过useCountStore()获取到store实例，
        // 然后通过store.sum来获取state中的数据，通过store.increment(n)来调用actions中的方法，
        // 通过store.doubleSum来获取getters中的数据。
    }
})