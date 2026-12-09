import React, { useState } from 'react';
import './Register.css';
import Header from '../Header/Header';

const Register = () => {
    const [userName, setUserName] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const register = async (e) => {
        e.preventDefault();

        const response = await fetch('/djangoapp/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userName,
                firstName,
                lastName,
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok && data.status === 'Authenticated') {
            sessionStorage.setItem('username', userName);
            window.location.href = '/';
        } else {
            alert('Registration failed');
        }
    };

    return (
        <div>
            <Header />
            <h1>Sign Up</h1>
            <form onSubmit={register}>
                <label>Username</label>
                <input type="text" placeholder="Username"
                    onChange={e => setUserName(e.target.value)} required />

                <label>First Name</label>
                <input type="text" placeholder="First Name"
                    onChange={e => setFirstName(e.target.value)} required />

                <label>Last Name</label>
                <input type="text" placeholder="Last Name"
                    onChange={e => setLastName(e.target.value)} required />

                <label>Email</label>
                <input type="email" placeholder="Email"
                    onChange={e => setEmail(e.target.value)} required />

                <label>Password</label>
                <input type="password" placeholder="Password"
                    onChange={e => setPassword(e.target.value)} required />

                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;
