/**
 * Campus Market - Simulated Authentication Module (auth.js)
 * Korea University Exclusive Edition
 */

import { db } from './db.js';

const SESSION_KEY = 'CAMPUS_MARKET_SESSION';

export const auth = {
  currentUser: null,

  init() {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      if (session) {
        const email = JSON.parse(session);
        this.currentUser = db.getUser(email);
        if (!this.currentUser) {
          localStorage.removeItem(SESSION_KEY);
        }
      }
    } catch (e) {
      console.error('Failed to load auth session', e);
    }
  },

  getCurrentUser() {
    if (!this.currentUser) {
      this.init();
    }
    return this.currentUser;
  },

  /**
   * Validate if email is a valid Korea University email (*.korea.ac.kr)
   */
  isValidSchoolEmail(email) {
    // Lock strictly to korea.ac.kr
    const re = /^[a-zA-Z0-9._%+-]+@korea\.ac\.kr$/;
    return re.test(String(email).toLowerCase().trim());
  },

  /**
   * Send verification code to the school email (mock process)
   */
  sendVerificationEmail(email) {
    if (!this.isValidSchoolEmail(email)) {
      throw new Error('고려대학교 이메일 형식(*@korea.ac.kr)이 아닙니다. 고려대 구성원만 가입할 수 있습니다.');
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    db.saveVerificationCode(email, code);

    // Dispatch custom event to notify sandbox simulator drawer
    const event = new CustomEvent('campus-market:mock-email', {
      detail: {
        email: email,
        code: code,
        university: '고려대학교',
        sentAt: new Date().toISOString(),
        subject: '[Campus Market] 고려대학교 이메일 인증 코드가 발급되었습니다.'
      }
    });
    window.dispatchEvent(event);

    console.log(`[Mock Email Sent] To: ${email} | Code: ${code}`);
    return true;
  },

  /**
   * Complete registration after verifying code
   */
  signUp(email, nickname, password, code) {
    email = email.toLowerCase().trim();
    nickname = nickname.trim();

    if (!email || !nickname || !password || !code) {
      throw new Error('모든 가입 항목을 입력해주세요.');
    }

    if (!this.isValidSchoolEmail(email)) {
      throw new Error('고려대학교 이메일(*@korea.ac.kr)만 가입이 허용됩니다.');
    }

    if (db.getUser(email)) {
      throw new Error('이미 등록된 이메일입니다.');
    }

    const users = db.getUsers();
    if (users.some(u => u.nickname.toLowerCase() === nickname.toLowerCase())) {
      throw new Error('이미 사용 중인 닉네임입니다.');
    }

    const isVerified = db.verifyCode(email, code);
    if (!isVerified) {
      throw new Error('인증번호가 일치하지 않거나 만료되었습니다.');
    }

    const newUser = {
      email,
      nickname,
      password,
      university: '고려대학교'
    };

    const success = db.addUser(newUser);
    if (!success) {
      throw new Error('회원가입에 실패했습니다.');
    }

    this.currentUser = db.getUser(email);
    localStorage.setItem(SESSION_KEY, JSON.stringify(email));

    db.addNotification(
      email,
      '가입을 환영합니다!',
      `고려대학교 캠퍼스 마켓에 가입되셨습니다. 안전한 교내 직거래를 시작해보세요!`
    );

    window.dispatchEvent(new CustomEvent('campus-market:auth-change'));
    return this.currentUser;
  },

  /**
   * Login with email & password
   */
  signIn(email, password) {
    email = email.toLowerCase().trim();
    const user = db.getUser(email);

    if (!user || user.password !== password) {
      throw new Error('이메일 또는 비밀번호가 일치하지 않습니다.');
    }

    this.currentUser = user;
    localStorage.setItem(SESSION_KEY, JSON.stringify(email));
    
    window.dispatchEvent(new CustomEvent('campus-market:auth-change'));
    return this.currentUser;
  },

  /**
   * Log out
   */
  signOut() {
    this.currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new CustomEvent('campus-market:auth-change'));
  }
};

auth.init();
