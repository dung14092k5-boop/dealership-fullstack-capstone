import React from 'react';
const Register = () => {
    return (
        <form>
            <input type="text" name="username" placeholder="Username" required />
            <input type="text" name="firstname" placeholder="First Name" required />
            <input type="text" name="lastname" placeholder="Last Name" required />
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required />
            <button type="submit">Register</button>
        </form>
    );
};
export default Register;
