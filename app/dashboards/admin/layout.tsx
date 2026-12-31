import { requirRole } from '@/lib/core/server';
import React from 'react';

const AdminLayout = async({children}:{children:React.ReactNode}) => {
   await requirRole('admin');
    return children;
};

export default AdminLayout;