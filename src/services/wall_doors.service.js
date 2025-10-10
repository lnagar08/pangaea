import http from "../http-common";

class WallDoorsDataServices {

    create(data){
        return http.post('/doors', data)
    }
  
}

export default new WallDoorsDataServices();