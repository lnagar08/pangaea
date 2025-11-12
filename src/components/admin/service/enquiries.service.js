import http from '../http-admin';

class EnquiriesDataServices {

  getAll() {
    return http.get("/enquiries/admin");
  }

  get(id){
    return http.get(`/enquiries/admin/${id}`);
  }

}

export default new EnquiriesDataServices();