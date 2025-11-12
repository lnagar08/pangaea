import http from '../http-admin';

class PatternsDataServices {

  getAll() {
    return http.get("/patterns");
  }

  create(data){
    return http.post("/patterns/admin/add", data);
  }

  get(id){
    return http.get(`/patterns/${id}`);
  }

  update(id, data) {
    return http.put(`/patterns/admin/update/${id}`, data);
  }

  delete(id) {
    return http.delete(`/patterns/admin/delete/${id}`);
  }

}

export default new PatternsDataServices();