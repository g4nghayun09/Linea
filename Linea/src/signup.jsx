import './auth.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', id: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.id.trim() || !form.password) {
            setError('모든 항목을 입력해주세요.');
            return;
        }
        // TODO: 백엔드 연동 시 실제 회원가입 API로 교체
        navigate('/login');
    };

    return (
        <div className="auth-page">
            <h1 className="auth-page__logo">Linea</h1>
            <form className="auth-form" onSubmit={handleSubmit}>
                <label htmlFor="signup-name">이름</label>
                <input id="signup-name" type="text" placeholder="이름을 입력하세요"
                    value={form.name} onChange={handleChange('name')} autoComplete="name" />

                <label htmlFor="signup-id">아이디</label>
                <input id="signup-id" type="text" placeholder="아이디를 입력하세요(초대코드)"
                    value={form.id} onChange={handleChange('id')} autoComplete="username" />

                <label htmlFor="signup-pw">비밀번호</label>
                <input id="signup-pw" type="password" placeholder="비밀번호를 입력하세요"
                    value={form.password} onChange={handleChange('password')} autoComplete="new-password" />

                {error && <p className="auth-form__error">{error}</p>}

                <button type="submit" className="auth-form__submit">회원가입</button>
                <Link to="/login" className="auth-form__link">로그인</Link>
            </form>
        </div>
    );
}

export default Signup;
