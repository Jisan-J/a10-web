import { requirRole } from '@/lib/core/server';
import React from 'react';

const OwnerLayout = async({children}:{children:React.ReactNode}) => {
   await requirRole('owner');
    return children;
};

export default OwnerLayout;