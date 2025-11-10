import http from '../http-admin';

class ColorsDataServices {

  getAll() {
    return http.get("/colors");
  }

  create(data){
    return http.post("/colors/admin/add", data);
  }

  get(id){
    return http.get(`/colors/${id}`);
  }

  update(id, data) {
    return http.put(`/colors/admin/update/${id}`, data);
  }

  delete(id) {
    return http.delete(`/colors/admin/delete/${id}`);
  }

}

export default new ColorsDataServices();