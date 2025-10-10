import http from "../http-common";

class WallWindowsDataServices {

    create(data){
        return http.post('/windows', data)
    }
  
}

export default new WallWindowsDataServices();