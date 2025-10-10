import http from "../http-common";

class WallDataServices {
    
    create(data){
        return http.post('/wall', data)
    }
  
}

export default new WallDataServices();