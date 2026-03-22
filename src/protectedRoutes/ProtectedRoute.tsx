import { Navigate } from "react-router-dom";

const ProtectedRoute = (props:any) => {
    const {childComponent} = props;
// login api call
    if(true){
        return childComponent;
    } else {
        return <Navigate to="/login" replace />;
    }
};

export default ProtectedRoute;