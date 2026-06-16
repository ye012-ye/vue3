import { defineStore } from "pinia";


export const useTalkStore = defineStore('talk',{
    state(){
        return {
            talkList:[{
                id:'',tag:'222',name:'333',content:'444'
            }]
        }
    }
})