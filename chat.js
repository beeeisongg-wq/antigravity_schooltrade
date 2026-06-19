/**
 * Campus Market - Real-Time Chat Engine (chat.js)
 * Korea University Exclusive Edition
 */

import { db } from './db.js';
import { auth } from './auth.js';

const chatChannel = new BroadcastChannel('campus-market-chat');

// Korea University Centric Bot Profiles
const BOT_PROFILES = {
  'tiger_senior@korea.ac.kr': {
    nickname: '호랑이선배',
    university: '고려대학교',
    scenarios: [
      {
        keywords: ['구매', '살게요', '있나요', '팔렸나요', '안녕하세요'],
        response: '안녕하세요! 네, 아직 판매 중입니다. 보통 하나스퀘어 지하 이마트24 편의점 앞이나 안암역에서 직거래 선호하는데, 언제 시간 괜찮으세요?',
        nextStep: 1
      },
      {
        keywords: ['오늘', '내일', '지금', '시간', '언제', '오전', '오후', '시'],
        response: '좋습니다! 조율해주신 일요일/평일 일정에 맞춰서 나갈게요. 하나스퀘어 앞에서 만나는 걸로 약속하고 바로 예약 걸어두겠습니다.',
        action: (productId) => {
          db.updateProduct(productId, { status: 'reserved' });
          window.dispatchEvent(new CustomEvent('campus-market:product-update', { detail: { productId } }));
        },
        nextStep: 2
      },
      {
        keywords: ['알겠습니다', '감사합니다', '넵', '네', '좋아요'],
        response: '네, 시간 맞춰 뵙겠습니다! 도착해서 메시지 주세요. 감사합니다.',
        action: (productId) => {},
        nextStep: 3
      }
    ]
  },
  'crimson_heart@korea.ac.kr': {
    nickname: '크림슨',
    university: '고려대학교',
    scenarios: [
      {
        keywords: ['네고', '가격', '할인', '깎아', '절충'],
        response: '앗, 네고 문의 주셨네요! 고대 학우분이시니 시원하게 가격 조금 깎아드릴게요. 얼마 정도 생각하고 계신가요?',
        nextStep: 1
      },
      {
        keywords: ['원', '오천원', '만원'],
        response: '좋습니다! 그 가격에 거래 진행할게요. 참살이길 입구 다이소 앞이나 안암역 3번 출구 근처에서 거래 가능한데 괜찮으신가요?',
        nextStep: 2
      },
      {
        keywords: ['참살이', '안암', '다이소', '출구', '정문'],
        response: '네, 좋습니다! 제안하신 장소로 나갈게요. 상품 설명처럼 상태 매우 깨끗하니 마음에 드실 겁니다. 예약 상태로 바로 변경해두겠습니다!',
        action: (productId) => {
          db.updateProduct(productId, { status: 'reserved' });
          window.dispatchEvent(new CustomEvent('campus-market:product-update', { detail: { productId } }));
        },
        nextStep: 3
      }
    ]
  }
};

const botState = {};

export const chat = {
  init() {
    chatChannel.onmessage = (event) => {
      const { type, data } = event.data;
      if (type === 'MESSAGE') {
        const { roomId, message, senderEmail } = data;
        db.init();
        window.dispatchEvent(new CustomEvent('campus-market:new-message', {
          detail: { roomId, message, senderEmail }
        }));
      }
    };
  },

  sendMessage(roomId, text) {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) throw new Error('로그인이 필요합니다.');

    const newMessage = db.addMessage(roomId, currentUser.email, text);
    if (!newMessage) return null;

    chatChannel.postMessage({
      type: 'MESSAGE',
      data: {
        roomId,
        message: newMessage,
        senderEmail: currentUser.email
      }
    });

    const room = db.getChatRoom(roomId);
    const recipientEmail = room.buyerEmail.toLowerCase() === currentUser.email.toLowerCase() ? room.sellerEmail : room.buyerEmail;

    if (BOT_PROFILES[recipientEmail]) {
      this.handleBotResponse(roomId, recipientEmail, text, room.productId);
    }

    return newMessage;
  },

  handleBotResponse(roomId, botEmail, userText, productId) {
    const bot = BOT_PROFILES[botEmail];
    if (!bot) return;

    if (botState[roomId] === undefined) {
      botState[roomId] = 0;
    }

    const currentStep = botState[roomId];
    const scenario = bot.scenarios[currentStep] || bot.scenarios[bot.scenarios.length - 1];

    let matchedScenario = scenario;
    
    if (currentStep < bot.scenarios.length) {
      const match = bot.scenarios.find((step, idx) => 
        idx >= currentStep && step.keywords.some(k => userText.includes(k))
      );
      if (match) {
        matchedScenario = match;
        botState[roomId] = bot.scenarios.indexOf(match) + 1;
      } else {
        botState[roomId] = Math.min(bot.scenarios.length - 1, currentStep + 1);
      }
    }

    setTimeout(() => {
      const botMessage = db.addMessage(roomId, botEmail, matchedScenario.response);
      if (!botMessage) return;

      if (matchedScenario.action) {
        matchedScenario.action(productId);
      }

      chatChannel.postMessage({
        type: 'MESSAGE',
        data: {
          roomId,
          message: botMessage,
          senderEmail: botEmail
        }
      });

      window.dispatchEvent(new CustomEvent('campus-market:new-message', {
        detail: { roomId, message: botMessage, senderEmail: botEmail }
      }));

      db.addNotification(
        auth.getCurrentUser().email,
        `${bot.nickname}님의 대답`,
        matchedScenario.response.substring(0, 30) + '...'
      );
      window.dispatchEvent(new CustomEvent('campus-market:notification'));

    }, 1200 + Math.random() * 800);
  },

  triggerBuyerBotInquiry(productId, userEmail) {
    const product = db.getProduct(productId);
    if (!product) return;

    const bots = Object.keys(BOT_PROFILES).filter(email => email !== userEmail);
    if (bots.length === 0) return;
    const botEmail = bots[Math.floor(Math.random() * bots.length)];
    const bot = BOT_PROFILES[botEmail];

    setTimeout(() => {
      const room = db.createChatRoom(botEmail, productId);
      if (!room) return;

      botState[room.id] = 0;

      const text = `안녕하세요! 고려대 장터에서 [${product.title}] 보고 연락드렸습니다. 상태 좋아 보이는데 아직 안 팔렸나요?`;
      const botMessage = db.addMessage(room.id, botEmail, text);

      chatChannel.postMessage({
        type: 'MESSAGE',
        data: {
          roomId: room.id,
          message: botMessage,
          senderEmail: botEmail
        }
      });

      window.dispatchEvent(new CustomEvent('campus-market:new-room', {
        detail: { room }
      }));

      db.addNotification(
        userEmail,
        `새로운 문의: ${bot.nickname}`,
        `[${product.title}]에 고려대 학우가 문의를 남겼습니다.`
      );
      window.dispatchEvent(new CustomEvent('campus-market:notification'));

    }, 8000 + Math.random() * 4000);
  }
};

chat.init();
