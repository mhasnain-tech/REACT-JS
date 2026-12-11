import api from './client';
export const authApi={
 signup:d=>api.post('/api/users/signup',d),
 login:d=>api.post('/api/auth/login',d),
 verifyOtp:d=>api.post('/api/auth/verify-otp',d),
 resendOtp:d=>api.post('/api/auth/resend-otp',d),
 forgot:d=>api.post('/api/auth/forgot-password',d),
 updatePassword:d=>api.post('/api/auth/update-password',d)};
export const userApi={me:()=>api.get('/api/users/me'),update:d=>api.put('/api/users',d),remove:()=>api.delete('/api/users')};
export const productApi={create:d=>api.post('/api/products',d)};