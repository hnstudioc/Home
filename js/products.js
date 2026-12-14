/* ============================================================
   HaNull Studio 포털 — 제품 목록
   ------------------------------------------------------------
   새 앱이나 서비스를 만들면
     1) 저장소 최상위에 폴더를 하나 만들어 사이트를 넣고
     2) 아래 목록에 항목 하나를 추가하면
   포털 첫 화면에 카드가 자동으로 생깁니다.

   순서를 바꾸고 싶으면 아래 배열의 순서만 바꾸면 됩니다.
   ============================================================ */

window.PRODUCTS = [

  {
    id: '88phone',
    name: '88폰',
    tagline: '큰 사진을 누르면 바로 전화가 걸립니다',
    description:
      '전화 거는 일만 남긴 전화 앱입니다. 이름 목록을 훑지 않고 ' +
      '얼굴을 보고 누릅니다. 부모님이 따로 배우지 않으셔도 됩니다.',
    audience: '안드로이드 · 무료',
    url: '88phone/',
    logo: '88phone/image/app-icon.png',
    accent: '#A97E4C',
    /* status: 배지를 없애려면 null 로 두세요.
       tone 은 'live'(초록) · 'pending'(주황) · 'archived'(회색) 중 하나 */
    status: { label: '서비스 중', tone: 'live' }
  },


  {
    id: 'clickslip',
    name: '딸깍포스',
    tagline: '블루투스 영수증 프린터로 주문·결제·영수증·대기표를 한 번에',
    description:
      '휴대폰이나 태블릿과 58mm 블루투스 영수증 프린터만 있으면 메뉴를 누르고 결제하는 순간 ' +
      '영수증과 대기표가 나옵니다. 회원가입도 서버도 없이, 인터넷이 없어도 됩니다.',
    audience: '안드로이드 · 무료로 시작',
    url: 'clickslip/',
    logo: 'clickslip/image/icon.png',
    accent: '#1F6FEB',
    status: { label: '서비스 중', tone: 'live' }
  },

  {
    id: 'lemon',
    name: '레몬',
    tagline: '병의원을 위한 근태·휴가 관리 시스템',
    description:
      '휴대폰으로 출퇴근을 찍고 휴가를 신청하면, 승인과 근태 현황이 한 화면에 모입니다. ' +
      '카카오 알림톡과 AI 도우미를 갖췄고, 병원에 맞춘 커스터마이징도 됩니다.',
    audience: '병의원 · 웹',
    url: 'lemon/',
    logo: 'lemon/image/icon.svg',
    accent: '#1B2440',
    status: { label: '서비스 중', tone: 'live' }
  },

  {
    id: 'screeneagle',
    name: 'ScreenEagle',
    tagline: '화면 움직임 감지 알림 유틸리티',
    description:
      '윈도우 화면에 움직임이 생기면 알려 주는 프로그램입니다. ' +
      '디스코드·텔레그램·슬랙, 그리고 카카오톡 알림톡으로 알림을 보냅니다.',
    audience: 'Windows · 데스크톱',
    url: 'screeneagle/',
    logo: 'image/product-screeneagle.png',
    accent: '#E5A50A',
    status: { label: '서비스 중', tone: 'live' }
  }

];
