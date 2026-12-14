import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'f905fe76c4e74794b2e30e534540683e'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '6eac6b83ac6b49ad8aaf4fca153dfddc'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'f9dd4361915141d488dc71c382230982'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: '58e67e096bb840188bccd98728edb3cf'
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: '320655e2676445208064d83ceba33adf'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '0d6420430e294b15aad1b354bfa2e699'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'f76d6c4c77aa4d16a8a7eaf273290eed'
                    }
                }
            }
        }
    }
}
