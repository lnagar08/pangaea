import http from '../http-common';

class AuthAdminService{
    auth(data){
        return http.post('/admin/auth', data);
    }
}

export default new AuthAdminService();