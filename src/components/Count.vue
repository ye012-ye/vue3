<template>
    <div class="count">
        <h2>sum:{{ countStore.sum }}</h2>
        <select v-model.number="n">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
        </select>
        <button @click="add">加</button>
        <button @click="miuns">减</button>
    </div>
</template>

<script lang="ts" setup name="Count">
import { useCountStore } from '@/store/count';
import { ref } from 'vue';

// let sum = ref(1)
//使用pinia
const countStore = useCountStore()

//当countStore里面的数据发生改变
countStore.$subscribe((mutation, state) => {
    //mutation是一个对象，包含了mutation的类型和payload
    //state是当前的store对象
    console.log(mutation, state);
})

let n = ref(1)
function add(){
    // countStore.sum += n.value
    countStore.increment(n.value)
}
function miuns(){
    countStore.sum -= n.value
}
</script>

<style scoped>
    .count {
        /* 背景颜色 */
        background-color: skyblue; 
        /* 宽高 */
        padding: 20px;
        /* 边框圆角 */
        border-radius: 10px;
        /* 阴影 */
        box-shadow: 0 0 10px;
    }
    select,button {
        /* 间隔 */
        margin: 0 5px;
        /* 高度 */
        height: 30px;
    }
</style>