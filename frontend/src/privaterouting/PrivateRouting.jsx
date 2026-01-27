import React from 'react'
import { Navigate } from 'react-router-dom'

const PrivateRouting = ({children}) => {
    const jwt_token=JSON.parse(localStorage.getItem("user"))
    return jwt_token ? children : <Navigate to="/login"/>
}

export default PrivateRouting