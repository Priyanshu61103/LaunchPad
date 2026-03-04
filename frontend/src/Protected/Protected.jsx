import React from 'react'
import { Navigate } from 'react-router-dom';

const Protected = ({children}) => {
   if(!localStorage.getItem("login")){
      return <Navigate to="/account-type" replace />;
   } 
   
    return children;
}

export default Protected