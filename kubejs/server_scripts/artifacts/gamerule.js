// 监听服务器加载完成事件
ServerEvents.loaded(event => {
    // 获取服务器对象
    const server = event.server

    // 执行游戏规则指令，注意这里也要去掉 '/'
    server.runCommandSilent('gamerule artifacts.heliumFlamingo.flightDuration 10')
    server.runCommandSilent('gamerule artifacts.heliumFlamingo.rechargeDuration 5')
    
    // 可选的：输出一条日志，方便你在控制台确认脚本已执行
    console.info('氦气火烈鸟的游戏规则已通过 KubeJS 设置。')
})