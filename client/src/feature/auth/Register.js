import { useRegisterMutation } from "./authApiSlice";
import { useEffect, useRef, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [registerFunc, { isError, isSuccess, isLoading, data, error }] = useRegisterMutation();
    const toast = useRef(null);
    const navigate = useNavigate();

    const [registerUser, setUser] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        userName: "",
        password: "",
    });
    useEffect(() => {
        if (isSuccess) {
            toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Sgined success', life: 3000 });
            navigate("/login");
        }
        if (isError) {
            console.log(error.data);
            toast.current.show({ severity: 'error', summary: 'Error', detail: error.data.message, life: 3000 });
        }
    }, [isSuccess, isError]);
    const changeInput = (e) => {
        setUser({ ...registerUser, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        registerFunc(registerUser);
    };

    return (
        <>
                    <Toast ref={toast} />

            <form onSubmit={handleSubmit} className="form-container">
                <div className="form-fields">
                    <FloatLabel>
                        <InputText
                            id="userName"
                            name="userName"
                            value={registerUser.userName}
                            onChange={changeInput}
                            className="input"
                            required
                        />
                        <label htmlFor="userName">Username</label>
                    </FloatLabel>

                    <FloatLabel>
                        <InputText
                            id="firstName"
                            name="firstName"
                            value={registerUser.firstName}
                            onChange={changeInput}
                            className="input"
                            required
                        />
                        <label htmlFor="firstName">First Name</label>
                    </FloatLabel>

                    <FloatLabel>
                        <InputText
                            id="lastName"
                            name="lastName"
                            value={registerUser.lastName}
                            onChange={changeInput}
                            className="input"
                            required
                        />
                        <label htmlFor="lastName">Last Name</label>
                    </FloatLabel>

                    <FloatLabel>
                        <InputText
                            id="phone"
                            name="phone"
                            value={registerUser.phone}
                            onChange={changeInput}
                            className="input"
                            required
                        />
                        <label htmlFor="phone">Phone</label>
                    </FloatLabel>

                    <FloatLabel>
                        <InputText
                            id="email"
                            name="email"
                            value={registerUser.email}
                            onChange={changeInput}
                            className="input"
                            required
                        />
                        <label htmlFor="email">Email</label>
                    </FloatLabel>

                    <FloatLabel>
                        <Password
                            id="password"
                            name="password"
                            value={registerUser.password}
                            onChange={changeInput}
                            className="input"
                            feedback={false}
                            inputClassName="w-full"
                            required
                        />
                        <label htmlFor="password">Password</label>
                    </FloatLabel>

                    <Button
                        type="submit"
                        label="Send"
                        className="submit-button"
                        loading={isLoading}
                    />
                    {/* {isError && <small className="error">{JSON.stringify(error)}</small>} */}
                </div>
            </form>
        </>
    );
};

export default Register;