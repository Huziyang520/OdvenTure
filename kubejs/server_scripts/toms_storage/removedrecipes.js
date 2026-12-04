ServerEvents.recipes(event => {
    [
        'toms_storage:ts.adv_wireless_terminal',
        'toms_storage:ts.inventory_connector'
    ].forEach(id => event.remove({ output: id }))
})