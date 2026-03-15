import { Navigate } from "react-router-dom";

const ProtectedRoute = (props:any) => {
    const {childComponent} = props;

    if(true){
        return childComponent;
    } else {
        return <Navigate to="/login" replace />;
    }
};

export default ProtectedRoute;