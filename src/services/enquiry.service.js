import http from "../http-common";

class EnquiryDataServices {

    create(data){
        return http.post('/enquiries', data)
    }
  
}

export default new EnquiryDataServices();