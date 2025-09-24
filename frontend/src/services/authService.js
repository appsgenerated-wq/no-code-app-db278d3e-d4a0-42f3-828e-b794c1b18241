import apiService from './apiService';

const authService = {
  async login(email, password) {
    return apiService.post('/users/login', { email, password });
  },

  async register(name, email, password) {
    return apiService.post('/users', { name, email, password });
  },

  async getProfile() {
    // This endpoint should be provided by the Manifest backend when auth is enabled.
    // A common pattern is /users/me or /profile.
    // For this generator, we assume /users/me exists.
    return apiService.get('/users/me');
  },
};

export default authService;