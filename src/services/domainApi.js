import api from './api';

export const authApi={login:(body)=>api.post('/auth/login',body),refresh:()=>api.post('/auth/refresh',undefined,{_skipAuthHeader:true}),logout:()=>api.post('/auth/logout'),me:()=>api.get('/auth/me')};
export const foodsApi={list:(params)=>api.get('/foods',{params}),create:(body)=>api.post('/foods',body),update:(id,body)=>api.put(`/foods/${id}`,body)};
export const categoriesApi={list:(params)=>api.get('/categories',{params}),create:(body)=>api.post('/categories',body),update:(id,body)=>api.put(`/categories/${id}`,body),remove:(id)=>api.delete(`/categories/${id}`)};
export const membersApi={list:(params)=>api.get('/members',{params}),create:(body)=>api.post('/members',body),update:(id,body)=>api.put(`/members/${id}`,body)};
export const inventoryApi={list:()=>api.get('/inventory'),ledger:(params)=>api.get('/inventory/ledger',{params}),adjust:(body)=>api.post('/inventory/adjust',body)};
export const ordersApi={list:(params)=>api.get('/orders',{params}),get:(id)=>api.get(`/orders/${id}`),create:(body)=>api.post('/orders',body),updateStatus:(id,status)=>api.patch(`/orders/${id}/status`,{status})};
export const paymentsApi={list:(params)=>api.get('/payments',{params}),create:(body)=>api.post('/payments',body)};
export const invoicesApi={list:(params)=>api.get('/invoices',{params}),get:(id)=>api.get(`/invoices/${id}`),byOrder:(id)=>api.get(`/invoices/order/${id}`),approve:(id)=>api.post(`/invoices/${id}/approve`),reject:(id,reason)=>api.post(`/invoices/${id}/reject`,{reason})};
export const reportsApi={dashboard:(params)=>api.get('/reports/dashboard',{params}),sales:(params)=>api.get('/reports/sales',{params}),topFoods:(params)=>api.get('/reports/top-foods',{params}),inventory:()=>api.get('/reports/inventory')};
export const suppliersApi={list:(params)=>api.get('/suppliers',{params}),create:(body)=>api.post('/suppliers',body),update:(id,body)=>api.put(`/suppliers/${id}`,body)};
export const purchasesApi={list:(params)=>api.get('/purchases',{params}),get:(id)=>api.get(`/purchases/${id}`),create:(body)=>api.post('/purchases',body),cancel:(id)=>api.patch(`/purchases/${id}/cancel`)};
export const ingredientsApi={list:()=>api.get('/ingredients'),create:(body)=>api.post('/ingredients',body),receive:(body)=>api.post('/ingredients/receive',body),wastage:(body)=>api.post('/ingredients/wastage',body)};
export const recipesApi={list:()=>api.get('/recipes'),get:(id)=>api.get(`/recipes/${id}`),create:(body)=>api.post('/recipes',body),remove:(id)=>api.delete(`/recipes/${id}`)};
export const productionApi={list:()=>api.get('/production'),create:(body)=>api.post('/production',body)};
export const staffApi={list:(params)=>api.get('/staff',{params}),create:(body)=>api.post('/staff',body),update:(id,body)=>api.put(`/staff/${id}`,body),remove:(id)=>api.delete(`/staff/${id}`)};
