import http from "../http-common";

class SizesDataService{

    getAll(){
        return http.get("/sizes")
    }
}

export default new SizesDataService();