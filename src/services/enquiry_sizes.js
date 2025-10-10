import http from "../http-common";

class EnquirySizesDataServices {

    create(data){
        return http.post('/enquiry_sizes', data)
    }
  
}

export default new EnquirySizesDataServices();