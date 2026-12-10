import './main_page.css';
import { Link } from 'react-router-dom';
import { BsPeopleFill } from 'react-icons/bs';
import Header from './header.jsx';
import ImageSlider from './ImageSlider.jsx';
import { getUser } from './auth.js';
import pic1 from './assets/SliderPic1.svg';
import pic2 from './assets/SliderPic2.svg';
import pic3 from './assets/SliderPic3.svg';

const travelSlides = [
    { image: pic1, title: '강릉 경포해변', content: '여름 바다 보러 떠나기 좋은 날' },
    { image: pic2, title: '부산 해운대',   content: '야경과 함께 즐기는 여름밤' },
    { image: pic3, title: '제주 협재해변', content: '에메랄드빛 바다를 만나는 곳' },
];

// TODO: 백엔드 연동 시 서버 데이터로 교체
const upcoming = [
    { id: 1, title: '약속 이름', date: '2026 / 08 / 08', count: 4 },
];

function Main_page() {
    const user = getUser();

    return (
        <div className='home'>
            <Header active='home' />

            <main className='home__body'>
                <ImageSlider
                    label="요즘 뜨는 여름 여행지"
                    slides={travelSlides}
                    autoPlay={true}
                    interval={4000}
                />

                <section className='home__upcoming'>
                    <h2>다가오는 약속</h2>

                    {user ? (
                        upcoming.map((p) => (
                            <Link to={`/promises/${p.id}`} className='home__promise' key={p.id}>
                                <div>
                                    <p className='home__promise-title'>{p.title}</p>
                                    <p className='home__promise-date'>{p.date}</p>
                                </div>
                                <span className='home__promise-count'>
                                    {p.count}명 <BsPeopleFill />
                                </span>
                            </Link>
                        ))
                    ) : (
                        <p className='home__login-guide'>
                            로그인을 해주세요 <Link to='/login'>로그인</Link>
                        </p>
                    )}
                </section>
            </main>
        </div>
    );
}
export default Main_page;
