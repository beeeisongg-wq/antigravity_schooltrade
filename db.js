/**
 * Campus Market - Simulated Local Database (db.js)
 * Korea University Exclusive Edition
 */

const DB_KEY = 'CAMPUS_MARKET_DB';

// Default initial mock data - Korea University Centric
const DEFAULT_DB = {
  users: [
    {
      email: 'tiger_senior@korea.ac.kr',
      nickname: '호랑이선배',
      password: '1234',
      university: '고려대학교',
      joinedAt: '2026-01-15T10:00:00Z',
      rating: 4.9,
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=tiger'
    },
    {
      email: 'crimson_heart@korea.ac.kr',
      nickname: '크림슨',
      password: '1234',
      university: '고려대학교',
      joinedAt: '2026-02-10T14:30:00Z',
      rating: 4.6,
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=crimson'
    },
    {
      email: 'anam_resident@korea.ac.kr',
      nickname: '안암동주민',
      password: '1234',
      university: '고려대학교',
      joinedAt: '2026-03-01T09:15:00Z',
      rating: 4.7,
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=anam'
    }
  ],
  products: [
    {
      id: 'p1',
      title: 'Rosen의 이산수학 (8판) 새책 급처',
      description: '컴퓨터학과 전공 필수 교재입니다. 필기 전혀 없고 연필 자국도 없는 완벽한 새 책 상태입니다. 정가 40,000원짜리 18,000원에 저렴하게 넘깁니다. 신공학관이나 우정정보관 앞 직거래 희망해요.',
      price: 18000,
      category: 'textbook',
      university: '고려대학교',
      sellerEmail: 'tiger_senior@korea.ac.kr',
      status: 'selling', // 'selling', 'reserved', 'sold'
      negotiable: false,
      images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600'],
      views: 45,
      likes: 6,
      createdAt: '2026-06-18T10:00:00.000Z'
    },
    {
      id: 'p2',
      title: '맨큐의 경제학 (9판) - 정경대학 서적',
      description: '교양/전공선택으로 들었던 경제학원론 책입니다. 1학기 동안 깨끗하게 필기하며 공부했습니다. 중간중간 형광펜 표시가 조금 있습니다. 정경관 로비나 대강당 앞 직거래 선호합니다.',
      price: 15000,
      category: 'textbook',
      university: '고려대학교',
      sellerEmail: 'crimson_heart@korea.ac.kr',
      status: 'selling',
      negotiable: true,
      images: ['https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600'],
      views: 28,
      likes: 3,
      createdAt: '2026-06-18T12:30:00.000Z'
    },
    {
      id: 'p3',
      title: '아이패드 에어 5세대 64GB 스페이스그레이 + 애플펜슬 2세대',
      description: '인강 수강 및 강의 필기용으로 안암의 개운사 근처 자취방에서 주로 사용했습니다. 액정 필름 항상 붙여두어 기스 일절 없고, 투명 젤리 케이스와 애플펜슬 2세대 정품도 함께 드립니다. 하나스퀘어 지하 또는 안암역 2번 출구 직거래합니다.',
      price: 610000,
      category: 'electronics',
      university: '고려대학교',
      sellerEmail: 'anam_resident@korea.ac.kr',
      status: 'selling',
      negotiable: true,
      images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600'],
      views: 142,
      likes: 18,
      createdAt: '2026-06-17T15:45:00.000Z'
    },
    {
      id: 'p4',
      title: '[컴퓨터학과] 알고리즘 중간/기말 시험 기출 족보 요약본',
      description: '교수님 강의 자료와 기출 유형을 꼼꼼하게 손글씨로 아이패드 정리한 PDF 및 인쇄물 자료입니다. 안암역 3번 출구 스타벅스나 하나스퀘어 카페 앞에서 거래 희망합니다. 구매 후 메일 주소 알려주시면 PDF 파일도 바로 쏴드립니다!',
      price: 8000,
      category: 'exam',
      university: '고려대학교',
      sellerEmail: 'tiger_senior@korea.ac.kr',
      status: 'reserved',
      negotiable: false,
      images: ['https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=600'],
      views: 79,
      likes: 11,
      createdAt: '2026-06-18T08:20:00.000Z'
    },
    {
      id: 'p5',
      title: '원룸용 미니 식기 건조대 (기숙사 퇴사 정리)',
      description: '참살이길 자취방 정리하게 되어서 저렴하게 판매합니다. 6달 정도 혼자 사용하였고 흠집 없고 엄청 깨끗합니다. 크기가 컴팩트해서 기숙사나 원룸 싱크대에 딱 맞아요. 고대 안암학사(기숙사) 삼거리 직거래 원합니다.',
      price: 10000,
      category: 'lifestyle',
      university: '고려대학교',
      sellerEmail: 'crimson_heart@korea.ac.kr',
      status: 'sold',
      negotiable: true,
      images: ['https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600'],
      views: 24,
      likes: 1,
      createdAt: '2026-06-16T12:00:00.000Z'
    }
  ],
  chatRooms: [
    {
      id: 'c1',
      productId: 'p4',
      buyerEmail: 'crimson_heart@korea.ac.kr',
      sellerEmail: 'tiger_senior@korea.ac.kr',
      createdAt: '2026-06-18T11:00:00.000Z',
      lastMessage: '네 알겠습니다. 내일 오후에 뵐게요!',
      lastMessageTime: '2026-06-18T11:15:00.000Z',
      unreadCount: {
        'tiger_senior@korea.ac.kr': 0,
        'crimson_heart@korea.ac.kr': 0
      }
    }
  ],
  messages: [
    {
      id: 'm1',
      roomId: 'c1',
      senderEmail: 'crimson_heart@korea.ac.kr',
      text: '안녕하세요 족보 구매 가능한가요?',
      timestamp: '2026-06-18T11:02:00.000Z'
    },
    {
      id: 'm2',
      roomId: 'c1',
      senderEmail: 'tiger_senior@korea.ac.kr',
      text: '네 아직 거래 가능합니다. 하나스퀘어 앞에서 볼까요?',
      timestamp: '2026-06-18T11:05:00.000Z'
    },
    {
      id: 'm3',
      roomId: 'c1',
      senderEmail: 'crimson_heart@korea.ac.kr',
      text: '내일 점심시간 12시 반쯤에 하나스퀘어 이마트24 편의점 앞 어떠신가요?',
      timestamp: '2026-06-18T11:10:00.000Z'
    },
    {
      id: 'm4',
      roomId: 'c1',
      senderEmail: 'tiger_senior@korea.ac.kr',
      text: '네 좋습니다. 그때 예약 진행해드릴게요.',
      timestamp: '2026-06-18T11:12:00.000Z'
    },
    {
      id: 'm5',
      roomId: 'c1',
      senderEmail: 'crimson_heart@korea.ac.kr',
      text: '네 알겠습니다. 내일 오후에 뵐게요!',
      timestamp: '2026-06-18T11:15:00.000Z'
    }
  ],
  notifications: [
    {
      id: 'n1',
      userEmail: 'tiger_senior@korea.ac.kr',
      title: '새로운 예약 확정',
      text: '크림슨님과 [알고리즘 시험 기출 족보] 예약 상태가 성립되었습니다.',
      createdAt: '2026-06-18T11:12:00.000Z',
      read: false
    }
  ],
  reviews: [
    {
      id: 'r1',
      targetEmail: 'tiger_senior@korea.ac.kr',
      senderEmail: 'crimson_heart@korea.ac.kr',
      productId: 'p5',
      rating: 5,
      content: '설명하신 것보다 상태가 훨씬 깨끗하고 좋습니다! 약속 시간도 칼같이 지켜주셨어요. 감사합니다!',
      createdAt: '2026-06-16T13:00:00.000Z'
    },
    {
      id: 'r2',
      targetEmail: 'crimson_heart@korea.ac.kr',
      senderEmail: 'tiger_senior@korea.ac.kr',
      productId: 'p4',
      rating: 4,
      content: '친절하게 거래해주셔서 편했습니다. 잘 쓸게요!',
      createdAt: '2026-06-18T12:00:00.000Z'
    }
  ],
  reports: [],
  verificationCodes: {}
};

export const db = {
  data: null,

  init() {
    try {
      const stored = localStorage.getItem(DB_KEY);
      if (stored) {
        this.data = JSON.parse(stored);
        if (!this.data.users || !this.data.products || !this.data.chatRooms || !this.data.messages || !this.data.notifications) {
          throw new Error('Invalid schema');
        }
        if (!this.data.reviews) this.data.reviews = [];
        if (!this.data.reports) this.data.reports = [];
        
        // Ensure mock users in loaded localStorage have passwords for testing
        this.data.users.forEach(user => {
          if (user && user.email && ['tiger_senior@korea.ac.kr', 'crimson_heart@korea.ac.kr', 'anam_resident@korea.ac.kr'].includes(user.email.toLowerCase()) && !user.password) {
            user.password = '1234';
          }
        });
        this.save();
      } else {
        this.data = JSON.parse(JSON.stringify(DEFAULT_DB));
        this.save();
      }
    } catch (e) {
      console.warn('Failed to load database. Reinitializing...', e);
      this.data = JSON.parse(JSON.stringify(DEFAULT_DB));
      this.save();
    }
  },

  save() {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Failed to save database to localStorage', e);
    }
  },

  getUsers() {
    return this.data.users;
  },

  getUser(email) {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  addUser(user) {
    if (this.getUser(user.email)) return false;
    this.data.users.push({
      rating: 5.0,
      joinedAt: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user.nickname)}`,
      ...user
    });
    this.save();
    return true;
  },

  updateUser(email, updates) {
    const user = this.getUser(email);
    if (!user) return false;
    Object.assign(user, updates);
    this.save();
    return true;
  },

  getProducts() {
    return this.data.products;
  },

  getProduct(id) {
    return this.data.products.find(p => p.id === id);
  },

  addProduct(product) {
    const newProduct = {
      id: 'p_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      createdAt: new Date().toISOString(),
      views: 0,
      likes: 0,
      status: 'selling',
      ...product
    };
    this.data.products.unshift(newProduct);
    this.save();
    return newProduct;
  },

  updateProduct(id, updates) {
    const product = this.getProduct(id);
    if (!product) return false;
    Object.assign(product, updates);
    this.save();
    return product;
  },

  deleteProduct(id) {
    const index = this.data.products.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.data.products.splice(index, 1);
    const roomsToDelete = this.data.chatRooms.filter(r => r.productId === id);
    roomsToDelete.forEach(r => {
      this.data.messages = this.data.messages.filter(m => m.roomId !== r.id);
    });
    this.data.chatRooms = this.data.chatRooms.filter(r => r.productId !== id);
    this.save();
    return true;
  },

  incrementView(id) {
    const product = this.getProduct(id);
    if (product) {
      product.views = (product.views || 0) + 1;
      this.save();
    }
  },

  toggleLike(id, userEmail) {
    const product = this.getProduct(id);
    if (!product) return false;
    
    const user = this.getUser(userEmail);
    if (!user) return false;
    
    if (!user.likedProducts) {
      user.likedProducts = [];
    }
    
    const likedIndex = user.likedProducts.indexOf(id);
    if (likedIndex > -1) {
      user.likedProducts.splice(likedIndex, 1);
      product.likes = Math.max(0, (product.likes || 1) - 1);
    } else {
      user.likedProducts.push(id);
      product.likes = (product.likes || 0) + 1;
    }
    this.save();
    return { liked: likedIndex === -1, likes: product.likes };
  },

  getChatRooms(userEmail) {
    return this.data.chatRooms.filter(
      r => r.buyerEmail.toLowerCase() === userEmail.toLowerCase() || 
           r.sellerEmail.toLowerCase() === userEmail.toLowerCase()
    ).sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));
  },

  getChatRoom(id) {
    return this.data.chatRooms.find(r => r.id === id);
  },

  findChatRoom(buyerEmail, productId) {
    return this.data.chatRooms.find(
      r => r.buyerEmail.toLowerCase() === buyerEmail.toLowerCase() && r.productId === productId
    );
  },

  createChatRoom(buyerEmail, productId) {
    const product = this.getProduct(productId);
    if (!product) return null;
    
    const existing = this.findChatRoom(buyerEmail, productId);
    if (existing) return existing;

    const newRoom = {
      id: 'c_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      productId,
      buyerEmail,
      sellerEmail: product.sellerEmail,
      createdAt: new Date().toISOString(),
      lastMessage: '채팅방이 생성되었습니다.',
      lastMessageTime: new Date().toISOString(),
      unreadCount: {
        [buyerEmail]: 0,
        [product.sellerEmail]: 0
      }
    };

    this.data.chatRooms.push(newRoom);
    this.save();
    return newRoom;
  },

  getMessages(roomId) {
    return this.data.messages.filter(m => m.roomId === roomId).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  },

  addMessage(roomId, senderEmail, text) {
    const room = this.getChatRoom(roomId);
    if (!room) return null;

    const newMessage = {
      id: 'm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      roomId,
      senderEmail,
      text,
      timestamp: new Date().toISOString()
    };

    this.data.messages.push(newMessage);
    
    room.lastMessage = text;
    room.lastMessageTime = newMessage.timestamp;

    const recipient = room.buyerEmail.toLowerCase() === senderEmail.toLowerCase() ? room.sellerEmail : room.buyerEmail;
    if (!room.unreadCount) room.unreadCount = {};
    room.unreadCount[recipient] = (room.unreadCount[recipient] || 0) + 1;

    this.save();
    return newMessage;
  },

  resetUnread(roomId, userEmail) {
    const room = this.getChatRoom(roomId);
    if (room && room.unreadCount) {
      room.unreadCount[userEmail] = 0;
      this.save();
    }
  },

  saveVerificationCode(email, code) {
    if (!this.data.verificationCodes) {
      this.data.verificationCodes = {};
    }
    this.data.verificationCodes[email.toLowerCase()] = {
      code,
      expiredAt: new Date(Date.now() + 5 * 60 * 1000).toISOString()
    };
    this.save();
  },

  verifyCode(email, code) {
    if (!this.data.verificationCodes) return false;
    const record = this.data.verificationCodes[email.toLowerCase()];
    if (!record) return false;

    const isExpired = new Date() > new Date(record.expiredAt);
    if (isExpired) {
      delete this.data.verificationCodes[email.toLowerCase()];
      this.save();
      return false;
    }

    if (record.code === code) {
      delete this.data.verificationCodes[email.toLowerCase()];
      this.save();
      return true;
    }

    return false;
  },

  getNotifications(userEmail) {
    return this.data.notifications.filter(
      n => n.userEmail.toLowerCase() === userEmail.toLowerCase()
    ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  addNotification(userEmail, title, text) {
    const newNotif = {
      id: 'n_' + Date.now(),
      userEmail,
      title,
      text,
      createdAt: new Date().toISOString(),
      read: false
    };
    this.data.notifications.unshift(newNotif);
    this.save();
    return newNotif;
  },

  markNotificationsAsRead(userEmail) {
    this.data.notifications
      .filter(n => n.userEmail.toLowerCase() === userEmail.toLowerCase())
      .forEach(n => n.read = true);
    this.save();
  },

  updateNickname(email, newNickname) {
    const user = this.getUser(email);
    if (!user) throw new Error('존재하지 않는 사용자입니다.');

    newNickname = newNickname.trim();
    if (!newNickname) throw new Error('닉네임을 입력해 주세요.');

    const alreadyTaken = this.data.users.some(
      u => u.email.toLowerCase() !== email.toLowerCase() && u.nickname.toLowerCase() === newNickname.toLowerCase()
    );
    if (alreadyTaken) throw new Error('이미 사용 중인 닉네임입니다.');

    user.nickname = newNickname;
    this.save();
    return true;
  },

  addReview(review) {
    const newReview = {
      id: 'r_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      createdAt: new Date().toISOString(),
      ...review
    };

    if (!this.data.reviews) this.data.reviews = [];
    this.data.reviews.push(newReview);

    // Update target user's average rating
    const targetUser = this.getUser(review.targetEmail);
    if (targetUser) {
      const userReviews = this.data.reviews.filter(
        r => r.targetEmail.toLowerCase() === review.targetEmail.toLowerCase()
      );
      const avg = userReviews.reduce((sum, r) => sum + r.rating, 0) / userReviews.length;
      targetUser.rating = Math.round(avg * 10) / 10;
    }

    this.save();
    return newReview;
  },

  getReviewsForUser(email) {
    if (!this.data.reviews) return [];
    return this.data.reviews
      .filter(r => r.targetEmail.toLowerCase() === email.toLowerCase())
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  addReport(report) {
    const newReport = {
      id: 'rep_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      createdAt: new Date().toISOString(),
      ...report
    };

    if (!this.data.reports) this.data.reports = [];
    this.data.reports.push(newReport);
    this.save();
    return newReport;
  }
};

db.init();
