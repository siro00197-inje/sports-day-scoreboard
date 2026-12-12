// Firebase 설정
// 비워 두면(null) 점수는 각 기기의 브라우저에만 저장됩니다.
// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 받은 값을 아래처럼 넣으면
// GitHub Pages에서도 모든 기기의 점수가 실시간으로 맞춰집니다.
// 이 값들은 공개되어도 괜찮은 값입니다. 점수를 누가 고칠 수 있는지는 firestore.rules가 정합니다.
//
// window.FIREBASE_CONFIG = {
//   apiKey: "AIza...",
//   authDomain: "프로젝트ID.firebaseapp.com",
//   projectId: "프로젝트ID",
//   appId: "1:...:web:..."
// };
window.FIREBASE_CONFIG = null;

// 점수 입력용 공용 계정의 이메일(실제 메일함이 없어도 됩니다).
// Firebase Authentication에 이 이메일로 사용자를 만들고, 그 비밀번호를 선생님들께 알려 주세요.
// 비밀번호는 여기에 적지 않습니다.
window.SCOREBOARD_LOGIN_EMAIL = 'teacher@scoreboard.app';
