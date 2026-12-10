import './friends.css';
import { Link, Navigate } from 'react-router-dom';
import Header from './header.jsx';
import { getUser } from './auth.js';
import personFill from './assets/PersonFill.svg';

// TODO: 백엔드 연동 시 서버 데이터로 교체
const friends = [
    { id: 'hongkilldong', name: '홍길동' },
    { id: 'kimkim', name: '김우석' },
];

function Friends() {
    if (!getUser()) return <Navigate to='/login' replace />;

    return (
        <div className='friends'>
            <Header />

            <main className='friends__body'>
                <div className='friends__top'>
                    <h1>내 친구</h1>
                    <Link to='/friends/search' className='friends__add'>친구 추가</Link>
                </div>

                <ul className='friends__list'>
                    {friends.map((f) => (
                        <li className='friends__item' key={f.id}>
                            <img src={personFill} alt='' />
                            <div>
                                <p className='friends__name'>{f.name}</p>
                                <p className='friends__id'>@{f.id}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </main>
        </div>
    );
}

export default Friends;
