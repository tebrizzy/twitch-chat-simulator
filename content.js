// Twitch Chat Simulator - You're famous now
(function() {
  'use strict';

  // Don't run on actual Twitch
  if (window.location.hostname.includes('twitch.tv')) return;

  // Config
  const CONFIG = {
    minDelay: 50,
    maxDelay: 400,
    maxMessages: 150,
    viewerCount: { min: 12847, max: 124893 }
  };

  // Fake usernames (mix of classic Twitch name patterns)
  const USERNAMES = [
    'xXDarkSlayer99Xx', 'PogChampion2024', 'TTV_tryhard', 'JustASimp420',
    'NotABot_TrustMe', 'YourMomsAccount', 'SilentWatcher', 'LurkMaster3000',
    'GamerGirlBathWater', 'DefinitelyNotJeff', 'SubscribeToMe_', 'F2P_BTW',
    'IWastedMyPrime', 'StreamSniper69', 'TouchGrassDaily', 'BasementDweller',
    'MyWifeLeftMe', 'RatJamEnjoyer', 'NoLifeAndy', 'ChatterBot9000',
    'copium_dealer', 'hopium_supplier', 'mald_merchant', 'PepegaAim',
    'WideHardo', 'KEKW_collector', 'monkaS_holder', 'OMEGALUL_investor',
    'juicer_42069', 'baj_representative', 'average_chatter', 'based_take_haver',
    'parasocial_andy', 'react_content_fan', 'tier3_subscriber', 'gifted_sub_beggar',
    'backseater_supreme', 'gaming_warlord', 'keyboard_warrior', 'couch_coach'
  ];

  // Username colors (Twitch-like)
  const COLORS = [
    '#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#8B00FF',
    '#FF69B4', '#9146FF', '#1E90FF', '#00CED1', '#FFD700', '#FF4500', '#2E8B57',
    '#DAA520', '#FF6347', '#9ACD32', '#40E0D0', '#EE82EE', '#F0E68C'
  ];

  // Classic messages (the good stuff)
  const MESSAGES = [
    // Reactions
    'OMEGALUL', 'KEKW', 'LULW', 'PogU', 'Pog', 'PogChamp', 'Poggers', 'monkaS',
    'monkaW', 'KEKW KEKW KEKW', 'OMEGALUL OMEGALUL', 'LULW TRUE', 'Sadge',
    'widepeepoSad', 'widepeepoHappy', 'FeelsStrongMan', 'FeelsBadMan', 'FeelsGoodMan',
    'PepeLaugh', 'forsenCD', 'xqcL', 'peepoClap', 'Chatting', 'Aware',

    // Classic spam
    'WWWWWWWWWWWWWWWWWW', 'LLLLLLLLLLLLLL', 'F', 'F in chat', '7777777777',
    '?????????', '!!!!!!!!!!', 'AYAYAYA', 'gachiHYPER', 'gachiBASS',

    // Actual messages
    'actual god gamer', 'this guy is insane', 'HE CANT KEEP GETTING AWAY WITH THIS',
    'how is he so good', 'SHEEEESH', 'no way', 'BRO WHAT', 'actual content',
    'this is why I sub', 'worth the prime', 'best streamer on the platform',
    'carried by chat', 'chat is carrying', 'LETS GOOOO', 'HOLD UP',
    'I was here PogU', 'clip it', 'CLIP THAT', 'someone clip this',

    // Backseating
    'just click on their head', 'why didnt you just...', 'JUST BUILD LOL',
    'skill issue', 'diff', 'ez clap', 'gaming', 'GAMING', 'actual gaming',
    'he doesnt know PepeLaugh', 'oh no no no', 'wait for it...',

    // Chat interactions
    'true', 'TRUE LULW', 'not false', 'based', 'based and redpilled',
    'ratio', 'W take', 'L take', 'common W', 'rare L', 'massive W',
    '@chat', 'chat?', 'chat...', 'real', 'so real', 'unreal',

    // Copypasta lite
    'I cant believe this is free content', 'mom get the camera',
    'my streamer :)', 'our streamer', 'rent free', 'living in your head',

    // Questions/demands
    'hydrate!', 'POSTURE CHECK', 'water break?', 'when food?',
    'play something else', 'react to youtube', 'JUMP KING WHEN',

    // Donations/subs references
    'thanks for the gifted', 'ty for sub', 'worth every penny',
    'my months salary well spent', 'money well wasted',

    // Emote spam
    'Clap Clap Clap', 'catJAM catJAM', 'pepeJAM', 'pepeD', 'borpaSpin',
    'WAYTOODANK', 'Pepega Clap', 'forsenE', 'AYAYA Clap',

    // Current year humor
    'NPC behavior', 'main character moment', 'plot armor', 'canon event',
    'real and true', 'not fake', 'trust', 'no cap', 'fr fr', 'ong',
    'slay', 'ate and left no crumbs', 'understood the assignment',

    // EMOJI SPAM
    '😂😂😂😂😂😂😂', '💀💀💀💀💀💀', '🔥🔥🔥🔥🔥🔥🔥', '😭😭😭😭😭😭',
    '🤣🤣🤣🤣🤣🤣', '👀👀👀👀👀👀', '🗣️🗣️🗣️🔥🔥🔥', '💯💯💯💯💯',
    '🐐🐐🐐🐐🐐', '👑👑👑👑👑', '🙏🙏🙏🙏🙏', '😈😈😈😈😈',
    '🤯🤯🤯🤯🤯', '😍😍😍😍😍', '🥶🥶🥶🥶🥶', '🤡🤡🤡🤡🤡',
    '💀 IM DEAD', '😂 LMAOOO', '🔥🔥🔥 HEAT', '👀 AYOOO',
    'GOAT 🐐🐐🐐', 'W W W W W 🔥', 'LETS GO 🚀🚀🚀', 'NO WAY 😭😭',
    '💀💀💀 BRO', 'SHEEEESH 🥶🥶', 'AYO 😳😳😳', 'NAH 💀💀💀',
    '🎉🎉🎉🎉🎉🎉', '❤️❤️❤️❤️❤️', '😎😎😎😎😎', '🤩🤩🤩🤩🤩',
    'WWWWW 🔥🔥🔥', '😂😂😂 STOP', 'CRYING 😭😭😭', '💀💀 HELP',
    '🦍🦍🦍🦍🦍', '🐒🐒🐒🐒', '🤖🤖🤖🤖', '👽👽👽👽👽',
    '🎮🎮🎮🎮🎮', '⭐⭐⭐⭐⭐', '🌟🌟🌟🌟🌟', '✨✨✨✨✨',
    '😱😱😱😱😱', '🫡🫡🫡🫡🫡', '🫠🫠🫠🫠🫠', '💅💅💅💅💅',
    'SLAY 💅✨', 'PERIOD 💅', 'ICONIC ✨✨', 'KING 👑👑👑',
    '🚨🚨🚨🚨🚨', '⚠️⚠️⚠️⚠️', '🆘🆘🆘🆘', '📢📢📢📢',
    'L L L L L 💀', 'RATIO 💀', 'BOZO 🤡🤡', 'DOWN BAD 😭',
    '😂😂😂😂😂😂😂😂😂😂', '💀💀💀💀💀💀💀💀💀💀',
    '🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥', '🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀',
    'INSANE 🤯🤯🤯', 'CRAZY 😱😱😱', 'WILD 💀💀💀', 'GOATED 🐐🔥',
    '❤️🔥❤️🔥❤️🔥', '💜💜💜💜💜', '💙💙💙💙💙', '💚💚💚💚💚',
    'YOOOOO 😱😱', 'BRUHHHH 💀', 'NAHHHH 😭😭', 'LFFFFG 🚀🚀',
    '🙌🙌🙌🙌🙌', '👏👏👏👏👏', '🤲🤲🤲🤲🤲', '✊✊✊✊✊'
  ];

  // Badge SVGs (simplified versions)
  const BADGES = {
    sub: `<svg viewBox="0 0 18 18"><path fill="#9146FF" d="M9 1l2.5 5 5.5 1-4 4 1 5.5L9 14l-5 2.5 1-5.5-4-4 5.5-1z"/></svg>`,
    mod: `<svg viewBox="0 0 18 18"><path fill="#00AD03" d="M9 1L2 5v5c0 4.5 3 8 7 9 4-1 7-4.5 7-9V5L9 1z"/></svg>`,
    vip: `<svg viewBox="0 0 18 18"><path fill="#E005B9" d="M9 1l2.5 5 5.5 1-4 4 1 5.5L9 14l-5 2.5 1-5.5-4-4 5.5-1z"/></svg>`,
    prime: `<svg viewBox="0 0 18 18"><path fill="#00AAFF" d="M9 2l6 14H3z"/></svg>`
  };

  // State
  let isMinimized = false;
  let isHidden = false;
  let viewerCount = randomBetween(CONFIG.viewerCount.min, CONFIG.viewerCount.max);
  let messageInterval;
  let viewerInterval;

  // Utility functions
  function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function randomBadges() {
    const badges = [];
    if (Math.random() < 0.3) badges.push('sub');
    if (Math.random() < 0.05) badges.push('mod');
    if (Math.random() < 0.08) badges.push('vip');
    if (Math.random() < 0.15) badges.push('prime');
    return badges;
  }

  // Create the chat UI
  function createChatUI() {
    // Use shadow DOM to isolate from Twitter's aggressive styles
    const host = document.createElement('div');
    host.id = 'twitch-sim-host';
    host.style.cssText = 'position: fixed !important; z-index: 2147483647 !important; top: 0 !important; left: 0 !important; width: 0 !important; height: 0 !important; overflow: visible !important;';

    const shadow = host.attachShadow({ mode: 'open' });

    // Inject styles into shadow DOM
    const style = document.createElement('style');
    style.textContent = `
      * { box-sizing: border-box; }

      #twitch-sim-container {
        position: fixed !important;
        bottom: 20px !important;
        right: 20px !important;
        width: 340px !important;
        height: 450px !important;
        z-index: 2147483647 !important;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important;
        display: flex !important;
        flex-direction: column !important;
        border-radius: 16px !important;
        overflow: hidden !important;
        background: rgba(24, 24, 27, 0.92) !important;
        backdrop-filter: blur(20px) saturate(150%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(150%) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05) inset !important;
        transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.2s ease !important;
        color: white !important;
        font-size: 13px !important;
        line-height: 1.4 !important;
      }

      #twitch-sim-container.minimized { height: 44px !important; }
      #twitch-sim-container.hidden { transform: translateX(400px) !important; opacity: 0 !important; pointer-events: none !important; }

      #twitch-sim-header {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        padding: 10px 14px !important;
        background: rgba(145, 70, 255, 0.2) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
        cursor: move !important;
        user-select: none !important;
      }

      #twitch-sim-header .title {
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
        color: #fff !important;
        font-weight: 600 !important;
        font-size: 13px !important;
      }

      #twitch-sim-header .title svg { width: 18px !important; height: 18px !important; fill: #9146FF !important; }

      .live-badge {
        background: #eb0400 !important;
        color: white !important;
        font-size: 10px !important;
        font-weight: 700 !important;
        padding: 2px 6px !important;
        border-radius: 4px !important;
        text-transform: uppercase !important;
        animation: pulse-live 2s infinite !important;
      }

      @keyframes pulse-live { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }

      .viewers {
        color: rgba(255, 255, 255, 0.6) !important;
        font-size: 11px !important;
        display: flex !important;
        align-items: center !important;
        gap: 4px !important;
      }

      .viewers::before {
        content: '' !important;
        width: 8px !important;
        height: 8px !important;
        background: #eb0400 !important;
        border-radius: 50% !important;
        display: inline-block !important;
      }

      .controls { display: flex !important; gap: 6px !important; }

      .controls button {
        background: rgba(255, 255, 255, 0.1) !important;
        border: none !important;
        color: rgba(255, 255, 255, 0.7) !important;
        width: 24px !important;
        height: 24px !important;
        border-radius: 6px !important;
        cursor: pointer !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        font-size: 14px !important;
        transition: background 0.15s ease, transform 0.15s ease !important;
        padding: 0 !important;
        margin: 0 !important;
      }

      .controls button:hover { background: rgba(255, 255, 255, 0.2) !important; transform: scale(1.1) !important; }

      #twitch-sim-messages {
        flex: 1 !important;
        overflow-y: auto !important;
        padding: 10px !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 6px !important;
        scrollbar-width: thin !important;
        scrollbar-color: rgba(255, 255, 255, 0.2) transparent !important;
      }

      #twitch-sim-messages::-webkit-scrollbar { width: 6px !important; }
      #twitch-sim-messages::-webkit-scrollbar-track { background: transparent !important; }
      #twitch-sim-messages::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2) !important; border-radius: 3px !important; }

      .twitch-sim-message {
        padding: 4px 8px !important;
        border-radius: 6px !important;
        font-size: 13px !important;
        line-height: 1.4 !important;
        animation: message-in 0.15s ease-out !important;
        word-wrap: break-word !important;
        background: transparent !important;
      }

      .twitch-sim-message:hover { background: rgba(255, 255, 255, 0.05) !important; }

      @keyframes message-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

      .twitch-sim-message .badge { display: inline-flex !important; vertical-align: middle !important; margin-right: 4px !important; }
      .twitch-sim-message .badge svg { width: 18px !important; height: 18px !important; }
      .twitch-sim-message .username { font-weight: 700 !important; margin-right: 4px !important; cursor: pointer !important; }
      .twitch-sim-message .username:hover { text-decoration: underline !important; }
      .twitch-sim-message .text { color: rgba(255, 255, 255, 0.9) !important; }

      .twitch-sim-message.highlighted { background: rgba(145, 70, 255, 0.3) !important; border-left: 3px solid #9146FF !important; }
      .twitch-sim-message.first-message { background: rgba(0, 173, 166, 0.2) !important; border-left: 3px solid #00ADA6 !important; }

      #twitch-sim-input-area {
        padding: 10px !important;
        border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
        background: rgba(0, 0, 0, 0.2) !important;
      }

      #twitch-sim-input-area input {
        width: 100% !important;
        background: rgba(255, 255, 255, 0.1) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-radius: 8px !important;
        padding: 10px 12px !important;
        color: white !important;
        font-size: 13px !important;
        outline: none !important;
      }

      #twitch-sim-input-area input::placeholder { color: rgba(255, 255, 255, 0.4) !important; }
    `;
    shadow.appendChild(style);

    const container = document.createElement('div');
    container.id = 'twitch-sim-container';

    container.innerHTML = `
      <div id="twitch-sim-header">
        <div class="title">
          <svg viewBox="0 0 24 24"><path d="M11.64 5.93h1.43v4.28h-1.43m3.93-4.28H17v4.28h-1.43M7 2L3.43 5.57v12.86h4.28V22l3.58-3.57h2.85L20.57 12V2m-1.43 9.29l-2.85 2.85h-2.86l-2.5 2.5v-2.5H7.71V3.43h11.43Z"/></svg>
          <span>Stream Chat</span>
          <span class="live-badge">LIVE</span>
        </div>
        <span class="viewers">${viewerCount.toLocaleString()}</span>
        <div class="controls">
          <button id="twitch-sim-minimize" title="Minimize">−</button>
          <button id="twitch-sim-close" title="Hide">×</button>
        </div>
      </div>
      <div id="twitch-sim-messages"></div>
      <div id="twitch-sim-input-area">
        <input type="text" placeholder="Send a message (you're a lurker tho)" disabled />
      </div>
    `;

    shadow.appendChild(container);
    document.body.appendChild(host);

    // Store reference to shadow for later queries
    window.__twitchSimShadow = shadow;

    // Event listeners
    shadow.getElementById('twitch-sim-minimize').addEventListener('click', toggleMinimize);
    shadow.getElementById('twitch-sim-close').addEventListener('click', toggleHidden);

    // Make draggable
    makeDraggable(container, shadow.getElementById('twitch-sim-header'));

    // Keyboard shortcut to toggle
    document.addEventListener('keydown', (e) => {
      if (e.key === 't' && e.ctrlKey && e.shiftKey) {
        toggleHidden();
      }
    });

    return container;
  }

  function getShadow() {
    return window.__twitchSimShadow;
  }

  function toggleMinimize() {
    const shadow = getShadow();
    if (!shadow) return;
    const container = shadow.getElementById('twitch-sim-container');
    isMinimized = !isMinimized;
    container.classList.toggle('minimized', isMinimized);
    shadow.getElementById('twitch-sim-minimize').textContent = isMinimized ? '+' : '−';
  }

  function toggleHidden() {
    const shadow = getShadow();
    if (!shadow) return;
    const container = shadow.getElementById('twitch-sim-container');
    isHidden = !isHidden;
    container.classList.toggle('hidden', isHidden);
  }

  function makeDraggable(element, handle) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    handle.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
      e.preventDefault();
      pos3 = e.clientX;
      pos4 = e.clientY;
      document.onmouseup = closeDragElement;
      document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
      e.preventDefault();
      pos1 = pos3 - e.clientX;
      pos2 = pos4 - e.clientY;
      pos3 = e.clientX;
      pos4 = e.clientY;
      element.style.top = (element.offsetTop - pos2) + "px";
      element.style.left = (element.offsetLeft - pos1) + "px";
      element.style.right = 'auto';
      element.style.bottom = 'auto';
    }

    function closeDragElement() {
      document.onmouseup = null;
      document.onmousemove = null;
    }
  }

  // Create a chat message element
  function createMessage() {
    const username = randomItem(USERNAMES);
    const color = randomItem(COLORS);
    const badges = randomBadges();
    const text = randomItem(MESSAGES);

    const isHighlighted = Math.random() < 0.03;
    const isFirstMessage = Math.random() < 0.02;

    const msgEl = document.createElement('div');
    msgEl.className = 'twitch-sim-message';
    if (isHighlighted) msgEl.classList.add('highlighted');
    if (isFirstMessage) msgEl.classList.add('first-message');

    let badgesHtml = badges.map(b => `<span class="badge">${BADGES[b]}</span>`).join('');

    msgEl.innerHTML = `
      ${badgesHtml}
      <span class="username" style="color: ${color}">${username}</span>:
      <span class="text">${escapeHtml(text)}</span>
    `;

    return msgEl;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Add message to chat
  function addMessage() {
    const shadow = getShadow();
    if (!shadow) return;
    const messagesContainer = shadow.getElementById('twitch-sim-messages');
    if (!messagesContainer || isMinimized) return;

    const msg = createMessage();
    messagesContainer.appendChild(msg);

    // Remove old messages
    while (messagesContainer.children.length > CONFIG.maxMessages) {
      messagesContainer.removeChild(messagesContainer.firstChild);
    }

    // Auto-scroll
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Schedule next message
    const delay = randomBetween(CONFIG.minDelay, CONFIG.maxDelay);
    messageInterval = setTimeout(addMessage, delay);
  }

  // Update viewer count
  function updateViewerCount() {
    const shadow = getShadow();
    if (!shadow) return;

    const change = randomBetween(-200, 500);
    viewerCount = Math.max(5000, viewerCount + change);

    const viewerEl = shadow.querySelector('#twitch-sim-header .viewers');
    if (viewerEl) {
      viewerEl.textContent = viewerCount.toLocaleString();
    }
  }

  // Initialize
  function init() {
    createChatUI();

    // Start message loop
    setTimeout(addMessage, 500);

    // Start viewer count updates
    viewerInterval = setInterval(updateViewerCount, 2000);

    // Add some initial messages
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const shadow = getShadow();
        if (!shadow) return;
        const messagesContainer = shadow.getElementById('twitch-sim-messages');
        if (messagesContainer) {
          messagesContainer.appendChild(createMessage());
        }
      }, i * 100);
    }
  }

  // Wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
