class AppConfig {

    constructor(){

        if(AppConfig.instance){
            return AppConfig.instance;
        }

        this.appName = "Task Manager Pro";
        this.version = "1.0";

        AppConfig.instance = this;

    }

}

const config = new AppConfig();

export default config;