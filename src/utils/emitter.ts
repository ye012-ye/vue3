import mitt from "mitt";

const emitter = mitt()

//举例emitter怎么使用
//触发事件
// emitter.emit("事件名", 数据）
//绑定事件
// emitter.on("事件名", (数据) => {
//     //处理数据
// })
//获取所有事件
// emitter.all()
//解绑事件
// emitter.off("事件名", 处理函数)


export default emitter




