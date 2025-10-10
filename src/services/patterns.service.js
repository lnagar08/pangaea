import http from "../http-common";

class PatternDataService{

    getAll(){
        return http.get("/patterns")
    }
}

export default new PatternDataService();