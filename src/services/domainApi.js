import api,{getRecoveryRefreshToken} from './api';

export const authApi={login:(body)=>api.post('/auth/login',body),refresh:()=>{const refreshToken=getRecoveryRefreshToken();return api.post('/auth/refresh',refreshToken?{refreshToken}:undefined,{_skipAuthHeader:true})},logout:()=>{const refreshToken=getRecoveryRefreshToken();return api.post('/auth/logout',refreshToken?{refreshToken}:undefined)},me:()=>api.get('/auth/me'),changePassword:(body)=>api.post('/auth/change-password',body),forgotPassword:(body)=>api.post('/auth/forgot-password',body),resetPassword:(body)=>api.post('/auth/reset-password',body)};
export const foodsApi={list:(params)=>api.get('/foods',{params}),create:(body)=>api.post('/foods',body),update:(id,body)=>api.put(`/foods/${id}`,body)};
export const categoriesApi={list:(params)=>api.get('/categories',{params}),create:(body)=>api.post('/categories',body),update:(id,body)=>api.put(`/categories/${id}`,body),remove:(id)=>api.delete(`/categories/${id}`)};
export const membersApi={list:(params)=>api.get('/members',{params}),create:(body)=>api.post('/members',body),update:(id,body)=>api.put(`/members/${id}`,body)};
export const inventoryApi={list:()=>api.get('/inventory'),ledger:(params)=>api.get('/inventory/ledger',{params}),adjust:(body)=>api.post('/inventory/adjust',body)};
export const ordersApi={list:(params)=>api.get('/orders',{params}),get:(id)=>api.get(`/orders/${id}`),create:(body)=>api.post('/orders',body),updateStatus:(id,status)=>api.patch(`/orders/${id}/status`,{status})};
export const paymentsApi={list:(params)=>api.get('/payments',{params}),create:(body)=>api.post('/payments',body)};
export const invoicesApi={list:(params)=>api.get('/invoices',{params}),get:(id)=>api.get(`/invoices/${id}`),byOrder:(id)=>api.get(`/invoices/order/${id}`),approve:(id)=>api.post(`/invoices/${id}/approve`),reject:(id,reason)=>api.post(`/invoices/${id}/reject`,{reason})};
export const reportsApi={dashboard:(params)=>api.get('/reports/dashboard',{params}),sales:(params)=>api.get('/reports/sales',{params}),topFoods:(params)=>api.get('/reports/top-foods',{params}),inventory:()=>api.get('/reports/inventory'),dayBook:(params)=>api.get('/reports/day-book',{params})};
export const suppliersApi={list:(params)=>api.get('/suppliers',{params}),create:(body)=>api.post('/suppliers',body),update:(id,body)=>api.put(`/suppliers/${id}`,body)};
export const vendorPaymentsApi={outstanding:()=>api.get('/vendor-payments/outstanding'),supplierPurchases:(supplierId)=>api.get(`/vendor-payments/suppliers/${supplierId}/purchases`),list:()=>api.get('/vendor-payments'),get:(paymentId)=>api.get(`/vendor-payments/${paymentId}`),create:(body)=>api.post('/vendor-payments',body),reverse:(paymentId,body)=>api.post(`/vendor-payments/${paymentId}/reversals`,body)};
export const purchasesApi={list:(params)=>api.get('/purchases',{params}),get:(id)=>api.get(`/purchases/${id}`),create:(body)=>api.post('/purchases',body),cancel:(id)=>api.patch(`/purchases/${id}/cancel`)};
export const ingredientsApi={list:()=>api.get('/ingredients'),create:(body)=>api.post('/ingredients',body),receive:(body)=>api.post('/ingredients/receive',body),wastage:(body)=>api.post('/ingredients/wastage',body)};
export const recipesApi={list:()=>api.get('/recipes'),get:(id)=>api.get(`/recipes/${id}`),create:(body)=>api.post('/recipes',body),remove:(id)=>api.delete(`/recipes/${id}`)};
export const productionApi={list:()=>api.get('/production'),create:(body)=>api.post('/production',body)};
export const staffApi={list:(params)=>api.get('/staff',{params}),create:(body)=>api.post('/staff',body),update:(id,body)=>api.put(`/staff/${id}`,body),remove:(id)=>api.delete(`/staff/${id}`)};

export const canteensApi={list:()=>api.get('/canteens'),get:(id)=>api.get(`/canteens/${id}`),eligibleUsers:()=>api.get('/canteens/eligible-users'),lookupPincode:(pincode)=>api.get(`/canteens/pincode/${pincode}`),create:(body)=>api.post('/canteens',body),update:(id,body)=>api.put(`/canteens/${id}`,body),assignUser:(id,userId)=>api.post(`/canteens/${id}/users`,{userId}),unassignUser:(id,userId)=>api.delete(`/canteens/${id}/users/${userId}`)};

export const contractsApi={list:(params)=>api.get('/contracts',{params}),get:(id)=>api.get(`/contracts/${id}`),create:(body)=>api.post('/contracts',body),update:(id,body)=>api.put(`/contracts/${id}`,body)};

export const dailySalesApi={list:(params)=>api.get('/daily-sales',{params}),get:(id)=>api.get(`/daily-sales/${id}`),create:(body)=>api.post('/daily-sales',body),update:(id,body)=>api.put(`/daily-sales/${id}`,body)};

export const gasApi={list:(params)=>api.get('/gas',{params}),daily:(params)=>api.get('/gas/daily',{params}),create:(body)=>api.post('/gas',body)};

export const consumptionApi={list:(params)=>api.get('/consumption',{params}),rates:()=>api.get('/consumption/rates'),save:(body)=>api.post('/consumption',body),cancel:(id)=>api.delete(`/consumption/${id}`)};
export const expensesApi={list:(params)=>api.get('/expenses',{params}),categories:()=>api.get('/expenses/categories'),create:(body)=>api.post('/expenses',body),remove:(id)=>api.delete(`/expenses/${id}`)};
