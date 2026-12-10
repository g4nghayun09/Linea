import './auth.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from './auth.js';

function Login() {
    const navigate = useNavigate();
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!id.trim() || !password) {
            setError('아이디와 비밀번호를 입력해주세요.');
            return;
        }
        // TODO: 백엔드 연동 시 실제 로그인 API로 교체
        login({ id: id.trim(), name: id.trim() });
        navigate('/main');
    };

    return (
        <div className="auth-page" style={{ paddingTop: 105 }}>
            <h1 className="auth-page__logo">Linea</h1>
            <form className="auth-form" onSubmit={handleSubmit}>
                <label htmlFor="login-id">아이디</label>
                <input id="login-id" type="text" placeholder="아이디를 입력하세요"
                    value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" />

                <label htmlFor="login-pw">비밀번호</label>
                <input id="login-pw" type="password" placeholder="비밀번호를 입력하세요"
                    value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />

                {error && <p className="auth-form__error">{error}</p>}

                <button type="submit" className="auth-form__submit">로그인</button>
                <Link to="/signup" className="auth-form__link">회원가입</Link>
            </form>
        </div>
    );
}

export default Login;
