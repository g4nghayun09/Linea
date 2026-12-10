// 백엔드 연동 전까지 로그인 상태를 localStorage에 임시 저장합니다.
const KEY = 'linea_user';

export function getUser() {
    try {
        return JSON.parse(localStorage.getItem(KEY));
    } catch {
        return null;
    }
}

export function login(user) {
    localStorage.setItem(KEY, JSON.stringify(user));
}

export function logout() {
    localStorage.removeItem(KEY);
}
