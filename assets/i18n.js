/* ==========================================================================
   Lemon Tree (레몬트리) — 🌐 9개 언어 전환 (KO · EN · JA · ZH(繁體) · FR · ES · PT · ID · VI)
   - index.html 의 data-i18n / data-i18n-html / data-i18n-aria / data-i18n-alt /
     data-i18n-count 속성에 언어별 문구를 채웁니다. (기본 HTML은 한국어 원문 그대로)
   - 헤더 .header-actions 첫 자리에 🌐 드롭다운을 만들고, 선택 언어를 localStorage('lt_lang')에 저장합니다.
   - 첫 방문(저장값 없음)에는 navigator.language 로 자동 감지합니다.
   ========================================================================== */
(function () {
  'use strict';

  var LANGS = ['ko', 'en', 'ja', 'zh', 'fr', 'es', 'pt', 'id', 'vi'];
  var LANG_NAME = {
    ko: '한국어 (KO)',
    en: 'English (EN)',
    ja: '日本語 (JA)',
    zh: '繁體中文 (ZH)',
    fr: 'Français (FR)',
    es: 'Español (ES)',
    pt: 'Português (PT)',
    id: 'Bahasa Indonesia (ID)',
    vi: 'Tiếng Việt (VI)'
  };
  /* <html lang> 값 (zh는 대만·홍콩 기준 번체, pt는 브라질) */
  var LANG_TAG = {
    ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hant', fr: 'fr', es: 'es', pt: 'pt-BR', id: 'id', vi: 'vi'
  };
  var STORE_KEY = 'lt_lang';

  var STR = {
    /* ------------------------------------------------------------ 한국어 (원문) */
    ko: {
      'meta.title': '레몬트리 (Lemon Tree) — 하루의 끝에, 한 곡의 온도를',
      'brand.en': '레몬트리 · EMOTIONAL MUSIC',
      'brand.homeAria': '레몬트리 홈',
      'alt.logo': '레몬트리(Lemon tree) 채널 로고',
      'alt.logoShort': '레몬트리 채널 로고',
      'alt.howtv': '하우티비(HowTV) 로고',
      'nav.aria': '주요 메뉴',
      'nav.about': '채널 소개',
      'nav.sounds': '사운드',
      'nav.series': '시리즈',
      'header.privacy': '개인정보처리방침',
      'header.youtube': '유튜브 채널 ↗',
      'header.youtubeShort': '유튜브 채널 ↗',
      'view.pc': 'PC 버전 보기',
      'view.mobile': '모바일 버전 보기',
      'lang.label': '언어 선택',
      'hero.kicker': 'EMOTIONAL MUSIC · NIGHT CAFÉ SESSIONS',
      'hero.title': '하루의 끝에,<br><span class="mark">한 곡의 온도</span>를.',
      'hero.lead': '레몬트리는 <strong>감성 보컬·발라드 · 재즈·로파이 · 연주곡 · 크로스오버 · 조선 힙합</strong>을 모은 감성 음악 채널입니다. 따뜻한 재즈 피아노와 밤을 적시는 목소리, 잔잔한 기타 선율로 하루의 마지막 순간에 온기를 더합니다.',
      'hero.ctaMain': '@LemonTree_kr 바로가기',
      'hero.ctaSub': '사운드 둘러보기 <span>→</span>',
      'hero.metaBrand': '레몬트리 (Lemon Tree)',
      'hero.lpAria': "레몬트리 채널 로고가 가운데 라벨로 붙은 LP 레코드와 'Late Nights, Soft Truths' 슬리브",
      'idx1.k': '01 · FULL PLAYLISTS', 'idx1.title': '오래 듣는 플레이리스트', 'idx1.desc': '카페 BGM부터 재즈·월드·조선까지',
      'idx2.k': '02 · LATE NIGHT VOCAL', 'idx2.title': '감성 보컬 · 발라드', 'idx2.desc': '하루의 끝에 천천히 스며드는 목소리',
      'idx3.k': '03 · JAZZ & LO-FI', 'idx3.title': '재즈 · 로파이', 'idx3.desc': '늦은 밤, 불을 낮춘 방에 어울리는 재즈',
      'idx4.k': '04 · INSTRUMENTAL', 'idx4.title': '연주곡 · 피아노 · 첼로', 'idx4.desc': '가사 없는 피아노·첼로·기타 연주',
      'idx5.k': '05 · CROSSOVER & WORLD', 'idx5.title': '크로스오버 · 월드', 'idx5.desc': '전통의 선율이 세계의 리듬과 만나다',
      'idx6.k': '06 · JOSEON HIP-HOP', 'idx6.title': '조선 힙합 · 발라드', 'idx6.desc': '조선의 감성과 리듬, 힙합과 발라드',
      'sounds.eyebrow': 'SIDE A · SIX SOUNDS',
      'sounds.title': '레몬트리가 담는 여섯 가지 소리',
      'sounds.desc': '감성 보컬부터 재즈·로파이, 연주곡, 크로스오버·월드, 조선 힙합·발라드, 오래 듣는 플레이리스트까지 — 하루의 끝에 어울리는 여섯 가지 소리를 골라 담았습니다.',
      'sounds.link': '유튜브에서 전체 듣기 ↗',
      'card.more': '유튜브에서 듣기 <span>→</span>',
      'card01.tag': 'FULL PLAYLISTS', 'card01.timeline': 'CAFE BGM · JAZZ · WORLD · JOSEON',
      'card01.desc': '카페 배경 음악부터 재즈·월드뮤직·조선까지, 오래 들을 수 있는 긴 플레이리스트를 한곳에 모았습니다.',
      'card02.tag': 'LATE NIGHT VOCAL', 'card02.timeline': 'EMOTIONAL VOCAL · BALLAD',
      'card02.desc': '하루의 끝에 천천히 스며드는 목소리. 잔잔한 발라드와 감성 보컬곡으로 마음의 온도를 맞춥니다.',
      'card03.tag': 'JAZZ & LO-FI', 'card03.timeline': 'WARM JAZZ PIANO · NIGHT VOCAL',
      'card03.desc': '따뜻한 재즈 피아노와 밤을 적시는 보컬, 잔잔한 기타 선율. 늦은 밤 카페의 공기를 닮은 재즈와 로파이입니다.',
      'card04.tag': 'INSTRUMENTAL', 'card04.timeline': 'PIANO · CELLO · GUITAR',
      'card04.desc': '가사 없이 흐르는 피아노와 첼로, 기타 연주. 공부와 휴식을 위한 긴 연주 플레이리스트를 모았습니다.',
      'card05.tag': 'CROSSOVER & WORLD', 'card05.timeline': 'CROSSOVER · WORLD · BALLAD',
      'card05.desc': '감성 발라드에 뉴올리언스 재즈·탱고·플라멩코·포크를 입힌 크로스오버와 월드 뮤직을 모았습니다.',
      'card06.tag': 'JOSEON HIP-HOP & BALLAD', 'card06.timeline': 'JOSEON HIP-HOP · KOREAN HIP-HOP · BALLAD',
      'card06.desc': '조선의 감성과 리듬. 국악과 힙합이 만난 조선 힙합과 <span style="white-space:nowrap">K-힙합</span>, 발라드를 모은 레몬트리의 사운드 프로젝트입니다.',
      'series.eyebrow': 'SERIES · ON THE SHELF',
      'series.title': '다시 펼쳐 듣는 레몬트리 시리즈',
      'series.desc': '밤의 온도를 담은 시리즈를 모았습니다. 단편영화 같은 뮤직비디오부터 잔잔한 재즈, 어쿠스틱 팝까지.',
      'series.link': '유튜브 재생목록 ↗',
      'series.featuredTag': 'FEATURED SERIES',
      'series.featuredAria': 'Late Nights, Soft Truths — 유튜브에서 듣기',
      'series.featuredDesc': '기타 한 대와 목소리로 좀 더 솔직해지는 시간. 늦은 밤의 마음을 담은 레몬트리의 어쿠스틱 팝 시리즈입니다.',
      'series.tagVocal': '감성 보컬',
      'reco.title': '추천곡 {n}곡',
      'reco.aria': '★ 추천곡 | Best Picks 재생목록 유튜브에서 열기',
      'reco.hint': '좌우로 밀어 보기 <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': '레몬트리 추천곡 {n}곡 가로 무한 슬라이드',
      'mq.badge': '★ 추천',
      'mq.thumbAlt': "썸네일",
      'pool.label': '긴 플레이리스트',
      'pool.unit': '편',
      'pool.mo': ' · 각 칸을 좌우로 밀어 보기 <span aria-hidden="true">↔</span>',
      'pool.pc': ' · 밀거나 ‹ › 로 넘기기',
      'stripA.aria': '긴 플레이리스트 2번 칸 — 좌우로 밀어 넘기기',
      'stripB.aria': '긴 플레이리스트 3번 칸 — 좌우로 밀어 넘기기',
      'stripA.navAria': '긴 플레이리스트 2번 칸 넘기기',
      'stripB.navAria': '긴 플레이리스트 3번 칸 넘기기',
      'strip.prev': '이전 플레이리스트',
      'strip.next': '다음 플레이리스트',
      'sn.aria': '레몬트리 재생목록 바로가기',
      'sn.link': '재생목록 전체 보기 ↗',
      'chip.1': '오래 듣는 플레이리스트 <span aria-hidden="true">↗</span>',
      'chip.2': '감성 보컬 · 발라드 <span aria-hidden="true">↗</span>',
      'chip.3': '재즈 · 로파이 <span aria-hidden="true">↗</span>',
      'chip.4': '연주곡 · 피아노 · 첼로 <span aria-hidden="true">↗</span>',
      'chip.5': '크로스오버 · 월드 <span aria-hidden="true">↗</span>',
      'chip.6': '조선 힙합 · 발라드 <span aria-hidden="true">↗</span>',
      'cta.title': '오늘 밤의 마지막 한 곡, <em>Lemon Tree</em>에서.',
      'cta.desc': '구독해 두시면 새 음악이 올라올 때 가장 먼저 만나실 수 있습니다.',
      'cta.btn': '레몬트리 구독하기',
      'sister.aria': '자매 채널 하우티비',
      'sister.eyebrow': 'SISTER CHANNEL',
      'sister.brand': '하우티비 HowTV',
      'sister.item1': '미국·한국 증시 요약',
      'sister.item2': '하우티비 줌인',
      'sister.item3': '실적 발표',
      'sister.pageBtn': '페이지 보기 <span aria-hidden="true">→</span>',
      'sister.ytBtn': '유튜브 <span aria-hidden="true">↗</span>',
      'footer.desc': '감성 보컬·발라드·재즈·로파이·연주곡·크로스오버·월드·조선 힙합·발라드와 오래 듣는 플레이리스트를 모은 감성 음악 채널입니다. 따뜻한 재즈 피아노와 밤을 적시는 목소리로 하루의 끝에 온기를 더합니다.',
      'footer.note': '문의 이메일: lemontree.music.kr@gmail.com · 채널 문의는 유튜브 @LemonTree_kr에서도 받습니다.',
      'footer.h.channel': 'CHANNEL',
      'footer.h.policy': 'POLICY & CONTACT',
      'footer.terms': '이용약관',
      'footer.yt': '유튜브 @LemonTree_kr ↗',
      'footer.contact': '유튜브 채널 문의 · @LemonTree_kr ↗',
      'footer.emailPolicy': '이메일무단수집거부',
      'footer.copy': '© 2026 Lemon Tree (레몬트리). All rights reserved.'
    },

    /* ---------------------------------------------------------------- English */
    en: {
      'meta.title': 'Lemon Tree — At the end of the day, the warmth of a song',
      'brand.en': 'Lemon Tree · Emotional Music',
      'brand.homeAria': 'Lemon Tree home',
      'alt.logo': 'Lemon Tree channel logo',
      'alt.logoShort': 'Lemon Tree channel logo',
      'alt.howtv': 'HowTV logo',
      'nav.aria': 'Main menu',
      'nav.about': 'About',
      'nav.sounds': 'Sounds',
      'nav.series': 'Series',
      'header.privacy': 'Privacy Policy',
      'header.youtube': 'YouTube Channel ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': 'View PC version',
      'view.mobile': 'Mobile version',
      'lang.label': 'Select language',
      'hero.kicker': 'EMOTIONAL MUSIC · NIGHT CAFÉ SESSIONS',
      'hero.title': "At day's end,<br>the <span class=\"mark\">warmth of a song</span>.",
      'hero.lead': 'Lemon Tree is an emotional music channel gathering <strong>soulful vocals & ballads · jazz & lo-fi · instrumentals · crossover · Joseon hip-hop</strong>. Warm jazz piano, voices that settle over the night, and gentle guitar melodies add warmth to the last moments of your day.',
      'hero.ctaMain': 'Go to @LemonTree_kr',
      'hero.ctaSub': 'Explore the sounds <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "An LP record with the Lemon Tree channel logo as its center label, and a 'Late Nights, Soft Truths' sleeve",
      'idx1.k': '01 · FULL PLAYLISTS', 'idx1.title': 'Long-Playing Playlists', 'idx1.desc': 'From café BGM to jazz, world, and Joseon',
      'idx2.k': '02 · LATE NIGHT VOCAL', 'idx2.title': 'Emotional Vocals · Ballads', 'idx2.desc': 'Voices that slowly sink in at the end of the day',
      'idx3.k': '03 · JAZZ & LO-FI', 'idx3.title': 'Jazz · Lo-Fi', 'idx3.desc': 'Jazz for late nights in a softly lit room',
      'idx4.k': '04 · INSTRUMENTAL', 'idx4.title': 'Instrumentals · Piano · Cello', 'idx4.desc': 'Piano, cello, and guitar without words',
      'idx5.k': '05 · CROSSOVER & WORLD', 'idx5.title': 'Crossover · World', 'idx5.desc': 'Traditional melodies meet rhythms from around the world',
      'idx6.k': '06 · JOSEON HIP-HOP', 'idx6.title': 'Joseon Hip-Hop · Ballad', 'idx6.desc': 'The spirit and rhythm of Joseon, in hip-hop and ballad',
      'sounds.eyebrow': 'SIDE A · SIX SOUNDS',
      'sounds.title': 'Six sounds of Lemon Tree',
      'sounds.desc': 'From emotional vocals to jazz & lo-fi, instrumentals, crossover & world, Joseon hip-hop & ballad, and long-playing playlists — six sounds chosen to close your day.',
      'sounds.link': 'Listen to it all on YouTube ↗',
      'card.more': 'Listen on YouTube <span>→</span>',
      'card01.tag': 'FULL PLAYLISTS', 'card01.timeline': 'CAFE BGM · JAZZ · WORLD · JOSEON',
      'card01.desc': 'From café background music to jazz, world music, and Joseon — long playlists you can listen to for hours, all in one place.',
      'card02.tag': 'LATE NIGHT VOCAL', 'card02.timeline': 'EMOTIONAL VOCAL · BALLAD',
      'card02.desc': 'Voices that seep in slowly at the end of the day. Gentle ballads and soulful vocals set the temperature of your heart.',
      'card03.tag': 'JAZZ & LO-FI', 'card03.timeline': 'WARM JAZZ PIANO · NIGHT VOCAL',
      'card03.desc': 'Warm jazz piano, vocals that settle over the night, and gentle guitar melodies. Jazz and lo-fi that feel like the air of a late-night café.',
      'card04.tag': 'INSTRUMENTAL', 'card04.timeline': 'PIANO · CELLO · GUITAR',
      'card04.desc': 'Piano, cello, and guitar flowing without words. Long instrumental playlists for studying and resting.',
      'card05.tag': 'CROSSOVER & WORLD', 'card05.timeline': 'CROSSOVER · WORLD · BALLAD',
      'card05.desc': 'Crossover and world music that dresses emotional ballads in New Orleans jazz, tango, flamenco, and folk.',
      'card06.tag': 'JOSEON HIP-HOP & BALLAD', 'card06.timeline': 'JOSEON HIP-HOP · KOREAN HIP-HOP · BALLAD',
      'card06.desc': 'The spirit and rhythm of Joseon. A Lemon Tree sound project gathering Joseon hip-hop — where Korean traditional music meets hip-hop — <span style="white-space:nowrap">K-hip-hop</span>, and ballads.',
      'series.eyebrow': 'SERIES · ON THE SHELF',
      'series.title': 'Lemon Tree series to open again and again',
      'series.desc': 'A collection of series that hold the warmth of the night. From short-film-like music videos to gentle jazz and acoustic pop.',
      'series.link': 'YouTube playlists ↗',
      'series.featuredTag': 'FEATURED SERIES',
      'series.featuredAria': 'Late Nights, Soft Truths — listen on YouTube',
      'series.featuredDesc': "A time to grow a little more honest with just one guitar and a voice. Lemon Tree's acoustic pop series that holds the heart of late nights.",
      'series.tagVocal': 'Emotional Vocals',
      'reco.title': '{n} Best Picks',
      'reco.aria': '★ Best Picks | Open the Best Picks playlist on YouTube',
      'reco.hint': 'Swipe <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': 'Lemon Tree Best Picks — {n} tracks in an endless horizontal slide',
      'mq.badge': '★ Pick',
      'mq.thumbAlt': "thumbnail",
      'pool.label': 'Long-format',
      'pool.unit': ' playlists',
      'pool.mo': ' · swipe <span aria-hidden="true">↔</span>',
      'pool.pc': ' · drag or tap ‹ › to browse',
      'stripA.aria': 'Long-format column 2 — swipe left and right',
      'stripB.aria': 'Long-format column 3 — swipe left and right',
      'stripA.navAria': 'Browse long-format column 2',
      'stripB.navAria': 'Browse long-format column 3',
      'strip.prev': 'Previous playlist',
      'strip.next': 'Next playlist',
      'sn.aria': 'Lemon Tree playlist shortcuts',
      'sn.link': 'See all playlists ↗',
      'chip.1': 'Long Playlists <span aria-hidden="true">↗</span>',
      'chip.2': 'Vocals · Ballads <span aria-hidden="true">↗</span>',
      'chip.3': 'Jazz · Lo-Fi <span aria-hidden="true">↗</span>',
      'chip.4': 'Instrumentals <span aria-hidden="true">↗</span>',
      'chip.5': 'Crossover · World <span aria-hidden="true">↗</span>',
      'chip.6': 'Joseon Hip-Hop <span aria-hidden="true">↗</span>',
      'cta.title': 'One last song for tonight, <em>from Lemon Tree</em>.',
      'cta.desc': 'Subscribe and be the first to hear each new song.',
      'cta.btn': 'Subscribe to Lemon Tree',
      'sister.aria': 'Sister channel HowTV',
      'sister.eyebrow': 'SISTER CHANNEL',
      'sister.brand': 'HowTV',
      'sister.item1': 'US · Korea market briefings',
      'sister.item2': 'HowTV Zoom-in',
      'sister.item3': 'Earnings',
      'sister.pageBtn': 'Visit page <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': 'An emotional music channel gathering soulful vocals and ballads, jazz and lo-fi, instrumentals, crossover and world music, Joseon hip-hop and ballad, and long-playing playlists. Warm jazz piano and voices that settle over the night add warmth to the end of the day.',
      'footer.note': 'Inquiry email: lemontree.music.kr@gmail.com · Channel inquiries are also welcome on YouTube at @LemonTree_kr.',
      'footer.h.channel': 'CHANNEL',
      'footer.h.policy': 'POLICY & CONTACT',
      'footer.terms': 'Terms of Service',
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': 'Channel inquiries · @LemonTree_kr ↗',
      'footer.emailPolicy': 'Email Collection Policy',
      'footer.copy': '© 2026 Lemon Tree. All rights reserved.'
    },

    /* ---------------------------------------------------------------- 日本語 */
    ja: {
      'meta.title': 'Lemon Tree（レモンツリー）— 一日の終わりに、一曲の温度を',
      'brand.en': 'レモンツリー · エモーショナル・ミュージック',
      'brand.homeAria': 'レモンツリー ホーム',
      'alt.logo': 'レモンツリー（Lemon Tree）チャンネルロゴ',
      'alt.logoShort': 'レモンツリー チャンネルロゴ',
      'alt.howtv': 'HowTV ロゴ',
      'nav.aria': 'メインメニュー',
      'nav.about': 'チャンネル紹介',
      'nav.sounds': 'サウンド',
      'nav.series': 'シリーズ',
      'header.privacy': 'プライバシーポリシー',
      'header.youtube': 'YouTube チャンネル ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': 'PC版を見る',
      'view.mobile': 'モバイル版を見る',
      'lang.label': '言語を選択',
      'hero.kicker': 'エモーショナル・ミュージック · ナイト・カフェ・セッション',
      'hero.title': '一日の終わりに、<br><span class="mark">一曲の温度</span>を。',
      'hero.lead': 'レモンツリーは<strong>感性ボーカル・バラード、ジャズ・ローファイ、インストゥルメンタル、クロスオーバー、朝鮮ヒップホップ</strong>を集めたエモーショナル・ミュージック・チャンネルです。温かなジャズピアノと夜を濡らす歌声、穏やかなギターの旋律が、一日の最後にぬくもりを添えます。',
      'hero.ctaMain': '@LemonTree_kr へ',
      'hero.ctaSub': 'サウンドを見てみる <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "レモンツリーのチャンネルロゴが中央のラベルに貼られたLPレコードと、'Late Nights, Soft Truths' のスリーブ",
      'idx1.k': '01 · フルプレイリスト', 'idx1.title': '長く聴けるプレイリスト', 'idx1.desc': 'カフェBGMからジャズ・ワールド・朝鮮まで',
      'idx2.k': '02 · レイトナイト・ボーカル', 'idx2.title': '感性ボーカル・バラード', 'idx2.desc': '一日の終わりにゆっくりと染みわたる声',
      'idx3.k': '03 · ジャズ＆ローファイ', 'idx3.title': 'ジャズ・ローファイ', 'idx3.desc': '夜更け、灯りを落とした部屋に似合うジャズ',
      'idx4.k': '04 · インストゥルメンタル', 'idx4.title': 'インストゥルメンタル・ピアノ・チェロ', 'idx4.desc': '歌詞のないピアノ・チェロ・ギターの演奏',
      'idx5.k': '05 · クロスオーバー＆ワールド', 'idx5.title': 'クロスオーバー・ワールド', 'idx5.desc': '伝統の旋律が出会う、世界のリズム',
      'idx6.k': '06 · 朝鮮ヒップホップ', 'idx6.title': '朝鮮ヒップホップ・バラード', 'idx6.desc': '朝鮮の感性とリズム、ヒップホップとバラード',
      'sounds.eyebrow': 'SIDE A · 6つのサウンド',
      'sounds.title': 'レモンツリーが届ける6つの音',
      'sounds.desc': '感性ボーカルからジャズ・ローファイ、インストゥルメンタル、クロスオーバー・ワールド、朝鮮ヒップホップ・バラード、長く聴けるプレイリストまで——一日の終わりに寄り添う6つの音を選びました。',
      'sounds.link': 'YouTube でまとめて聴く ↗',
      'card.more': 'YouTube で聴く <span>→</span>',
      'card01.tag': 'フルプレイリスト', 'card01.timeline': 'カフェBGM · ジャズ · ワールド · 朝鮮',
      'card01.desc': 'カフェのBGMからジャズ・ワールドミュージック・朝鮮まで、長時間楽しめるロングプレイリストを一か所に集めました。',
      'card02.tag': 'レイトナイト・ボーカル', 'card02.timeline': 'エモーショナル・ボーカル · バラード',
      'card02.desc': '一日の終わりにゆっくりと染みわたる声。穏やかなバラードと感性あふれるボーカル曲で、心の温度を整えます。',
      'card03.tag': 'ジャズ＆ローファイ', 'card03.timeline': '温かなジャズピアノ · ナイト・ボーカル',
      'card03.desc': '温かなジャズピアノと夜を濡らすボーカル、穏やかなギターの旋律。深夜のカフェの空気をまとったジャズとローファイです。',
      'card04.tag': 'インストゥルメンタル', 'card04.timeline': 'ピアノ · チェロ · ギター',
      'card04.desc': '歌詞のないピアノとチェロ、ギターの演奏。勉強や休息のための長いインストゥルメンタル・プレイリストを集めました。',
      'card05.tag': 'クロスオーバー＆ワールド', 'card05.timeline': 'クロスオーバー · ワールド · バラード',
      'card05.desc': '感性あふれるバラードに、ニューオーリンズ・ジャズ、タンゴ、フラメンコ、フォークをまとわせたクロスオーバーとワールドミュージック。',
      'card06.tag': '朝鮮ヒップホップ＆バラード', 'card06.timeline': '朝鮮ヒップホップ · K-ヒップホップ · バラード',
      'card06.desc': '朝鮮の感性とリズム。国楽とヒップホップが出会った朝鮮ヒップホップ、<span style="white-space:nowrap">K-ヒップホップ</span>、バラードを集めたレモンツリーのサウンド・プロジェクトです。',
      'series.eyebrow': 'SERIES · 棚の上から',
      'series.title': 'もう一度開いて聴く、レモンツリーのシリーズ',
      'series.desc': '夜の温度を閉じ込めたシリーズを集めました。短編映画のようなミュージックビデオから、穏やかなジャズ、アコースティック・ポップまで。',
      'series.link': 'YouTube プレイリスト ↗',
      'series.featuredTag': '注目のシリーズ',
      'series.featuredAria': 'Late Nights, Soft Truths — YouTube で聴く',
      'series.featuredDesc': 'ギター一本と歌声で、もう少しだけ素直になれる時間。深夜の心を閉じ込めたレモンツリーのアコースティック・ポップ・シリーズです。',
      'series.tagVocal': '感性ボーカル',
      'reco.title': 'おすすめ {n}曲',
      'reco.aria': '★ おすすめ | Best Picks プレイリストを YouTube で開く',
      'reco.hint': '左右にスワイプ <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': 'レモンツリーおすすめ{n}曲の横スクロール無限スライド',
      'mq.badge': '★ おすすめ',
      'mq.thumbAlt': "サムネイル",
      'pool.label': 'ロング',
      'pool.unit': '本',
      'pool.mo': ' · 各列を左右にスワイプ <span aria-hidden="true">↔</span>',
      'pool.pc': ' · ドラッグまたは ‹ › で送る',
      'stripA.aria': 'ロングプレイリスト 2列目 — 左右にスワイプ',
      'stripB.aria': 'ロングプレイリスト 3列目 — 左右にスワイプ',
      'stripA.navAria': 'ロングプレイリスト 2列目の送り',
      'stripB.navAria': 'ロングプレイリスト 3列目の送り',
      'strip.prev': '前のプレイリスト',
      'strip.next': '次のプレイリスト',
      'sn.aria': 'レモンツリー プレイリストへのショートカット',
      'sn.link': 'プレイリストをすべて見る ↗',
      'chip.1': 'ロングプレイリスト <span aria-hidden="true">↗</span>',
      'chip.2': 'ボーカル・バラード <span aria-hidden="true">↗</span>',
      'chip.3': 'ジャズ・ローファイ <span aria-hidden="true">↗</span>',
      'chip.4': 'ピアノ・チェロ <span aria-hidden="true">↗</span>',
      'chip.5': 'クロスオーバー <span aria-hidden="true">↗</span>',
      'chip.6': '朝鮮ヒップホップ <span aria-hidden="true">↗</span>',
      'cta.title': '今夜の最後の一曲を、<em>Lemon Tree</em>で。',
      'cta.desc': 'チャンネル登録しておけば、新しい音楽がいち早く届きます。',
      'cta.btn': 'レモンツリーを登録する',
      'sister.aria': '姉妹チャンネル HowTV',
      'sister.eyebrow': '姉妹チャンネル',
      'sister.brand': 'HowTV',
      'sister.item1': '米国・韓国 株式市場のまとめ',
      'sister.item2': 'HowTV ズームイン',
      'sister.item3': '決算発表',
      'sister.pageBtn': 'ページを見る <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': '感性ボーカル・バラード、ジャズ・ローファイ、インストゥルメンタル、クロスオーバー・ワールド、朝鮮ヒップホップ・バラード、そして長く聴けるプレイリストを集めたエモーショナル・ミュージック・チャンネルです。温かなジャズピアノと夜を濡らす歌声で、一日の終わりにぬくもりを添えます。',
      'footer.note': 'お問い合わせメール: lemontree.music.kr@gmail.com · チャンネルへのお問い合わせは YouTube の @LemonTree_kr でも受け付けています。',
      'footer.h.channel': 'CHANNEL',
      'footer.h.policy': 'POLICY & CONTACT',
      'footer.terms': '利用規約',
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': 'チャンネルへのお問い合わせ · @LemonTree_kr ↗',
      'footer.emailPolicy': 'メールアドレス無断収集の拒否',
      'footer.copy': '© 2026 Lemon Tree. All rights reserved.'
    },

    /* ------------------------------------------------- 繁體中文 (台灣・香港) */
    zh: {
      'meta.title': 'Lemon Tree（檸檬樹）— 一日之末，一首歌的溫度',
      'brand.en': 'Lemon Tree · 情感音樂',
      'brand.homeAria': 'Lemon Tree 首頁',
      'alt.logo': 'Lemon Tree（檸檬樹）頻道標誌',
      'alt.logoShort': 'Lemon Tree 頻道標誌',
      'alt.howtv': 'HowTV 標誌',
      'nav.aria': '主要選單',
      'nav.about': '頻道介紹',
      'nav.sounds': '聲音',
      'nav.series': '系列',
      'header.privacy': '隱私權政策',
      'header.youtube': 'YouTube 頻道 ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': '電腦版',
      'view.mobile': '手機版',
      'lang.label': '選擇語言',
      'hero.kicker': '情感音樂 · 深夜咖啡館樂章',
      'hero.title': '一日將盡，<br><span class="mark">一首歌的溫度</span>。',
      'hero.lead': 'Lemon Tree 是一個匯集<strong>情感人聲・抒情、爵士・Lo-Fi、演奏曲、跨界・世界音樂、朝鮮嘻哈</strong>的情感音樂頻道。溫暖的爵士鋼琴、潤濕夜色的嗓音，以及輕柔的吉他旋律，為一天的最後時刻添上暖意。',
      'hero.ctaMain': '前往 @LemonTree_kr',
      'hero.ctaSub': '探索聲音 <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "中央標籤貼有 Lemon Tree 頻道標誌的 LP 唱片，以及 'Late Nights, Soft Truths' 封套",
      'idx1.k': '01 · 完整播放清單', 'idx1.title': '長聽播放清單', 'idx1.desc': '從咖啡館 BGM 到爵士、世界音樂與朝鮮',
      'idx2.k': '02 · 深夜人聲', 'idx2.title': '情感人聲 · 抒情', 'idx2.desc': '在一天結束時緩緩滲入心底的聲音',
      'idx3.k': '03 · 爵士 ＆ Lo-Fi', 'idx3.title': '爵士 · Lo-Fi', 'idx3.desc': '適合深夜、燈光調暗的房間的爵士',
      'idx4.k': '04 · 演奏曲', 'idx4.title': '演奏曲 · 鋼琴 · 大提琴', 'idx4.desc': '沒有歌詞的鋼琴、大提琴與吉他演奏',
      'idx5.k': '05 · 跨界 ＆ 世界音樂', 'idx5.title': '跨界 · 世界音樂', 'idx5.desc': '傳統的旋律與世界的節奏相遇',
      'idx6.k': '06 · 朝鮮嘻哈', 'idx6.title': '朝鮮嘻哈 · 抒情', 'idx6.desc': '朝鮮的情感與節奏，嘻哈與抒情',
      'sounds.eyebrow': 'SIDE A · 六種聲音',
      'sounds.title': 'Lemon Tree 的六種聲音',
      'sounds.desc': '從情感人聲到爵士・Lo-Fi、演奏曲、跨界・世界音樂、朝鮮嘻哈・抒情，以及長聽播放清單——為您精選六種適合一天結束時聆聽的聲音。',
      'sounds.link': '在 YouTube 上聆聽全部 ↗',
      'card.more': '在 YouTube 聆聽 <span>→</span>',
      'card01.tag': '完整播放清單', 'card01.timeline': '咖啡館 BGM · 爵士 · 世界 · 朝鮮',
      'card01.desc': '從咖啡館背景音樂到爵士、世界音樂與朝鮮，長時間聆聽的長篇播放清單都收在這裡。',
      'card02.tag': '深夜人聲', 'card02.timeline': '情感人聲 · 抒情',
      'card02.desc': '在一天結束時緩緩滲入心底的聲音。以溫柔的抒情曲與情感人聲，為心情調到剛剛好的溫度。',
      'card03.tag': '爵士 ＆ Lo-Fi', 'card03.timeline': '溫暖爵士鋼琴 · 深夜人聲',
      'card03.desc': '溫暖的爵士鋼琴、潤濕夜色的嗓音，以及輕柔的吉他旋律。如同深夜咖啡館空氣般的爵士與 Lo-Fi。',
      'card04.tag': '演奏曲', 'card04.timeline': '鋼琴 · 大提琴 · 吉他',
      'card04.desc': '沒有歌詞、靜靜流動的鋼琴、大提琴與吉他演奏。為讀書與休憩而準備的長篇演奏播放清單。',
      'card05.tag': '跨界 ＆ 世界音樂', 'card05.timeline': '跨界 · 世界音樂 · 抒情',
      'card05.desc': '為情感抒情披上紐奧良爵士、探戈、佛朗明哥與民謠色彩的跨界與世界音樂。',
      'card06.tag': '朝鮮嘻哈 ＆ 抒情', 'card06.timeline': '朝鮮嘻哈 · K-嘻哈 · 抒情',
      'card06.desc': '朝鮮的情感與節奏。結合韓國傳統音樂與嘻哈的朝鮮嘻哈、<span style="white-space:nowrap">K-嘻哈</span>與抒情，是 Lemon Tree 的音樂企劃。',
      'series.eyebrow': 'SERIES · 書架上的系列',
      'series.title': '值得反覆聆聽的 Lemon Tree 系列',
      'series.desc': '收藏了帶著夜晚溫度的系列。從像短片般的音樂錄影帶，到溫柔的爵士與原聲流行。',
      'series.link': 'YouTube 播放清單 ↗',
      'series.featuredTag': '精選系列',
      'series.featuredAria': 'Late Nights, Soft Truths — 在 YouTube 聆聽',
      'series.featuredDesc': '用一把吉他與歌聲，讓心再坦率一些的時刻。收錄深夜心情的 Lemon Tree 原聲流行系列。',
      'series.tagVocal': '情感人聲',
      'reco.title': '推薦曲 {n} 首',
      'reco.aria': '★ 推薦曲 | 在 YouTube 開啟 Best Picks 播放清單',
      'reco.hint': '左右滑動 <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': 'Lemon Tree 推薦曲 {n} 首，橫向無限輪播',
      'mq.badge': '★ 推薦',
      'mq.thumbAlt': "縮圖",
      'pool.label': '長篇',
      'pool.unit': '部',
      'pool.mo': ' · 左右滑動每一列 <span aria-hidden="true">↔</span>',
      'pool.pc': ' · 拖曳或按 ‹ › 切換',
      'stripA.aria': '長篇播放清單第 2 欄 — 左右滑動',
      'stripB.aria': '長篇播放清單第 3 欄 — 左右滑動',
      'stripA.navAria': '切換長篇播放清單第 2 欄',
      'stripB.navAria': '切換長篇播放清單第 3 欄',
      'strip.prev': '上一張播放清單',
      'strip.next': '下一張播放清單',
      'sn.aria': 'Lemon Tree 播放清單快速連結',
      'sn.link': '查看全部播放清單 ↗',
      'chip.1': '長聽播放清單 <span aria-hidden="true">↗</span>',
      'chip.2': '情感人聲・抒情 <span aria-hidden="true">↗</span>',
      'chip.3': '爵士・Lo-Fi <span aria-hidden="true">↗</span>',
      'chip.4': '演奏曲・鋼琴 <span aria-hidden="true">↗</span>',
      'chip.5': '跨界・世界音樂 <span aria-hidden="true">↗</span>',
      'chip.6': '朝鮮嘻哈・抒情 <span aria-hidden="true">↗</span>',
      'cta.title': '今晚的最後一首，<em>來自 Lemon Tree</em>。',
      'cta.desc': '訂閱後，新歌上線時您將第一時間收到。',
      'cta.btn': '訂閱 Lemon Tree',
      'sister.aria': '姊妹頻道 HowTV',
      'sister.eyebrow': '姊妹頻道',
      'sister.brand': 'HowTV',
      'sister.item1': '美國・韓國 股市摘要',
      'sister.item2': 'HowTV Zoom-in',
      'sister.item3': '財報公布',
      'sister.pageBtn': '前往頁面 <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': '匯集情感人聲・抒情、爵士・Lo-Fi、演奏曲、跨界・世界音樂、朝鮮嘻哈・抒情與長聽播放清單的情感音樂頻道。以溫暖的爵士鋼琴與潤濕夜色的嗓音，為一天的最後時刻添上暖意。',
      'footer.note': '洽詢電子郵件：lemontree.music.kr@gmail.com · 頻道洽詢也可透過 YouTube @LemonTree_kr 與我們聯繫。',
      'footer.h.channel': 'CHANNEL',
      'footer.h.policy': 'POLICY & CONTACT',
      'footer.terms': '服務條款',
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': '頻道洽詢 · @LemonTree_kr ↗',
      'footer.emailPolicy': '禁止未經授權收集電子郵件',
      'footer.copy': '© 2026 Lemon Tree. 版權所有。'
    },

    /* -------------------------------------------------------------- Français */
    fr: {
      'meta.title': "Lemon Tree — Au bout de la journée, la chaleur d'une chanson",
      'brand.en': 'Lemon Tree · Musique émotionnelle',
      'brand.homeAria': 'Accueil Lemon Tree',
      'alt.logo': 'Logo de la chaîne Lemon Tree',
      'alt.logoShort': 'Logo de la chaîne Lemon Tree',
      'alt.howtv': 'Logo HowTV',
      'nav.aria': 'Menu principal',
      'nav.about': 'À propos',
      'nav.sounds': 'Sons',
      'nav.series': 'Séries',
      'header.privacy': 'Confidentialité',
      'header.youtube': 'Chaîne YouTube ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': 'Version PC',
      'view.mobile': 'Version mobile',
      'lang.label': 'Choisir la langue',
      'hero.kicker': 'MUSIQUE ÉMOTIONNELLE · SESSIONS DE CAFÉ NOCTURNE',
      'hero.title': 'Au bout de la journée,<br>la <span class="mark">chaleur</span><br><span class="mark">d\'une chanson</span>.',
      'hero.lead': 'Lemon Tree est une chaîne de musique émotionnelle qui réunit <strong>voix sensibles et ballades · jazz et lo-fi · instrumentaux · crossover · hip-hop Joseon</strong>. Un piano jazz chaleureux, des voix qui se déposent sur la nuit et de douces mélodies de guitare réchauffent les derniers instants de la journée.',
      'hero.ctaMain': 'Aller sur @LemonTree_kr',
      'hero.ctaSub': 'Découvrir les sons <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "Un disque vinyle LP avec le logo de la chaîne Lemon Tree au centre, et une pochette « Late Nights, Soft Truths »",
      'idx1.k': '01 · PLAYLISTS LONGUES', 'idx1.title': 'Playlists à écouter longtemps', 'idx1.desc': 'Du BGM de café au jazz, au monde et au Joseon',
      'idx2.k': '02 · VOIX DE NUIT', 'idx2.title': 'Voix sensibles · Ballades', 'idx2.desc': 'Des voix qui infusent lentement au bout de la journée',
      'idx3.k': '03 · JAZZ & LO-FI', 'idx3.title': 'Jazz · Lo-Fi', 'idx3.desc': 'Un jazz pour les nuits tardives, dans une pièce aux lumières tamisées',
      'idx4.k': '04 · INSTRUMENTAUX', 'idx4.title': 'Instrumentaux · Piano · Violoncelle', 'idx4.desc': 'Piano, violoncelle et guitare sans paroles',
      'idx5.k': '05 · CROSSOVER & MONDE', 'idx5.title': 'Crossover · Musiques du monde', 'idx5.desc': 'Les mélodies traditionnelles rencontrent les rythmes du monde',
      'idx6.k': '06 · HIP-HOP JOSEON', 'idx6.title': 'Hip-hop Joseon · Ballade', 'idx6.desc': "L'âme et le rythme de Joseon, entre hip-hop et ballade",
      'sounds.eyebrow': 'FACE A · SIX SONORITÉS',
      'sounds.title': 'Les six sonorités de Lemon Tree',
      'sounds.desc': "Des voix sensibles au jazz et lo-fi, aux instrumentaux, au crossover et aux musiques du monde, au hip-hop et à la ballade Joseon, jusqu'aux longues playlists — six sonorités choisies pour la fin de votre journée.",
      'sounds.link': 'Tout écouter sur YouTube ↗',
      'card.more': 'Écouter sur YouTube <span>→</span>',
      'card01.tag': 'PLAYLISTS LONGUES', 'card01.timeline': 'BGM DE CAFÉ · JAZZ · MONDE · JOSEON',
      'card01.desc': "De la musique d'ambiance de café au jazz, aux musiques du monde et au Joseon — de longues playlists à écouter pendant des heures, réunies au même endroit.",
      'card02.tag': 'VOIX DE NUIT', 'card02.timeline': 'VOIX SENSIBLE · BALLADE',
      'card02.desc': 'Des voix qui infusent lentement au bout de la journée. Des ballades douces et des chansons à voix sensible règlent la température du cœur.',
      'card03.tag': 'JAZZ & LO-FI', 'card03.timeline': 'PIANO JAZZ CHALEUREUX · VOIX DE NUIT',
      'card03.desc': "Un piano jazz chaleureux, des voix qui se déposent sur la nuit, de douces mélodies de guitare. Un jazz et un lo-fi qui ont l'air d'un café de nuit.",
      'card04.tag': 'INSTRUMENTAUX', 'card04.timeline': 'PIANO · VIOLONCELLE · GUITARE',
      'card04.desc': 'Un piano, un violoncelle et une guitare qui coulent sans paroles. De longues playlists instrumentales pour étudier et se reposer.',
      'card05.tag': 'CROSSOVER & MONDE', 'card05.timeline': 'CROSSOVER · MONDE · BALLADE',
      'card05.desc': 'Un crossover et des musiques du monde qui habillent la ballade sensible de jazz de La Nouvelle-Orléans, de tango, de flamenco et de folk.',
      'card06.tag': 'HIP-HOP JOSEON & BALLADE', 'card06.timeline': 'HIP-HOP JOSEON · HIP-HOP CORÉEN · BALLADE',
      'card06.desc': "L'âme et le rythme de Joseon. Un projet sonore de Lemon Tree qui réunit le hip-hop Joseon — où la musique traditionnelle coréenne rencontre le hip-hop —, le <span style='white-space:nowrap'>K-hip-hop</span> et la ballade.",
      'series.eyebrow': "SÉRIES · SUR L'ÉTAGÈRE",
      'series.title': 'Les séries Lemon Tree à réécouter encore',
      'series.desc': 'Une sélection de séries qui gardent la température de la nuit. Des clips comme des courts-métrages au jazz doux et à la pop acoustique.',
      'series.link': 'Playlists YouTube ↗',
      'series.featuredTag': 'SÉRIE EN VEDETTE',
      'series.featuredAria': 'Late Nights, Soft Truths — écouter sur YouTube',
      'series.featuredDesc': "Un moment pour être un peu plus sincère, avec une guitare et une voix. La série de pop acoustique de Lemon Tree qui porte le cœur des nuits tardives.",
      'series.tagVocal': 'Voix sensible',
      'reco.title': 'Sélection · {n} titres',
      'reco.aria': '★ Sélection | Ouvrir la playlist Best Picks sur YouTube',
      'reco.hint': 'Glisser <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': 'Les {n} titres favoris de Lemon Tree en défilement horizontal infini',
      'mq.badge': '★ Choix',
      'mq.thumbAlt': "miniature",
      'pool.label': 'Format long',
      'pool.unit': ' playlists',
      'pool.mo': ' · glisser <span aria-hidden="true">↔</span>',
      'pool.pc': ' · glisser ou utiliser ‹ ›',
      'stripA.aria': 'Format long, colonne 2 — glisser de gauche à droite',
      'stripB.aria': 'Format long, colonne 3 — glisser de gauche à droite',
      'stripA.navAria': 'Parcourir la colonne 2 du format long',
      'stripB.navAria': 'Parcourir la colonne 3 du format long',
      'strip.prev': 'Playlist précédente',
      'strip.next': 'Playlist suivante',
      'sn.aria': 'Raccourcis vers les playlists Lemon Tree',
      'sn.link': 'Voir toutes les playlists ↗',
      'chip.1': 'Longues playlists <span aria-hidden="true">↗</span>',
      'chip.2': 'Voix & ballades <span aria-hidden="true">↗</span>',
      'chip.3': 'Jazz · Lo-Fi <span aria-hidden="true">↗</span>',
      'chip.4': 'Instrumentaux <span aria-hidden="true">↗</span>',
      'chip.5': 'Crossover · Monde <span aria-hidden="true">↗</span>',
      'chip.6': 'Hip-hop Joseon <span aria-hidden="true">↗</span>',
      'cta.title': 'La dernière chanson de ce soir, <em>par Lemon Tree</em>.',
      'cta.desc': 'Abonnez-vous pour découvrir chaque nouvelle musique en premier.',
      'cta.btn': "S'abonner à Lemon Tree",
      'sister.aria': 'Chaîne sœur HowTV',
      'sister.eyebrow': 'CHAÎNE SŒUR',
      'sister.brand': 'HowTV',
      'sister.item1': 'Résumés des marchés US et coréen',
      'sister.item2': 'HowTV Zoom-in',
      'sister.item3': 'Résultats',
      'sister.pageBtn': 'Voir la page <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': 'Une chaîne de musique émotionnelle qui réunit voix sensibles et ballades, jazz et lo-fi, instrumentaux, crossover et musiques du monde, hip-hop et ballade Joseon, et longues playlists. Un piano jazz chaleureux et des voix qui se déposent sur la nuit ajoutent de la chaleur au bout de la journée.',
      'footer.note': 'E-mail de contact : lemontree.music.kr@gmail.com · Vous pouvez aussi nous contacter sur YouTube à @LemonTree_kr.',
      'footer.h.channel': 'CHAÎNE',
      'footer.h.policy': 'POLITIQUE & CONTACT',
      'footer.terms': "Conditions d'utilisation",
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': 'Contact chaîne · @LemonTree_kr ↗',
      'footer.emailPolicy': 'Politique de collecte des e-mails',
      'footer.copy': '© 2026 Lemon Tree. Tous droits réservés.'
    },

    /* -------------------------------------------------------------- Español */
    es: {
      'meta.title': 'Lemon Tree — Al final del día, la temperatura de una canción',
      'brand.en': 'Lemon Tree · Música emocional',
      'brand.homeAria': 'Inicio de Lemon Tree',
      'alt.logo': 'Logotipo del canal Lemon Tree',
      'alt.logoShort': 'Logotipo del canal Lemon Tree',
      'alt.howtv': 'Logotipo de HowTV',
      'nav.aria': 'Menú principal',
      'nav.about': 'Acerca de',
      'nav.sounds': 'Sonidos',
      'nav.series': 'Series',
      'header.privacy': 'Privacidad',
      'header.youtube': 'Canal de YouTube ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': 'Versión PC',
      'view.mobile': 'Versión móvil',
      'lang.label': 'Elegir idioma',
      'hero.kicker': 'MÚSICA EMOCIONAL · SESIONES DE CAFÉ NOCTURNO',
      'hero.title': 'Al final del día,<br>la <span class="mark">temperatura de</span><br><span class="mark">una canción</span>.',
      'hero.lead': 'Lemon Tree es un canal de música emocional que reúne <strong>voces emotivas y baladas · jazz y lo-fi · instrumentales · crossover · hip-hop de Joseon</strong>. Un piano de jazz cálido, voces que se posan sobre la noche y suaves melodías de guitarra añaden calidez al final del día.',
      'hero.ctaMain': 'Ir a @LemonTree_kr',
      'hero.ctaSub': 'Explorar los sonidos <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "Un disco de vinilo LP con el logotipo del canal Lemon Tree en la etiqueta central y una funda 'Late Nights, Soft Truths'",
      'idx1.k': '01 · PLAYLISTS LARGAS', 'idx1.title': 'Playlists para escuchar largo', 'idx1.desc': 'Del BGM de café al jazz, el mundo y Joseon',
      'idx2.k': '02 · VOZ NOCTURNA', 'idx2.title': 'Voces emotivas · Baladas', 'idx2.desc': 'Voces que se filtran despacio al final del día',
      'idx3.k': '03 · JAZZ Y LO-FI', 'idx3.title': 'Jazz · Lo-Fi', 'idx3.desc': 'Jazz para la noche tardía en una habitación con luz tenue',
      'idx4.k': '04 · INSTRUMENTALES', 'idx4.title': 'Instrumentales · Piano · Chelo', 'idx4.desc': 'Piano, chelo y guitarra sin palabras',
      'idx5.k': '05 · CROSSOVER Y MUNDO', 'idx5.title': 'Crossover · Música del mundo', 'idx5.desc': 'Melodías tradicionales que se encuentran con ritmos del mundo',
      'idx6.k': '06 · HIP-HOP DE JOSEON', 'idx6.title': 'Hip-hop de Joseon · Balada', 'idx6.desc': 'El sentir y el ritmo de Joseon, entre hip-hop y balada',
      'sounds.eyebrow': 'LADO A · SEIS SONIDOS',
      'sounds.title': 'Los seis sonidos de Lemon Tree',
      'sounds.desc': 'Desde voces emotivas hasta jazz y lo-fi, instrumentales, crossover y música del mundo, hip-hop y balada de Joseon, y playlists largas: seis sonidos elegidos para el final del día.',
      'sounds.link': 'Escuchar todo en YouTube ↗',
      'card.more': 'Escuchar en YouTube <span>→</span>',
      'card01.tag': 'PLAYLISTS LARGAS', 'card01.timeline': 'BGM DE CAFÉ · JAZZ · MUNDO · JOSEON',
      'card01.desc': 'Del BGM de café al jazz, la música del mundo y Joseon: playlists largas para escuchar durante horas, reunidas en un solo lugar.',
      'card02.tag': 'VOZ DE MEDIANOCHE', 'card02.timeline': 'VOZ EMOTIVA · BALADA',
      'card02.desc': 'Voces que se filtran despacio al final del día. Baladas serenas y canciones de voz emotiva ponen a punto la temperatura del corazón.',
      'card03.tag': 'JAZZ Y LO-FI', 'card03.timeline': 'PIANO DE JAZZ CÁLIDO · VOZ NOCTURNA',
      'card03.desc': 'Piano de jazz cálido, voces que se posan sobre la noche y suaves melodías de guitarra. Jazz y lo-fi con el aire de un café de noche.',
      'card04.tag': 'INSTRUMENTALES', 'card04.timeline': 'PIANO · CHELO · GUITARRA',
      'card04.desc': 'Piano, chelo y guitarra que fluyen sin palabras. Playlists instrumentales largas para estudiar y descansar.',
      'card05.tag': 'CROSSOVER Y MUNDO', 'card05.timeline': 'CROSSOVER · MUNDO · BALADA',
      'card05.desc': 'Crossover y música del mundo que visten la balada emotiva con jazz de Nueva Orleans, tango, flamenco y folk.',
      'card06.tag': 'HIP-HOP DE JOSEON Y BALADA', 'card06.timeline': 'HIP-HOP DE JOSEON · HIP-HOP COREANO · BALADA',
      'card06.desc': 'El sentir y el ritmo de Joseon. Un proyecto sonoro de Lemon Tree que reúne el hip-hop de Joseon —donde la música tradicional coreana se encuentra con el hip-hop—, el <span style="white-space:nowrap">K-hip-hop</span> y la balada.',
      'series.eyebrow': 'SERIES · EN EL ESTANTE',
      'series.title': 'Series de Lemon Tree para volver a escuchar',
      'series.desc': 'Una colección de series que guardan la temperatura de la noche. De videos musicales como cortometrajes al jazz sereno y el pop acústico.',
      'series.link': 'Playlists de YouTube ↗',
      'series.featuredTag': 'SERIE DESTACADA',
      'series.featuredAria': 'Late Nights, Soft Truths — escuchar en YouTube',
      'series.featuredDesc': 'Un momento para ser un poco más sincero con una sola guitarra y una voz. La serie de pop acústico de Lemon Tree que guarda el corazón de la noche.',
      'series.tagVocal': 'Voz emotiva',
      'reco.title': '{n} recomendadas',
      'reco.aria': '★ Recomendados | Abrir la playlist Best Picks en YouTube',
      'reco.hint': 'Desliza <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': 'Las {n} canciones recomendadas de Lemon Tree en desplazamiento horizontal infinito',
      'mq.badge': '★ Recom.',
      'mq.thumbAlt': "miniatura",
      'pool.label': 'Formato largo',
      'pool.unit': ' listas',
      'pool.mo': ' · desliza cada columna <span aria-hidden="true">↔</span>',
      'pool.pc': ' · arrastra o usa ‹ ›',
      'stripA.aria': 'Formato largo, columna 2 — desliza de lado a lado',
      'stripB.aria': 'Formato largo, columna 3 — desliza de lado a lado',
      'stripA.navAria': 'Recorrer la columna 2 del formato largo',
      'stripB.navAria': 'Recorrer la columna 3 del formato largo',
      'strip.prev': 'Playlist anterior',
      'strip.next': 'Playlist siguiente',
      'sn.aria': 'Accesos a las playlists de Lemon Tree',
      'sn.link': 'Ver todas las playlists ↗',
      'chip.1': 'Playlists largas <span aria-hidden="true">↗</span>',
      'chip.2': 'Voces · Baladas <span aria-hidden="true">↗</span>',
      'chip.3': 'Jazz · Lo-Fi <span aria-hidden="true">↗</span>',
      'chip.4': 'Instrumentales <span aria-hidden="true">↗</span>',
      'chip.5': 'Crossover · Mundo <span aria-hidden="true">↗</span>',
      'chip.6': 'Hip-hop Joseon <span aria-hidden="true">↗</span>',
      'cta.title': 'La última canción de esta noche, <em>en Lemon Tree</em>.',
      'cta.desc': 'Suscríbete y serás el primero en escuchar cada nueva canción.',
      'cta.btn': 'Suscribirse a Lemon Tree',
      'sister.aria': 'Canal hermano HowTV',
      'sister.eyebrow': 'CANAL HERMANO',
      'sister.brand': 'HowTV',
      'sister.item1': 'Resúmenes de mercados de EE. UU. y Corea',
      'sister.item2': 'HowTV Zoom-in',
      'sister.item3': 'Resultados trimestrales',
      'sister.pageBtn': 'Ver página <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': 'Un canal de música emocional que reúne voces emotivas y baladas, jazz y lo-fi, instrumentales, crossover y música del mundo, hip-hop y balada de Joseon, y playlists largas. Piano de jazz cálido y voces que se posan sobre la noche añaden calidez al final del día.',
      'footer.note': 'Correo de contacto: lemontree.music.kr@gmail.com · También puedes escribirnos en YouTube a @LemonTree_kr.',
      'footer.h.channel': 'CANAL',
      'footer.h.policy': 'POLÍTICA Y CONTACTO',
      'footer.terms': 'Términos del servicio',
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': 'Consultas del canal · @LemonTree_kr ↗',
      'footer.emailPolicy': 'Política de recopilación de correos electrónicos',
      'footer.copy': '© 2026 Lemon Tree. Todos los derechos reservados.'
    },

    /* -------------------------------------------------------------- Português */
    pt: {
      'meta.title': 'Lemon Tree — No fim do dia, a temperatura de uma canção',
      'brand.en': 'Lemon Tree · Música emocional',
      'brand.homeAria': 'Início Lemon Tree',
      'alt.logo': 'Logotipo do canal Lemon Tree',
      'alt.logoShort': 'Logotipo do canal Lemon Tree',
      'alt.howtv': 'Logotipo da HowTV',
      'nav.aria': 'Menu principal',
      'nav.about': 'Sobre',
      'nav.sounds': 'Sons',
      'nav.series': 'Séries',
      'header.privacy': 'Privacidade',
      'header.youtube': 'Canal no YouTube ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': 'Versão PC',
      'view.mobile': 'Versão móvel',
      'lang.label': 'Escolher idioma',
      'hero.kicker': 'MÚSICA EMOCIONAL · SESSÕES DE CAFÉ NOTURNO',
      'hero.title': 'No fim do dia,<br>a <span class="mark">temperatura</span><br><span class="mark">de uma canção</span>.',
      'hero.lead': 'Lemon Tree é um canal de música emocional que reúne <strong>vocais e baladas emocionantes · jazz e lo-fi · instrumentais · crossover · hip-hop Joseon</strong>. Piano de jazz caloroso, vozes que embalam a noite e melodias suaves de violão trazem aconchego ao fim do seu dia.',
      'hero.ctaMain': 'Ir para @LemonTree_kr',
      'hero.ctaSub': 'Explorar os sons <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "Um disco de vinil LP com o logotipo do canal Lemon Tree na etiqueta central e a capa 'Late Nights, Soft Truths'",
      'idx1.k': '01 · PLAYLISTS LONGAS', 'idx1.title': 'Playlists para ouvir por horas', 'idx1.desc': 'Do BGM de café ao jazz, mundo e Joseon',
      'idx2.k': '02 · VOCAL MADRUGADA', 'idx2.title': 'Vocais emocionantes · Baladas', 'idx2.desc': 'Vozes que se infiltram devagar no fim do dia',
      'idx3.k': '03 · JAZZ E LO-FI', 'idx3.title': 'Jazz · Lo-Fi', 'idx3.desc': 'Jazz para noites tardias em um quarto de luz baixa',
      'idx4.k': '04 · INSTRUMENTAIS', 'idx4.title': 'Instrumentais · Piano · Violoncelo', 'idx4.desc': 'Piano, violoncelo e violão sem palavras',
      'idx5.k': '05 · CROSSOVER E MUNDO', 'idx5.title': 'Crossover · Música do mundo', 'idx5.desc': 'Melodias tradicionais encontram os ritmos do mundo',
      'idx6.k': '06 · HIP-HOP JOSEON', 'idx6.title': 'Hip-hop Joseon · Balada', 'idx6.desc': 'A alma e o ritmo de Joseon, entre hip-hop e balada',
      'sounds.eyebrow': 'LADO A · SEIS SONS',
      'sounds.title': 'Os seis sons da Lemon Tree',
      'sounds.desc': 'De vocais emocionantes a jazz e lo-fi, instrumentais, crossover e música do mundo, hip-hop e balada Joseon, e playlists longas — seis sons escolhidos para o fim do seu dia.',
      'sounds.link': 'Ouvir tudo no YouTube ↗',
      'card.more': 'Ouvir no YouTube <span>→</span>',
      'card01.tag': 'PLAYLISTS LONGAS', 'card01.timeline': 'BGM DE CAFÉ · JAZZ · MUNDO · JOSEON',
      'card01.desc': 'Do BGM de café ao jazz, à música do mundo e a Joseon — playlists longas para ouvir por horas, reunidas em um só lugar.',
      'card02.tag': 'VOCAL DA MADRUGADA', 'card02.timeline': 'VOCAL EMOCIONANTE · BALADA',
      'card02.desc': 'Vozes que se infiltram devagar no fim do dia. Baladas suaves e canções de vocal emocionante ajustam a temperatura do coração.',
      'card03.tag': 'JAZZ E LO-FI', 'card03.timeline': 'PIANO DE JAZZ CALOROSO · VOCAL NOTURNO',
      'card03.desc': 'Piano de jazz caloroso, vocais que embalam a noite e melodias suaves de violão. Jazz e lo-fi com o clima de um café na madrugada.',
      'card04.tag': 'INSTRUMENTAIS', 'card04.timeline': 'PIANO · VIOLONCELO · VIOLÃO',
      'card04.desc': 'Piano, violoncelo e violão que fluem sem palavras. Playlists instrumentais longas para estudar e descansar.',
      'card05.tag': 'CROSSOVER E MUNDO', 'card05.timeline': 'CROSSOVER · MUNDO · BALADA',
      'card05.desc': 'Crossover e música do mundo que vestem a balada emocionante com jazz de Nova Orleans, tango, flamenco e folk.',
      'card06.tag': 'HIP-HOP JOSEON E BALADA', 'card06.timeline': 'HIP-HOP JOSEON · HIP-HOP COREANO · BALADA',
      'card06.desc': 'A alma e o ritmo de Joseon. Um projeto sonoro da Lemon Tree que reúne o hip-hop Joseon — onde a música tradicional coreana encontra o hip-hop —, o <span style="white-space:nowrap">K-hip-hop</span> e a balada.',
      'series.eyebrow': 'SÉRIES · NA ESTANTE',
      'series.title': 'Séries da Lemon Tree para ouvir de novo',
      'series.desc': 'Uma coleção de séries que guardam a temperatura da noite. De clipes com cara de curta-metragem ao jazz suave e ao pop acústico.',
      'series.link': 'Playlists do YouTube ↗',
      'series.featuredTag': 'SÉRIE EM DESTAQUE',
      'series.featuredAria': 'Late Nights, Soft Truths — ouvir no YouTube',
      'series.featuredDesc': 'Um momento para ficar um pouco mais sincero com um violão e uma voz. A série de pop acústico da Lemon Tree que guarda o coração das noites tardias.',
      'series.tagVocal': 'Vocal emocionante',
      'reco.title': '{n} recomendadas',
      'reco.aria': '★ Recomendadas | Abrir a playlist Best Picks no YouTube',
      'reco.hint': 'Deslize <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': 'As {n} faixas recomendadas da Lemon Tree em rolagem horizontal infinita',
      'mq.badge': '★ Destaque',
      'mq.thumbAlt': "miniatura",
      'pool.label': 'Formato longo',
      'pool.unit': ' playlists',
      'pool.mo': ' · deslize cada coluna <span aria-hidden="true">↔</span>',
      'pool.pc': ' · arraste ou use ‹ ›',
      'stripA.aria': 'Formato longo, coluna 2 — deslize para os lados',
      'stripB.aria': 'Formato longo, coluna 3 — deslize para os lados',
      'stripA.navAria': 'Percorrer a coluna 2 do formato longo',
      'stripB.navAria': 'Percorrer a coluna 3 do formato longo',
      'strip.prev': 'Playlist anterior',
      'strip.next': 'Próxima playlist',
      'sn.aria': 'Atalhos para as playlists da Lemon Tree',
      'sn.link': 'Ver todas as playlists ↗',
      'chip.1': 'Playlists longas <span aria-hidden="true">↗</span>',
      'chip.2': 'Vocais · Baladas <span aria-hidden="true">↗</span>',
      'chip.3': 'Jazz · Lo-Fi <span aria-hidden="true">↗</span>',
      'chip.4': 'Instrumentais <span aria-hidden="true">↗</span>',
      'chip.5': 'Crossover · Mundo <span aria-hidden="true">↗</span>',
      'chip.6': 'Hip-hop Joseon <span aria-hidden="true">↗</span>',
      'cta.title': 'A última canção desta noite, <em>na Lemon Tree</em>.',
      'cta.desc': 'Inscreva-se e seja o primeiro a ouvir cada música nova.',
      'cta.btn': 'Inscrever-se na Lemon Tree',
      'sister.aria': 'Canal irmão HowTV',
      'sister.eyebrow': 'CANAL IRMÃO',
      'sister.brand': 'HowTV',
      'sister.item1': 'Resumos dos mercados dos EUA e da Coreia',
      'sister.item2': 'HowTV Zoom-in',
      'sister.item3': 'Divulgação de resultados',
      'sister.pageBtn': 'Ver página <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': 'Um canal de música emocional que reúne vocais e baladas emocionantes, jazz e lo-fi, instrumentais, crossover e música do mundo, hip-hop e balada Joseon, e playlists longas. Piano de jazz caloroso e vozes que embalam a noite trazem aconchego ao fim do dia.',
      'footer.note': 'E-mail de contato: lemontree.music.kr@gmail.com · Você também pode falar conosco no YouTube em @LemonTree_kr.',
      'footer.h.channel': 'CANAL',
      'footer.h.policy': 'POLÍTICA E CONTATO',
      'footer.terms': 'Termos de uso',
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': 'Contato do canal · @LemonTree_kr ↗',
      'footer.emailPolicy': 'Política de coleta de e-mails',
      'footer.copy': '© 2026 Lemon Tree. Todos os direitos reservados.'
    },

    /* ----------------------------------------------------- Bahasa Indonesia */
    id: {
      'meta.title': 'Lemon Tree — Di penghujung hari, hangat satu lagu',
      'brand.en': 'Lemon Tree · Musik Emosional',
      'brand.homeAria': 'Beranda Lemon Tree',
      'alt.logo': 'Logo kanal Lemon Tree',
      'alt.logoShort': 'Logo kanal Lemon Tree',
      'alt.howtv': 'Logo HowTV',
      'nav.aria': 'Menu utama',
      'nav.about': 'Tentang',
      'nav.sounds': 'Suara',
      'nav.series': 'Seri',
      'header.privacy': 'Kebijakan Privasi',
      'header.youtube': 'Saluran YouTube ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': 'Versi PC',
      'view.mobile': 'Versi ponsel',
      'lang.label': 'Pilih bahasa',
      'hero.kicker': 'MUSIK EMOSIONAL · SESI KAFE MALAM',
      'hero.title': 'Di penghujung hari,<br><span class="mark">hangat satu lagu</span>.',
      'hero.lead': 'Lemon Tree adalah kanal musik emosional yang menghimpun <strong>vokal dan balada penuh perasaan · jazz dan lo-fi · instrumental · crossover · hip-hop Joseon</strong>. Piano jazz yang hangat, suara yang lembut menyapa malam, dan petikan gitar yang tenang menambah kehangatan di penghujung hari.',
      'hero.ctaMain': 'Kunjungi @LemonTree_kr',
      'hero.ctaSub': 'Jelajahi suara <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "Piringan hitam LP dengan logo kanal Lemon Tree di label tengah dan sampul 'Late Nights, Soft Truths'",
      'idx1.k': '01 · PLAYLIST PANJANG', 'idx1.title': 'Playlist yang Menemani Lama', 'idx1.desc': 'Dari BGM kafe sampai jazz, dunia, Joseon',
      'idx2.k': '02 · VOKAL MALAM LARUT', 'idx2.title': 'Vokal Emosional · Balada', 'idx2.desc': 'Suara yang perlahan meresap di penghujung hari',
      'idx3.k': '03 · JAZZ & LO-FI', 'idx3.title': 'Jazz · Lo-Fi', 'idx3.desc': 'Jazz untuk malam larut di ruangan yang redup',
      'idx4.k': '04 · INSTRUMENTAL', 'idx4.title': 'Instrumental · Piano · Cello', 'idx4.desc': 'Permainan piano, cello, dan gitar tanpa lirik',
      'idx5.k': '05 · CROSSOVER & DUNIA', 'idx5.title': 'Crossover · Musik Dunia', 'idx5.desc': 'Melodi tradisional bertemu ritme dari seluruh dunia',
      'idx6.k': '06 · HIP-HOP JOSEON', 'idx6.title': 'Hip-Hop Joseon · Balada', 'idx6.desc': 'Rasa dan irama Joseon, dalam hip-hop dan balada',
      'sounds.eyebrow': 'SISI A · ENAM SUARA',
      'sounds.title': 'Enam suara dari Lemon Tree',
      'sounds.desc': 'Dari vokal penuh perasaan, jazz dan lo-fi, instrumental, crossover dan musik dunia, hip-hop dan balada Joseon, hingga playlist panjang — enam suara pilihan untuk menemani penghujung hari.',
      'sounds.link': 'Dengarkan semuanya di YouTube ↗',
      'card.more': 'Dengarkan di YouTube <span>→</span>',
      'card01.tag': 'PLAYLIST PANJANG', 'card01.timeline': 'BGM KAFE · JAZZ · DUNIA · JOSEON',
      'card01.desc': 'Dari musik latar kafe hingga jazz, musik dunia, dan Joseon — playlist panjang yang bisa dinikmati berjam-jam, terkumpul di satu tempat.',
      'card02.tag': 'VOKAL MALAM LARUT', 'card02.timeline': 'VOKAL EMOSIONAL · BALADA',
      'card02.desc': 'Suara yang perlahan meresap di penghujung hari. Balada yang tenang dan lagu vokal penuh perasaan menjaga suhu hati tetap pas.',
      'card03.tag': 'JAZZ & LO-FI', 'card03.timeline': 'PIANO JAZZ HANGAT · VOKAL MALAM',
      'card03.desc': 'Piano jazz yang hangat, suara yang menyapa malam, dan petikan gitar yang tenang. Jazz dan lo-fi yang terasa seperti udara kafe larut malam.',
      'card04.tag': 'INSTRUMENTAL', 'card04.timeline': 'PIANO · CELLO · GITAR',
      'card04.desc': 'Alunan piano, cello, dan gitar tanpa lirik. Playlist instrumental panjang untuk belajar dan beristirahat.',
      'card05.tag': 'CROSSOVER & DUNIA', 'card05.timeline': 'CROSSOVER · DUNIA · BALADA',
      'card05.desc': 'Crossover dan musik dunia yang membalut balada penuh perasaan dengan jazz New Orleans, tango, flamenco, dan folk.',
      'card06.tag': 'HIP-HOP JOSEON & BALADA', 'card06.timeline': 'HIP-HOP JOSEON · HIP-HOP KOREA · BALADA',
      'card06.desc': 'Rasa dan irama Joseon. Proyek suara Lemon Tree yang menghimpun hip-hop Joseon — perpaduan musik tradisional Korea dan hip-hop —, <span style="white-space:nowrap">K-hip-hop</span>, dan balada.',
      'series.eyebrow': 'SERIES · DI RAK BUKU',
      'series.title': 'Seri Lemon Tree untuk dinikmati lagi',
      'series.desc': 'Kumpulan seri yang menyimpan hangatnya malam. Dari musik video bak film pendek, jazz yang tenang, hingga acoustic pop.',
      'series.link': 'Playlist YouTube ↗',
      'series.featuredTag': 'SERI UNGGULAN',
      'series.featuredAria': 'Late Nights, Soft Truths — dengarkan di YouTube',
      'series.featuredDesc': 'Waktu untuk lebih jujur dengan satu gitar dan satu suara. Seri acoustic pop Lemon Tree yang menyimpan isi hati malam yang larut.',
      'series.tagVocal': 'Vokal Emosional',
      'reco.title': 'Pilihan Terbaik · {n} lagu',
      'reco.aria': '★ Pilihan Terbaik | Buka playlist Best Picks di YouTube',
      'reco.hint': 'Geser <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': '{n} lagu pilihan Lemon Tree dalam geseran horizontal tanpa henti',
      'mq.badge': '★ Pilihan',
      'mq.thumbAlt': "thumbnail",
      'pool.label': 'Format panjang',
      'pool.unit': ' playlist',
      'pool.mo': ' · geser <span aria-hidden="true">↔</span>',
      'pool.pc': ' · geser atau pakai ‹ ›',
      'stripA.aria': 'Format panjang kolom 2 — geser ke kiri dan kanan',
      'stripB.aria': 'Format panjang kolom 3 — geser ke kiri dan kanan',
      'stripA.navAria': 'Telusuri kolom 2 format panjang',
      'stripB.navAria': 'Telusuri kolom 3 format panjang',
      'strip.prev': 'Playlist sebelumnya',
      'strip.next': 'Playlist berikutnya',
      'sn.aria': 'Pintasan playlist Lemon Tree',
      'sn.link': 'Lihat semua playlist ↗',
      'chip.1': 'Playlist panjang <span aria-hidden="true">↗</span>',
      'chip.2': 'Vokal · Balada <span aria-hidden="true">↗</span>',
      'chip.3': 'Jazz · Lo-Fi <span aria-hidden="true">↗</span>',
      'chip.4': 'Instrumental <span aria-hidden="true">↗</span>',
      'chip.5': 'Crossover · Dunia <span aria-hidden="true">↗</span>',
      'chip.6': 'Hip-hop Joseon <span aria-hidden="true">↗</span>',
      'cta.title': 'Lagu terakhir malam ini, <em>dari Lemon Tree</em>.',
      'cta.desc': 'Berlangganan, dan jadilah yang pertama mendengar setiap lagu baru.',
      'cta.btn': 'Berlangganan Lemon Tree',
      'sister.aria': 'Kanal saudari HowTV',
      'sister.eyebrow': 'KANAL SAUDARI',
      'sister.brand': 'HowTV',
      'sister.item1': 'Ringkasan pasar AS & Korea',
      'sister.item2': 'HowTV Zoom-in',
      'sister.item3': 'Rilis laporan keuangan',
      'sister.pageBtn': 'Lihat halaman <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': 'Kanal musik emosional yang menghimpun vokal dan balada penuh perasaan, jazz dan lo-fi, instrumental, crossover dan musik dunia, hip-hop dan balada Joseon, serta playlist panjang. Piano jazz hangat dan suara yang lembut menyapa malam menambah kehangatan di penghujung hari.',
      'footer.note': 'Email kontak: lemontree.music.kr@gmail.com · Anda juga bisa menghubungi kami lewat YouTube @LemonTree_kr.',
      'footer.h.channel': 'KANAL',
      'footer.h.policy': 'KEBIJAKAN & KONTAK',
      'footer.terms': 'Syarat & Ketentuan',
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': 'Kontak kanal · @LemonTree_kr ↗',
      'footer.emailPolicy': 'Kebijakan Pengumpulan Email',
      'footer.copy': '© 2026 Lemon Tree. Hak cipta dilindungi.'
    },

    /* -------------------------------------------------------------- Tiếng Việt */
    vi: {
      'meta.title': 'Lemon Tree — Cuối ngày, một bài hát ấm lòng',
      'brand.en': 'Lemon Tree · Âm nhạc cảm xúc',
      'brand.homeAria': 'Trang chủ Lemon Tree',
      'alt.logo': 'Logo kênh Lemon Tree',
      'alt.logoShort': 'Logo kênh Lemon Tree',
      'alt.howtv': 'Logo HowTV',
      'nav.aria': 'Menu chính',
      'nav.about': 'Giới thiệu',
      'nav.sounds': 'Âm thanh',
      'nav.series': 'Chuỗi bài',
      'header.privacy': 'Chính sách quyền riêng tư',
      'header.youtube': 'Kênh YouTube ↗',
      'header.youtubeShort': 'YouTube ↗',
      'view.pc': 'Bản PC',
      'view.mobile': 'Bản di động',
      'lang.label': 'Chọn ngôn ngữ',
      'hero.kicker': 'ÂM NHẠC CẢM XÚC · GIAI ĐIỆU CAFE ĐÊM',
      'hero.title': 'Ở cuối ngày,<br><span class="mark">một bài hát ấm lòng</span>.',
      'hero.lead': 'Lemon Tree là kênh âm nhạc cảm xúc quy tụ <strong>giọng ca tình cảm và ballad · jazz và lo-fi · nhạc không lời · crossover · hip-hop Joseon</strong>. Tiếng piano jazz ấm áp, giọng hát làm dịu màn đêm và những giai điệu guitar nhẹ nhàng thêm hơi ấm cho những khoảnh khắc cuối ngày của bạn.',
      'hero.ctaMain': 'Truy cập @LemonTree_kr',
      'hero.ctaSub': 'Khám phá âm thanh <span>→</span>',
      'hero.metaBrand': 'Lemon Tree',
      'hero.lpAria': "Đĩa than LP có logo kênh Lemon Tree ở nhãn giữa và bìa đĩa 'Late Nights, Soft Truths'",
      'idx1.k': '01 · PLAYLIST DÀI', 'idx1.title': 'Playlist nghe lâu', 'idx1.desc': 'Từ nhạc nền quán cà phê đến jazz, thế giới và Joseon',
      'idx2.k': '02 · GIỌNG CA ĐÊM', 'idx2.title': 'Giọng ca cảm xúc · Ballad', 'idx2.desc': 'Giọng hát len lỏi chậm rãi vào cuối ngày',
      'idx3.k': '03 · JAZZ & LO-FI', 'idx3.title': 'Jazz · Lo-fi', 'idx3.desc': 'Jazz cho đêm muộn, căn phòng chỉ còn ánh đèn dịu',
      'idx4.k': '04 · NHẠC KHÔNG LỜI', 'idx4.title': 'Nhạc không lời · Piano · Cello', 'idx4.desc': 'Piano, cello và guitar không lời ca',
      'idx5.k': '05 · CROSSOVER THẾ GIỚI', 'idx5.title': 'Crossover · Thế giới', 'idx5.desc': 'Giai điệu truyền thống gặp nhịp điệu khắp năm châu',
      'idx6.k': '06 · HIP-HOP JOSEON', 'idx6.title': 'Hip-hop Joseon · Ballad', 'idx6.desc': 'Chất và nhịp Joseon, hip-hop và ballad',
      'sounds.eyebrow': 'MẶT A · SÁU ÂM THANH',
      'sounds.title': 'Sáu âm thanh của Lemon Tree',
      'sounds.desc': 'Từ giọng ca tình cảm đến jazz và lo-fi, nhạc không lời, crossover và thế giới, hip-hop và ballad Joseon, cùng những playlist nghe dài — sáu âm thanh được chọn để khép lại một ngày.',
      'sounds.link': 'Nghe trọn vẹn trên YouTube ↗',
      'card.more': 'Nghe trên YouTube <span>→</span>',
      'card01.tag': 'PLAYLIST DÀI', 'card01.timeline': 'NHẠC NỀN CAFE · JAZZ · THẾ GIỚI · JOSEON',
      'card01.desc': 'Từ nhạc nền quán cà phê đến jazz, world music và Joseon — những playlist dài để nghe thật lâu, gom lại một nơi.',
      'card02.tag': 'GIỌNG CA ĐÊM KHUYA', 'card02.timeline': 'GIỌNG CA CẢM XÚC · BALLAD',
      'card02.desc': 'Giọng hát len lỏi chậm rãi vào cuối ngày. Những bản ballad êm ả và ca khúc giọng ca tình cảm cân lại nhiệt độ trái tim.',
      'card03.tag': 'JAZZ & LO-FI', 'card03.timeline': 'PIANO JAZZ ẤM · GIỌNG CA ĐÊM',
      'card03.desc': 'Piano jazz ấm áp, giọng hát làm dịu màn đêm và những giai điệu guitar nhẹ nhàng. Jazz và lo-fi mang hơi thở của quán cà phê đêm muộn.',
      'card04.tag': 'NHẠC KHÔNG LỜI', 'card04.timeline': 'PIANO · CELLO · GUITAR',
      'card04.desc': 'Piano, cello và guitar chảy trôi không lời. Những playlist nhạc không lời dài dành cho học tập và nghỉ ngơi.',
      'card05.tag': 'CROSSOVER & THẾ GIỚI', 'card05.timeline': 'CROSSOVER · THẾ GIỚI · BALLAD',
      'card05.desc': 'Crossover và world music khoác lên ballad cảm xúc chất jazz New Orleans, tango, flamenco và folk.',
      'card06.tag': 'HIP-HOP JOSEON & BALLAD', 'card06.timeline': 'HIP-HOP JOSEON · HIP-HOP HÀN · BALLAD',
      'card06.desc': 'Chất và nhịp Joseon. Dự án âm thanh của Lemon Tree gom hip-hop Joseon — nơi âm nhạc cổ truyền Hàn Quốc gặp hip-hop —, <span style="white-space:nowrap">K-hip-hop</span> và ballad.',
      'series.eyebrow': 'SERIES · TRÊN KỆ ĐĨA',
      'series.title': 'Những series Lemon Tree để mở nghe lại',
      'series.desc': 'Tuyển tập những series mang nhiệt độ của màn đêm. Từ MV như phim ngắn đến jazz êm ả và acoustic pop.',
      'series.link': 'Playlist trên YouTube ↗',
      'series.featuredTag': 'SERIES NỔI BẬT',
      'series.featuredAria': 'Late Nights, Soft Truths — nghe trên YouTube',
      'series.featuredDesc': 'Khoảng thời gian thêm chân thành với một cây guitar và một giọng hát. Series acoustic pop của Lemon Tree chứa đựng trái tim của những đêm muộn.',
      'series.tagVocal': 'Giọng ca cảm xúc',
      'reco.title': 'Tuyển chọn {n} bài',
      'reco.aria': '★ Tuyển chọn | Mở playlist Best Picks trên YouTube',
      'reco.hint': 'Vuốt ngang <span aria-hidden="true">↔</span>',
      'reco.marqueeAria': '{n} ca khúc tuyển chọn của Lemon Tree trượt ngang vô tận',
      'mq.badge': '★ Chọn',
      'mq.thumbAlt': "hình thu nhỏ",
      'pool.label': 'Playlist dài',
      'pool.unit': ' playlist',
      'pool.mo': ' · vuốt ngang từng cột <span aria-hidden="true">↔</span>',
      'pool.pc': ' · kéo hoặc dùng ‹ ›',
      'stripA.aria': 'Playlist dài cột 2 — vuốt sang trái và phải',
      'stripB.aria': 'Playlist dài cột 3 — vuốt sang trái và phải',
      'stripA.navAria': 'Chuyển playlist dài cột 2',
      'stripB.navAria': 'Chuyển playlist dài cột 3',
      'strip.prev': 'Playlist trước',
      'strip.next': 'Playlist tiếp theo',
      'sn.aria': 'Lối tắt playlist của Lemon Tree',
      'sn.link': 'Xem tất cả playlist ↗',
      'chip.1': 'Playlist dài <span aria-hidden="true">↗</span>',
      'chip.2': 'Giọng ca · Ballad <span aria-hidden="true">↗</span>',
      'chip.3': 'Jazz · Lo-fi <span aria-hidden="true">↗</span>',
      'chip.4': 'Nhạc không lời <span aria-hidden="true">↗</span>',
      'chip.5': 'Crossover · Thế giới <span aria-hidden="true">↗</span>',
      'chip.6': 'Hip-hop Joseon <span aria-hidden="true">↗</span>',
      'cta.title': 'Bài hát cuối cùng của đêm nay, <em>từ Lemon Tree</em>.',
      'cta.desc': 'Đăng ký kênh để là người đầu tiên đón nghe mỗi ca khúc mới.',
      'cta.btn': 'Đăng ký Lemon Tree',
      'sister.aria': 'Kênh chị em HowTV',
      'sister.eyebrow': 'KÊNH CHỊ EM',
      'sister.brand': 'HowTV',
      'sister.item1': 'Tóm tắt chứng khoán Mỹ · Hàn',
      'sister.item2': 'HowTV Zoom-in',
      'sister.item3': 'Công bố lợi nhuận',
      'sister.pageBtn': 'Xem trang <span aria-hidden="true">→</span>',
      'sister.ytBtn': 'YouTube <span aria-hidden="true">↗</span>',
      'footer.desc': 'Kênh âm nhạc cảm xúc quy tụ giọng ca tình cảm và ballad, jazz và lo-fi, nhạc không lời, crossover và thế giới, hip-hop và ballad Joseon cùng những playlist nghe lâu. Tiếng piano jazz ấm áp và giọng hát làm dịu màn đêm thêm hơi ấm cho cuối ngày.',
      'footer.note': 'Email liên hệ: lemontree.music.kr@gmail.com · Bạn cũng có thể liên hệ với kênh qua YouTube @LemonTree_kr.',
      'footer.h.channel': 'KÊNH',
      'footer.h.policy': 'CHÍNH SÁCH & LIÊN HỆ',
      'footer.terms': 'Điều khoản sử dụng',
      'footer.yt': 'YouTube @LemonTree_kr ↗',
      'footer.contact': 'Liên hệ kênh · @LemonTree_kr ↗',
      'footer.emailPolicy': 'Chính sách thu thập email',
      'footer.copy': '© 2026 Lemon Tree. Bảo lưu mọi quyền.'
    }
  };

  /* ------------------------------------------------------------ 2·3번 칸 긴 플레이리스트 36편 카드 번역
     POOL 항목 id → [태그, 시간·연속 재생, 한 줄 설명]. 한국어(ko)는 index.html POOL 원문을 그대로 쓰고,
     아래 8개 언어만 이 표에서 현재 언어에 맞춰 채웁니다(태그의 지역명·분 단위와 연속 재생 문구 포함). */
  var POOL_STR = {
    en: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184 min", "→ 184 min · continuous play", "All the world's nights in one go. A vintage journey where jazz, blues, folk and Latin blend together."],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176 min", "→ 176 min · continuous play", "Walk the alleys of the world a little more slowly. Vintage picks flowing with jazz, folk and Latin."],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147 min", "→ 147 min · continuous play", "Warm piano, mellow saxophone and brush drums drift through slow vintage noir jazz."],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143 min", "→ 143 min · continuous play", "A husky low voice meets baritone sax in slow jazz for the deep of night."],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130 min", "→ 130 min · continuous play", "Midnight after the rain — baritone sax and upright bass drift slowly through jazz."],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129 min", "→ 129 min · continuous play", "A rainy night alley, twenty tracks where deep bass and jazz piano flow toward dawn."],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126 min", "→ 126 min · continuous play", "Portuguese fado that echoes the alleys of Lisbon. Local café music from around the world."],
      "teJapvrxR8w": ["GLOOMY MOOD · 121 min", "→ 121 min · continuous play", "Music that comforts on days you want to be alone. A selection spanning jazz, soul and lo-fi."],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92 min", "→ 92 min · continuous play", "Jazz where space and feeling flow together. A stage of warm piano and vocals that settle over the night."],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92 min", "→ 92 min · continuous play", "Feelings left unspoken linger. A traditional ballad love song carrying the spirit of Joseon."],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71 min", "→ 71 min · continuous play", "Jazz for the moments your heart stirs. Warm piano and vocals flow like a whisper."],
      "KP3v0nd2bv4": ["WARM JAZZ · 70 min", "→ 70 min · continuous play", "The temperature of a night without hurry. A time where lo-fi jazz and soul gently linger."],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69 min", "→ 69 min · continuous play", "Soul and jazz to enjoy late into the night. After hours filled with warm jazz piano and vocals."],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68 min", "→ 68 min · continuous play", "Soft jazz piano and gentle guitar melodies. Smooth jazz that drifts slowly through a café."],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68 min", "→ 68 min · continuous play", "An afterglow that spreads into the silence. Gentle jazz and vocals cover the noise of the night."],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68 min", "→ 68 min · continuous play", "Soft acoustic pop and indie folk, lovely for a café afternoon."],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67 min", "→ 67 min · continuous play", "French chanson that resembles a Paris night. Local café music from around the world."],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66 min", "→ 66 min · continuous play", "Moments as tender as love. Emotional jazz where warm piano and voices linger long."],
      "DNsvKWOv-C8": ["WORLD MUSIC · Mediterranean · 66 min", "→ 66 min · continuous play", "From fado and flamenco to Balkan folk. Local café music from Mediterranean Europe."],
      "Bytb_P-G6fc": ["CROSSOVER · 66 min", "→ 66 min · continuous play", "Korea's spirit meets the rhythms of the world. From New Orleans jazz to tango."],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64 min", "→ 64 min · continuous play", "A melody that feels like staying by your side. Gentle jazz and vocals embrace the night."],
      "-ftoA2UfClY": ["QUIET NIGHT · 55 min", "→ 55 min · continuous play", "A melody that stays in the quiet night. Music that softly wraps the end of the day."],
      "gtFir6Ym50k": ["WORLD MUSIC · Latin · 50 min", "→ 50 min · continuous play", "From bossa nova and tango to bolero. A playlist of local café music from Latin America."],
      "uskzE8K4UX8": ["WORLD MUSIC · Northern Europe · 50 min", "→ 50 min · continuous play", "Chanson, gypsy jazz and Celtic folk. Local café music from northern and central Europe."],
      "f1dsM43WSHQ": ["WORLD MUSIC · Americas · 49 min", "→ 49 min · continuous play", "New Orleans jazz, blues and soul. Local café music of the Americas."],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44 min", "→ 44 min · continuous play", "Warm jazz piano, vocals that settle over the night, and gentle guitar melodies — dreamy lo-fi jazz."],
      "mCuKaCZXZkA": ["WORLD MUSIC · Americas · 44 min", "→ 44 min · continuous play", "Melodies of the Americas flowing through a café. From New Orleans jazz to Western swing."],
      "kYaGBSSackc": ["WORLD MUSIC · Mediterranean · 40 min", "→ 40 min · continuous play", "Fado, flamenco and Greece's rebetiko. Local café music from the Mediterranean coast."],
      "VxHKqrtnnmk": ["WORLD MUSIC · Latin · 40 min", "→ 40 min · continuous play", "Bossa nova, tango and Cuba's son. Local café music of Latin America and the Caribbean."],
      "KdmCVLREvOg": ["WORLD MUSIC · Eastern Europe · 37 min", "→ 37 min · continuous play", "From Polish folk songs to gypsy music. Local café music of Eastern Europe."],
      "s5eCd7bhBP4": ["WORLD MUSIC · Europe · 35 min", "→ 35 min · continuous play", "Chanson, Italian folk songs and Celtic folk. Local café music of Europe."],
      "QZQXQ76FyUU": ["WORLD MUSIC · Asia · 33 min", "→ 33 min · continuous play", "From Vietnamese ballads to Nusantara folk. Local café music of Asia."],
      "WIQh7C--E3g": ["WORLD MUSIC · Africa · 32 min", "→ 32 min · continuous play", "Morna, reggae and afrobeat. Local café music of the islands and Africa."],
      "h9qjf4RKlDo": ["WORLD MUSIC · Tropical · 30 min", "→ 30 min · continuous play", "Melodies carrying the sunshine of Africa and the Caribbean. Tropical local café music."],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16 min", "→ 16 min · continuous play", "A short, fierce set where Korean traditional music meets hip-hop. Joseon hip-hop, gukak hip-hop, Joseon rap."],
      "b04jGPYk_y4": ["WORLD MUSIC · Asia · 7 min", "→ 7 min · continuous play", "A nightcap to close up shop. Asian local music and a closing night."]
    },
    ja: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184分", "→ 184分 · 連続再生", "世界の夜を一度に。ジャズとブルース、フォークとラテンが溶け合うヴィンテージ・ジャーニー。"],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176分", "→ 176分 · 連続再生", "もう少しゆっくり、世界の路地を歩く。ジャズとフォーク、ラテンが流れるヴィンテージ選曲。"],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147分", "→ 147分 · 連続再生", "温かなピアノとメロウなサックス、ブラシドラムが流れる、スローヴィンテージ・ノワール・ジャズ。"],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143分", "→ 143分 · 連続再生", "ハスキーな低い声とバリトンサックスが重なり合う、深夜のスロージャズ。"],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130分", "→ 130分 · 連続再生", "雨上がりの真夜中、バリトンサックスとアップライトベースがゆっくり流れるジャズ。"],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129分", "→ 129分 · 連続再生", "雨の降る夜の路地、深いベースとジャズピアノが夜明けへと流れる20曲。"],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126分", "→ 126分 · 連続再生", "リスボンの路地を思わせるポルトガルのファド。世界のローカル・カフェ音楽を集めました。"],
      "teJapvrxR8w": ["GLOOMY MOOD · 121分", "→ 121分 · 連続再生", "ひとりになりたい日に寄り添う音楽。ジャズとソウル、ローファイを横断する選曲。"],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92分", "→ 92分 · 連続再生", "空間と感情がともに流れるジャズ。温かなピアノと夜を濡らすボーカルのステージ。"],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92分", "→ 92分 · 連続再生", "言えなかった想いが残る。朝鮮の情緒を詰めた伝統バラードの恋歌。"],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71分", "→ 71分 · 連続再生", "心が動く瞬間のためのジャズ。温かなピアノとボーカルがささやくように流れます。"],
      "KP3v0nd2bv4": ["WARM JAZZ · 70分", "→ 70分 · 連続再生", "急がない夜の温度。ローファイジャズとソウルが穏やかに佇む時間。"],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69分", "→ 69分 · 連続再生", "夜更けまで楽しむソウルとジャズ。温かなジャズピアノとボーカルが流れるアフターアワーズ。"],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68分", "→ 68分 · 連続再生", "やわらかなジャズピアノと穏やかなギターの旋律。カフェでゆっくり流れるスムースジャズ。"],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68分", "→ 68分 · 連続再生", "静けさに広がる余韻。穏やかなジャズとボーカルが夜の雑音を覆います。"],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68分", "→ 68分 · 連続再生", "カフェの午後に似合うやわらかなアコースティックポップとインディーフォークを集めました。"],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67分", "→ 67分 · 連続再生", "パリの夜を思わせるフランスのシャンソン。世界のローカル・カフェ音楽を集めました。"],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66分", "→ 66分 · 連続再生", "恋に似たやわらかな瞬間。温かなピアノと声が長く佇む感性ジャズ。"],
      "DNsvKWOv-C8": ["WORLD MUSIC · 地中海 · 66分", "→ 66分 · 連続再生", "ファドとフラメンコ、バルカン・フォークまで。地中海ヨーロッパのローカル・カフェ音楽を集めました。"],
      "Bytb_P-G6fc": ["CROSSOVER · 66分", "→ 66分 · 連続再生", "韓国の情緒が世界のリズムと出会う。ニューオーリンズ・ジャズからタンゴまで。"],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64分", "→ 64分 · 連続再生", "そばに寄り添ってくれるような旋律。穏やかなジャズとボーカルが夜を包み込みます。"],
      "-ftoA2UfClY": ["QUIET NIGHT · 55分", "→ 55分 · 連続再生", "静かな夜に佇むメロディ。一日の終わりをやさしく包む音楽。"],
      "gtFir6Ym50k": ["WORLD MUSIC · ラテン · 50分", "→ 50分 · 連続再生", "ボサノヴァとタンゴ、ボレロまで。ラテンのローカル・カフェ音楽を集めたプレイリスト。"],
      "uskzE8K4UX8": ["WORLD MUSIC · 北欧 · 50分", "→ 50分 · 連続再生", "シャンソンとジプシージャズ、ケルトフォーク。北欧・中部ヨーロッパのローカル・カフェ音楽。"],
      "f1dsM43WSHQ": ["WORLD MUSIC · アメリカ · 49分", "→ 49分 · 連続再生", "ニューオーリンズ・ジャズとブルース、ソウルまで。アメリカのローカル・カフェ音楽。"],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44分", "→ 44分 · 連続再生", "温かなジャズピアノと夜を濡らすボーカル、穏やかなギターの旋律のローファイ・ジャズ。"],
      "mCuKaCZXZkA": ["WORLD MUSIC · アメリカ · 44分", "→ 44分 · 連続再生", "カフェに流れるアメリカの旋律。ニューオーリンズ・ジャズからウエスタン・スウィングまで。"],
      "kYaGBSSackc": ["WORLD MUSIC · 地中海 · 40分", "→ 40分 · 連続再生", "ファドとフラメンコ、ギリシャのレベティコ。地中海沿岸のローカル・カフェ音楽を集めました。"],
      "VxHKqrtnnmk": ["WORLD MUSIC · ラテン · 40分", "→ 40分 · 連続再生", "ボサノヴァとタンゴ、キューバのソンまで。ラテンとカリブのローカル・カフェ音楽。"],
      "KdmCVLREvOg": ["WORLD MUSIC · 東ヨーロッパ · 37分", "→ 37分 · 連続再生", "ポーランド民謡からジプシー音楽まで。東ヨーロッパのローカル・カフェ音楽を集めました。"],
      "s5eCd7bhBP4": ["WORLD MUSIC · ヨーロッパ · 35分", "→ 35分 · 連続再生", "シャンソンとイタリア民謡、ケルトフォーク。ヨーロッパのローカル・カフェ音楽を集めました。"],
      "QZQXQ76FyUU": ["WORLD MUSIC · アジア · 33分", "→ 33分 · 連続再生", "ベトナムのバラードからヌサンタラ・フォークまで。アジアのローカル・カフェ音楽。"],
      "WIQh7C--E3g": ["WORLD MUSIC · アフリカ · 32分", "→ 32分 · 連続再生", "モルナとレゲエ、アフロビートまで。島とアフリカのローカル・カフェ音楽を集めました。"],
      "h9qjf4RKlDo": ["WORLD MUSIC · トロピカル · 30分", "→ 30分 · 連続再生", "アフリカとカリブの陽射しを宿した旋律。トロピカルのローカル・カフェ音楽。"],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16分", "→ 16分 · 連続再生", "国楽とヒップホップが出会った、短くて力強い一発。朝鮮ヒップホップ、国楽ヒップホップ、朝鮮ラップ。"],
      "b04jGPYk_y4": ["WORLD MUSIC · アジア · 7分", "→ 7分 · 連続再生", "店じまいの夜の一杯。アジアのローカル音楽とクロージング・ナイト。"]
    },
    zh: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184 分鐘", "→ 184 分鐘 · 連續播放", "一次收盡世界的夜晚。爵士、藍調、民謠與拉丁交織的復古旅程。"],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176 分鐘", "→ 176 分鐘 · 連續播放", "再慢一些，漫步世界的巷弄。流淌著爵士、民謠與拉丁的復古選曲。"],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147 分鐘", "→ 147 分鐘 · 連續播放", "溫暖的鋼琴、柔和的薩克斯風與刷鼓流轉的慢板復古黑色爵士。"],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143 分鐘", "→ 143 分鐘 · 連續播放", "沙啞低沉的嗓音與上低音薩克斯風交織的深夜慢板爵士。"],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130 分鐘", "→ 130 分鐘 · 連續播放", "雨停之後的午夜，上低音薩克斯風與低音提琴緩緩流動的爵士。"],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129 分鐘", "→ 129 分鐘 · 連續播放", "雨夜的巷弄，深沉的低音與爵士鋼琴流向黎明的二十首樂曲。"],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126 分鐘", "→ 126 分鐘 · 連續播放", "宛如里斯本巷弄的葡萄牙法朵。收錄世界各地的在地咖啡館音樂。"],
      "teJapvrxR8w": ["GLOOMY MOOD · 121 分鐘", "→ 121 分鐘 · 連續播放", "想一個人靜一靜的日子裡，給人慰藉的音樂。橫跨爵士、靈魂與 Lo-Fi 的選曲。"],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92 分鐘", "→ 92 分鐘 · 連續播放", "空間與情感一同流動的爵士。溫暖的鋼琴與潤濕夜色的嗓音的舞台。"],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92 分鐘", "→ 92 分鐘 · 連續播放", "說不出口的心意仍留著。寄託朝鮮情懷的傳統抒情戀歌。"],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71 分鐘", "→ 71 分鐘 · 連續播放", "為了心動瞬間的爵士。溫暖的鋼琴與歌聲如低語般流淌。"],
      "KP3v0nd2bv4": ["WARM JAZZ · 70 分鐘", "→ 70 分鐘 · 連續播放", "不趕時間的夜晚溫度。Lo-Fi 爵士與靈魂樂靜靜停駐的時光。"],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69 分鐘", "→ 69 分鐘 · 連續播放", "盡情享受至深夜的靈魂樂與爵士。溫暖的爵士鋼琴與歌聲流淌的深夜時光。"],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68 分鐘", "→ 68 分鐘 · 連續播放", "柔和的爵士鋼琴與輕柔的吉他旋律。在咖啡館裡緩緩流動的 Smooth Jazz。"],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68 分鐘", "→ 68 分鐘 · 連續播放", "在寂靜中擴散的餘韻。輕柔的爵士與歌聲覆蓋了夜晚的喧囂。"],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68 分鐘", "→ 68 分鐘 · 連續播放", "適合咖啡館午後的柔和原聲流行與獨立民謠。"],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67 分鐘", "→ 67 分鐘 · 連續播放", "宛如巴黎夜色的法國香頌。收錄世界各地的在地咖啡館音樂。"],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66 分鐘", "→ 66 分鐘 · 連續播放", "如愛情般柔軟的瞬間。溫暖的鋼琴與歌聲久久停留的情感爵士。"],
      "DNsvKWOv-C8": ["WORLD MUSIC · 地中海 · 66 分鐘", "→ 66 分鐘 · 連續播放", "從法朵、佛朗明哥到巴爾幹民謠。匯集地中海歐洲的在地咖啡館音樂。"],
      "Bytb_P-G6fc": ["CROSSOVER · 66 分鐘", "→ 66 分鐘 · 連續播放", "韓國的情懷與世界的節奏相遇。從紐奧良爵士到探戈。"],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64 分鐘", "→ 64 分鐘 · 連續播放", "像陪伴在身旁的旋律。輕柔的爵士與歌聲環抱夜晚。"],
      "-ftoA2UfClY": ["QUIET NIGHT · 55 分鐘", "→ 55 分鐘 · 連續播放", "停留在寧靜夜晚的旋律。溫柔包裹一天結束的音樂。"],
      "gtFir6Ym50k": ["WORLD MUSIC · 拉丁 · 50 分鐘", "→ 50 分鐘 · 連續播放", "從巴莎諾瓦、探戈到波麗露。匯集拉丁在地咖啡館音樂的播放清單。"],
      "uskzE8K4UX8": ["WORLD MUSIC · 北歐 · 50 分鐘", "→ 50 分鐘 · 連續播放", "香頌、吉普賽爵士與凱爾特民謠。北歐與中歐的在地咖啡館音樂。"],
      "f1dsM43WSHQ": ["WORLD MUSIC · 美洲 · 49 分鐘", "→ 49 分鐘 · 連續播放", "從紐奧良爵士、藍調到靈魂樂。美洲的在地咖啡館音樂。"],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44 分鐘", "→ 44 分鐘 · 連續播放", "溫暖的爵士鋼琴、潤濕夜色的嗓音與輕柔的吉他旋律，Dreamy Lo-Fi Jazz。"],
      "mCuKaCZXZkA": ["WORLD MUSIC · 美洲 · 44 分鐘", "→ 44 分鐘 · 連續播放", "在咖啡館流淌的美洲旋律。從紐奧良爵士到西部搖擺。"],
      "kYaGBSSackc": ["WORLD MUSIC · 地中海 · 40 分鐘", "→ 40 分鐘 · 連續播放", "法朵、佛朗明哥與希臘的雷貝蒂科。匯集地中海沿岸的在地咖啡館音樂。"],
      "VxHKqrtnnmk": ["WORLD MUSIC · 拉丁 · 40 分鐘", "→ 40 分鐘 · 連續播放", "從巴莎諾瓦、探戈到古巴的頌樂。拉丁與加勒比的在地咖啡館音樂。"],
      "KdmCVLREvOg": ["WORLD MUSIC · 東歐 · 37 分鐘", "→ 37 分鐘 · 連續播放", "從波蘭民謠到吉普賽音樂。匯集東歐的在地咖啡館音樂。"],
      "s5eCd7bhBP4": ["WORLD MUSIC · 歐洲 · 35 分鐘", "→ 35 分鐘 · 連續播放", "香頌、義大利民謠與凱爾特民謠。匯集歐洲的在地咖啡館音樂。"],
      "QZQXQ76FyUU": ["WORLD MUSIC · 亞洲 · 33 分鐘", "→ 33 分鐘 · 連續播放", "從越南抒情曲到努山塔拉民謠。亞洲的在地咖啡館音樂。"],
      "WIQh7C--E3g": ["WORLD MUSIC · 非洲 · 32 分鐘", "→ 32 分鐘 · 連續播放", "從莫爾納、雷鬼到非洲節奏。島嶼與非洲的在地咖啡館音樂。"],
      "h9qjf4RKlDo": ["WORLD MUSIC · 熱帶 · 30 分鐘", "→ 30 分鐘 · 連續播放", "蘊含非洲與加勒比陽光的旋律。熱帶的在地咖啡館音樂。"],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16 分鐘", "→ 16 分鐘 · 連續播放", "韓國傳統音樂與嘻哈相遇的短暫而強烈的一擊。朝鮮嘻哈、國樂嘻哈、朝鮮饒舌。"],
      "b04jGPYk_y4": ["WORLD MUSIC · 亞洲 · 7 分鐘", "→ 7 分鐘 · 連續播放", "結束營業前的一杯夜酒。亞洲在地音樂與打烊之夜。"]
    },
    fr: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184 min", "→ 184 min · lecture continue", "Toutes les nuits du monde en une seule fois. Un voyage vintage où se mêlent jazz, blues, folk et latino."],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176 min", "→ 176 min · lecture continue", "Un peu plus lentement, marcher dans les ruelles du monde. Une sélection vintage où coulent jazz, folk et latino."],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147 min", "→ 147 min · lecture continue", "Un piano chaleureux, un saxophone mellow et une batterie aux balais pour un jazz noir vintage et lent."],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143 min", "→ 143 min · lecture continue", "Une voix grave et rauque se mêle au saxophone baryton dans un jazz lent au cœur de la nuit."],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130 min", "→ 130 min · lecture continue", "Minuit après la pluie — saxophone baryton et contrebasse coulent lentement dans un jazz apaisé."],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129 min", "→ 129 min · lecture continue", "Une ruelle par une nuit de pluie : vingt morceaux où basses profondes et piano jazz glissent vers l'aube."],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126 min", "→ 126 min · lecture continue", "Un fado portugais qui ressemble aux ruelles de Lisbonne. La musique locale des cafés du monde entier."],
      "teJapvrxR8w": ["GLOOMY MOOD · 121 min", "→ 121 min · lecture continue", "Une musique qui console les jours où l'on veut rester seul. Une sélection qui réunit jazz, soul et lo-fi."],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92 min", "→ 92 min · lecture continue", "Un jazz où l'espace et l'émotion coulent ensemble. Une scène de piano chaleureux et de voix qui se posent sur la nuit."],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92 min", "→ 92 min · lecture continue", "Des sentiments tus qui demeurent. Une romance ballade traditionnelle portant l'âme de Joseon."],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71 min", "→ 71 min · lecture continue", "Un jazz pour les instants où le cœur s'émeut. Piano chaleureux et voix coulent comme un murmure."],
      "KP3v0nd2bv4": ["WARM JAZZ · 70 min", "→ 70 min · lecture continue", "La température d'une nuit sans hâte. Un temps où le jazz lo-fi et la soul s'attardent paisiblement."],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69 min", "→ 69 min · lecture continue", "Soul et jazz à savourer tard dans la nuit. Des heures tardives où coulent piano jazz chaleureux et voix."],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68 min", "→ 68 min · lecture continue", "Un piano jazz doux et de calmes mélodies de guitare. Un smooth jazz qui coule lentement dans un café."],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68 min", "→ 68 min · lecture continue", "Une résonance qui se diffuse dans le silence. Un jazz doux et des voix recouvrent le bruit de la nuit."],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68 min", "→ 68 min · lecture continue", "Une pop acoustique douce et un folk indé, parfaits pour un après-midi de café."],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67 min", "→ 67 min · lecture continue", "Une chanson française qui ressemble à une nuit de Paris. La musique locale des cafés du monde entier."],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66 min", "→ 66 min · lecture continue", "Des instants tendres comme l'amour. Un jazz émotionnel où piano chaleureux et voix s'attardent longtemps."],
      "DNsvKWOv-C8": ["WORLD MUSIC · Méditerranée · 66 min", "→ 66 min · lecture continue", "Du fado au flamenco en passant par le folk balkanique. La musique locale des cafés d'Europe méditerranéenne."],
      "Bytb_P-G6fc": ["CROSSOVER · 66 min", "→ 66 min · lecture continue", "L'âme coréenne rencontre les rythmes du monde. Du jazz de La Nouvelle-Orléans au tango."],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64 min", "→ 64 min · lecture continue", "Une mélodie qui semble rester à vos côtés. Un jazz doux et des voix enveloppent la nuit."],
      "-ftoA2UfClY": ["QUIET NIGHT · 55 min", "→ 55 min · lecture continue", "Une mélodie qui s'attarde dans la nuit silencieuse. Une musique qui enveloppe doucement la fin de la journée."],
      "gtFir6Ym50k": ["WORLD MUSIC · Latin · 50 min", "→ 50 min · lecture continue", "De la bossa nova au tango en passant par le boléro. Une playlist de musique locale des cafés d'Amérique latine."],
      "uskzE8K4UX8": ["WORLD MUSIC · Europe du Nord · 50 min", "→ 50 min · lecture continue", "Chanson, jazz manouche et folk celtique. La musique locale des cafés du nord et du centre de l'Europe."],
      "f1dsM43WSHQ": ["WORLD MUSIC · Amériques · 49 min", "→ 49 min · lecture continue", "Du jazz de La Nouvelle-Orléans au blues et à la soul. La musique locale des cafés des Amériques."],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44 min", "→ 44 min · lecture continue", "Piano jazz chaleureux, voix qui se posent sur la nuit et douces mélodies de guitare : un jazz lo-fi rêveur."],
      "mCuKaCZXZkA": ["WORLD MUSIC · Amériques · 44 min", "→ 44 min · lecture continue", "Des mélodies des Amériques qui coulent dans un café. Du jazz de La Nouvelle-Orléans au western swing."],
      "kYaGBSSackc": ["WORLD MUSIC · Méditerranée · 40 min", "→ 40 min · lecture continue", "Fado, flamenco et rebetiko grec. La musique locale des cafés de la Méditerranée."],
      "VxHKqrtnnmk": ["WORLD MUSIC · Latin · 40 min", "→ 40 min · lecture continue", "Bossa nova, tango et son cubain. La musique locale des cafés d'Amérique latine et des Caraïbes."],
      "KdmCVLREvOg": ["WORLD MUSIC · Europe de l'Est · 37 min", "→ 37 min · lecture continue", "Des chants populaires polonais à la musique tzigane. La musique locale des cafés d'Europe de l'Est."],
      "s5eCd7bhBP4": ["WORLD MUSIC · Europe · 35 min", "→ 35 min · lecture continue", "Chanson, chants populaires italiens et folk celtique. La musique locale des cafés d'Europe."],
      "QZQXQ76FyUU": ["WORLD MUSIC · Asie · 33 min", "→ 33 min · lecture continue", "Des ballades vietnamiennes au folk nusantara. La musique locale des cafés d'Asie."],
      "WIQh7C--E3g": ["WORLD MUSIC · Afrique · 32 min", "→ 32 min · lecture continue", "De la morna au reggae en passant par l'afrobeat. La musique locale des cafés des îles et d'Afrique."],
      "h9qjf4RKlDo": ["WORLD MUSIC · Tropical · 30 min", "→ 30 min · lecture continue", "Des mélodies qui portent le soleil de l'Afrique et des Caraïbes. La musique locale des cafés tropicaux."],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16 min", "→ 16 min · lecture continue", "Une courte session intense où la musique traditionnelle coréenne rencontre le hip-hop. Hip-hop Joseon, hip-hop gukak, rap Joseon."],
      "b04jGPYk_y4": ["WORLD MUSIC · Asie · 7 min", "→ 7 min · lecture continue", "Un dernier verre pour fermer boutique. Musiques locales d'Asie et une nuit de clôture."]
    },
    es: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184 min", "→ 184 min · reproducción continua", "Todas las noches del mundo en un solo viaje. Un viaje vintage donde se mezclan jazz, blues, folk y latino."],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176 min", "→ 176 min · reproducción continua", "Caminar un poco más despacio por los callejones del mundo. Selección vintage con jazz, folk y latino."],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147 min", "→ 147 min · reproducción continua", "Piano cálido, saxofón mellow y escobillas en un jazz noir vintage y lento."],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143 min", "→ 143 min · reproducción continua", "Una voz grave y ronca se une al saxofón barítono en un jazz lento de noche profunda."],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130 min", "→ 130 min · reproducción continua", "Medianoche después de la lluvia: saxofón barítono y contrabajo fluyen despacio en un jazz sereno."],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129 min", "→ 129 min · reproducción continua", "Un callejón en noche de lluvia: veinte piezas donde el bajo profundo y el piano jazz van hacia el amanecer."],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126 min", "→ 126 min · reproducción continua", "Fado portugués que evoca los callejones de Lisboa. Música local de cafés de todo el mundo."],
      "teJapvrxR8w": ["GLOOMY MOOD · 121 min", "→ 121 min · reproducción continua", "Música que consuela los días en que quieres estar solo. Una selección que reúne jazz, soul y lo-fi."],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92 min", "→ 92 min · reproducción continua", "Jazz donde el espacio y la emoción fluyen juntos. Un escenario de piano cálido y voces que se posan en la noche."],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92 min", "→ 92 min · reproducción continua", "Quedan sentimientos sin decir. Una balada de amor tradicional con el sentir de Joseon."],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71 min", "→ 71 min · reproducción continua", "Jazz para los momentos en que el corazón se conmueve. Piano cálido y voz fluyen como un susurro."],
      "KP3v0nd2bv4": ["WARM JAZZ · 70 min", "→ 70 min · reproducción continua", "La temperatura de una noche sin prisa. Un tiempo donde el jazz lo-fi y el soul se quedan en calma."],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69 min", "→ 69 min · reproducción continua", "Soul y jazz para disfrutar hasta tarde. Horas after hours con piano jazz cálido y voz."],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68 min", "→ 68 min · reproducción continua", "Piano jazz suave y melodías serenas de guitarra. Smooth jazz que fluye despacio en una cafetería."],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68 min", "→ 68 min · reproducción continua", "Una resonancia que se extiende en el silencio. Jazz suave y voz cubren el ruido de la noche."],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68 min", "→ 68 min · reproducción continua", "Pop acústico suave e indie folk, ideales para una tarde de café."],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67 min", "→ 67 min · reproducción continua", "Chanson francesa que recuerda una noche de París. Música local de cafés de todo el mundo."],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66 min", "→ 66 min · reproducción continua", "Momentos tan suaves como el amor. Jazz emotivo donde el piano cálido y la voz se quedan mucho tiempo."],
      "DNsvKWOv-C8": ["WORLD MUSIC · Mediterráneo · 66 min", "→ 66 min · reproducción continua", "Del fado y el flamenco al folk balcánico. Música local de cafés de la Europa mediterránea."],
      "Bytb_P-G6fc": ["CROSSOVER · 66 min", "→ 66 min · reproducción continua", "El sentir de Corea se encuentra con los ritmos del mundo. Del jazz de Nueva Orleans al tango."],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64 min", "→ 64 min · reproducción continua", "Una melodía que parece quedarse a tu lado. Jazz suave y voz abrazan la noche."],
      "-ftoA2UfClY": ["QUIET NIGHT · 55 min", "→ 55 min · reproducción continua", "Una melodía que se queda en la noche silenciosa. Música que envuelve con suavidad el fin del día."],
      "gtFir6Ym50k": ["WORLD MUSIC · Latino · 50 min", "→ 50 min · reproducción continua", "De la bossa nova y el tango al bolero. Una playlist de música local de cafés de Latinoamérica."],
      "uskzE8K4UX8": ["WORLD MUSIC · Europa del Norte · 50 min", "→ 50 min · reproducción continua", "Chanson, jazz gitano y folk celta. Música local de cafés del norte y centro de Europa."],
      "f1dsM43WSHQ": ["WORLD MUSIC · América · 49 min", "→ 49 min · reproducción continua", "Del jazz de Nueva Orleans al blues y el soul. Música local de cafés de América."],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44 min", "→ 44 min · reproducción continua", "Piano jazz cálido, voz que se posa en la noche y suaves melodías de guitarra: jazz lo-fi soñador."],
      "mCuKaCZXZkA": ["WORLD MUSIC · América · 44 min", "→ 44 min · reproducción continua", "Melodías de América que fluyen en una cafetería. Del jazz de Nueva Orleans al western swing."],
      "kYaGBSSackc": ["WORLD MUSIC · Mediterráneo · 40 min", "→ 40 min · reproducción continua", "Fado, flamenco y el rebetiko griego. Música local de cafés de la costa mediterránea."],
      "VxHKqrtnnmk": ["WORLD MUSIC · Latino · 40 min", "→ 40 min · reproducción continua", "Bossa nova, tango y el son cubano. Música local de cafés de Latinoamérica y el Caribe."],
      "KdmCVLREvOg": ["WORLD MUSIC · Europa del Este · 37 min", "→ 37 min · reproducción continua", "De las canciones populares polacas a la música gitana. Música local de cafés de Europa del Este."],
      "s5eCd7bhBP4": ["WORLD MUSIC · Europa · 35 min", "→ 35 min · reproducción continua", "Chanson, canciones populares italianas y folk celta. Música local de cafés de Europa."],
      "QZQXQ76FyUU": ["WORLD MUSIC · Asia · 33 min", "→ 33 min · reproducción continua", "De las baladas vietnamitas al folk nusantara. Música local de cafés de Asia."],
      "WIQh7C--E3g": ["WORLD MUSIC · África · 32 min", "→ 32 min · reproducción continua", "De la morna al reggae y el afrobeat. Música local de cafés de las islas y África."],
      "h9qjf4RKlDo": ["WORLD MUSIC · Tropical · 30 min", "→ 30 min · reproducción continua", "Melodías que llevan el sol de África y el Caribe. Música local de cafés tropical."],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16 min", "→ 16 min · reproducción continua", "Una sesión breve e intensa donde la música tradicional coreana se une al hip-hop. Hip-hop Joseon, hip-hop gukak, rap Joseon."],
      "b04jGPYk_y4": ["WORLD MUSIC · Asia · 7 min", "→ 7 min · reproducción continua", "Una copa nocturna para cerrar. Música local de Asia y una noche de clausura."]
    },
    pt: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184 min", "→ 184 min · reprodução contínua", "Todas as noites do mundo de uma vez. Uma viagem vintage onde jazz, blues, folk e latino se misturam."],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176 min", "→ 176 min · reprodução contínua", "Caminhar um pouco mais devagar pelas vielas do mundo. Seleção vintage com jazz, folk e latino."],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147 min", "→ 147 min · reprodução contínua", "Piano caloroso, sax mellow e bateria com escovas em um jazz noir vintage e lento."],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143 min", "→ 143 min · reprodução contínua", "Uma voz grave e rouca se junta ao sax barítono em um jazz lento da noite profunda."],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130 min", "→ 130 min · reprodução contínua", "Meia-noite depois da chuva: sax barítono e contrabaixo fluem devagar em um jazz sereno."],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129 min", "→ 129 min · reprodução contínua", "Beco em noite de chuva: vinte faixas em que o baixo profundo e o piano jazz caminham para o amanhecer."],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126 min", "→ 126 min · reprodução contínua", "Fado português que lembra as vielas de Lisboa. Música local de cafés do mundo todo."],
      "teJapvrxR8w": ["GLOOMY MOOD · 121 min", "→ 121 min · reprodução contínua", "Música que consola nos dias em que você quer ficar sozinho. Uma seleção que reúne jazz, soul e lo-fi."],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92 min", "→ 92 min · reprodução contínua", "Jazz em que espaço e emoção fluem juntos. Um palco de piano caloroso e vozes que pousam na noite."],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92 min", "→ 92 min · reprodução contínua", "Sentimentos não ditos permanecem. Uma balada de amor tradicional com o sentimento de Joseon."],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71 min", "→ 71 min · reprodução contínua", "Jazz para os momentos em que o coração se move. Piano caloroso e voz fluem como um sussurro."],
      "KP3v0nd2bv4": ["WARM JAZZ · 70 min", "→ 70 min · reprodução contínua", "A temperatura de uma noite sem pressa. Um tempo em que o jazz lo-fi e o soul permanecem em calma."],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69 min", "→ 69 min · reprodução contínua", "Soul e jazz para curtir até mais tarde. Horas after hours com piano jazz caloroso e voz."],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68 min", "→ 68 min · reprodução contínua", "Piano jazz suave e melodias serenas de violão. Smooth jazz que flui devagar numa cafeteria."],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68 min", "→ 68 min · reprodução contínua", "Uma ressonância que se espalha no silêncio. Jazz suave e voz cobrem o barulho da noite."],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68 min", "→ 68 min · reprodução contínua", "Pop acústico suave e indie folk, ótimos para uma tarde de café."],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67 min", "→ 67 min · reprodução contínua", "Chanson francesa que lembra uma noite de Paris. Música local de cafés do mundo todo."],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66 min", "→ 66 min · reprodução contínua", "Momentos tão suaves como o amor. Jazz emocional em que o piano caloroso e a voz ficam por muito tempo."],
      "DNsvKWOv-C8": ["WORLD MUSIC · Mediterrâneo · 66 min", "→ 66 min · reprodução contínua", "Do fado e do flamenco ao folk balcânico. Música local de cafés da Europa mediterrânea."],
      "Bytb_P-G6fc": ["CROSSOVER · 66 min", "→ 66 min · reprodução contínua", "O sentimento da Coreia encontra os ritmos do mundo. Do jazz de Nova Orleans ao tango."],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64 min", "→ 64 min · reprodução contínua", "Uma melodia que parece ficar ao seu lado. Jazz suave e voz abraçam a noite."],
      "-ftoA2UfClY": ["QUIET NIGHT · 55 min", "→ 55 min · reprodução contínua", "Uma melodia que fica na noite silenciosa. Música que envolve com suavidade o fim do dia."],
      "gtFir6Ym50k": ["WORLD MUSIC · Latino · 50 min", "→ 50 min · reprodução contínua", "Da bossa nova e do tango ao bolero. Uma playlist de música local de cafés da América Latina."],
      "uskzE8K4UX8": ["WORLD MUSIC · Norte da Europa · 50 min", "→ 50 min · reprodução contínua", "Chanson, jazz cigano e folk celta. Música local de cafés do norte e do centro da Europa."],
      "f1dsM43WSHQ": ["WORLD MUSIC · Américas · 49 min", "→ 49 min · reprodução contínua", "Do jazz de Nova Orleans ao blues e ao soul. Música local de cafés das Américas."],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44 min", "→ 44 min · reprodução contínua", "Piano jazz caloroso, voz que pousa na noite e suaves melodias de violão: jazz lo-fi sonhador."],
      "mCuKaCZXZkA": ["WORLD MUSIC · Américas · 44 min", "→ 44 min · reprodução contínua", "Melodias das Américas que fluem numa cafeteria. Do jazz de Nova Orleans ao western swing."],
      "kYaGBSSackc": ["WORLD MUSIC · Mediterrâneo · 40 min", "→ 40 min · reprodução contínua", "Fado, flamenco e o rebetiko grego. Música local de cafés do litoral do Mediterrâneo."],
      "VxHKqrtnnmk": ["WORLD MUSIC · Latino · 40 min", "→ 40 min · reprodução contínua", "Bossa nova, tango e o son cubano. Música local de cafés da América Latina e do Caribe."],
      "KdmCVLREvOg": ["WORLD MUSIC · Leste Europeu · 37 min", "→ 37 min · reprodução contínua", "Das canções populares polonesas à música cigana. Música local de cafés do Leste Europeu."],
      "s5eCd7bhBP4": ["WORLD MUSIC · Europa · 35 min", "→ 35 min · reprodução contínua", "Chanson, canções populares italianas e folk celta. Música local de cafés da Europa."],
      "QZQXQ76FyUU": ["WORLD MUSIC · Ásia · 33 min", "→ 33 min · reprodução contínua", "Das baladas vietnamitas ao folk nusantara. Música local de cafés da Ásia."],
      "WIQh7C--E3g": ["WORLD MUSIC · África · 32 min", "→ 32 min · reprodução contínua", "Da morna ao reggae e ao afrobeat. Música local de cafés das ilhas e da África."],
      "h9qjf4RKlDo": ["WORLD MUSIC · Tropical · 30 min", "→ 30 min · reprodução contínua", "Melodias que trazem o sol da África e do Caribe. Música local de cafés tropicais."],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16 min", "→ 16 min · reprodução contínua", "Uma sessão curta e intensa em que a música tradicional coreana encontra o hip-hop. Hip-hop Joseon, hip-hop gukak, rap Joseon."],
      "b04jGPYk_y4": ["WORLD MUSIC · Ásia · 7 min", "→ 7 min · reprodução contínua", "Uma dose noturna para fechar as portas. Música local da Ásia e uma noite de encerramento."]
    },
    id: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184 mnt", "→ 184 mnt · putar beruntun", "Semua malam di dunia dalam sekali dengar. Perjalanan vintage tempat jazz, blues, folk, dan latin berpadu."],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176 mnt", "→ 176 mnt · putar beruntun", "Melangkah lebih pelan menyusuri gang-gang dunia. Pilihan vintage dengan alunan jazz, folk, dan latin."],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147 mnt", "→ 147 mnt · putar beruntun", "Piano hangat, saksofon mellow, dan drum brush mengalir dalam jazz noir vintage yang lambat."],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143 mnt", "→ 143 mnt · putar beruntun", "Suara rendah serak berpadu dengan saksofon bariton dalam jazz lambat di malam yang pekat."],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130 mnt", "→ 130 mnt · putar beruntun", "Tengah malam setelah hujan, saksofon bariton dan upright bass mengalir pelan dalam jazz."],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129 mnt", "→ 129 mnt · putar beruntun", "Gang malam yang diguyur hujan, dua puluh lagu dengan bass dalam dan piano jazz mengalir menuju fajar."],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126 mnt", "→ 126 mnt · putar beruntun", "Fado Portugis yang mengingatkan pada gang-gang Lisbon. Musik kafe lokal dari seluruh dunia."],
      "teJapvrxR8w": ["GLOOMY MOOD · 121 mnt", "→ 121 mnt · putar beruntun", "Musik yang menghibur saat ingin menyendiri. Pilihan yang merangkul jazz, soul, dan lo-fi."],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92 mnt", "→ 92 mnt · putar beruntun", "Jazz tempat ruang dan rasa mengalir bersama. Panggung piano hangat dan vokal yang membasahi malam."],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92 mnt", "→ 92 mnt · putar beruntun", "Perasaan yang tak terucap masih tertinggal. Balada cinta tradisional dengan jiwa Joseon."],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71 mnt", "→ 71 mnt · putar beruntun", "Jazz untuk saat-saat hati tergerak. Piano hangat dan vokal mengalir seperti bisikan."],
      "KP3v0nd2bv4": ["WARM JAZZ · 70 mnt", "→ 70 mnt · putar beruntun", "Suhu malam yang tak tergesa. Waktu tempat jazz lo-fi dan soul tinggal dengan tenang."],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69 mnt", "→ 69 mnt · putar beruntun", "Soul dan jazz untuk dinikmati hingga larut malam. After hours dengan piano jazz hangat dan vokal."],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68 mnt", "→ 68 mnt · putar beruntun", "Piano jazz lembut dan melodi gitar yang tenang. Smooth jazz yang mengalir pelan di kafe."],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68 mnt", "→ 68 mnt · putar beruntun", "Gema yang menyebar ke dalam keheningan. Jazz dan vokal yang tenang menutupi bising malam."],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68 mnt", "→ 68 mnt · putar beruntun", "Pop akustik lembut dan indie folk, pas untuk sore hari di kafe."],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67 mnt", "→ 67 mnt · putar beruntun", "Chanson Prancis yang mengingatkan pada malam di Paris. Musik kafe lokal dari seluruh dunia."],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66 mnt", "→ 66 mnt · putar beruntun", "Momen selembut cinta. Jazz emosional tempat piano hangat dan suara tinggal lama."],
      "DNsvKWOv-C8": ["WORLD MUSIC · Mediterania · 66 mnt", "→ 66 mnt · putar beruntun", "Dari fado dan flamenco hingga folk Balkan. Musik kafe lokal Eropa Mediterania."],
      "Bytb_P-G6fc": ["CROSSOVER · 66 mnt", "→ 66 mnt · putar beruntun", "Jiwa Korea bertemu ritme dunia. Dari jazz New Orleans hingga tango."],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64 mnt", "→ 64 mnt · putar beruntun", "Melodi yang seolah menemani di sisi. Jazz dan vokal yang tenang memeluk malam."],
      "-ftoA2UfClY": ["QUIET NIGHT · 55 mnt", "→ 55 mnt · putar beruntun", "Melodi yang tinggal di malam sunyi. Musik yang membungkus penghujung hari dengan lembut."],
      "gtFir6Ym50k": ["WORLD MUSIC · Latin · 50 mnt", "→ 50 mnt · putar beruntun", "Dari bossa nova dan tango hingga bolero. Playlist musik kafe lokal Amerika Latin."],
      "uskzE8K4UX8": ["WORLD MUSIC · Eropa Utara · 50 mnt", "→ 50 mnt · putar beruntun", "Chanson, jazz gipsy, dan folk Keltik. Musik kafe lokal Eropa Utara dan Tengah."],
      "f1dsM43WSHQ": ["WORLD MUSIC · Amerika · 49 mnt", "→ 49 mnt · putar beruntun", "Dari jazz New Orleans, blues, hingga soul. Musik kafe lokal Amerika."],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44 mnt", "→ 44 mnt · putar beruntun", "Piano jazz hangat, vokal yang membasahi malam, dan melodi gitar tenang: jazz lo-fi yang melamun."],
      "mCuKaCZXZkA": ["WORLD MUSIC · Amerika · 44 mnt", "→ 44 mnt · putar beruntun", "Melodi Amerika yang mengalir di kafe. Dari jazz New Orleans hingga western swing."],
      "kYaGBSSackc": ["WORLD MUSIC · Mediterania · 40 mnt", "→ 40 mnt · putar beruntun", "Fado, flamenco, dan rebetiko Yunani. Musik kafe lokal pesisir Mediterania."],
      "VxHKqrtnnmk": ["WORLD MUSIC · Latin · 40 mnt", "→ 40 mnt · putar beruntun", "Bossa nova, tango, hingga son Kuba. Musik kafe lokal Amerika Latin dan Karibia."],
      "KdmCVLREvOg": ["WORLD MUSIC · Eropa Timur · 37 mnt", "→ 37 mnt · putar beruntun", "Dari lagu rakyat Polandia hingga musik gipsy. Musik kafe lokal Eropa Timur."],
      "s5eCd7bhBP4": ["WORLD MUSIC · Eropa · 35 mnt", "→ 35 mnt · putar beruntun", "Chanson, lagu rakyat Italia, dan folk Keltik. Musik kafe lokal Eropa."],
      "QZQXQ76FyUU": ["WORLD MUSIC · Asia · 33 mnt", "→ 33 mnt · putar beruntun", "Dari balada Vietnam hingga folk Nusantara. Musik kafe lokal Asia."],
      "WIQh7C--E3g": ["WORLD MUSIC · Afrika · 32 mnt", "→ 32 mnt · putar beruntun", "Dari morna, reggae, hingga afrobeat. Musik kafe lokal pulau-pulau dan Afrika."],
      "h9qjf4RKlDo": ["WORLD MUSIC · Tropis · 30 mnt", "→ 30 mnt · putar beruntun", "Melodi yang membawa sinar matahari Afrika dan Karibia. Musik kafe lokal tropis."],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16 mnt", "→ 16 mnt · putar beruntun", "Sesi singkat namun kuat saat musik tradisional Korea bertemu hip-hop. Hip-hop Joseon, hip-hop gukak, rap Joseon."],
      "b04jGPYk_y4": ["WORLD MUSIC · Asia · 7 mnt", "→ 7 mnt · putar beruntun", "Satu gelas malam untuk menutup hari. Musik lokal Asia dan closing night."]
    },
    vi: {
      "b8QXFYSos7k": ["WORLD MUSIC · RETRO · 184 phút", "→ 184 phút · phát liên tục", "Cả thế giới về đêm trong một lần nghe. Hành trình vintage hòa quyện jazz, blues, folk và Latin."],
      "PbL-6T7ai6g": ["WORLD MUSIC · RETRO · 176 phút", "→ 176 phút · phát liên tục", "Chậm hơn một chút, dạo qua những con hẻm của thế giới. Tuyển chọn vintage với jazz, folk và Latin."],
      "qLseB4XSQhw": ["VINTAGE NOIR JAZZ · 147 phút", "→ 147 phút · phát liên tục", "Piano ấm áp, sax mellow và trống brush trôi chậm trong jazz noir vintage."],
      "eY73BJ91M-A": ["VINTAGE NOIR JAZZ · 143 phút", "→ 143 phút · phát liên tục", "Giọng trầm khàn hòa cùng sax baritone trong bản jazz chậm giữa đêm sâu."],
      "GsxVh_Hitug": ["MIDNIGHT JAZZ · 130 phút", "→ 130 phút · phát liên tục", "Nửa đêm sau cơn mưa, sax baritone và upright bass trôi chậm trong jazz."],
      "iTER6vqUfEo": ["VINTAGE NOIR JAZZ · 129 phút", "→ 129 phút · phát liên tục", "Hẻm phố đêm mưa, hai mươi bài với bass sâu và piano jazz trôi về phía bình minh."],
      "1FQc0h_orV0": ["WORLD MUSIC · FADO · 126 phút", "→ 126 phút · phát liên tục", "Fado Bồ Đào Nha như những con hẻm Lisbon. Nhạc quán cà phê bản địa từ khắp thế giới."],
      "teJapvrxR8w": ["GLOOMY MOOD · 121 phút", "→ 121 phút · phát liên tục", "Âm nhạc an ủi những ngày muốn ở một mình. Tuyển chọn gồm jazz, soul và lo-fi."],
      "PXhR4Pzcmm0": ["VINTAGE JAZZ · 92 phút", "→ 92 phút · phát liên tục", "Jazz nơi không gian và cảm xúc cùng trôi. Sân khấu của piano ấm và giọng hát làm dịu màn đêm."],
      "ECT6Yzx2wD0": ["JOSEON FOLK · 92 phút", "→ 92 phút · phát liên tục", "Những lời chưa nói vẫn còn đọng lại. Bản tình ca ballad truyền thống mang hồn Joseon."],
      "y2zMS1GqGas": ["LO-FI JAZZ · 71 phút", "→ 71 phút · phát liên tục", "Jazz cho những khoảnh khắc trái tim rung động. Piano ấm và giọng hát trôi như lời thì thầm."],
      "KP3v0nd2bv4": ["WARM JAZZ · 70 phút", "→ 70 phút · phát liên tục", "Nhiệt độ của một đêm không vội vã. Thời gian mà jazz lo-fi và soul lắng đọng nhẹ nhàng."],
      "-HAnxoiyhQI": ["SOUL & JAZZ · 69 phút", "→ 69 phút · phát liên tục", "Soul và jazz thưởng thức đến khuya. After hours với piano jazz ấm và giọng hát."],
      "hg1Gvyf0kPA": ["SMOOTH JAZZ · 68 phút", "→ 68 phút · phát liên tục", "Piano jazz nhẹ nhàng và giai điệu guitar êm đềm. Smooth jazz trôi chậm trong quán cà phê."],
      "lQ95WvGYfwg": ["LO-FI JAZZ · 68 phút", "→ 68 phút · phát liên tục", "Dư âm lan vào tĩnh lặng. Jazz và giọng hát nhẹ nhàng phủ lên tiếng ồn của màn đêm."],
      "UN1rrqyLf18": ["ACOUSTIC POP · 68 phút", "→ 68 phút · phát liên tục", "Pop acoustic nhẹ nhàng và indie folk cho buổi chiều ở quán cà phê."],
      "zrk8xGuZFj8": ["WORLD MUSIC · CHANSON · 67 phút", "→ 67 phút · phát liên tục", "Chanson Pháp như đêm Paris. Nhạc quán cà phê bản địa từ khắp thế giới."],
      "7vsaEvLCtG8": ["EMOTIONAL JAZZ · 66 phút", "→ 66 phút · phát liên tục", "Khoảnh khắc dịu dàng như tình yêu. Jazz cảm xúc với piano ấm và giọng hát nán lại thật lâu."],
      "DNsvKWOv-C8": ["WORLD MUSIC · Địa Trung Hải · 66 phút", "→ 66 phút · phát liên tục", "Từ fado, flamenco đến folk Balkan. Nhạc quán cà phê bản địa vùng Địa Trung Hải châu Âu."],
      "Bytb_P-G6fc": ["CROSSOVER · 66 phút", "→ 66 phút · phát liên tục", "Hồn Việt gặp gỡ nhịp điệu thế giới. Từ jazz New Orleans đến tango."],
      "bfJwbOeH67o": ["EMOTIONAL JAZZ · 64 phút", "→ 64 phút · phát liên tục", "Giai điệu như ở bên cạnh ta. Jazz và giọng hát nhẹ nhàng ôm lấy màn đêm."],
      "-ftoA2UfClY": ["QUIET NIGHT · 55 phút", "→ 55 phút · phát liên tục", "Giai điệu nán lại trong đêm yên tĩnh. Âm nhạc nhẹ nhàng bao bọc cuối ngày."],
      "gtFir6Ym50k": ["WORLD MUSIC · Latin · 50 phút", "→ 50 phút · phát liên tục", "Từ bossa nova, tango đến bolero. Playlist nhạc quán cà phê bản địa Mỹ Latinh."],
      "uskzE8K4UX8": ["WORLD MUSIC · Bắc Âu · 50 phút", "→ 50 phút · phát liên tục", "Chanson, jazz gipsy và folk Celtic. Nhạc quán cà phê bản địa Bắc và Trung Âu."],
      "f1dsM43WSHQ": ["WORLD MUSIC · Châu Mỹ · 49 phút", "→ 49 phút · phát liên tục", "Từ jazz New Orleans, blues đến soul. Nhạc quán cà phê bản địa châu Mỹ."],
      "6ysRTsEgxi0": ["LO-FI JAZZ · 44 phút", "→ 44 phút · phát liên tục", "Piano jazz ấm, giọng hát làm dịu màn đêm và giai điệu guitar êm đềm – jazz lo-fi mơ màng."],
      "mCuKaCZXZkA": ["WORLD MUSIC · Châu Mỹ · 44 phút", "→ 44 phút · phát liên tục", "Giai điệu châu Mỹ trôi trong quán cà phê. Từ jazz New Orleans đến western swing."],
      "kYaGBSSackc": ["WORLD MUSIC · Địa Trung Hải · 40 phút", "→ 40 phút · phát liên tục", "Fado, flamenco và rebetiko Hy Lạp. Nhạc quán cà phê bản địa ven Địa Trung Hải."],
      "VxHKqrtnnmk": ["WORLD MUSIC · Latin · 40 phút", "→ 40 phút · phát liên tục", "Bossa nova, tango đến son Cuba. Nhạc quán cà phê bản địa Mỹ Latinh và Caribe."],
      "KdmCVLREvOg": ["WORLD MUSIC · Đông Âu · 37 phút", "→ 37 phút · phát liên tục", "Từ dân ca Ba Lan đến nhạc gipsy. Nhạc quán cà phê bản địa Đông Âu."],
      "s5eCd7bhBP4": ["WORLD MUSIC · Châu Âu · 35 phút", "→ 35 phút · phát liên tục", "Chanson, dân ca Ý và folk Celtic. Nhạc quán cà phê bản địa châu Âu."],
      "QZQXQ76FyUU": ["WORLD MUSIC · Châu Á · 33 phút", "→ 33 phút · phát liên tục", "Từ ballad Việt Nam đến folk Nusantara. Nhạc quán cà phê bản địa châu Á."],
      "WIQh7C--E3g": ["WORLD MUSIC · Châu Phi · 32 phút", "→ 32 phút · phát liên tục", "Từ morna, reggae đến afrobeat. Nhạc quán cà phê bản địa của các hòn đảo và châu Phi."],
      "h9qjf4RKlDo": ["WORLD MUSIC · Nhiệt đới · 30 phút", "→ 30 phút · phát liên tục", "Giai điệu mang nắng châu Phi và Caribe. Nhạc quán cà phê bản địa nhiệt đới."],
      "eIgZi-PKZEg": ["JOSEON HIP-HOP · 16 phút", "→ 16 phút · phát liên tục", "Một màn ngắn mà mạnh khi nhạc truyền thống Hàn Quốc gặp hip-hop. Hip-hop Joseon, hip-hop gukak, rap Joseon."],
      "b04jGPYk_y4": ["WORLD MUSIC · Châu Á · 7 phút", "→ 7 phút · phát liên tục", "Một ly đêm khép lại ngày. Nhạc bản địa châu Á và closing night."]
    }
  };

  var root = document.documentElement;
  var current = 'ko';
  var wrap = null, btn = null, menu = null, codeEl = null;

  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  function t(key) {
    var d = STR[current] || STR.ko;
    if (has(d, key)) return d[key];
    if (has(STR.ko, key)) return STR.ko[key];
    return '';
  }

  /* 추천곡 마퀴의 곡 수({n})는 #reco-track의 고유 data-id 개수에서 자동 계산 (곡 추가/제외 시 9개 언어 숫자 자동 반영) */
  var recoTotalCache = -1;
  function recoTotal() {
    if (recoTotalCache >= 0) return recoTotalCache;
    var seen = {}, n = 0;
    each('#reco-track .mq-card', function (el) {
      var id = el.getAttribute('data-id') || '';
      if (id && !seen[id]) { seen[id] = 1; n++; }
    });
    recoTotalCache = n;
    return n;
  }

  function fmt(s) {
    return (s && s.indexOf('{n}') !== -1) ? s.split('{n}').join(String(recoTotal())) : s;
  }

  /* 저장값 → 없으면 navigator.language 자동 감지 (그 외는 ko) */
  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    var nav = '';
    try { nav = String(navigator.language || '').toLowerCase(); } catch (e) {}
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('fr') === 0) return 'fr';
    if (nav.indexOf('es') === 0) return 'es';
    if (nav.indexOf('pt') === 0) return 'pt';
    if (nav.indexOf('id') === 0) return 'id';
    if (nav.indexOf('vi') === 0) return 'vi';
    if (nav.indexOf('en') === 0) return 'en';
    return 'ko';
  }

  function each(sel, fn) {
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) fn(list[i]);
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'ko';
    current = lang;
    root.lang = LANG_TAG[lang] || lang;
    root.setAttribute('data-lang', lang);
    document.title = fmt(t('meta.title'));

    each('[data-i18n]', function (el) { el.textContent = fmt(t(el.getAttribute('data-i18n'))); });
    each('[data-i18n-html]', function (el) { el.innerHTML = fmt(t(el.getAttribute('data-i18n-html'))); });
    each('[data-i18n-aria]', function (el) { el.setAttribute('aria-label', fmt(t(el.getAttribute('data-i18n-aria')))); });
    each('[data-i18n-alt]', function (el) { el.setAttribute('alt', fmt(t(el.getAttribute('data-i18n-alt')))); });
    /* #poolCount 같은 숫자 자동 항목: 지금 들어 있는 숫자를 그대로 두고 단위만 언어별로 */
    each('[data-i18n-count]', function (el) {
      var m = String(el.textContent).match(/\d[\d,]*/);
      if (m) el.textContent = m[0] + t(el.getAttribute('data-i18n-count'));
    });

    /* 추천곡 썸네일 alt: 곡 제목(고유명사)은 그대로 두고 끝의 '썸네일' 조각만 현재 언어로 */
    each('.mq-card .mq-thumb img', function (img) {
      var base = img.getAttribute('data-alt-base');
      if (base == null) {
        base = String(img.getAttribute('alt') || '').replace(/\s*썸네일\s*$/, '');
        img.setAttribute('data-alt-base', base);
      }
      img.setAttribute('alt', base + ' ' + t('mq.thumbAlt'));
    });

    /* PC / 모바일 전환 버튼 문구는 현재 모드에 맞춰 갱신 */
    var vs = document.getElementById('viewSwitch');
    if (vs) {
      var isPc = root.classList.contains('pc-mode');
      var word = t(isPc ? 'view.mobile' : 'view.pc');
      var lbl = vs.querySelector('.vs-label');
      if (lbl) lbl.textContent = word;
      vs.setAttribute('aria-label', word);
    }

    syncButton();
    updateOptions();

    /* JS가 그리는 문구(2·3번 칸 36편 카드)가 현재 언어로 다시 채워지도록 알림 */
    try { document.dispatchEvent(new CustomEvent('lt:lang', { detail: { lang: lang } })); } catch (e) {}
  }

  /* ------------------------------------------------------------ 🌐 드롭다운 */
  function buildDropdown() {
    var actions = document.querySelector('.header-actions');
    if (!actions) return;
    if (document.getElementById('langSwitch')) {
      wrap = document.getElementById('langSwitch');
      btn = wrap.querySelector('.lang-btn');
      menu = wrap.querySelector('.lang-menu');
      codeEl = wrap.querySelector('.lang-code');
      return;
    }
    wrap = document.createElement('div');
    wrap.className = 'lang-switch';
    wrap.id = 'langSwitch';

    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn';
    btn.id = 'langBtn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'langMenu');
    btn.innerHTML = '<svg class="lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.7 2.5 4.1 5.5 4.1 9s-1.4 6.5-4.1 9c-2.7-2.5-4.1-5.5-4.1-9S9.3 5.5 12 3z"/></svg><span class="lang-code" id="langCode">KO</span><span class="lang-caret" aria-hidden="true">▾</span>';

    menu = document.createElement('ul');
    menu.className = 'lang-menu';
    menu.id = 'langMenu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;

    for (var i = 0; i < LANGS.length; i++) {
      var code = LANGS[i];
      var li = document.createElement('li');
      li.className = 'lang-option';
      li.id = 'langOpt-' + code;
      li.setAttribute('role', 'option');
      li.setAttribute('data-lang', code);
      li.setAttribute('aria-selected', 'false');
      li.tabIndex = -1;
      var name = document.createElement('span');
      name.className = 'lang-name';
      name.textContent = LANG_NAME[code];
      var check = document.createElement('span');
      check.className = 'lang-check';
      check.setAttribute('aria-hidden', 'true');
      check.textContent = '✓';
      li.appendChild(name);
      li.appendChild(check);
      menu.appendChild(li);
    }

    wrap.appendChild(btn);
    wrap.appendChild(menu);
    actions.insertBefore(wrap, actions.firstChild);
    codeEl = btn.querySelector('.lang-code');
  }

  function isOpen() { return !!(wrap && wrap.classList.contains('open')); }

  function focusEl(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  }

  function openMenu(where) {
    if (!menu) return;
    menu.hidden = false;
    wrap.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    var opts = menu.querySelectorAll('.lang-option');
    var target = null;
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].getAttribute('data-lang') === current) target = opts[i];
    }
    if (where === 'first') target = opts[0];
    if (where === 'last') target = opts[opts.length - 1];
    focusEl(target);
  }

  function closeMenu(refocus) {
    if (!menu) return;
    menu.hidden = true;
    wrap.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    if (refocus) focusEl(btn);
  }

  function updateOptions() {
    if (!menu) return;
    var opts = menu.querySelectorAll('.lang-option');
    for (var i = 0; i < opts.length; i++) {
      var on = opts[i].getAttribute('data-lang') === current;
      opts[i].setAttribute('aria-selected', on ? 'true' : 'false');
      opts[i].tabIndex = on ? 0 : -1;
    }
  }

  function syncButton() {
    if (codeEl) codeEl.textContent = current.toUpperCase();
    if (btn) btn.setAttribute('aria-label', t('lang.label'));
    if (menu) menu.setAttribute('aria-label', t('lang.label'));
  }

  function choose(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    apply(lang);
    closeMenu(true);
  }

  function bind() {
    if (!wrap || !btn || !menu) return;

    btn.addEventListener('click', function () {
      if (isOpen()) closeMenu(false); else openMenu();
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!isOpen()) openMenu('first'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (!isOpen()) openMenu('last'); }
    });

    menu.addEventListener('click', function (e) {
      var opt = e.target && e.target.closest ? e.target.closest('.lang-option') : null;
      if (opt) choose(opt.getAttribute('data-lang'));
    });
    menu.addEventListener('keydown', function (e) {
      var opts = Array.prototype.slice.call(menu.querySelectorAll('.lang-option'));
      var idx = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); focusEl(opts[(idx + 1 + opts.length) % opts.length]); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); focusEl(opts[(idx - 1 + opts.length) % opts.length]); }
      else if (e.key === 'Home') { e.preventDefault(); focusEl(opts[0]); }
      else if (e.key === 'End') { e.preventDefault(); focusEl(opts[opts.length - 1]); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (idx >= 0) choose(opts[idx].getAttribute('data-lang')); }
      else if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); }
      else if (e.key === 'Tab') { closeMenu(false); }
    });

    /* 바깥 클릭으로 닫기 */
    document.addEventListener('click', function (e) {
      if (!isOpen()) return;
      if (wrap.contains(e.target)) return;
      closeMenu(false);
    });
    /* Escape 로 닫기 (목록 밖에 포커스가 있어도) */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) closeMenu(true);
    });
  }

  function init() {
    buildDropdown();
    bind();
    apply(detect());
  }

  window.LT_I18N = {
    langs: LANGS.slice(),
    apply: apply,
    setLang: choose,
    t: t,
    /* 36편 카드 번역: 현재 언어에 번역이 있으면 {tag, sub, desc}, 한국어·미번역은 null → POOL 원문 사용 */
    pool: function (id) {
      var d = POOL_STR[current];
      if (d && has(d, id)) { var r = d[id]; return { tag: r[0], sub: r[1], desc: r[2] }; }
      return null;
    },
    lang: function () { return current; },
    label: function (pc) { return t(pc ? 'view.mobile' : 'view.pc'); },
    unit: function (key) { return t(key); }
  };

  if (document.querySelector('.header-actions')) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
