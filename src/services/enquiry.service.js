import http from "../http-common";

class EnquiryDataServices {

    create(data){
        return http.post('/enquiry', data)
    }
  
}

export default new EnquiryDataServices();