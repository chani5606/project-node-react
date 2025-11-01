
import React, { useEffect, useRef, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from 'primereact/button';
import { useLoginMutation } from "./authApiSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setToken } from "./authSlice";
import { Toast } from "primereact/toast";

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const toast = useRef(null);

    const [loginFunc, { isError, isSuccess, isLoading, data, error }] = useLoginMutation();
    const [loginUser, setUser] = useState({
        userName: "",
        password: "",
    });

    useEffect(() => {
        if (isSuccess) {
            dispatch(setToken(data));
            console.log("token", data);
            navigate("/");
        }
        if (isError) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Unauhrized', life: 3000 });
        }
    }, [isSuccess, isError]);

    const handleSubmit = (e) => {
        e.preventDefault();
        loginFunc(loginUser);
    };

    return (
        <>   <Toast ref={toast} />

            <form onSubmit={handleSubmit} className="login-form">
                {/* {isError && <div className="error">{JSON.stringify(error)}</div>} */}
                <div className="login-card">
                    <FloatLabel>
                        <InputText
                            id="username"
                            value={loginUser.userName}
                            onChange={(e) => setUser({ ...loginUser, userName: e.target.value })}
                            className="login-input"
                        />
                        <label htmlFor="username">Username</label>
                    </FloatLabel>

                    <FloatLabel>
                        <Password
                            id="password"
                            value={loginUser.password}
                            onChange={(e) => setUser({ ...loginUser, password: e.target.value })}
                            toggleMask
                            className="login-input"
                            inputClassName="w-full"
                        />
                        <label htmlFor="password">Password</label>
                    </FloatLabel>

                    <Button label="Log in" type="submit" className="login-button" loading={isLoading} />
                </div>
            </form></>
    );
};

export default Login;