<template>
    <div class="loveTalk">
        <button @click="getOneTalk">获取一句话</button>
        <ul>
            <li v-for="t in talkList" :key="t.id" >{{ t.name }} - {{ t.content }} - {{ t.tag }}
            </li>
        </ul>
    </div>
</template>

<script lang="ts" setup name="LoveTalk">
import { reactive } from 'vue';
import axios from 'axios';
import { nanoid } from 'nanoid';
import { useTalkStore } from '@/store/loveTalk';

// let talkList = reactive([{id:nanoid(),tag:'',name:'',content:''}])
//使用pinia
const talkList = useTalkStore().talkList

/* {
  "code": 200,
  "data": {
    "id": 3150,
    "tag": "红颜旧",
    "name": "佚名",
    "origin": "南郭先森丶",
    "content": "梅长苏简直是为胡歌量身定制的一个角色，胡歌车祸以后的蜕变，就像林殊的浴火重生，陌上人如玉，公子世无双",
    "created_at": "2019-05-12T11:11:49.000Z",
    "updated_at": "2022-03-09T08:42:10.000Z"
  },
  "error": null,
  "requestId": "cfaede6a-7ef4-464f-bc04-f9d36d3ecded",
  "updateTime": 1781523904103
} */
async function getOneTalk() {
    // 这里可以添加获取一句话的逻辑
    // let result = await axios.get('https://api.xygeng.cn/one')    
    // talkList.push({id:nanoid(),tag:result.data.data.tag,name:result.data.data.name,content:result.data.data.content})
    console.log(talkList)
    let {data:{data}} = await axios.get('https://api.xygeng.cn/one')    
    talkList.push({id:nanoid(),tag:data.tag,name:data.name,content:data.content})
    // 打印日记
    console.log(data,talkList);
}
</script>

<style>
    .loveTalk {
        /* 背景颜色 */
        background-color: orange;
        /* 填充 */
        padding: 10px;
        /* 边框圆角 */
        border-radius: 10px;
        /* 阴影 */
        box-shadow: 0 0 10px;
    }
</style>