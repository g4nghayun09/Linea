import './header.css';
import { Link, useNavigate } from 'react-router-dom';
import house from './assets/HouseDoor.svg';
import promise from './assets/Storage.svg';
import promise_pluse from './assets/PromisePluse.svg';
import personCircle from './assets/PersonCircle.svg';
import { getUser, logout } from './auth.js';

const SERVICE_NAME = 'Linea';

// active: 'home' | 'promise' | 'add' | undefined (현재 페이지 강조)
function Header({ active }) {
    const navigate = useNavigate();
    const user = getUser();

    const navClass = (name) => `site-header__nav-item${active === name ? ' is-active' : ''}`;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className='site-header'>
            <Link to='/main' className='site-header__logo'>{SERVICE_NAME}</Link>

            <nav className='site-header__nav'>
                <Link to='/main' className={navClass('home')}>
                    <img src={house} alt='' />홈
                </Link>
                <Link to='/promises' className={navClass('promise')}>
                    <img src={promise} alt='' />약속함
                </Link>
                <Link to='/promises/new' className={navClass('add')}>
                    <img src={promise_pluse} alt='' />약속 추가
                </Link>
            </nav>

            <div className='site-header__user'>
                {user ? (
                    <div className='site-header__profile'>
                        <button type='button' className='site-header__profile-btn' aria-label='내 메뉴'>
                            <img src={personCircle} alt='' />
                        </button>
                        <div className='site-header__menu'>
                            <p className='site-header__menu-name'>{user.name} <span>@{user.id}</span></p>
                            <Link to='/friends'>친구 관리</Link>
                            <button type='button' onClick={handleLogout}>로그아웃</button>
                        </div>
                    </div>
                ) : (
                    <>
                        <Link to='/login'>로그인</Link>
                        <Link to='/signup'>회원가입</Link>
                    </>
                )}
            </div>
        </header>
    );
}

export default Header;
