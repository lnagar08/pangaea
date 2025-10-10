import http from "../http-common";

class ColorsDataServices {

  getAll() {
    return http.get("/colors");
  }

  get(id) {
    return http.get(`/colors/${id}`);
  }
  
}

export default new ColorsDataServices();