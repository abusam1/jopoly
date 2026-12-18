(function(react, react_dom_client, _babylonjs_core) {
	var __vite_style__ = document.createElement("style");
	__vite_style__.textContent = ":root {\n  --ink: #1f2a33;\n  --paper: #fbf7ee;\n  --line: #e4dccb;\n  --accent: #c8102e;\n  --green: #1b7f3b;\n  --gold: #e0a526;\n  font-family: Cairo, 'Segoe UI', Tahoma, sans-serif;\n  color: var(--ink);\n}\n* { box-sizing: border-box; }\nhtml, body, #root { margin: 0; height: 100%; overflow: hidden; background: #bfe3f5; }\nhtml, body, #root { height: 100dvh; }\nbutton { font: inherit; cursor: pointer; border: 0; border-radius: 10px; color: inherit; }\nbutton:disabled { opacity: .45; cursor: default; }\nbutton:focus-visible, input:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }\n\n.primary { background: var(--accent); color: #fff; padding: 10px 22px; font-weight: 800; box-shadow: 0 3px 0 #8e0b20; }\n.primary:active:not(:disabled) { transform: translateY(2px); box-shadow: 0 1px 0 #8e0b20; }\n.primary.big { padding: 14px 34px; font-size: 1.25rem; }\n.ghost { background: rgba(255, 255, 255, .8); border: 1px solid var(--line); padding: 8px 14px; font-weight: 700; }\n.ghost:hover:not(:disabled) { background: #fff; }\n.small { padding: 5px 11px; font-size: .85rem; }\n.dot { width: 16px; height: 16px; border-radius: 50%; flex: none; border: 2px solid #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.2); }\n\n/* main menu */\n.menu {\n  height: 100%; display: grid; align-items: start; justify-items: center; padding: 20px; overflow-y: auto; -webkit-overflow-scrolling: touch;\n  background: linear-gradient(180deg, #bfe3f5 0%, #f3e9d2 70%, #d9c79f 100%);\n}\n.menu-card { background: var(--paper); border-radius: 18px; padding: 26px 30px; width: min(620px, 100%);\n  box-shadow: 0 18px 50px rgba(60, 45, 20, .2); display: flex; flex-direction: column; gap: 12px; }\n.menu-top { display: flex; justify-content: flex-end; }\n.logo { margin: 0; font-size: 3.4rem; font-weight: 900; line-height: 1; letter-spacing: -1px; color: var(--accent);\n  display: flex; align-items: baseline; gap: 14px; direction: ltr; justify-content: center; }\n.logo span { font-size: 1.4rem; color: var(--green); letter-spacing: 0; }\n.tagline { margin: 0; text-align: center; font-weight: 700; color: #6b5d45; }\n.menu h2 { font-size: 1rem; margin: 10px 0 0; }\n.setup { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }\n.setup li { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 8px 10px; }\n.setup input { flex: 1; min-width: 120px; font: inherit; border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; }\n.swatches { display: flex; gap: 5px; }\n\n.menu-card { width: min(780px, 100%); margin: auto 0; }\n.chars { flex-basis: 100%; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }\n.char { background: #f3eee3; padding: 4px 4px 2px; border: 2px solid transparent; display: flex; flex-direction: column; align-items: center; font-size: .78rem; font-weight: 700; }\n.char img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px; background: linear-gradient(#d6ecf7, #f3e9d2); }\n.char.on { border-color: var(--pc); background: #fff; box-shadow: 0 0 0 2px var(--pc); }\n.char:disabled { opacity: .3; }\n.char.classic { grid-column: 1 / -1; padding: 8px; --pc: var(--gold); }\n.player .avatar { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; border: 3px solid; background: #d6ecf7; flex: none; }\n.sw { width: 22px; height: 22px; border-radius: 50%; padding: 0; border: 2px solid #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.2); }\n.sw.on { box-shadow: 0 0 0 3px var(--ink); }\n.sw:disabled { opacity: .2; }\n.note { font-size: .85rem; color: #6b5d45; margin: 0; line-height: 1.6; }\n\n/* in game */\n.game, .world { position: fixed; inset: 0; width: 100%; height: 100%; }\n.world { outline: none; touch-action: none; }\n.panel { position: fixed; background: rgba(251, 247, 238, .93); border: 1px solid var(--line); border-radius: 14px;\n  box-shadow: 0 8px 24px rgba(40, 30, 10, .15); backdrop-filter: blur(6px); }\n.side { position: fixed; top: 12px; inset-inline-start: 12px; width: 250px; display: flex; flex-direction: column; gap: 8px; max-height: calc(100vh - 140px); }\n.side .panel { position: static; }\n.players { padding: 10px; display: flex; flex-direction: column; gap: 6px; }\n.deeds { padding: 10px; display: flex; flex-direction: column; gap: 6px; overflow: auto; min-height: 0; }\n.deeds .empty { color: #8a7a5c; }\n.deed { text-align: start; background: #fff; border: 1px solid var(--line); border-top: 8px solid var(--gc); border-radius: 10px; padding: 6px 10px; display: flex; flex-direction: column; box-shadow: 0 2px 6px rgba(0,0,0,.08); }\n.deed:hover { transform: translateY(-1px); box-shadow: 0 4px 10px rgba(0,0,0,.15); }\n.deed small { color: #7b6d55; }\n.overlay { position: fixed; inset: 0; background: rgba(20, 15, 5, .45); display: grid; place-items: center; z-index: 10; padding: 16px; }\n.overlay.soft { background: rgba(20, 15, 5, .18); pointer-events: none; }\n.overlay.soft > * { pointer-events: auto; }\n.tile-card .lead { font-size: 1.2rem; font-weight: 700; text-align: center; margin: 8px 0 18px; line-height: 1.6; }\n.tile-card .notice.inset { margin: 10px 18px 0; }\n.tile-card header { position: relative; }\n.tile-card .x { position: absolute; top: 8px; inset-inline-end: 8px; width: 32px; height: 32px; background: rgba(255,255,255,.25); color: #fff; font-weight: 900; }\n.tile-card .x:hover { background: rgba(255,255,255,.4); }\n.tile-card.modal .body { padding-bottom: 14px; }\n.confirm { background: var(--paper); border-radius: 16px; padding: 22px; width: min(380px, 100%); box-shadow: 0 16px 40px rgba(0,0,0,.3); text-align: center; animation: pop .2s ease-out; }\n.confirm h3 { margin: 0 0 6px; }\n.confirm p { margin: 0 0 16px; color: #6b5d45; }\n.row-btns { display: flex; gap: 10px; justify-content: center; }\n.pop { position: relative; }\n.pop-body { position: absolute; top: calc(100% + 6px); inset-inline-end: 0; padding: 8px; display: flex; flex-direction: column; gap: 6px; white-space: nowrap; z-index: 5; }\n.pop-body .toggle { background: none; border: 0; }\n.round { font-weight: 800; font-size: .8rem; color: #8a7a5c; }\n.player { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 10px; }\n.player.active { background: #fff; box-shadow: inset 0 0 0 2px var(--gold); }\n.pinfo { flex: 1; display: flex; flex-direction: column; line-height: 1.2; min-width: 0; }\n.pinfo small { color: #7b6d55; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.cash { font-weight: 800; color: var(--green); white-space: nowrap; }\n\n.toolbar { position: fixed; top: 12px; inset-inline-end: 12px; display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; max-width: calc(100vw - 290px); z-index: 11; }\n.tool { display: flex; flex-direction: column; align-items: center; gap: 3px; min-width: 76px; padding: 9px 10px 7px; background: rgba(255,255,255,.9);\n  border: 1px solid var(--line); border-radius: 14px; font-weight: 800; font-size: .82rem; line-height: 1.1; box-shadow: 0 4px 12px rgba(40,30,10,.12); }\n.tool:hover:not(:disabled) { background: #fff; transform: translateY(-1px); }\n.tool.on { background: var(--ink); color: #fff; border-color: var(--ink); }\n.tool .icon { width: 30px; height: 30px; }\n.tunes { border: 0; border-top: 1px solid var(--line); margin: 4px 0 0; padding: 6px 0 0; display: flex; flex-direction: column; gap: 4px; }\n.tunes legend { font-weight: 800; font-size: .8rem; color: #8a7a5c; padding: 0; }\n.toggle { display: flex; align-items: center; gap: 5px; background: rgba(255,255,255,.8); border: 1px solid var(--line); border-radius: 10px; padding: 5px 10px; font-size: .85rem; font-weight: 700; }\n.seg { display: flex; background: rgba(255,255,255,.8); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }\n.seg button { background: none; border-radius: 0; padding: 5px 10px; font-weight: 800; font-size: .85rem; }\n.seg button.on { background: var(--ink); color: #fff; }\n\n.actions { position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 12px; flex-direction: column; }\n.actions > :not(.keys) { pointer-events: auto; }\n.roll { display: flex; flex-direction: column; align-items: center; line-height: 1.2; border-bottom: 6px solid var(--pc); }\n.roll small { font-size: .8rem; font-weight: 700; opacity: .9; }\n.last-roll span { display: inline-grid; place-items: center; width: 46px; height: 46px; background: #fff; border-radius: 10px;\n  font-weight: 900; font-size: 1.6rem; box-shadow: 0 4px 12px rgba(0,0,0,.2); color: var(--accent); }\n.keys { font-size: .75rem; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.6); }\n\n.tile-card { position: relative; width: min(460px, 92vw); max-height: 88vh; overflow: auto; background: var(--paper); border-radius: 16px; overflow: hidden;\n  box-shadow: 0 16px 40px rgba(40, 30, 10, .3); display: flex; flex-direction: column; animation: pop .25s ease-out; overflow-y: auto; max-height: 86dvh; }\n.tile-card header { color: #fff; padding: 14px 18px; }\n.tile-card header small { opacity: .9; font-weight: 700; }\n.tile-card h3 { margin: 0; font-size: 1.7rem; font-weight: 900; }\n.tile-card .body { padding: 12px 18px 0; font-size: 1.05rem; }\n.tile-card h4 { margin: 8px 0 4px; font-size: .9rem; }\n.tile-card .row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px dashed var(--line); font-size: 1rem; }\n.tile-card .hint { font-size: .85rem; color: #7b6d55; margin: 8px 18px 0; }\n.tile-card > .primary, .tile-card > .ghost { margin: 14px 18px 18px; padding: 12px 22px; font-size: 1.1rem; }\n.tile-card > .buy { margin-bottom: 0; display: flex; flex-direction: column; align-items: center; background: var(--green); box-shadow: 0 3px 0 #0f5527; }\n.tile-card > .buy small { font-weight: 700; opacity: .9; font-size: .78rem; }\n.tile-card .notice { margin: 8px 0 0; padding: 8px 10px; background: #fff3cd; border-radius: 8px; font-size: .95rem; font-weight: 700; }\n@keyframes pop { from { transform: translateY(16px); opacity: 0; } }\n\n\n@media (max-width: 720px) {\n  .side { width: 190px; font-size: .85rem; }\n  .toolbar { max-width: calc(100vw - 214px); gap: 5px; }\n  .tool { min-width: 58px; padding: 6px 6px 5px; font-size: .7rem; }\n  .tool .icon { width: 24px; height: 24px; }\n  .actions { bottom: 12px; }\n}\n\n.notice.good { background: #dff3e4; }\n.tile-card .notices { padding: 0 18px; }\n.chance-card { margin-top: 8px; padding: 10px 12px; border-radius: 12px; background: #8e44ad; color: #fff; display: flex; flex-direction: column; gap: 2px; }\n.chance-card small { opacity: .85; font-weight: 700; }\n.chance-card b { font-size: 1.15rem; font-weight: 900; }\n.actions .notice { margin: 0; padding: 6px 12px; background: #fff3cd; border-radius: 10px; font-weight: 700; box-shadow: 0 4px 12px rgba(0,0,0,.15); }\n\n/* phones */\n.actions { bottom: calc(18px + env(safe-area-inset-bottom)); }\n@media (max-width: 600px) {\n  .menu { padding: 10px; }\n  .menu-card { padding: 16px 14px; gap: 10px; border-radius: 14px; }\n  .logo { font-size: 2.4rem; }\n  .logo span { font-size: 1.1rem; }\n  .chars { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n  .setup input { min-width: 0; }\n  .menu .primary.big { position: sticky; top: 0; z-index: 2; width: 100%; }\n\n  .toolbar { top: 6px; inset-inline: 6px; max-width: none; gap: 4px; justify-content: center; }\n  .tool { min-width: 0; width: 40px; height: 40px; padding: 0; justify-content: center; border-radius: 10px; }\n  .tool .icon { width: 22px; height: 22px; }\n  .tool > span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }\n  .pop-body { position: fixed; top: 100px; inset-inline-end: 6px; }\n\n  .side { top: 100px; inset-inline-start: 6px; width: 150px; gap: 6px; font-size: .78rem; max-height: calc(100dvh - 260px); }\n  .players, .deeds { padding: 6px; gap: 3px; }\n  .player { padding: 4px 5px; gap: 5px; }\n  .player .avatar { width: 24px; height: 24px; border-width: 2px; }\n  .pinfo small { display: none; }\n  .deeds { max-height: 22dvh; }\n  .deed { padding: 4px 8px; }\n\n  .actions { bottom: calc(12px + env(safe-area-inset-bottom)); gap: 8px; width: calc(100% - 24px); }\n  .actions .primary.big { padding: 12px 20px; font-size: 1.1rem; }\n  .last-roll span { width: 38px; height: 38px; font-size: 1.3rem; }\n  .keys { display: none; }\n  .tile-card { width: 94vw; max-height: 80dvh; }\n  .tile-card h3 { font-size: 1.35rem; }\n  .tile-card .body { font-size: .95rem; }\n}\n@media (max-height: 500px) and (orientation: landscape) {\n  .side { top: 56px; max-height: calc(100dvh - 70px); width: 170px; font-size: .78rem; }\n  .pinfo small { display: none; }\n  .toolbar { top: 6px; gap: 4px; }\n  .tool { min-width: 0; width: 40px; height: 40px; padding: 0; justify-content: center; }\n  .tool > span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }\n  .actions { bottom: calc(8px + env(safe-area-inset-bottom)); flex-direction: row; }\n  .keys { display: none; }\n  .tile-card { max-height: 92dvh; }\n}\n\n/* online */\n.seg.modes { align-self: center; }\n.seg.modes button { padding: 8px 16px; font-size: .95rem; }\n.lobby { display: flex; flex-direction: column; gap: 10px; }\n.lobby-row { display: flex; gap: 8px; flex-wrap: wrap; }\n.lobby-row input { flex: 1; min-width: 120px; font: inherit; border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; text-transform: uppercase; letter-spacing: 2px; }\n.room-code { display: flex; flex-direction: column; align-items: center; gap: 2px; background: #fff; border: 2px dashed var(--gold); border-radius: 12px; padding: 10px; text-align: center; }\n.room-code b { font-size: 2rem; letter-spacing: 6px; color: var(--accent); }\n.lobby .mini { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; background: #d6ecf7; }\n.lobby .tag { background: var(--gold); color: #fff; border-radius: 6px; padding: 0 6px; font-weight: 800; }\n.waiting { background: rgba(255,255,255,.92); border-bottom: 6px solid var(--pc); border-radius: 12px; padding: 10px 18px; font-weight: 800; box-shadow: 0 4px 12px rgba(0,0,0,.15); }\n\n.room-code .share { margin-top: 6px; background: var(--green); box-shadow: 0 3px 0 #0f5527; }\n.room-code .ok { color: var(--green); font-weight: 800; }\n.room-code .manual { display: flex; flex-direction: column; gap: 4px; width: 100%; }\n.room-code .manual input { font: inherit; font-size: .8rem; border: 1px solid var(--line); border-radius: 8px; padding: 6px 8px; width: 100%; }\n/*$vite$:1*/";
	document.head.appendChild(__vite_style__);
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	react = __toESM(react, 1);
	// src/app/i18n.ts
	var dict = {
		tagline: {
			ar: "ابنِ إمبراطوريتك. احكم المدينة.",
			en: "Build your empire. Rule the city."
		},
		newGame: {
			ar: "مباراة جديدة",
			en: "New match"
		},
		players: {
			ar: "اللاعبون",
			en: "Players"
		},
		addPlayer: {
			ar: "إضافة لاعب",
			en: "Add player"
		},
		remove: {
			ar: "حذف",
			en: "Remove"
		},
		playerName: {
			ar: "اسم اللاعب",
			en: "Player name"
		},
		defaultName: {
			ar: "لاعب {n}",
			en: "Player {n}"
		},
		start: {
			ar: "ابدأ اللعب",
			en: "Start playing"
		},
		protoNote: {
			ar: "نسخة تجريبية: اللاعبون يتناوبون على نفس الجهاز. اختر لكل لاعب لوناً وشخصية.",
			en: "Preview build: players take turns on this device. Pick a color and a character for each player."
		},
		roll: {
			ar: "ارمِ النرد",
			en: "Roll the die"
		},
		turnOf: {
			ar: "دور {name}",
			en: "{name}'s turn"
		},
		skip: {
			ar: "تخطي",
			en: "Skip"
		},
		endTurn: {
			ar: "إنهاء الدور",
			en: "End turn"
		},
		close: {
			ar: "إغلاق",
			en: "Close"
		},
		speed: {
			ar: "السرعة",
			en: "Speed"
		},
		autoCam: {
			ar: "كاميرا تلقائية",
			en: "Auto camera"
		},
		overview: {
			ar: "عرض المدينة",
			en: "City view"
		},
		night: {
			ar: "ليل",
			en: "Night"
		},
		day: {
			ar: "نهار",
			en: "Day"
		},
		menu: {
			ar: "القائمة",
			en: "Menu"
		},
		turn: {
			ar: "الجولة {n}",
			en: "Round {n}"
		},
		lastRoll: {
			ar: "آخر رمية",
			en: "Last roll"
		},
		price: {
			ar: "السعر",
			en: "Price"
		},
		rent: {
			ar: "الإيجار",
			en: "Rent"
		},
		rentBase: {
			ar: "بدون تطوير",
			en: "No upgrades"
		},
		rentLevel: {
			ar: "المستوى {n}",
			en: "Level {n}"
		},
		upgradeCost: {
			ar: "كلفة التطوير",
			en: "Upgrade cost"
		},
		owner: {
			ar: "المالك",
			en: "Owner"
		},
		bank: {
			ar: "غير مملوك",
			en: "Unowned"
		},
		group: {
			ar: "المجموعة",
			en: "Group"
		},
		groupBonus: {
			ar: "امتلاك المجموعة كاملة يضاعف الإيجار الأساسي.",
			en: "Owning the full group doubles the base rent."
		},
		phase2: {
			ar: "تأثير هذه الخانة يُضاف قريباً مع بقية المرحلة الثانية.",
			en: "This tile’s effect arrives with the rest of Phase 2."
		},
		"desc.start": {
			ar: "كل مرور من هنا يمنحك راتباً قدره 200 د.أ.",
			en: "Each pass pays you a 200 JOD salary."
		},
		"desc.chance": {
			ar: "اسحب بطاقة فرصة: صفقة، عقد حكومي، أزمة أو مكافأة.",
			en: "Draw an opportunity card: a deal, a contract, a crisis or a bonus."
		},
		"desc.tax": {
			ar: "تدفع ضريبة قدرها {amount} {cur}.",
			en: "Pay {amount} {cur} in tax."
		},
		"desc.jail": {
			ar: "زيارة فقط. من يُرسل إلى السجن يخسر دوراً.",
			en: "Just visiting. A player sent here loses a turn."
		},
		"desc.hospital": {
			ar: "فحص طبي بتكلفة، وقد تخسر دوراً.",
			en: "A check-up that costs money and may cost a turn."
		},
		"desc.parking": {
			ar: "استرح هنا مجاناً.",
			en: "Rest here for free."
		},
		"desc.event": {
			ar: "حدث اقتصادي يؤثر على لاعب أو على كل اللاعبين.",
			en: "An economic event that hits one player or everyone."
		},
		buyFor: {
			ar: "اشترِ بـ {price}",
			en: "Buy for {price}"
		},
		balanceAfter: {
			ar: "رصيدك بعد الشراء: {cash}",
			en: "Balance after: {cash}"
		},
		rentPaid: {
			ar: "دفعت إيجار {amount} إلى {name}",
			en: "You paid {amount} rent to {name}"
		},
		salary: {
			ar: "مررت بنقطة الانطلاق: +{amount}",
			en: "Passed Start: +{amount}"
		},
		taxPaid: {
			ar: "دفعت ضريبة {amount}",
			en: "You paid {amount} in tax"
		},
		taxExempted: {
			ar: "استخدمت الإعفاء الضريبي، لم تدفع شيئاً",
			en: "Tax exemption used: nothing to pay"
		},
		chanceCard: {
			ar: "بطاقة فرصة",
			en: "Opportunity card"
		},
		skippedJail: {
			ar: "{name} في السجن ويخسر هذا الدور",
			en: "{name} is in jail and sits out this turn"
		},
		skippedFrozen: {
			ar: "{name} مجمّد ويخسر هذا الدور",
			en: "{name} is frozen and sits out this turn"
		},
		classic: {
			ar: "كل الشخصيات مأخوذة: شخصية كلاسيكية",
			en: "All characters taken: classic figure"
		},
		myLands: {
			ar: "أراضي {name}",
			en: "{name}'s lands"
		},
		noLands: {
			ar: "لا تملك أراضي بعد",
			en: "No lands yet"
		},
		sound: {
			ar: "الصوت",
			en: "Sound"
		},
		"sound.music": {
			ar: "الموسيقى",
			en: "Music"
		},
		"sound.street": {
			ar: "صوت الشارع",
			en: "Street"
		},
		"sound.fx": {
			ar: "المؤثرات والخطوات",
			en: "Effects & footsteps"
		},
		exitQ: {
			ar: "هل تريد الخروج من المباراة؟",
			en: "Leave this match?"
		},
		exitNote: {
			ar: "إذا خرجت ستضيع المباراة الحالية.",
			en: "Leaving ends the current match."
		},
		keepPlaying: {
			ar: "استمرار باللعب",
			en: "Keep playing"
		},
		exitGame: {
			ar: "الخروج",
			en: "Leave"
		},
		character: {
			ar: "الشخصية",
			en: "Character"
		},
		noCash: {
			ar: "رصيدك لا يكفي للشراء.",
			en: "Not enough cash to buy."
		},
		you: {
			ar: "الدور الحالي",
			en: "Now playing"
		},
		"desc.shortcut": {
			ar: "إذا وقفت هنا، رميتك القادمة تدخلك سوق البلد: طريق مختصر بين المحلات ينتهي عند نقطة الانطلاق وتقبض راتبك.",
			en: "Stop here and your next roll takes you into the Old Souk: a shortcut past its shops that ends at Start, salary included."
		},
		bumped: {
			ar: "{name} كان واقفاً هنا ورجع خطوتين للخلف",
			en: "{name} was standing here and steps back two tiles"
		},
		shortcutNext: {
			ar: "رميتك القادمة تدخلك سوق البلد",
			en: "Your next roll enters the Old Souk"
		},
		notice: {
			ar: "تنبيه",
			en: "Heads up"
		},
		ok: {
			ar: "حسناً",
			en: "OK"
		},
		weather: {
			ar: "الطقس",
			en: "Weather"
		},
		"weather.summer": {
			ar: "صيف",
			en: "Summer"
		},
		"weather.cloudy": {
			ar: "غائم",
			en: "Cloudy"
		},
		"weather.rain": {
			ar: "مطر",
			en: "Rain"
		},
		"weather.snow": {
			ar: "ثلج",
			en: "Snow"
		},
		tune: {
			ar: "نغمة الموسيقى",
			en: "Music style"
		},
		"tune.souk": {
			ar: "سوق (حجاز)",
			en: "Souk (Hijaz)"
		},
		"tune.calm": {
			ar: "هادئة (نهاوند)",
			en: "Calm (Nahawand)"
		},
		"tune.festive": {
			ar: "دبكة (عجم)",
			en: "Festive (Ajam)"
		},
		language: {
			ar: "English",
			en: "العربية"
		},
		keys: {
			ar: "مسافة: رمي/إنهاء · S: تخطي",
			en: "Space: roll/end · S: skip"
		},
		modeLocal: { ar: "على نفس الجهاز", en: "Same device" },
		modeOnline: { ar: "أونلاين مع أصدقاء", en: "Online with friends" },
		you2: { ar: "أنت", en: "You" },
		yourName: { ar: "اسمك", en: "Your name" },
		newRoom: { ar: "غرفة جديدة", en: "New room" },
		join: { ar: "انضمام", en: "Join" },
		roomCode: { ar: "رمز الغرفة", en: "Room code" },
		roomHint: { ar: "أرسل هذا الرمز لأصدقائك ليدخلوا نفس الغرفة.", en: "Send this code to your friends so they join the same room." },
		host: { ar: "المضيف", en: "Host" },
		startMatch: { ar: "ابدأ المباراة", en: "Start the match" },
		needTwo: { ar: "تحتاج لاعبين اثنين على الأقل في الغرفة.", en: "You need at least two players in the room." },
		waitHost: { ar: "بانتظار أن يبدأ المضيف المباراة...", en: "Waiting for the host to start..." },
		connecting: { ar: "جارٍ الاتصال...", en: "Connecting..." },
		noOnline: { ar: "اللعب أونلاين غير مفعّل بعد. ضع رابط Supabase ومفتاحه في ملف config.js.", en: "Online play isn't set up yet. Put your Supabase URL and key in config.js." },
		joinFail: { ar: "تعذّر دخول الغرفة، حاول مرة أخرى.", en: "Couldn't join the room, try again." },
		leaveRoom: { ar: "خروج من الغرفة", en: "Leave room" },
		waitingFor: { ar: "بانتظار {name}...", en: "Waiting for {name}..." },
		shareLink: { ar: "شارك رابط الغرفة", en: "Share room link" },
		copied: { ar: "تم نسخ الرابط، الصقه لأصدقائك.", en: "Link copied, paste it to your friends." },
		copyHere: { ar: "انسخ الرابط من هنا:", en: "Copy the link from here:" },
		invite: { ar: "تعال العب معي Jo Poly! رمز الغرفة: {code}", en: "Come play Jo Poly with me! Room code: {code}" }
	};
	function t(lang, key, vars = {}) {
		return dict[key][lang].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
	}
	var fmtMoney = (lang, n) => lang === "ar" ? `${n.toLocaleString("en-US")} د.أ` : `${n.toLocaleString("en-US")} JOD`;
	// src/ui/colors.ts
	var PLAYER_COLORS = [
		"#e53935",
		"#1e88e5",
		"#43a047",
		"#fdd835",
		"#8e24aa",
		"#fb8c00",
		"#00acc1",
		"#ec407a"
	];
	/** Playable characters: id matches public/models/<id>.json and public/characters/<id>.png. */
	var CHARACTERS = [
		{
			id: "cate",
			name: {
				ar: "كيت",
				en: "Cate"
			}
		},
		{
			id: "stepne",
			name: {
				ar: "ستيفني",
				en: "Stepne"
			}
		},
		{
			id: "karen",
			name: {
				ar: "كارين",
				en: "Karen"
			}
		},
		{
			id: "tooy",
			name: {
				ar: "تووي",
				en: "Tooy"
			}
		},
		{
			id: "bolo",
			name: {
				ar: "بولو",
				en: "Bolo"
			}
		},
		{
			id: "loki",
			name: {
				ar: "لوكي",
				en: "Loki"
			}
		}
	];
	/** First character nobody in `taken` has, else the classic figure. */
	var freeCharacter = (taken) => CHARACTERS.find((c) => !taken.includes(c.id))?.id ?? "classic";
	// src/ui/LangToggle.tsx
	function LangToggle({ lang, setLang }) {
		return /* @__PURE__ */ react.default.createElement("button", {
			className: "ghost small",
			onClick: () => setLang(lang === "ar" ? "en" : "ar")
		}, lang === "ar" ? "English" : "العربية");
	}
	// src/ui/MainMenu.tsx
	function MainMenu({ lang, setLang, onStart, onStartOnline, ready }) {
		const [mode, setMode] = (0, react.useState)(() => linkRoom ? "online" : "local");
		const [players, setPlayers] = (0, react.useState)([{
			name: "",
			color: PLAYER_COLORS[0],
			character: CHARACTERS[0].id
		}, {
			name: "",
			color: PLAYER_COLORS[1],
			character: CHARACTERS[1].id
		}]);
		const update = (i, patch) => setPlayers((ps) => ps.map((p, j) => j === i ? {
			...p,
			...patch
		} : p));
		const add = () => {
			const used = new Set(players.map((p) => p.color));
			setPlayers((ps) => [...ps, {
				name: "",
				color: PLAYER_COLORS.find((c) => !used.has(c)),
				character: freeCharacter(ps.map((p) => p.character))
			}]);
		};
		const start = () => onStart(players.map((p, i) => ({
			...p,
			name: p.name.trim() || t(lang, "defaultName", { n: i + 1 })
		})));
		return /* @__PURE__ */ react.default.createElement("div", { className: "menu" }, /* @__PURE__ */ react.default.createElement("div", { className: "menu-card" }, /* @__PURE__ */ react.default.createElement("div", { className: "menu-top" }, /* @__PURE__ */ react.default.createElement(LangToggle, {
			lang,
			setLang
		})), /* @__PURE__ */ react.default.createElement("h1", { className: "logo" }, "Jo Poly", /* @__PURE__ */ react.default.createElement("span", null, "جو بولي")), /* @__PURE__ */ react.default.createElement("p", { className: "tagline" }, t(lang, "tagline")), /* @__PURE__ */ react.default.createElement("div", {
			className: "seg modes",
			role: "tablist"
		}, ["local", "online"].map((m) => /* @__PURE__ */ react.default.createElement("button", {
			key: m,
			role: "tab",
			"aria-selected": mode === m,
			className: mode === m ? "on" : "",
			onClick: () => setMode(m)
		}, t(lang, m === "local" ? "modeLocal" : "modeOnline")))), mode === "local" ? /* @__PURE__ */ react.default.createElement("button", {
			className: "primary big",
			onClick: start,
			disabled: !ready
		}, t(lang, "start")) : ready && /* @__PURE__ */ react.default.createElement(OnlineLobby, {
			lang,
			me: {
				...players[0],
				name: players[0].name.trim() || t(lang, "defaultName", { n: 1 })
			},
			onStart: onStartOnline
		}), /* @__PURE__ */ react.default.createElement("h2", null, mode === "local" ? [t(lang, "newGame"), " · ", t(lang, "players"), " (", players.length, "/8)"] : t(lang, "yourName")), /* @__PURE__ */ react.default.createElement("ul", { className: "setup" }, (mode === "local" ? players : players.slice(0, 1)).map((p, i) => /* @__PURE__ */ react.default.createElement("li", { key: i }, /* @__PURE__ */ react.default.createElement("span", {
			className: "dot",
			style: { background: p.color }
		}), /* @__PURE__ */ react.default.createElement("input", {
			value: p.name,
			maxLength: 16,
			placeholder: t(lang, "defaultName", { n: i + 1 }),
			"aria-label": t(lang, "playerName"),
			onChange: (e) => update(i, { name: e.target.value })
		}), /* @__PURE__ */ react.default.createElement("div", {
			className: "swatches",
			role: "radiogroup"
		}, PLAYER_COLORS.map((c) => {
			const taken = mode === "local" && players.some((o, j) => j !== i && o.color === c);
			return /* @__PURE__ */ react.default.createElement("button", {
				key: c,
				role: "radio",
				"aria-checked": p.color === c,
				"aria-label": c,
				disabled: taken,
				className: `sw ${p.color === c ? "on" : ""}`,
				style: { background: c },
				onClick: () => update(i, { color: c })
			});
		})), /* @__PURE__ */ react.default.createElement("div", {
			className: "chars",
			role: "radiogroup",
			"aria-label": t(lang, "character")
		}, CHARACTERS.map((c) => {
			const taken = mode === "local" && players.some((o, j) => j !== i && o.character === c.id);
			return /* @__PURE__ */ react.default.createElement("button", {
				key: c.id,
				role: "radio",
				"aria-checked": p.character === c.id,
				disabled: taken,
				className: `char ${p.character === c.id ? "on" : ""}`,
				style: { ["--pc"]: p.color },
				onClick: () => update(i, { character: c.id })
			}, /* @__PURE__ */ react.default.createElement("img", {
				src: `./characters/${c.id}.png`,
				alt: ""
			}), /* @__PURE__ */ react.default.createElement("span", null, c.name[lang]));
		}), p.character === "classic" && /* @__PURE__ */ react.default.createElement("span", { className: "char on classic" }, t(lang, "classic"))), mode === "local" && players.length > 1 && /* @__PURE__ */ react.default.createElement("button", {
			className: "ghost small",
			onClick: () => setPlayers((ps) => ps.filter((_, j) => j !== i))
		}, t(lang, "remove"))))), mode === "local" && players.length < 8 && /* @__PURE__ */ react.default.createElement("button", {
			className: "ghost",
			onClick: add
		}, "+ ", t(lang, "addPlayer")), /* @__PURE__ */ react.default.createElement("p", { className: "note" }, t(lang, "protoNote"))));
	}
	// src/game/boardData.ts
	var START_CASH = 1500;
	var CURRENCY = {
		ar: "د.أ",
		en: "JOD"
	};
	var GROUPS = [
		{
			id: "neighborhood",
			name: {
				ar: "الحارة",
				en: "Neighborhood"
			},
			color: "#a1724e"
		},
		{
			id: "gadgets",
			name: {
				ar: "السوق الحديث",
				en: "Modern Market"
			},
			color: "#4fb3d9"
		},
		{
			id: "streetFood",
			name: {
				ar: "أكل الشارع",
				en: "Street Food"
			},
			color: "#e0559a"
		},
		{
			id: "fashion",
			name: {
				ar: "الأزياء",
				en: "Fashion"
			},
			color: "#f39237"
		},
		{
			id: "luxury",
			name: {
				ar: "الرفاهية",
				en: "Luxury"
			},
			color: "#d64545"
		},
		{
			id: "industry",
			name: {
				ar: "الصناعة",
				en: "Industry"
			},
			color: "#3f8f5a"
		},
		{
			id: "souk",
			name: {
				ar: "سوق البلد",
				en: "Old Souk"
			},
			color: "#c9a227"
		},
		{
			id: "downtown",
			name: {
				ar: "وسط البلد",
				en: "Downtown"
			},
			color: "#34508f"
		}
	];
	var prop = (groupId, price, visual, category) => {
		const base = Math.round(price / 10);
		return {
			groupId,
			price,
			visual,
			category,
			rent: [
				base,
				base * 3,
				base * 7,
				base * 12,
				base * 17
			],
			upgradeCost: Math.round(price / 2 / 10) * 10
		};
	};
	var TILES = [
		[
			"start",
			"نقطة الانطلاق",
			"Start"
		],
		[
			"property",
			"دكانة",
			"Corner Grocery",
			prop("neighborhood", 60, "grocery", "shop")
		],
		[
			"chance",
			"صندوق الفرص",
			"Opportunity Box"
		],
		[
			"property",
			"مكتبة",
			"Bookstore",
			prop("neighborhood", 70, "bookstore", "shop")
		],
		[
			"property",
			"محل بسكلاتيات",
			"Bicycle Shop",
			prop("neighborhood", 80, "bicycles", "shop")
		],
		[
			"tax",
			"ضريبة الدخل",
			"Income Tax",
			void 0,
			100
		],
		[
			"property",
			"محل تلفونات",
			"Phone Shop",
			prop("gadgets", 100, "phones", "shop")
		],
		[
			"event",
			"مهرجان المدينة",
			"City Festival"
		],
		[
			"property",
			"محل إكسسوارات",
			"Accessories Shop",
			prop("gadgets", 120, "accessories", "shop")
		],
		[
			"jail",
			"السجن",
			"Jail"
		],
		[
			"property",
			"محل حلويات",
			"Sweets Shop",
			prop("gadgets", 140, "sweets", "shop")
		],
		[
			"chance",
			"صندوق الفرص",
			"Opportunity Box"
		],
		[
			"property",
			"مطعم فلافل",
			"Falafel Restaurant",
			prop("streetFood", 160, "falafel", "restaurant")
		],
		[
			"event",
			"ازدحام مروري",
			"Traffic Jam"
		],
		[
			"property",
			"مطعم شاورما",
			"Shawarma Restaurant",
			prop("streetFood", 180, "shawarma", "restaurant")
		],
		[
			"tax",
			"ضريبة المبيعات",
			"Sales Tax",
			void 0,
			150
		],
		[
			"chance",
			"صندوق الفرص",
			"Opportunity Box"
		],
		[
			"property",
			"مطعم سمك",
			"Seafood Restaurant",
			prop("streetFood", 200, "fish", "restaurant")
		],
		[
			"parking",
			"موقف مجاني",
			"Free Parking"
		],
		[
			"property",
			"محل ملابس رجالي",
			"Men's Wear",
			prop("fashion", 220, "mensWear", "shop")
		],
		[
			"chance",
			"صندوق الفرص",
			"Opportunity Box"
		],
		[
			"property",
			"محل ملابس سيدات",
			"Women's Wear",
			prop("fashion", 240, "womensWear", "shop")
		],
		[
			"property",
			"مصنع الألبسة",
			"Clothing Factory",
			prop("fashion", 260, "clothingFactory", "factory")
		],
		[
			"shortcut",
			"مدخل سوق البلد",
			"Old Souk Gate"
		],
		[
			"property",
			"محل أثاث",
			"Furniture Store",
			prop("luxury", 280, "furniture", "shop")
		],
		[
			"tax",
			"ضريبة العقارات",
			"Property Tax",
			void 0,
			200
		],
		[
			"property",
			"مطعم زرب رز",
			"Zarb & Rice House",
			prop("luxury", 300, "zarb", "restaurant")
		],
		[
			"hospital",
			"المستشفى",
			"Hospital"
		],
		[
			"property",
			"محل مجوهرات",
			"Jewelry Store",
			prop("luxury", 320, "jewelry", "shop")
		],
		[
			"event",
			"انقطاع الكهرباء",
			"Power Outage"
		],
		[
			"property",
			"مصنع البلاستيك",
			"Plastics Factory",
			prop("industry", 340, "plasticFactory", "factory")
		],
		[
			"chance",
			"صندوق الفرص",
			"Opportunity Box"
		],
		[
			"property",
			"مصنع الأحذية",
			"Shoe Factory",
			prop("industry", 370, "shoeFactory", "factory")
		],
		[
			"event",
			"يوم الاستثمار",
			"Investment Day"
		],
		[
			"chance",
			"صندوق الفرص",
			"Opportunity Box"
		],
		[
			"property",
			"مصنع السيارات",
			"Car Factory",
			prop("industry", 400, "carFactory", "factory")
		],
		[
			"property",
			"محل عطارة",
			"Spice Shop",
			prop("souk", 150, "grocery", "shop")
		],
		[
			"property",
			"محمص قهوة",
			"Coffee Roastery",
			prop("souk", 160, "sweets", "shop")
		],
		[
			"chance",
			"صندوق الفرص",
			"Opportunity Box"
		],
		[
			"property",
			"مطعم حمص وفول",
			"Hummus & Foul",
			prop("souk", 180, "falafel", "restaurant")
		],
		[
			"property",
			"محل عطور",
			"Perfume Shop",
			prop("downtown", 200, "accessories", "shop")
		],
		[
			"property",
			"محل ساعات",
			"Watch Shop",
			prop("downtown", 220, "jewelry", "shop")
		],
		[
			"property",
			"محل سجاد",
			"Carpet Shop",
			prop("downtown", 240, "furniture", "shop")
		]
	].map(([kind, ar, en, property, amount], index) => ({
		index,
		kind,
		name: {
			ar,
			en
		},
		property,
		amount
	}));
	var groupById = (id) => GROUPS.find((g) => g.id === id);
	// src/game/BoardManager.ts
	var LAST = 42;
	var BoardManager = class {
		tiles = TILES;
		tile(index) {
			return this.tiles[index];
		}
		wrap(index) {
			return (index % 36 + 36) % 36;
		}
		/** The tile after `i`; a move that starts on the souk gate turns into the souk. */
		next(i, startsHere = false) {
			if (i === 23 && startsHere) return 36;
			if (i >= 36) return i === LAST ? 0 : i + 1;
			return this.wrap(i + 1);
		}
		/** The tile before `i`; the souk is one way, so nobody is pushed back out through the gate. */
		prev(i) {
			if (i >= 36) return Math.max(36, i - 1);
			return this.wrap(i - 1);
		}
		/** Tiles stepped on when moving `steps` forward from `from` (excludes `from`). */
		path(from, steps) {
			const out = [];
			for (let i = 0, at = from; i < steps; i++) out.push(at = this.next(at, i === 0));
			return out;
		}
		/** Forward steps from `from` to `to` (0 when already there). */
		stepsTo(from, to) {
			for (let n = 0, at = from; n < this.tiles.length * 2; n++, at = this.next(at, n === 1)) if (at === to) return n;
			return 0;
		}
	};
	// src/game/DiceManager.ts
	/** Unbiased integer in [0, n) from crypto, so results can't be predicted from Math.random state. */
	var cryptoRandom = () => {
		const buf = /* @__PURE__ */ new Uint32Array(1);
		crypto.getRandomValues(buf);
		return buf[0] / 2 ** 32;
	};
	var DiceManager = class {
		random;
		constructor(random = cryptoRandom) {
			this.random = random;
		}
		/** One six-sided die. In Phase 3 this runs on the server only. */
		roll() {
			return 1 + Math.floor(this.random() * 6);
		}
	};
	// src/game/PlayerManager.ts
	var PlayerManager = class {
		players;
		constructor(setups) {
			if (setups.length < 1 || setups.length > 8) throw new Error("Jo Poly supports 1 to 8 players");
			if (new Set(setups.map((s) => s.color)).size !== setups.length) throw new Error("Each player needs a unique color");
			this.players = setups.map((s, i) => ({
				id: `p${i + 1}`,
				name: s.name.trim() || `Player ${i + 1}`,
				color: s.color,
				character: s.character ?? "classic",
				cash: START_CASH,
				position: 0,
				bankrupt: false,
				skipTurns: 0,
				taxExempt: false
			}));
		}
		get(id) {
			const p = this.players.find((x) => x.id === id);
			if (!p) throw new Error(`Unknown player ${id}`);
			return p;
		}
		active() {
			return this.players.filter((p) => !p.bankrupt);
		}
	};
	// src/game/cards.ts
	var CARDS = [
		{
			id: "deal",
			title: {
				ar: "صفقة العمر",
				en: "Deal of a lifetime"
			},
			text: {
				ar: "تحصل على 300 د.أ",
				en: "Collect 300 JOD"
			},
			effect: {
				kind: "money",
				amount: 300
			}
		},
		{
			id: "contract",
			title: {
				ar: "عقد حكومي",
				en: "Government contract"
			},
			text: {
				ar: "تحصل على 200 د.أ",
				en: "Collect 200 JOD"
			},
			effect: {
				kind: "money",
				amount: 200
			}
		},
		{
			id: "bank",
			title: {
				ar: "مكافأة من البنك",
				en: "Bank bonus"
			},
			text: {
				ar: "تحصل على 100 د.أ",
				en: "Collect 100 JOD"
			},
			effect: {
				kind: "money",
				amount: 100
			}
		},
		{
			id: "crisis",
			title: {
				ar: "أزمة اقتصادية",
				en: "Economic crisis"
			},
			text: {
				ar: "تدفع 150 د.أ",
				en: "Pay 150 JOD"
			},
			effect: {
				kind: "money",
				amount: -150
			}
		},
		{
			id: "jump",
			title: {
				ar: "خطوة للأمام",
				en: "Step ahead"
			},
			text: {
				ar: "تقدّم خطوتين",
				en: "Move forward 2 tiles"
			},
			effect: {
				kind: "step",
				steps: 2
			}
		},
		{
			id: "clothes",
			title: {
				ar: "تسوّق",
				en: "Shopping trip"
			},
			text: {
				ar: "اذهب إلى محل الملابس الرجالي",
				en: "Go to the Men's Wear shop"
			},
			effect: {
				kind: "goto",
				tile: 19
			}
		},
		{
			id: "freeze",
			title: {
				ar: "تجميد",
				en: "Freeze"
			},
			text: {
				ar: "اللاعب الذي بعدك يخسر دوره القادم",
				en: "The next player loses their next turn"
			},
			effect: { kind: "freezeNext" }
		},
		{
			id: "jail",
			title: {
				ar: "بلاغ",
				en: "Tip-off"
			},
			text: {
				ar: "اللاعب الذي بعدك يذهب إلى السجن",
				en: "The next player goes to jail"
			},
			effect: { kind: "jailNext" }
		},
		{
			id: "exempt",
			title: {
				ar: "إعفاء ضريبي",
				en: "Tax exemption"
			},
			text: {
				ar: "لا تدفع الضريبة القادمة",
				en: "Skip your next tax"
			},
			effect: { kind: "taxExempt" }
		},
		{
			id: "maintenance",
			title: {
				ar: "صيانة المحلات",
				en: "Maintenance"
			},
			text: {
				ar: "تدفع 25 د.أ عن كل عقار تملكه",
				en: "Pay 25 JOD per property you own"
			},
			effect: {
				kind: "perProperty",
				amount: 25
			}
		},
		{
			id: "success",
			title: {
				ar: "نجاح المشروع",
				en: "Project success"
			},
			text: {
				ar: "كل لاعب يدفع لك 25 د.أ",
				en: "Every player pays you 25 JOD"
			},
			effect: {
				kind: "fromEach",
				amount: 25
			}
		}
	];
	// src/game/TurnManager.ts
	/**
	* Authoritative turn flow: awaitingRoll -> moving -> landed -> (endTurn) -> next player.
	* Rendering never changes state directly; it calls these methods and animates the result.
	* Every money change goes through pay()/receive(), so cash can never go below zero.
	*/
	var TurnManager = class {
		dice;
		draw;
		board = new BoardManager();
		players;
		currentIndex = 0;
		phase = "awaitingRoll";
		lastRoll = null;
		turnNumber = 1;
		/** tile index -> owner player id */
		owners = /* @__PURE__ */ new Map();
		/** what happened since the last roll (or the last end of turn), for the UI */
		events = [];
		/** extra moves caused by cards, consumed by the renderer */
		moves = [];
		constructor(setups, dice = new DiceManager(), draw = () => CARDS[Math.floor(Math.random() * CARDS.length)]) {
			this.dice = dice;
			this.draw = draw;
			this.players = new PlayerManager(setups);
		}
		get current() {
			return this.players.players[this.currentIndex];
		}
		roll(playerId) {
			this.assert(playerId, "awaitingRoll");
			const p = this.current;
			const value = this.dice.roll();
			const path = this.board.path(p.position, value);
			const result = {
				playerId,
				value,
				from: p.position,
				to: path[path.length - 1],
				path,
				passedStart: false
			};
			this.events = [];
			result.passedStart = this.advance(p, path);
			this.lastRoll = result;
			this.phase = "moving";
			return result;
		}
		/** Called once the move animation has finished; applies the tile's effect. */
		arrive(playerId) {
			this.assert(playerId, "moving");
			this.phase = "landed";
			const p = this.current;
			const tile = this.board.tile(p.position);
			const ownerId = this.owners.get(p.position);
			this.bumpOthers(p);
			if (tile.property && ownerId && ownerId !== p.id) {
				const amount = this.pay(p, this.rentFor(p.position), this.players.get(ownerId));
				this.events.push({
					type: "rent",
					amount,
					to: ownerId
				});
			} else if (tile.kind === "tax") {
				const exempt = p.taxExempt;
				p.taxExempt = false;
				this.events.push({
					type: "tax",
					amount: exempt ? 0 : this.pay(p, tile.amount),
					exempt
				});
			} else if (tile.kind === "chance") this.applyCard(p, this.draw());
		}
		applyCard(p, card) {
			const e = card.effect;
			const ev = {
				type: "card",
				card
			};
			this.events.push(ev);
			const next = this.nextPlayer();
			switch (e.kind) {
				case "money":
					ev.amount = e.amount > 0 ? this.receive(p, e.amount) : -this.pay(p, -e.amount);
					break;
				case "perProperty":
					ev.amount = -this.pay(p, e.amount * [...this.owners.values()].filter((id) => id === p.id).length);
					break;
				case "fromEach":
					ev.amount = this.players.active().filter((o) => o !== p).reduce((sum, o) => sum + this.pay(o, e.amount, p), 0);
					break;
				case "taxExempt":
					p.taxExempt = true;
					break;
				case "step":
				case "goto": {
					const steps = e.kind === "step" ? e.steps : this.board.stepsTo(p.position, e.tile);
					if (!steps) break;
					const path = this.board.path(p.position, steps);
					this.advance(p, path);
					this.moves.push({
						playerId: p.id,
						path,
						teleport: false
					});
					this.phase = "moving";
					break;
				}
				case "freezeNext":
					if (next) {
						next.skipTurns++;
						ev.target = next.id;
					}
					break;
				case "jailNext": if (next) {
					next.position = 9;
					next.skipTurns++;
					ev.target = next.id;
					this.moves.push({
						playerId: next.id,
						path: [9],
						teleport: true
					});
				}
			}
		}
		/** Anyone already standing where `p` landed steps back two tiles (the jail cell is left alone). */
		bumpOthers(p) {
			if (p.position === 9) return;
			for (const o of this.players.active()) {
				if (o === p || o.position !== p.position) continue;
				const one = this.board.prev(o.position);
				const path = [.../* @__PURE__ */ new Set([one, this.board.prev(one)])].filter((i) => i !== o.position);
				if (!path.length) continue;
				o.position = path[path.length - 1];
				this.moves.push({
					playerId: o.id,
					path,
					teleport: false
				});
				this.events.push({
					type: "bumped",
					playerId: o.id
				});
			}
		}
		/** Walk `path`, paying the salary when passing or landing on Start. */
		advance(p, path) {
			const passed = path.includes(0);
			p.position = path[path.length - 1];
			if (passed) this.events.push({
				type: "salary",
				playerId: p.id,
				amount: this.receive(p, 200)
			});
			return passed;
		}
		/** The player who plays after the current one (null when playing alone). */
		nextPlayer() {
			const all = this.players.players;
			for (let i = 1; i < all.length; i++) {
				const o = all[(this.currentIndex + i) % all.length];
				if (!o.bankrupt) return o;
			}
			return null;
		}
		pay(from, amount, to) {
			const paid = Math.min(amount, from.cash);
			from.cash -= paid;
			if (to) to.cash += paid;
			return paid;
		}
		receive(p, amount) {
			p.cash += amount;
			return amount;
		}
		/** Base rent, doubled when the owner holds the whole color group. */
		rentFor(index) {
			const prop = this.board.tile(index).property;
			const owner = this.owners.get(index);
			const full = this.board.tiles.filter((t) => t.property?.groupId === prop.groupId).every((t) => this.owners.get(t.index) === owner);
			return prop.rent[0] * (full ? 2 : 1);
		}
		canBuy(playerId) {
			const p = this.current;
			const prop = this.board.tile(p.position).property;
			return p.id === playerId && this.phase === "landed" && !!prop && !this.owners.has(p.position) && p.cash >= prop.price;
		}
		buy(playerId) {
			if (!this.canBuy(playerId)) throw new Error("Cannot buy here");
			const p = this.current;
			p.cash -= this.board.tile(p.position).property.price;
			this.owners.set(p.position, p.id);
		}
		endTurn(playerId) {
			this.assert(playerId, "landed");
			this.events = [];
			const all = this.players.players;
			for (let guard = 0; guard < all.length * 2; guard++) {
				this.currentIndex = (this.currentIndex + 1) % all.length;
				if (this.currentIndex === 0) this.turnNumber++;
				const p = all[this.currentIndex];
				if (p.bankrupt) continue;
				if (p.skipTurns > 0) {
					p.skipTurns--;
					this.events.push({
						type: "skipped",
						playerId: p.id,
						jailed: p.position === 9
					});
					continue;
				}
				break;
			}
			this.phase = "awaitingRoll";
		}
		assert(playerId, phase) {
			if (this.current.id !== playerId) throw new Error(`Not ${playerId}'s turn`);
			if (this.phase !== phase) throw new Error(`Expected phase ${phase}, got ${this.phase}`);
		}
	};
	// src/render/context.ts
	var FONT = "Cairo, \"Segoe UI\", Tahoma, sans-serif";
	/** Everything the builders share: scene, shadows, re-drawable labels and night-lit materials. */
	var RenderCtx = class {
		scene;
		shadow;
		lang = "ar";
		labels = [];
		nightLit = [];
		constructor(scene, shadow) {
			this.scene = scene;
			this.shadow = shadow;
		}
		cast(...meshes) {
			for (const m of meshes) {
				this.shadow.addShadowCaster(m, false);
				m.receiveShadows = true;
			}
		}
		label(name, w, h, draw, alpha = false) {
			const tex = new _babylonjs_core.DynamicTexture(name, {
				width: w,
				height: h
			}, this.scene, true);
			tex.hasAlpha = alpha;
			tex.anisotropicFilteringLevel = 8;
			this.labels.push({
				tex,
				draw
			});
			this.paint(tex, draw);
			return tex;
		}
		setLang(lang) {
			this.lang = lang;
			this.labels.forEach((l) => this.paint(l.tex, l.draw));
		}
		/** Material that glows at night (windows, lamps, signs). */
		nightGlow(mat, night) {
			this.nightLit.push({
				mat,
				night: _babylonjs_core.Color3.FromHexString(night)
			});
		}
		setNight(on) {
			for (const n of this.nightLit) n.mat.emissiveColor = on ? n.night : _babylonjs_core.Color3.Black();
		}
		paint(tex, draw) {
			const c = tex.getContext();
			const { width, height } = tex.getSize();
			c.clearRect(0, 0, width, height);
			c.direction = this.lang === "ar" ? "rtl" : "ltr";
			draw(c, width, height, this.lang);
			tex.update();
		}
	};
	/** Centered text that wraps to at most `maxLines` and shrinks to fit `maxW`. */
	function fitText(c, text, x, y, maxW, size, weight = 700, color = "#2b2b2b", maxLines = 2) {
		c.fillStyle = color;
		c.textAlign = "center";
		c.textBaseline = "middle";
		let s = size;
		let lines = [text];
		for (; s > 10; s -= 2) {
			c.font = `${weight} ${s}px ${FONT}`;
			lines = wrap(c, text, maxW);
			if (lines.length <= maxLines && lines.every((l) => c.measureText(l).width <= maxW)) break;
		}
		const lh = s * 1.15;
		lines.forEach((l, i) => c.fillText(l, x, y + (i - (lines.length - 1) / 2) * lh));
	}
	function wrap(c, text, maxW) {
		const words = text.split(" ");
		const lines = [];
		let line = "";
		for (const w of words) {
			const t = line ? `${line} ${w}` : w;
			if (c.measureText(t).width > maxW && line) {
				lines.push(line);
				line = w;
			} else line = t;
		}
		lines.push(line);
		return lines;
	}
	function roundRect(c, x, y, w, h, r) {
		c.beginPath();
		c.roundRect(x, y, w, h, r);
	}
	// src/render/materials.ts
	var cache = /* @__PURE__ */ new Map();
	/** Shared flat-color materials: one per color keeps draw state small. */
	function mat(scene, hex, opts = {}) {
		const key = `${hex}|${opts.emissive ?? 0}|${opts.spec ?? .08}|${opts.alpha ?? 1}`;
		let m = cache.get(key);
		if (!m || m.getScene() !== scene) {
			m = new _babylonjs_core.StandardMaterial(key, scene);
			const c = _babylonjs_core.Color3.FromHexString(hex);
			m.diffuseColor = c;
			m.specularColor = new _babylonjs_core.Color3(1, 1, 1).scale(opts.spec ?? .08);
			if (opts.emissive) m.emissiveColor = c.scale(opts.emissive);
			if (opts.alpha !== void 0) m.alpha = opts.alpha;
			cache.set(key, m);
		}
		return m;
	}
	function texturedMat(scene, name, tex, emissive = .25) {
		const m = new _babylonjs_core.StandardMaterial(name, scene);
		m.diffuseTexture = tex;
		m.specularColor = _babylonjs_core.Color3.Black();
		m.emissiveColor = new _babylonjs_core.Color3(emissive, emissive, emissive);
		return m;
	}
	function clearMaterialCache() {
		cache.clear();
	}
	// src/render/shapes.ts
	/** Small primitive kit for stylized low-poly models, positioned in the parent's local space. */
	var Kit = class {
		ctx;
		parent;
		n = 0;
		constructor(ctx, parent) {
			this.ctx = ctx;
			this.parent = parent;
		}
		place(m, pos, color, o) {
			m.parent = this.parent;
			m.position.set(...pos);
			if (o.rot) m.rotation = new _babylonjs_core.Vector3(...o.rot);
			m.material = o.material ?? mat(this.ctx.scene, color, { emissive: o.emissive });
			if (o.cast !== false) this.ctx.cast(m);
			else m.receiveShadows = true;
			return m;
		}
		id(kind) {
			return `${kind}${this.n++}`;
		}
		box(w, h, d, pos, color, o = {}) {
			return this.place(_babylonjs_core.MeshBuilder.CreateBox(this.id("b"), {
				width: w,
				height: h,
				depth: d
			}, this.ctx.scene), pos, color, o);
		}
		cyl(dia, h, pos, color, o = {}) {
			const m = _babylonjs_core.MeshBuilder.CreateCylinder(this.id("c"), {
				diameterBottom: dia,
				diameterTop: o.top ?? dia,
				height: h,
				tessellation: o.tess ?? 16
			}, this.ctx.scene);
			return this.place(m, pos, color, o);
		}
		sphere(dia, pos, color, o = {}) {
			const m = _babylonjs_core.MeshBuilder.CreateSphere(this.id("s"), {
				diameter: dia,
				segments: o.seg ?? 10
			}, this.ctx.scene);
			if (o.scale) m.scaling = new _babylonjs_core.Vector3(...o.scale);
			return this.place(m, pos, color, o);
		}
		torus(dia, thick, pos, color, o = {}) {
			const m = _babylonjs_core.MeshBuilder.CreateTorus(this.id("t"), {
				diameter: dia,
				thickness: thick,
				tessellation: 20
			}, this.ctx.scene);
			return this.place(m, pos, color, o);
		}
		/** Triangular prism (gable / sawtooth roof), ridge along x, apex at +y. `skew` moves the apex along z (-0.5..0.5). */
		prism(w, h, d, pos, color, o = {}) {
			const x = w / 2, z = d / 2, a = (o.skew ?? 0) * d;
			const P = [
				[
					-x,
					0,
					-z
				],
				[
					-x,
					0,
					z
				],
				[
					-x,
					h,
					a
				],
				[
					x,
					0,
					-z
				],
				[
					x,
					0,
					z
				],
				[
					x,
					h,
					a
				]
			];
			const faces = [
				[
					0,
					2,
					1
				],
				[
					3,
					4,
					5
				],
				[
					0,
					3,
					5,
					2
				],
				[
					1,
					2,
					5,
					4
				],
				[
					0,
					1,
					4,
					3
				]
			];
			const positions = [], indices = [];
			for (const f of faces) {
				const base = positions.length / 3;
				f.forEach((i) => positions.push(...P[i]));
				indices.push(base, base + 1, base + 2);
				if (f.length === 4) indices.push(base, base + 2, base + 3);
			}
			const normals = [];
			_babylonjs_core.VertexData.ComputeNormals(positions, indices, normals);
			const vd = new _babylonjs_core.VertexData();
			Object.assign(vd, {
				positions,
				indices,
				normals
			});
			const m = new _babylonjs_core.Mesh(this.id("p"), this.ctx.scene);
			vd.applyToMesh(m);
			return this.place(m, pos, color, o);
		}
		plane(w, h, pos, color, o = {}) {
			const m = _babylonjs_core.MeshBuilder.CreatePlane(this.id("pl"), {
				width: w,
				height: h
			}, this.ctx.scene);
			return this.place(m, pos, color, {
				cast: false,
				...o
			});
		}
		ground(w, d, pos, color, o = {}) {
			const m = _babylonjs_core.MeshBuilder.CreateGround(this.id("g"), {
				width: w,
				height: d
			}, this.ctx.scene);
			return this.place(m, pos, color, {
				cast: false,
				...o
			});
		}
	};
	var HALF = 18;
	var STRIP = 2.2;
	var TILE_TOP = .25;
	var OUT = [
		new _babylonjs_core.Vector3(0, 0, -1),
		new _babylonjs_core.Vector3(-1, 0, 0),
		new _babylonjs_core.Vector3(0, 0, 1),
		new _babylonjs_core.Vector3(1, 0, 0)
	];
	var ALONG = [
		new _babylonjs_core.Vector3(-1, 0, 0),
		new _babylonjs_core.Vector3(0, 0, 1),
		new _babylonjs_core.Vector3(1, 0, 0),
		new _babylonjs_core.Vector3(0, 0, -1)
	];
	/** center line of the inner ring road, where the souk tiles' walking strips lie */
	var INNER_ROAD = 9.95;
	function tileFrame(index) {
		if (index >= 36) return soukFrame(index - 36);
		const side = Math.floor(index / 9);
		const k = index % 9;
		const out = OUT[side];
		const along = ALONG[side];
		const corner = k === 0;
		const c = HALF - 3;
		const center = corner ? out.scale(c).add(along.scale(-c)) : out.scale(c).add(along.scale(3 * k - (HALF - 6 + 1.5)));
		const walk = corner ? out.scale(HALF - STRIP / 2).add(along.scale(-(HALF - STRIP / 2))).add(new _babylonjs_core.Vector3(0, TILE_TOP, 0)) : center.add(out.scale(3 - STRIP / 2)).add(new _babylonjs_core.Vector3(0, TILE_TOP, 0));
		return {
			side,
			corner,
			center,
			out,
			along,
			yaw: Math.atan2(-out.x, -out.z),
			walk
		};
	}
	/** Souk lots line the inner road: two face north, then five face east down to Start's corner. */
	function soukFrame(k) {
		const north = k < 2;
		const out = north ? new _babylonjs_core.Vector3(0, 0, 1) : new _babylonjs_core.Vector3(1, 0, 0);
		const along = north ? new _babylonjs_core.Vector3(1, 0, 0) : new _babylonjs_core.Vector3(0, 0, -1);
		const center = out.scale(INNER_ROAD - (3 - STRIP / 2)).add(along.scale(north ? 1.5 + 3 * k : 3 * (k - 2) - 3.5));
		const walk = center.add(out.scale(3 - STRIP / 2)).add(new _babylonjs_core.Vector3(0, TILE_TOP, 0));
		return {
			side: north ? 2 : 3,
			corner: false,
			center,
			out,
			along,
			yaw: Math.atan2(-out.x, -out.z),
			walk
		};
	}
	// src/render/optimize.ts
	/** Flag a mesh that moves, so it is left out of static merging. */
	function dynamic(m) {
		m.metadata = {
			...m.metadata ?? {},
			dynamic: true
		};
	}
	/**
	* Merge every static mesh under each root into one mesh per material. Cuts ~1800 meshes to a
	* few hundred draw calls; each tile is merged on its own so clicking a building still finds its tile.
	*/
	function mergeStatic(roots, shadow) {
		for (const root of roots) {
			root.computeWorldMatrix(true);
			root.getDescendants(false).forEach((n) => n.computeWorldMatrix?.(true));
			const groups = /* @__PURE__ */ new Map();
			for (const m of root.getChildMeshes(false)) {
				if (!(m instanceof _babylonjs_core.Mesh) || m.metadata?.dynamic || !m.material || !m.getTotalVertices()) continue;
				const list = groups.get(m.material.uniqueId) ?? [];
				list.push(m);
				groups.set(m.material.uniqueId, list);
			}
			for (const list of groups.values()) {
				if (list.length < 2) {
					list[0].freezeWorldMatrix();
					continue;
				}
				const meta = list[0].metadata;
				const casts = list.some((m) => shadow.getShadowMap()?.renderList?.includes(m));
				list.forEach((m) => shadow.removeShadowCaster(m, false));
				const merged = _babylonjs_core.Mesh.MergeMeshes(list, true, true);
				if (!merged) continue;
				merged.metadata = meta;
				merged.receiveShadows = true;
				if (casts) shadow.addShadowCaster(merged, false);
				merged.freezeWorldMatrix();
			}
		}
	}
	// src/render/CityBuilder.ts
	/** Everything around the board: ground, ring roads, the central plaza, apartment blocks, hills. */
	var CityBuilder = class {
		ctx;
		/** closed loops for traffic (outer road) and pedestrians (inner sidewalk) */
		carLoop = HALF + 3.2;
		walkLoop = HALF - 6.4;
		lampBulbs = [];
		root;
		constructor(ctx) {
			this.ctx = ctx;
			const k = new Kit(ctx, this.root = new _babylonjs_core.TransformNode("city", ctx.scene));
			k.ground(260, 260, [
				0,
				-.02,
				0
			], "#93bd6b");
			k.ground(2 * (HALF + 5.5), 2 * (HALF + 5.5), [
				0,
				-.01,
				0
			], "#c9c2b2");
			k.ground(2 * (HALF + 4.6), 2 * (HALF + 4.6), [
				0,
				0,
				0
			], "#4a4f57");
			k.ground(2 * (HALF + 1.8), 2 * (HALF + 1.8), [
				0,
				.01,
				0
			], "#c9c2b2");
			this.dashes(k, this.carLoop);
			const inner = HALF - 6 + .1;
			k.ground(2 * inner, 2 * inner, [
				0,
				.02,
				0
			], "#c9c2b2");
			k.ground(2 * (inner - 1), 2 * (inner - 1), [
				0,
				.03,
				0
			], "#4a4f57");
			k.ground(2 * (inner - 3.3), 2 * (inner - 3.3), [
				0,
				.04,
				0
			], "#d8d0bf");
			this.dashes(k, inner - 2.15, .035);
			this.plaza(k);
			this.soukCorner(k);
			this.blocks(k, inner - 3.3);
			this.outskirts(k);
			this.lamps(k, HALF + 1.4);
			this.lamps(k, inner - .6);
		}
		dashes(k, r, y = .015) {
			for (let s = -r + 1; s < r - .5; s += 2.2) for (const [x, z, rot] of [
				[
					s,
					-r,
					0
				],
				[
					s,
					r,
					0
				],
				[
					-r,
					s,
					1
				],
				[
					r,
					s,
					1
				]
			]) k.ground(1, .14, [
				x,
				y,
				z
			], "#f5f0dc", { rot: [
				0,
				rot * Math.PI / 2,
				0
			] });
		}
		plaza(k) {
			k.cyl(7.6, .08, [
				0,
				.08,
				0
			], "#e8dcc4", {
				cast: false,
				tess: 40
			});
			k.cyl(3.4, .35, [
				0,
				.25,
				0
			], "#bfae8e", { tess: 32 });
			k.cyl(3, .2, [
				0,
				.36,
				0
			], "#5ec4e8", {
				cast: false,
				tess: 32,
				emissive: .15
			});
			k.cyl(.5, 1.2, [
				0,
				.9,
				0
			], "#d8c9a8", { tess: 12 });
			k.cyl(1.3, .12, [
				0,
				1.5,
				0
			], "#5ec4e8", {
				tess: 20,
				emissive: .15
			});
			const jet = k.cyl(.25, .8, [
				0,
				1.9,
				0
			], "#bfeeff", {
				top: .05,
				tess: 10,
				emissive: .4
			});
			dynamic(jet);
			this.ctx.scene.onBeforeRenderObservable.add(() => {
				jet.scaling.y = 1 + Math.sin(performance.now() / 300) * .15;
			});
			k.cyl(.1, 6, [
				2.9,
				3,
				2.9
			], "#cfd8dc");
			[
				"#111111",
				"#ffffff",
				"#1b7f3b"
			].forEach((c, i) => k.box(1.6, .3, .04, [
				3.75,
				5.6 - i * .3,
				2.9
			], c));
			k.prism(.04, .9, .9, [
				3,
				5.15,
				2.9
			], "#c62828", { rot: [
				Math.PI / 2,
				0,
				-Math.PI / 2
			] });
			for (let i = 0; i < 8; i++) {
				const a = i / 8 * Math.PI * 2 + Math.PI / 8;
				const x = Math.cos(a) * 3.4, z = Math.sin(a) * 3.4;
				if (i % 2) this.palm(k, x, z);
				else k.box(.9, .25, .3, [
					x,
					.25,
					z
				], "#8d6e63", { rot: [
					0,
					-a + Math.PI / 2,
					0
				] });
			}
		}
		/** The bend of the souk street: a small garden with a market canopy. */
		soukCorner(k) {
			const c = 8;
			k.box(5.6, .06, 5.6, [
				c,
				.06,
				c
			], "#cfe3b3", { cast: false });
			for (const [x, z] of [
				[6.2, 6.2],
				[9.8, 6.2],
				[6.2, 9.8]
			]) this.palm(k, x, z, .9);
			for (const [x, z] of [
				[7.1, 7.1],
				[8.9, 7.1],
				[7.1, 8.9],
				[8.9, 8.9]
			]) k.cyl(.1, 1.6, [
				x,
				.8,
				z
			], "#6d4c41", { tess: 6 });
			k.prism(2.3, .6, 2.3, [
				c,
				1.6,
				c
			], "#c9a227");
			k.box(1.2, .6, .6, [
				c,
				.3,
				c
			], "#8d6e63");
			for (const [x, col] of [
				[-.35, "#e67e22"],
				[0, "#c0392b"],
				[.35, "#f1c40f"]
			]) k.sphere(.32, [
				c + x,
				.7,
				c
			], col, {
				seg: 6,
				scale: [
					1,
					.6,
					1
				]
			});
		}
		palm(k, x, z, s = 1) {
			k.cyl(.16 * s, 2 * s, [
				x,
				1 * s,
				z
			], "#8d6e63", {
				top: .1 * s,
				tess: 6
			});
			for (let i = 0; i < 5; i++) {
				const a = i / 5 * Math.PI * 2;
				k.box(1.1 * s, .05, .3 * s, [
					x + Math.cos(a) * .45 * s,
					2 * s,
					z + Math.sin(a) * .45 * s
				], "#3f9b45", {
					rot: [
						0,
						-a,
						-.35
					],
					cast: false
				});
			}
		}
		/** Four quarters of limestone apartment blocks with rooftop water tanks. */
		blocks(k, r) {
			const stone = [
				"#efe6d2",
				"#e7dcc3",
				"#f3ecdc",
				"#ddd2b9"
			];
			let n = 0;
			for (const sx of [-1]) for (const sz of [-1, 1]) for (const [ox, oz] of [
				[6.3, 2.2],
				[2.2, 6.3],
				[6.3, 6.3]
			]) {
				const x = sx * Math.min(ox, r - 1.3), z = sz * Math.min(oz, r - 1.3);
				const floors = 2 + n * 7 % 3;
				const h = floors * .8;
				const c = stone[n++ % stone.length];
				k.box(2.3, h, 2.3, [
					x,
					h / 2,
					z
				], c);
				k.box(2.4, .1, 2.4, [
					x,
					h + .05,
					z
				], "#cbbfa5");
				for (let f = 0; f < floors; f++) for (const d of [-.55, .55]) for (const [fx, fz, rot] of [
					[
						d,
						-1.16,
						0
					],
					[
						d,
						1.16,
						0
					],
					[
						-1.16,
						d,
						1
					],
					[
						1.16,
						d,
						1
					]
				]) k.box(rot ? .04 : .38, .38, rot ? .38 : .04, [
					x + fx,
					f * .8 + .45,
					z + fz
				], "#000", {
					material: this.windowMat(),
					cast: false
				});
				k.cyl(.36, .42, [
					x - .5,
					h + .31,
					z + .4
				], "#2d2d2d");
				k.cyl(.36, .42, [
					x + .1,
					h + .31,
					z + .4
				], n % 2 ? "#f2f2f2" : "#2d2d2d");
				k.box(.9, .04, .6, [
					x + .45,
					h + .3,
					z - .55
				], "#27415e", {
					rot: [
						.5,
						0,
						0
					],
					cast: false
				});
			}
		}
		windowMatCache = null;
		windowMat() {
			if (!this.windowMatCache) {
				this.windowMatCache = mat(this.ctx.scene, "#5b7b93", { spec: .5 });
				this.ctx.nightGlow(this.windowMatCache, "#ffcf6e");
			}
			return this.windowMatCache;
		}
		/** Trees and rolling hills dotted with small houses beyond the ring road. */
		outskirts(k) {
			const rand = mulberry(7);
			const R = HALF + 6.5;
			for (let i = 0; i < 70; i++) {
				const a = rand() * Math.PI * 2;
				const d = R + 1 + rand() * 14;
				const x = Math.cos(a) * d * 1.15, z = Math.sin(a) * d * 1.15;
				if (Math.max(Math.abs(x), Math.abs(z)) < R) continue;
				if (rand() < .55) {
					const s = .8 + rand() * .6;
					k.cyl(.14 * s, .6 * s, [
						x,
						.3 * s,
						z
					], "#7b5a3a", { tess: 6 });
					k.sphere(1 * s, [
						x,
						.95 * s,
						z
					], rand() < .5 ? "#5fae4f" : "#4f9a45", { seg: 5 });
				} else {
					const h = .7 + rand() * 1.2;
					k.box(1.4, h, 1.4, [
						x,
						h / 2,
						z
					], [
						"#efe6d2",
						"#e7dcc3",
						"#f6efe0"
					][i % 3], { rot: [
						0,
						a,
						0
					] });
					k.cyl(.3, .3, [
						x,
						h + .15,
						z
					], "#2d2d2d", { tess: 8 });
				}
			}
			for (let i = 0; i < 9; i++) {
				const a = i / 9 * Math.PI * 2 + .3;
				const d = 70 + i % 3 * 8;
				k.sphere(40, [
					Math.cos(a) * d,
					-9,
					Math.sin(a) * d
				], i % 2 ? "#c8b98f" : "#b9ad86", {
					scale: [
						1.2,
						.55,
						1
					],
					seg: 8,
					cast: false
				});
			}
		}
		lamps(k, r) {
			const bulb = mat(this.ctx.scene, "#fff5d6", {});
			this.ctx.nightGlow(bulb, "#ffe7a3");
			for (let s = -r + 2; s <= r - 2; s += 6) for (const [x, z] of [
				[s, -r],
				[s, r],
				[-r, s],
				[r, s]
			]) {
				k.cyl(.08, 1.8, [
					x,
					.9,
					z
				], "#37474f", { tess: 6 });
				k.sphere(.26, [
					x,
					1.85,
					z
				], "#fff", {
					material: bulb,
					cast: false
				});
				this.lampBulbs.push(new _babylonjs_core.Vector3(x, 1.85, z));
			}
		}
	};
	function mulberry(seed) {
		return () => {
			seed |= 0;
			seed = seed + 0x6d2b79f5 | 0;
			let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
			t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
			return ((t ^ t >>> 14) >>> 0) / 4294967296;
		};
	}
	// src/render/BuildingFactory.ts
	/**
	* Procedural stylized buildings, one distinct model per property. Built in the tile's local
	* space: the lot spans z = -0.8..3 and the storefront faces -z (toward the street strip).
	*/
	var LOOK = {
		grocery: {
			wall: "#f1e3c6",
			floors: 1,
			tank: true
		},
		bookstore: {
			wall: "#e9dcc0",
			floors: 2
		},
		bicycles: {
			wall: "#d9e6ee",
			floors: 1,
			tank: true
		},
		phones: {
			wall: "#eef1f5",
			floors: 2
		},
		accessories: {
			wall: "#f6e4ec",
			floors: 2,
			tank: true
		},
		sweets: {
			wall: "#fde9d9",
			floors: 2
		},
		falafel: {
			wall: "#f3e1b9",
			floors: 1,
			tank: true
		},
		shawarma: {
			wall: "#efd3b0",
			floors: 2
		},
		fish: {
			wall: "#dbeef0",
			floors: 2,
			tank: true
		},
		mensWear: {
			wall: "#e4e0d6",
			floors: 3
		},
		womensWear: {
			wall: "#f4e2e6",
			floors: 3
		},
		furniture: {
			wall: "#ece2d2",
			floors: 2,
			tank: true
		},
		zarb: {
			wall: "#e8d4b4",
			floors: 2
		},
		jewelry: {
			wall: "#f5efdf",
			floors: 3
		},
		clothingFactory: {
			wall: "#d8d2c6",
			floors: 0
		},
		plasticFactory: {
			wall: "#cfd8de",
			floors: 0
		},
		shoeFactory: {
			wall: "#d9cfc4",
			floors: 0
		},
		carFactory: {
			wall: "#c9ced6",
			floors: 0
		}
	};
	var smokeTex = null;
	var BuildingFactory = class {
		ctx;
		constructor(ctx) {
			this.ctx = ctx;
		}
		build(tile, parent) {
			const p = tile.property;
			const root = new _babylonjs_core.TransformNode(`bld${tile.index}`, this.ctx.scene);
			root.parent = parent;
			root.position.y = TILE_TOP;
			const k = new Kit(this.ctx, root);
			const look = LOOK[p.visual];
			const accent = groupById(p.groupId).color;
			k.box(2.9, .06, 3.75, [
				0,
				.03,
				1.1
			], "#d7d2c8", { cast: false });
			if (p.category === "factory") this.factory(k, tile, look.wall, accent);
			else this.shop(k, tile, look.wall, look.floors, accent, !!look.tank, p.category === "restaurant");
			this.props(k, p.visual, accent);
			return root;
		}
		sign(k, tile, w, h, pos, bg) {
			const tex = this.ctx.label(`sign${tile.index}`, 512, Math.round(512 * h / w), (c, cw, ch, lang) => {
				c.fillStyle = bg;
				roundRect(c, 0, 0, cw, ch, 18);
				c.fill();
				c.strokeStyle = "rgba(255,255,255,.75)";
				c.lineWidth = 8;
				roundRect(c, 8, 8, cw - 16, ch - 16, 12);
				c.stroke();
				fitText(c, tile.name[lang], cw / 2, ch / 2 + 2, cw - 40, ch * .62, 800, "#fff", 1);
			});
			const m = texturedMat(this.ctx.scene, `signMat${tile.index}`, tex, .35);
			this.ctx.nightGlow(m, "#bbbbbb");
			k.plane(w, h, pos, "#fff", { material: m });
		}
		glass(scene) {
			const g = mat(scene, "#3b5f7a", { spec: .6 });
			this.ctx.nightGlow(g, "#ffd27a");
			return g;
		}
		shop(k, tile, wall, floors, accent, tank, restaurant) {
			const s = this.ctx.scene;
			const H = .95 + floors * .85;
			k.box(2.5, H, 1.9, [
				0,
				H / 2,
				1.85
			], wall);
			k.box(2.62, .12, 2.02, [
				0,
				H + .06,
				1.85
			], "#cfc3ad");
			k.box(1.55, .62, .06, [
				-.3,
				.5,
				.89
			], "#000", {
				material: this.glass(s),
				cast: false
			});
			k.box(.42, .78, .06, [
				.82,
				.39,
				.89
			], "#7a4a2a", { cast: false });
			for (let i = 0; i < 6; i++) k.box(.4, .05, .62, [
				-1 + i * .4,
				1.06,
				.62
			], i % 2 ? "#ffffff" : accent, { rot: [
				-.38,
				0,
				0
			] });
			for (let f = 1; f <= floors; f++) {
				const y = .95 + (f - 1) * .85 + .45;
				for (const x of [
					-.75,
					0,
					.75
				]) {
					k.box(.42, .42, .05, [
						x,
						y,
						.89
					], "#000", {
						material: this.glass(s),
						cast: false
					});
					k.box(.5, .05, .16, [
						x,
						y - .25,
						.83
					], "#bfb6a3", { cast: false });
				}
			}
			this.sign(k, tile, 2.2, .42, [
				0,
				floors ? .95 + .85 * floors - .1 : 1.45,
				.82
			], accent);
			if (!floors) k.box(2.3, .5, .05, [
				0,
				1.45,
				.85
			], "#e6e0d4", { cast: false });
			if (tank) this.roofTanks(k, H);
			if (restaurant) for (const x of [-.85, .45]) {
				k.cyl(.5, .04, [
					x,
					.38,
					-.25
				], "#ffffff");
				k.cyl(.05, .38, [
					x,
					.19,
					-.25
				], "#555");
				k.cyl(.05, .9, [
					x,
					.45,
					-.25
				], "#666");
				k.cyl(.85, .25, [
					x,
					.95,
					-.25
				], accent, {
					top: .02,
					tess: 8
				});
			}
		}
		/** Black water tanks and a dish: the familiar skyline of hillside Jordanian rooftops. */
		roofTanks(k, H) {
			k.cyl(.36, .42, [
				-.7,
				H + .33,
				2.3
			], "#2d2d2d");
			k.cyl(.36, .42, [
				-.25,
				H + .33,
				2.3
			], "#f2f2f2");
			k.cyl(.04, .3, [
				.8,
				H + .27,
				2.1
			], "#999");
			k.sphere(.4, [
				.8,
				H + .45,
				2.05
			], "#e6e6e6", {
				scale: [
					1,
					1,
					.35
				],
				rot: [
					.5,
					.4,
					0
				]
			});
		}
		factory(k, tile, wall, accent) {
			const H = 1.35;
			k.box(2.75, H, 2.5, [
				0,
				H / 2,
				1.65
			], wall);
			for (let i = 0; i < 3; i++) k.prism(2.75, .5, .83, [
				0,
				H,
				.82 + i * .83
			], "#8f9aa5", {
				skew: .5,
				rot: [
					0,
					0,
					0
				]
			});
			for (let i = 0; i < 3; i++) k.box(2.6, .38, .04, [
				0,
				1.57,
				1.23 + i * .83
			], "#000", {
				material: this.glass(this.ctx.scene),
				cast: false
			});
			k.box(1.1, .85, .06, [
				-.55,
				.43,
				.39
			], "#9aa3ab", { cast: false });
			for (let i = 0; i < 6; i++) k.box(1.1, .02, .07, [
				-.55,
				.1 + i * .14,
				.38
			], "#7f8890", { cast: false });
			k.box(2.75, .18, .05, [
				0,
				1.05,
				.39
			], accent, { cast: false });
			this.sign(k, tile, 1.25, .4, [
				.65,
				.68,
				.36
			], accent);
			k.cyl(.38, 1.6, [
				1.05,
				2.1500000000000004,
				2.45
			], "#a35b4a", { top: .3 });
			k.cyl(.42, .12, [
				1.05,
				2.55,
				2.45
			], "#ffffff");
			this.smoke(new _babylonjs_core.Vector3(1.05, 3, 2.45), k);
		}
		smoke(at, k) {
			const s = this.ctx.scene;
			if (!smokeTex || smokeTex.getScene() !== s) {
				smokeTex = new _babylonjs_core.DynamicTexture("smoke", 64, s, false);
				const c = smokeTex.getContext();
				const g = c.createRadialGradient(32, 32, 2, 32, 32, 30);
				g.addColorStop(0, "rgba(255,255,255,1)");
				g.addColorStop(1, "rgba(255,255,255,0)");
				c.fillStyle = g;
				c.fillRect(0, 0, 64, 64);
				smokeTex.hasAlpha = true;
				smokeTex.update();
			}
			const ps = new _babylonjs_core.ParticleSystem("smokePs", 40, s);
			ps.particleTexture = smokeTex;
			const emitter = new _babylonjs_core.TransformNode("smokeAt", s);
			emitter.parent = k.parent;
			emitter.position = at;
			ps.emitter = emitter;
			ps.minEmitBox = ps.maxEmitBox = _babylonjs_core.Vector3.Zero();
			ps.color1 = new _babylonjs_core.Color4(.9, .9, .9, .55);
			ps.color2 = new _babylonjs_core.Color4(.8, .8, .82, .45);
			ps.colorDead = new _babylonjs_core.Color4(.8, .8, .8, 0);
			ps.minSize = .35;
			ps.maxSize = .8;
			ps.minLifeTime = 2;
			ps.maxLifeTime = 3.5;
			ps.emitRate = 8;
			ps.direction1 = new _babylonjs_core.Vector3(-.1, 1, -.1);
			ps.direction2 = new _babylonjs_core.Vector3(.25, 1.2, .15);
			ps.minEmitPower = .25;
			ps.maxEmitPower = .45;
			ps.gravity = new _babylonjs_core.Vector3(.12, .05, 0);
			ps.start();
		}
		/** The signature prop that makes each business readable at a glance. */
		props(k, v, accent) {
			const roof = (f) => .95 + f * .85 + .12;
			switch (v) {
				case "grocery":
					for (const [x, c] of [
						[-.9, "#e74c3c"],
						[-.45, "#f39c12"],
						[0, "#7cb342"]
					]) {
						k.box(.4, .22, .35, [
							x,
							.11,
							.35
						], "#a8743f");
						for (let i = 0; i < 3; i++) k.sphere(.13, [
							x - .12 + i * .12,
							.27,
							.35
						], c, { cast: false });
					}
					break;
				case "bookstore":
					[
						"#c0392b",
						"#2e86c1",
						"#f1c40f",
						"#27ae60"
					].forEach((c, i) => k.box(1 - i * .1, .16, .7, [
						0,
						roof(2) + .08 + i * .16,
						1.7
					], c, { rot: [
						0,
						i * .15,
						0
					] }));
					break;
				case "bicycles":
					for (const x of [-.95, -.2]) {
						for (const dz of [-.28, .28]) k.torus(.42, .05, [
							x,
							.25,
							.35 + dz
						], "#222", { rot: [
							0,
							0,
							Math.PI / 2
						] });
						k.box(.04, .05, .56, [
							x,
							.38,
							.35
						], accent);
						k.box(.04, .3, .04, [
							x,
							.5,
							.15
						], "#333");
					}
					break;
				case "phones":
					k.box(.62, 1.1, .1, [
						0,
						roof(2) + .55,
						1.6
					], "#1b1f24");
					k.box(.52, .9, .02, [
						0,
						roof(2) + .55,
						1.545
					], "#4fc3f7", {
						emissive: .6,
						cast: false
					});
					break;
				case "accessories":
					for (const x of [-.28, .28]) k.torus(.45, .08, [
						x,
						roof(2) + .45,
						1.6
					], "#1b1f24", { rot: [
						Math.PI / 2,
						0,
						0
					] });
					k.box(.18, .06, .06, [
						0,
						roof(2) + .5,
						1.6
					], "#1b1f24");
					break;
				case "sweets":
					k.cyl(1, .35, [
						0,
						roof(2) + .18,
						1.7
					], "#f8bbd0");
					k.cyl(.75, .3, [
						0,
						roof(2) + .5,
						1.7
					], "#fff3e0");
					k.cyl(.5, .25, [
						0,
						roof(2) + .78,
						1.7
					], "#f48fb1");
					k.sphere(.18, [
						0,
						roof(2) + 1,
						1.7
					], "#c62828");
					break;
				case "falafel":
					k.cyl(1.1, .08, [
						0,
						roof(1) + .05,
						1.7
					], "#f5f5f5");
					for (let i = 0; i < 6; i++) {
						const a = i / 6 * Math.PI * 2;
						k.sphere(.3, [
							Math.cos(a) * .3,
							roof(1) + .22,
							1.7 + Math.sin(a) * .3
						], "#8d5a2b");
					}
					k.sphere(.3, [
						0,
						roof(1) + .42,
						1.7
					], "#8d5a2b");
					break;
				case "shawarma": {
					const spit = k.cyl(.55, 1.2, [
						0,
						roof(2) + .65,
						1.6
					], "#b9773f", {
						top: .3,
						tess: 10
					});
					k.cyl(.05, 1.5, [
						0,
						roof(2) + .75,
						1.6
					], "#cfd8dc");
					dynamic(spit);
					this.ctx.scene.onBeforeRenderObservable.add(() => spit.rotation.y += .01);
					break;
				}
				case "fish":
					k.sphere(1, [
						0,
						roof(2) + .45,
						1.6
					], "#4fa3c7", { scale: [
						1,
						.5,
						.25
					] });
					k.prism(.08, .5, .5, [
						.62,
						roof(2) + .2,
						1.6
					], "#2f7fa3", { rot: [
						0,
						0,
						0
					] });
					k.sphere(.1, [
						-.3,
						roof(2) + .5,
						1.52
					], "#111", { cast: false });
					break;
				case "mensWear":
					for (const x of [-.75, .2]) {
						k.box(.34, .45, .18, [
							x,
							.55,
							1.05
						], "#34495e", { cast: false });
						k.sphere(.16, [
							x,
							.87,
							1.05
						], "#e0c09a", { cast: false });
						k.box(.06, .26, .02, [
							x,
							.58,
							.95
						], "#c0392b", { cast: false });
					}
					break;
				case "womensWear":
					for (const [x, c] of [[-.75, "#e91e63"], [.2, "#8e44ad"]]) {
						k.cyl(.42, .55, [
							x,
							.48,
							1.05
						], c, {
							top: .15,
							cast: false
						});
						k.sphere(.15, [
							x,
							.87,
							1.05
						], "#e0c09a", { cast: false });
					}
					break;
				case "furniture":
					k.box(.95, .22, .42, [
						-.5,
						.2,
						.3
					], accent);
					k.box(.95, .35, .12, [
						-.5,
						.38,
						.47
					], accent);
					for (const x of [-.97, -.03]) k.box(.1, .3, .42, [
						x,
						.27,
						.3
					], accent);
					k.cyl(.4, .05, [
						.4,
						.3,
						.25
					], "#8d6e63");
					k.cyl(.06, .3, [
						.4,
						.15,
						.25
					], "#5d4037");
					break;
				case "zarb":
					k.cyl(.7, .45, [
						-.75,
						.25,
						.25
					], "#6d4c41");
					k.cyl(.72, .1, [
						-.75,
						.52,
						.25
					], "#9e9e9e");
					k.cyl(.12, .12, [
						-.75,
						.62,
						.25
					], "#9e9e9e");
					k.cyl(1, .12, [
						0,
						roof(2) + .08,
						1.7
					], "#f5f5f5");
					k.sphere(.8, [
						0,
						roof(2) + .18,
						1.7
					], "#f6e7b4", { scale: [
						1,
						.45,
						1
					] });
					break;
				case "jewelry": {
					const gem = k.sphere(.6, [
						0,
						roof(3) + .6,
						1.7
					], "#7fe3ff", {
						seg: 2,
						emissive: .35
					});
					k.cyl(.5, .12, [
						0,
						roof(3) + .08,
						1.7
					], "#d4af37");
					dynamic(gem);
					this.ctx.scene.onBeforeRenderObservable.add(() => gem.rotation.y += .015);
					break;
				}
				case "clothingFactory":
					for (const [x, c] of [[-.95, "#e53935"], [-.55, "#1e88e5"]]) {
						k.cyl(.32, .4, [
							x,
							.2,
							-.15
						], c);
						k.cyl(.38, .05, [
							x,
							.42,
							-.15
						], "#d7ccc8");
						k.cyl(.38, .05, [
							x,
							0,
							-.15
						], "#d7ccc8");
					}
					break;
				case "plasticFactory":
					for (const [x, z] of [
						[-1, -.2],
						[-.62, -.2],
						[-.81, -.5]
					]) k.cyl(.32, .48, [
						x,
						.24,
						z
					], "#1e88e5");
					break;
				case "shoeFactory":
					k.box(.42, .3, .9, [
						-.75,
						.15,
						-.2
					], "#6d4c41");
					k.box(.42, .45, .35, [
						-.75,
						.45,
						.05
					], "#6d4c41");
					k.box(.44, .06, .92, [
						-.75,
						.03,
						-.2
					], "#fafafa");
					break;
				case "carFactory": buildCar(k, [
					-.7,
					0,
					-.3
				], accent, Math.PI / 2);
			}
		}
	};
	/** Small stylized car, also used for traffic. Long axis along local z when yaw = 0. */
	function buildCar(k, pos, color, yaw = 0) {
		const root = new _babylonjs_core.TransformNode("car", k.parent.getScene());
		root.parent = k.parent;
		root.position.set(...pos);
		root.rotation.y = yaw;
		const prev = k.parent;
		k.parent = root;
		k.box(.5, .2, .95, [
			0,
			.17,
			0
		], color);
		k.box(.44, .18, .5, [
			0,
			.35,
			.05
		], "#dfe9ef");
		k.box(.46, .04, .52, [
			0,
			.45,
			.05
		], color);
		for (const [x, z] of [
			[-.24, -.3],
			[.24, -.3],
			[-.24, .3],
			[.24, .3]
		]) k.cyl(.2, .08, [
			x,
			.1,
			z
		], "#222", {
			rot: [
				0,
				0,
				Math.PI / 2
			],
			cast: false
		});
		k.parent = prev;
		return root;
	}
	// src/render/BoardRenderer.ts
	var KIND_STYLE = {
		chance: {
			band: "#8e44ad",
			icon: "?"
		},
		tax: {
			band: "#7f8c8d",
			icon: "%"
		},
		event: {
			band: "#16a085",
			icon: "★"
		},
		shortcut: {
			band: "#c0392b",
			icon: "↱"
		}
	};
	/** The 36-tile ring: tile slabs, painted labels, buildings and landmark corners. */
	var BoardRenderer = class {
		ctx;
		roots = [];
		highlight;
		constructor(ctx) {
			this.ctx = ctx;
			const buildings = new BuildingFactory(ctx);
			for (const t of TILES) {
				const f = tileFrame(t.index);
				const root = new _babylonjs_core.TransformNode(`tile${t.index}`, ctx.scene);
				root.position.copyFrom(f.center);
				root.rotation.y = f.yaw;
				this.roots.push(root);
				const k = new Kit(ctx, root);
				const w = f.corner ? 6 : 3;
				const slab = k.box(w - .08, TILE_TOP, 5.92, [
					0,
					TILE_TOP / 2,
					0
				], t.index % 2 ? "#f4efe4" : "#efe8d9", { cast: false });
				slab.metadata = { tileIndex: t.index };
				if (f.corner) this.corner(k, t);
				else {
					const lbl = k.ground(w - .14, STRIP - .1, [
						0,
						TILE_TOP + .005,
						-3 + STRIP / 2
					], "#fff", { material: texturedMat(ctx.scene, `lblm${t.index}`, ctx.label(`lbl${t.index}`, 512, 392, (c, cw, ch, lang) => this.drawLabel(c, cw, ch, t, lang)), .3) });
					lbl.metadata = { tileIndex: t.index };
					if (t.property) buildings.build(t, root);
					else this.special(k, t);
				}
				root.getChildMeshes().forEach((m) => m.metadata = {
					...m.metadata ?? {},
					tileIndex: t.index
				});
			}
			this.highlight = _babylonjs_core.MeshBuilder.CreateBox("hl", {
				width: 3,
				height: .05,
				depth: STRIP
			}, ctx.scene);
			const hm = new _babylonjs_core.StandardMaterial("hlm", ctx.scene);
			hm.diffuseColor = _babylonjs_core.Color3.Black();
			hm.emissiveColor = _babylonjs_core.Color3.FromHexString("#ffd54f");
			hm.alpha = .45;
			this.highlight.material = hm;
			this.highlight.isPickable = false;
			this.highlight.setEnabled(false);
		}
		/** Owner's flag on the lot, in the player's color. */
		setOwner(index, color) {
			const k = new Kit(this.ctx, this.roots[index]);
			k.cyl(.07, 2.2, [
				1.25,
				TILE_TOP + 1.1,
				-.5
			], "#eceff1");
			k.box(.04, .5, .8, [
				1.25,
				TILE_TOP + 1.95,
				-.1
			], color);
			k.cyl(.6, .06, [
				1.25,
				TILE_TOP + .03,
				-.5
			], color);
		}
		highlightTile(index) {
			if (index === null) return this.highlight.setEnabled(false);
			const f = tileFrame(index);
			const size = f.corner ? 6 : 3;
			this.highlight.scaling.set(size / 3, 1, f.corner ? 6 / STRIP : 1);
			this.highlight.position.copyFrom(f.corner ? f.center : f.center.add(f.out.scale(3 - STRIP / 2)));
			this.highlight.position.y = TILE_TOP + .03;
			this.highlight.rotation.y = f.yaw;
			this.highlight.setEnabled(true);
		}
		drawLabel(c, w, h, t, lang) {
			c.fillStyle = "#fbf7ee";
			c.fillRect(0, 0, w, h);
			const band = t.property ? groupById(t.property.groupId).color : KIND_STYLE[t.kind].band;
			c.fillStyle = band;
			c.fillRect(0, 0, w, 78);
			if (t.property) {
				fitText(c, t.name[lang], w / 2, 175, w - 40, 76, 800);
				c.fillStyle = "#2b2b2b";
				roundRect(c, w / 2 - 120, 268, 240, 84, 42);
				c.fill();
				fitText(c, `${t.property.price} ${CURRENCY[lang]}`, w / 2, 312, 220, 52, 800, "#fff", 1);
			} else {
				c.font = `900 120px ${FONT}`;
				c.fillStyle = band;
				c.textAlign = "center";
				c.textBaseline = "middle";
				c.fillText(KIND_STYLE[t.kind].icon, w / 2, 165);
				fitText(c, t.name[lang], w / 2, 290, w - 40, 60, 800);
				if (t.amount) fitText(c, `${t.amount} ${CURRENCY[lang]}`, w / 2, 360, w - 40, 40, 700, "#7f8c8d", 1);
			}
		}
		/** Non-property side tiles: a gift crate, a tax office or a festival kiosk on the lot. */
		special(k, t) {
			const y = TILE_TOP;
			k.box(2.9, .06, 3.75, [
				0,
				y + .03,
				1.1
			], "#cfe3b3", { cast: false });
			if (t.kind === "chance") {
				const gift = new _babylonjs_core.TransformNode(`gift${t.index}`, this.ctx.scene);
				gift.parent = k.parent;
				gift.position.set(0, y + .55, 1.4);
				gift.rotation.y = .5;
				const gk = new Kit(this.ctx, gift);
				[
					gk.box(1, 1, 1, [
						0,
						0,
						0
					], "#8e44ad"),
					gk.box(1.04, .2, 1.04, [
						0,
						.45,
						0
					], "#f1c40f"),
					gk.box(.18, 1.02, 1.04, [
						0,
						0,
						0
					], "#f1c40f")
				].forEach(dynamic);
				this.ctx.scene.onBeforeRenderObservable.add(() => {
					gift.position.y = y + .55 + Math.sin(performance.now() / 600 + t.index) * .05;
				});
				this.tree(k, -.9, 2.5);
				this.tree(k, 1, 2.6);
			} else if (t.kind === "tax") {
				k.box(2.3, 1.3, 1.6, [
					0,
					y + .65,
					1.9
				], "#e8e2d0");
				for (const x of [
					-.8,
					-.27,
					.27,
					.8
				]) k.cyl(.16, 1.1, [
					x,
					y + .55,
					.95
				], "#f5f5f5");
				k.prism(2.4, .45, .6, [
					0,
					y + 1.1,
					.95
				], "#d5cdb8");
				k.box(2.4, .12, 1.75, [
					0,
					y + 1.36,
					1.9
				], "#cfc6ae");
				k.box(.5, .7, .05, [
					0,
					y + .35,
					1.09
				], "#6d4c41", { cast: false });
			} else if (t.kind === "shortcut") {
				k.box(1.3, .02, 3.6, [
					0,
					y + .07,
					1.2
				], "#c0392b", {
					cast: false,
					emissive: .15
				});
				for (const x of [-1.05, 1.05]) k.box(.45, 2.3, .6, [
					x,
					y + 1.15,
					1.4
				], "#d9c7a0");
				k.box(2.6, .55, .7, [
					0,
					y + 2.5,
					1.4
				], "#cdb88c");
				k.cyl(1.66, .6, [
					0,
					y + 2.25,
					1.4
				], "#cdb88c", {
					rot: [
						Math.PI / 2,
						0,
						0
					],
					tess: 20
				});
				k.box(1.7, .4, .05, [
					0,
					y + 2.55,
					1.04
				], "#c0392b", {
					emissive: .35,
					cast: false
				});
			} else {
				k.box(1.2, .8, .9, [
					-.5,
					y + .4,
					1.6
				], "#16a085");
				k.prism(1.3, .35, 1, [
					-.5,
					y + .8,
					1.6
				], "#f39c12");
				k.cyl(.08, 1.6, [
					.85,
					y + .8,
					1.9
				], "#7f8c8d");
				k.box(1.1, .7, .08, [
					.85,
					y + 1.7,
					1.9
				], "#ffffff");
				k.box(1, .6, .02, [
					.85,
					y + 1.7,
					1.85
				], "#16a085", {
					emissive: .3,
					cast: false
				});
				this.tree(k, -.9, 2.8);
			}
		}
		tree(k, x, z, s = 1) {
			k.cyl(.14 * s, .6 * s, [
				x,
				TILE_TOP + .3 * s,
				z
			], "#7b5a3a");
			k.sphere(.8 * s, [
				x,
				TILE_TOP + .85 * s,
				z
			], "#5fae4f", { seg: 6 });
			k.sphere(.5 * s, [
				x + .15 * s,
				TILE_TOP + 1.2 * s,
				z - .1 * s
			], "#6cc35a", { seg: 6 });
		}
		corner(k, t) {
			const y = TILE_TOP;
			const color = {
				start: "#2e7d32",
				jail: "#e67e22",
				parking: "#2c7be5",
				hospital: "#e53935"
			}[t.kind];
			const tex = this.ctx.label(`corner${t.index}`, 512, 512, (c, w, h, lang) => {
				c.fillStyle = "#fbf7ee";
				c.fillRect(0, 0, w, h);
				c.strokeStyle = color;
				c.lineWidth = 22;
				c.strokeRect(11, 11, w - 22, h - 22);
				fitText(c, t.name[lang], w * .5, h * .8, w - 80, 70, 900, color, 1);
			});
			k.ground(5.86, 5.86, [
				0,
				y + .005,
				0
			], "#fff", { material: texturedMat(this.ctx.scene, `cm${t.index}`, tex, .3) });
			const g = new _babylonjs_core.TransformNode(`cornerObj${t.index}`, this.ctx.scene);
			g.parent = k.parent;
			g.position.set(-1.1, y, 1.1);
			g.rotation.y = Math.PI / 4;
			const kk = new Kit(this.ctx, g);
			if (t.kind === "start") {
				for (const x of [-1.2, 1.2]) kk.box(.4, 2.2, .4, [
					x,
					1.1,
					0
				], "#2e7d32");
				kk.box(2.9, .5, .45, [
					0,
					2.4,
					0
				], "#2e7d32");
				kk.box(2.5, .32, .05, [
					0,
					2.4,
					-.24
				], "#ffffff", {
					emissive: .3,
					cast: false
				});
				kk.prism(.3, .5, 1, [
					0,
					2.65,
					0
				], "#f1c40f", { rot: [
					0,
					Math.PI / 2,
					0
				] });
			} else if (t.kind === "jail") {
				kk.box(2.4, 1.6, 1.8, [
					0,
					.8,
					.3
				], "#a1887f");
				kk.box(2.5, .15, 1.9, [
					0,
					1.68,
					.3
				], "#8d6e63");
				kk.box(1.2, .9, .05, [
					0,
					.75,
					-.62
				], "#263238", { cast: false });
				for (let i = 0; i < 6; i++) kk.cyl(.05, .9, [
					-.5 + i * .2,
					.75,
					-.66
				], "#b0bec5");
				kk.cyl(.4, .5, [
					1,
					1.95,
					.8
				], "#8d6e63", { tess: 8 });
			} else if (t.kind === "parking") {
				kk.box(3, .03, 2.4, [
					0,
					.02,
					.2
				], "#546e7a", { cast: false });
				for (const x of [-.75, .75]) kk.box(.05, .035, 1.4, [
					x,
					.04,
					.4
				], "#fff", { cast: false });
				buildCar(kk, [
					-1.15,
					.02,
					.4
				], "#e53935");
				buildCar(kk, [
					0,
					.02,
					.4
				], "#fbc02d");
				kk.cyl(.07, 1.6, [
					1.25,
					.8,
					-.9
				], "#90a4ae");
				kk.box(.6, .6, .06, [
					1.25,
					1.75,
					-.9
				], "#2c7be5", { emissive: .2 });
			} else {
				kk.box(2.6, 1.9, 1.8, [
					0,
					.95,
					.3
				], "#fafafa");
				kk.box(2.7, .15, 1.9, [
					0,
					1.95,
					.3
				], "#e0e0e0");
				kk.box(.9, .9, .9, [
					0,
					2.4,
					.3
				], "#fafafa");
				kk.box(.6, .6, .05, [
					0,
					2.4,
					-.17
				], "#e53935", { emissive: .25 });
				kk.box(.1, .4, .02, [
					-.13,
					2.4,
					-.2
				], "#fff", { cast: false });
				kk.box(.1, .4, .02, [
					.13,
					2.4,
					-.2
				], "#fff", { cast: false });
				kk.box(.3, .08, .02, [
					0,
					2.4,
					-.2
				], "#fff", { cast: false });
				kk.box(1, .8, .05, [
					0,
					.4,
					-.61
				], "#90caf9", { cast: false });
			}
		}
	};
	// src/render/AmbientLife.ts
	/** Point at distance s along a square loop of half-size r (perimeter 8r), and its heading. */
	function squarePoint(r, s) {
		const L = 8 * r;
		s = (s % L + L) % L;
		const side = Math.floor(s / (2 * r));
		const u = s - side * 2 * r - r;
		const [x, z, yaw] = [
			[
				u,
				-r,
				Math.PI / 2
			],
			[
				r,
				u,
				0
			],
			[
				-u,
				r,
				-Math.PI / 2
			],
			[
				-r,
				-u,
				Math.PI
			]
		][side];
		return {
			p: new _babylonjs_core.Vector3(x, 0, z),
			yaw
		};
	}
	/** Traffic on the ring roads and people strolling the sidewalks and plaza. */
	var AmbientLife = class {
		movers = [];
		constructor(ctx, outerLane, walkLoop) {
			const root = new _babylonjs_core.TransformNode("life", ctx.scene);
			const k = new Kit(ctx, root);
			const rand = mulberry(42);
			const carColors = [
				"#e53935",
				"#1e88e5",
				"#fdd835",
				"#43a047",
				"#ffffff",
				"#8e24aa",
				"#fb8c00",
				"#00acc1"
			];
			const lanes = [[
				outerLane - .7,
				3.2,
				7
			], [
				outerLane + .7,
				-2.8,
				7
			]];
			let ci = 0;
			for (const [r, speed, count] of lanes) for (let i = 0; i < count; i++) {
				const car = buildCar(k, [
					0,
					.03,
					0
				], carColors[ci++ % carColors.length]);
				this.movers.push({
					node: car,
					r,
					s: i / count * 8 * r + rand() * 2,
					speed
				});
			}
			const shirts = [
				"#ef5350",
				"#42a5f5",
				"#66bb6a",
				"#ffca28",
				"#ab47bc",
				"#26c6da",
				"#ff7043",
				"#8d6e63"
			];
			for (let i = 0; i < 16; i++) {
				const person = new _babylonjs_core.TransformNode("person", ctx.scene);
				person.parent = root;
				const body = new _babylonjs_core.TransformNode("body", ctx.scene);
				body.parent = person;
				const pk = new Kit(ctx, body);
				pk.cyl(.2, .32, [
					0,
					.16,
					0
				], "#37474f", { tess: 8 });
				pk.cyl(.26, .36, [
					0,
					.5,
					0
				], shirts[i % shirts.length], {
					top: .2,
					tess: 8
				});
				pk.sphere(.22, [
					0,
					.8,
					0
				], [
					"#e0b48a",
					"#c99a6c",
					"#f1cfa8"
				][i % 3], { seg: 6 });
				if (i % 3 === 0) pk.sphere(.24, [
					0,
					.86,
					0
				], "#fafafa", {
					seg: 6,
					scale: [
						1,
						.55,
						1
					]
				});
				const plaza = i >= 11;
				const r = plaza ? 0 : walkLoop + (i % 2 ? .25 : -.25);
				this.movers.push({
					node: person,
					bob: body,
					r: plaza ? -(4.2 + i % 2 * .5) : r,
					s: rand() * 100,
					speed: (i % 2 ? 1 : -1) * (.45 + rand() * .3)
				});
			}
			ctx.scene.onBeforeRenderObservable.add(() => this.tick(ctx.scene.getEngine().getDeltaTime() / 1e3));
		}
		tick(dt) {
			dt = Math.min(dt, .1);
			const t = performance.now() / 1e3;
			for (const m of this.movers) {
				m.s += m.speed * dt;
				if (m.r < 0) {
					const R = -m.r, a = m.s / R;
					m.node.position.set(Math.cos(a) * R, .1, Math.sin(a) * R);
					m.node.rotation.y = -a + (m.speed > 0 ? 0 : Math.PI);
				} else {
					const { p, yaw } = squarePoint(m.r, m.s);
					m.node.position.set(p.x, m.node.position.y || .03, p.z);
					m.node.rotation.y = yaw + (m.speed < 0 ? Math.PI : 0);
				}
				if (m.bob) m.bob.position.y = Math.abs(Math.sin(t * 7 + m.s)) * .06;
			}
		}
	};
	// src/render/TokenRenderer.ts
	/** A player's character: chunky stylized figure in the player's color, hopping tile to tile. */
	var Token = class {
		ctx;
		id;
		slot;
		node;
		ring;
		figure;
		anims = /* @__PURE__ */ new Map();
		current = null;
		constructor(ctx, id, color, slot) {
			this.ctx = ctx;
			this.id = id;
			this.slot = slot;
			this.node = new _babylonjs_core.TransformNode(`token-${id}`, ctx.scene);
			const body = new _babylonjs_core.TransformNode("tokenBody", ctx.scene);
			body.parent = this.node;
			const k = new Kit(ctx, body);
			k.cyl(.75, .12, [
				0,
				.06,
				0
			], "#ffffff", { tess: 24 });
			k.cyl(.62, .14, [
				0,
				.17,
				0
			], color, { tess: 24 });
			this.figure = new _babylonjs_core.TransformNode("figure", ctx.scene);
			this.figure.parent = body;
			k.parent = this.figure;
			const torso = _babylonjs_core.MeshBuilder.CreateCapsule("torso", {
				radius: .24,
				height: .85,
				tessellation: 16
			}, ctx.scene);
			torso.parent = this.figure;
			torso.position.y = .66;
			const m = new _babylonjs_core.StandardMaterial(`tok${id}`, ctx.scene);
			m.diffuseColor = _babylonjs_core.Color3.FromHexString(color);
			m.specularColor = new _babylonjs_core.Color3(.35, .35, .35);
			torso.material = m;
			ctx.cast(torso);
			k.sphere(.46, [
				0,
				1.25,
				0
			], "#f1cfa8", { seg: 14 });
			k.cyl(.5, .12, [
				0,
				1.42,
				0
			], color, { tess: 20 });
			k.cyl(.32, .18, [
				0,
				1.52,
				0
			], color, { tess: 20 });
			for (const x of [-.08, .08]) k.sphere(.06, [
				x,
				1.28,
				.2
			], "#222", { cast: false });
			this.ring = _babylonjs_core.MeshBuilder.CreateTorus(`ring-${id}`, {
				diameter: 1,
				thickness: .06,
				tessellation: 32
			}, ctx.scene);
			this.ring.parent = this.node;
			this.ring.position.y = .05;
			const rm = new _babylonjs_core.StandardMaterial(`ringm${id}`, ctx.scene);
			rm.emissiveColor = _babylonjs_core.Color3.FromHexString("#ffd54f");
			rm.disableLighting = true;
			this.ring.material = rm;
			this.ring.isPickable = false;
			this.setActive(false);
			ctx.scene.onBeforeRenderObservable.add(() => {
				this.ring.rotation.y += .03;
				const s = 1 + Math.sin(performance.now() / 250) * .06;
				this.ring.scaling.set(s, 1, s);
			});
			this.node.getChildMeshes().forEach((x) => x.isPickable = false);
		}
		/** Swap the simple figure for an animated character (a glTF with idle / walk / angry clips). */
		attachModel(container) {
			const inst = container.instantiateModelsToScene((n) => `${this.id}-${n}`, false, { doNotInstantiate: true });
			const root = inst.rootNodes[0];
			root.parent = this.node;
			const meshes = root.getChildMeshes(false);
			root.computeWorldMatrix(true);
			meshes.forEach((m) => m.computeWorldMatrix(true));
			let min = 1e400, max = -1e400;
			for (const m of meshes) {
				const b = m.getBoundingInfo().boundingBox;
				min = Math.min(min, b.minimumWorld.y);
				max = Math.max(max, b.maximumWorld.y);
			}
			const s = 1.7 / (max - min || 1);
			root.scaling.scaleInPlace(s);
			root.position.y = .24 - (min - this.node.position.y) * s;
			meshes.forEach((m) => {
				m.isPickable = false;
				m.alwaysSelectAsActiveMesh = true;
				this.ctx.cast(m);
			});
			this.figure.setEnabled(false);
			for (const g of inst.animationGroups) {
				g.stop();
				this.anims.set(g.name.replace(`${this.id}-`, ""), g);
			}
			this.play("idle");
		}
		/** Loop a clip ('idle', 'walk') or play one once and return to idle ('angry'). */
		play(name, loop = true, speed = 1) {
			const g = this.anims.get(name);
			if (!g || g === this.current && loop) return;
			this.current?.stop();
			this.current = g;
			g.start(loop, speed);
			if (!loop) g.onAnimationGroupEndObservable.addOnce(() => {
				if (this.current === g) {
					this.current = null;
					this.play("idle");
				}
			});
		}
		get animated() {
			return this.anims.size > 0;
		}
		setActive(on) {
			this.ring.setEnabled(on);
		}
		/** Spread players sharing a tile into a small 2x4 grid across the strip. */
		standPoint(index, slot = this.slot) {
			const f = tileFrame(index);
			const col = slot % 4 - 1.5, row = Math.floor(slot / 4) - .5;
			const spread = f.corner ? .75 : .62;
			return f.walk.add(f.along.scale(col * spread)).add(f.out.scale(row * .75));
		}
		placeAt(index) {
			this.node.position.copyFrom(this.standPoint(index));
			this.faceAlong(index);
		}
		faceAlong(index) {
			const f = tileFrame(index);
			const dir = f.corner ? tileFrame((index + 1) % 36).along : f.along;
			this.node.rotation.y = Math.atan2(dir.x, dir.z);
		}
		/** One hop to the next tile. */
		async hop(tw, to, seconds = .32) {
			const walking = this.animated && seconds < .6;
			if (walking) {
				seconds = .5;
				this.play("walk", true, 1.3);
			}
			const from = this.node.position.clone();
			const target = this.standPoint(to);
			const d = target.subtract(from);
			this.node.rotation.y = Math.atan2(d.x, d.z);
			await tw.run(seconds, (t) => {
				_babylonjs_core.Vector3.LerpToRef(from, target, t, this.node.position);
				this.node.position.y = from.y + Math.sin(Math.PI * t) * (walking ? 0 : .7) + (target.y - from.y) * t;
				const squash = walking ? 1 : 1 - Math.sin(Math.PI * t) * .08;
				this.node.scaling.set(1 / squash, squash, 1 / squash);
			});
			this.node.scaling.set(1, 1, 1);
			this.faceAlong(to);
		}
	};
	// src/render/tween.ts
	var easeInOut = (t) => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
	var easeOut = (t) => 1 - (1 - t) ** 3;
	/**
	* Frame-driven tweens with a global speed multiplier and a "skip" that completes
	* everything running now. All game animations go through this so they can be sped up or skipped.
	*/
	var Tweener = class {
		scene;
		speed = 1;
		/** while true, every new tween completes on the spot (skip the rest of a sequence) */
		skipping = false;
		active = /* @__PURE__ */ new Set();
		constructor(scene) {
			this.scene = scene;
		}
		run(seconds, update) {
			if (this.skipping) {
				update(1);
				return Promise.resolve();
			}
			return new Promise((resolve) => {
				let elapsed = 0;
				const entry = { finish: () => {
					this.scene.onBeforeRenderObservable.remove(obs);
					this.active.delete(entry);
					update(1);
					resolve();
				} };
				const obs = this.scene.onBeforeRenderObservable.add(() => {
					elapsed += this.scene.getEngine().getDeltaTime() / 1e3 * this.speed;
					if (elapsed >= seconds) entry.finish();
					else update(elapsed / seconds);
				});
				this.active.add(entry);
			});
		}
		wait(seconds) {
			return this.run(seconds, () => {});
		}
		skipAll() {
			this.skipping = true;
			[...this.active].forEach((e) => e.finish());
		}
		get busy() {
			return this.active.size > 0;
		}
	};
	// src/render/DiceRenderer.ts
	var FACES = [
		{
			n: new _babylonjs_core.Vector3(0, 1, 0),
			v: 1
		},
		{
			n: new _babylonjs_core.Vector3(0, -1, 0),
			v: 6
		},
		{
			n: new _babylonjs_core.Vector3(1, 0, 0),
			v: 2
		},
		{
			n: new _babylonjs_core.Vector3(-1, 0, 0),
			v: 5
		},
		{
			n: new _babylonjs_core.Vector3(0, 0, 1),
			v: 3
		},
		{
			n: new _babylonjs_core.Vector3(0, 0, -1),
			v: 4
		}
	];
	var PIPS = {
		1: [[0, 0]],
		2: [[-1, -1], [1, 1]],
		3: [
			[-1, -1],
			[0, 0],
			[1, 1]
		],
		4: [
			[-1, -1],
			[1, -1],
			[-1, 1],
			[1, 1]
		],
		5: [
			[-1, -1],
			[1, -1],
			[0, 0],
			[-1, 1],
			[1, 1]
		],
		6: [
			[-1, -1],
			[1, -1],
			[-1, 0],
			[1, 0],
			[-1, 1],
			[1, 1]
		]
	};
	/** A real 3D die: rounded body with inset pips; the throw always settles on the given value. */
	var DiceRenderer = class {
		node;
		size = 1.1;
		constructor(ctx) {
			const s = ctx.scene;
			this.node = new _babylonjs_core.TransformNode("die", s);
			this.node.rotationQuaternion = _babylonjs_core.Quaternion.Identity();
			const body = _babylonjs_core.MeshBuilder.CreateBox("dieBody", { size: this.size }, s);
			const bm = new _babylonjs_core.StandardMaterial("dieMat", s);
			bm.diffuseColor = new _babylonjs_core.Color3(.8, .07, .13);
			bm.specularColor = new _babylonjs_core.Color3(.5, .5, .5);
			body.material = bm;
			body.parent = this.node;
			const r = this.size / 2;
			const pm = new _babylonjs_core.StandardMaterial("pipMat", s);
			pm.diffuseColor = new _babylonjs_core.Color3(1, 1, 1);
			pm.emissiveColor = new _babylonjs_core.Color3(.35, .35, .35);
			pm.specularColor = new _babylonjs_core.Color3(.2, .2, .2);
			const meshes = [body];
			for (const { n, v } of FACES) {
				const a = Math.abs(n.y) > .5 ? new _babylonjs_core.Vector3(1, 0, 0) : new _babylonjs_core.Vector3(0, 1, 0);
				const b = _babylonjs_core.Vector3.Cross(n, a);
				for (const [i, j] of PIPS[v]) {
					const pip = _babylonjs_core.MeshBuilder.CreateSphere("pip", {
						diameter: .2,
						segments: 6
					}, s);
					pip.material = pm;
					pip.parent = this.node;
					pip.position = n.scale(r - .055).add(a.scale(i * .29)).add(b.scale(j * .29));
					meshes.push(pip);
				}
			}
			meshes.forEach((m) => {
				ctx.cast(m);
				m.isPickable = false;
			});
			this.node.setEnabled(false);
		}
		/** Throw from `from` landing at `at`, ending with `value` facing up. */
		async throw(tw, value, from, at) {
			const face = FACES.find((f) => f.v === value);
			const up = new _babylonjs_core.Quaternion();
			_babylonjs_core.Quaternion.FromUnitVectorsToRef(face.n, _babylonjs_core.Vector3.Up(), up);
			const end = _babylonjs_core.Quaternion.RotationAxis(_babylonjs_core.Vector3.Up(), Math.random() * Math.PI * 2).multiply(up);
			const spinAxis = new _babylonjs_core.Vector3(Math.random() - .5, .4, Math.random() - .5).normalize();
			const turns = 3 + Math.random() * 2;
			const groundY = at.y + this.size / 2;
			this.node.setEnabled(true);
			this.node.scaling.setAll(1);
			await tw.run(1.25, (t) => {
				const e = easeOut(t);
				const pos = _babylonjs_core.Vector3.Lerp(from, at, e);
				const bounce = t < .55 ? Math.sin(t / .55 * Math.PI) * 2.2 : t < .8 ? Math.sin((t - .55) / .25 * Math.PI) * .5 : Math.sin((t - .8) / .2 * Math.PI) * .1;
				this.node.position.set(pos.x, groundY + bounce, pos.z);
				const remaining = _babylonjs_core.Quaternion.RotationAxis(spinAxis, (1 - e) * turns * Math.PI * 2);
				this.node.rotationQuaternion = remaining.multiply(end);
			});
			this.node.rotationQuaternion = end;
		}
		async hide(tw) {
			if (!this.node.isEnabled()) return;
			await tw.run(.25, (t) => this.node.scaling.setAll(1 - t));
			this.node.setEnabled(false);
		}
		/** Which value faces up right now (used by the self-check). */
		topValue() {
			const q = this.node.rotationQuaternion;
			let best = FACES[0], bestY = -2;
			for (const f of FACES) {
				const w = f.n.applyRotationQuaternion(q);
				if (w.y > bestY) {
					bestY = w.y;
					best = f;
				}
			}
			return best.v;
		}
	};
	// src/render/CameraManager.ts
	/** α for a camera that sits in horizontal direction `dir` from its target. */
	var alphaFor = (dir) => Math.atan2(dir.z, dir.x);
	var wrapPi = (a) => Math.atan2(Math.sin(a), Math.cos(a));
	/**
	* Isometric overview of the whole city, smooth flights to the active player, a low chase
	* angle while the token walks, and a return to the overview. Every move runs through the
	* Tweener, so the speed setting and the skip button apply to the camera as well.
	*/
	var CameraManager = class {
		scene;
		tw;
		camera;
		overviewPose = {
			target: new _babylonjs_core.Vector3(2.5, 0, -2.5),
			alpha: -Math.PI / 4,
			beta: .93,
			radius: 76
		};
		following = null;
		auto = true;
		constructor(scene, canvas, tw) {
			this.scene = scene;
			this.tw = tw;
			const p = this.overviewPose;
			this.camera = new _babylonjs_core.ArcRotateCamera("cam", p.alpha, p.beta, p.radius, p.target.clone(), scene);
			this.camera.fov = .6;
			this.camera.minZ = .5;
			this.camera.maxZ = 600;
			this.camera.lowerRadiusLimit = 7;
			this.camera.upperRadiusLimit = 130;
			this.camera.lowerBetaLimit = .25;
			this.camera.upperBetaLimit = 1.42;
			this.camera.wheelDeltaPercentage = .01;
			this.camera.panningSensibility = 60;
			this.camera.attachControl(canvas, true);
			scene.onBeforeRenderObservable.add(() => this.track());
		}
		get pose() {
			const c = this.camera;
			return {
				target: c.target.clone(),
				alpha: c.alpha,
				beta: c.beta,
				radius: c.radius
			};
		}
		async flyTo(to, seconds) {
			if (!this.auto) return;
			this.following = null;
			const from = this.pose;
			const dAlpha = wrapPi(to.alpha - from.alpha);
			await this.tw.run(seconds, (t) => {
				const e = easeInOut(t);
				this.camera.target = _babylonjs_core.Vector3.Lerp(from.target, to.target, e);
				this.camera.alpha = from.alpha + dAlpha * e;
				this.camera.beta = from.beta + (to.beta - from.beta) * e;
				this.camera.radius = from.radius + (to.radius - from.radius) * e;
			});
		}
		overview(seconds = 1.6) {
			return this.flyTo(this.overviewPose, seconds);
		}
		/** Close, low view of a spot on the board, looking inward at the city from the outside. */
		focusPose(at, outward, close = false) {
			return {
				target: at.add(new _babylonjs_core.Vector3(0, .8, 0)).subtract(outward.scale(close ? 1.6 : .5)),
				alpha: alphaFor(outward) + .45,
				beta: close ? 1.12 : 1.02,
				radius: close ? 13 : 18
			};
		}
		/** Chase mode: keep the walking token in frame at a low angle. */
		follow(node, outward) {
			if (!this.auto) return;
			this.following = {
				node,
				alpha: alphaFor(outward) + .45
			};
		}
		setFollowDirection(outward) {
			if (this.following) this.following.alpha = alphaFor(outward) + .45;
		}
		stopFollow() {
			this.following = null;
		}
		track() {
			if (!this.following) return;
			const dt = Math.min(this.scene.getEngine().getDeltaTime() / 1e3, .1) * this.tw.speed;
			const k = 1 - Math.exp(-dt * 5);
			const goal = this.following.node.position.add(new _babylonjs_core.Vector3(0, .8, 0));
			this.camera.target = _babylonjs_core.Vector3.Lerp(this.camera.target, goal, k);
			this.camera.alpha += wrapPi(this.following.alpha - this.camera.alpha) * k * .6;
			this.camera.beta += (1.15 - this.camera.beta) * k;
			this.camera.radius += (14 - this.camera.radius) * k;
		}
	};
	// src/render/SceneManager.ts
	/** Day sky for each weather: clear color, sky light, sun, fog, shadow darkness (1 = no shadow). */
	var SKY = {
		summer: {
			clear: "#a8dcf7",
			sky: .62,
			sun: 1,
			sunColor: "#fff0d4",
			fog: .003,
			shade: .35
		},
		cloudy: {
			clear: "#a9b4bd",
			sky: .68,
			sun: .28,
			sunColor: "#e6ecf2",
			fog: .009,
			shade: .8
		},
		rain: {
			clear: "#8a96a1",
			sky: .58,
			sun: .18,
			sunColor: "#d0d8e0",
			fog: .014,
			shade: .85
		},
		snow: {
			clear: "#d9e1e8",
			sky: .72,
			sun: .4,
			sunColor: "#eef4ff",
			fog: .012,
			shade: .7
		}
	};
	var GRASS = "#93bd6b";
	/** Owns the Babylon engine and the 3D world. Knows nothing about rules. */
	var SceneManager = class {
		engine;
		scene;
		tw;
		ctx;
		board;
		dice;
		cam;
		tokens = /* @__PURE__ */ new Map();
		sun;
		sky;
		night = false;
		weather = "summer";
		shadow;
		precip = /* @__PURE__ */ new Map();
		onTilePicked;
		constructor(canvas, players, lang) {
			this.engine = new _babylonjs_core.Engine(canvas, true, {
				preserveDrawingBuffer: true,
				stencil: true
			}, true);
			this.engine.setHardwareScalingLevel(1 / Math.min(window.devicePixelRatio || 1, 2));
			const scene = this.scene = new _babylonjs_core.Scene(this.engine);
			this.tw = new Tweener(scene);
			this.sky = new _babylonjs_core.HemisphericLight("sky", new _babylonjs_core.Vector3(.2, 1, .1), scene);
			this.sun = new _babylonjs_core.DirectionalLight("sun", new _babylonjs_core.Vector3(.45, -1, -.3), scene);
			this.sun.position = new _babylonjs_core.Vector3(-35, 70, 25);
			const shadow = new _babylonjs_core.ShadowGenerator(2048, this.sun);
			shadow.usePercentageCloserFiltering = true;
			shadow.bias = 8e-4;
			shadow.normalBias = .02;
			shadow.darkness = .35;
			this.shadow = shadow;
			this.sun.shadowMinZ = 1;
			this.sun.shadowMaxZ = 160;
			new _babylonjs_core.GlowLayer("glow", scene, { blurKernelSize: 32 }).intensity = .6;
			this.ctx = new RenderCtx(scene, shadow);
			this.ctx.lang = lang;
			const city = new CityBuilder(this.ctx);
			this.board = new BoardRenderer(this.ctx);
			mergeStatic([city.root, ...this.board.roots], shadow);
			new AmbientLife(this.ctx, city.carLoop, city.walkLoop);
			players.forEach((p, i) => {
				const t = new Token(this.ctx, p.id, p.color, i);
				t.placeAt(p.position);
				this.tokens.set(p.id, t);
			});
			this.dice = new DiceRenderer(this.ctx);
			this.cam = new CameraManager(scene, canvas, this.tw);
			this.setNight(false);
			scene.onPointerObservable.add((e) => {
				if (e.type !== _babylonjs_core.PointerEventTypes.POINTERTAP) return;
				const idx = e.pickInfo?.pickedMesh?.metadata?.tileIndex;
				if (typeof idx === "number") this.onTilePicked?.(idx);
			});
			this.engine.runRenderLoop(() => scene.render());
			window.addEventListener("resize", this.resize);
		}
		resize = () => this.engine.resize();
		/** Load each character model once and give it to every player who picked it. */
		async loadCharacters(players) {
			for (const id of new Set(players.map((p) => p.character).filter((c) => c !== "classic"))) try {
				const c = await _babylonjs_core.SceneLoader.LoadAssetContainerAsync("./models/", `${id}.json`, this.scene, null, ".gltf");
				players.filter((p) => p.character === id).forEach((p) => this.tokens.get(p.id).attachModel(c));
			} catch (e) {
				console.warn(`character ${id} failed to load, keeping the simple figure`, e);
			}
		}
		setLang(lang) {
			this.ctx.setLang(lang);
		}
		setNight(on) {
			this.night = on;
			this.applySky();
		}
		setWeather(w) {
			this.weather = w;
			for (const [kind, ps] of this.precip) if (kind !== w) ps.stop();
			if (w === "rain" || w === "snow") this.particles(w).start();
			this.applySky();
		}
		applySky() {
			const s = this.scene;
			const on = this.night;
			const w = SKY[this.weather];
			if (on) {
				s.clearColor = _babylonjs_core.Color4.FromHexString("#0f1a33ff");
				this.sky.intensity = .35;
				this.sky.diffuse = _babylonjs_core.Color3.FromHexString("#8fa3d9");
				this.sky.groundColor = _babylonjs_core.Color3.FromHexString("#1d2235");
				this.sun.intensity = .25;
				this.sun.diffuse = _babylonjs_core.Color3.FromHexString("#9fb3ff");
			} else {
				s.clearColor = _babylonjs_core.Color4.FromHexString(`${w.clear}ff`);
				this.sky.intensity = w.sky;
				this.sky.diffuse = _babylonjs_core.Color3.FromHexString("#ffffff");
				this.sky.groundColor = _babylonjs_core.Color3.FromHexString("#8a8f7a");
				this.sun.intensity = w.sun;
				this.sun.diffuse = _babylonjs_core.Color3.FromHexString(w.sunColor);
			}
			s.fogMode = _babylonjs_core.Scene.FOGMODE_EXP2;
			s.fogDensity = on ? Math.max(.0035, w.fog) : w.fog;
			s.fogColor = new _babylonjs_core.Color3(s.clearColor.r, s.clearColor.g, s.clearColor.b);
			this.shadow.darkness = on ? .35 : w.shade;
			mat(s, GRASS).diffuseColor = _babylonjs_core.Color3.FromHexString(this.weather === "snow" ? "#e9eef2" : GRASS);
			this.ctx.setNight(on || this.weather !== "summer");
		}
		/** Rain streaks or snowflakes falling over the whole city, created on first use. */
		particles(kind) {
			let ps = this.precip.get(kind);
			if (ps) return ps;
			const rain = kind === "rain";
			ps = new _babylonjs_core.ParticleSystem(kind, rain ? 9e3 : 7e3, this.scene);
			const tex = new _babylonjs_core.DynamicTexture(`${kind}Tex`, 32, this.scene, false);
			const c = tex.getContext();
			const g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
			g.addColorStop(rain ? 0 : .5, "rgba(255,255,255,1)");
			g.addColorStop(1, "rgba(255,255,255,0)");
			c.fillStyle = g;
			c.fillRect(0, 0, 32, 32);
			tex.hasAlpha = true;
			tex.update();
			ps.particleTexture = tex;
			const at = new _babylonjs_core.Vector3();
			ps.emitter = at;
			const follow = () => {
				const cam = this.cam.camera;
				const half = Math.min(45, cam.radius * .6 + 10);
				at.set(cam.target.x, 22, cam.target.z);
				ps.minEmitBox.set(-half, 0, -half);
				ps.maxEmitBox.set(half, 0, half);
			};
			follow();
			this.scene.onBeforeRenderObservable.add(follow);
			ps.blendMode = _babylonjs_core.ParticleSystem.BLENDMODE_STANDARD;
			ps.minEmitPower = ps.maxEmitPower = 1;
			if (rain) {
				ps.billboardMode = _babylonjs_core.ParticleSystem.BILLBOARDMODE_STRETCHED;
				ps.direction1 = new _babylonjs_core.Vector3(-1, -60, -.5);
				ps.direction2 = new _babylonjs_core.Vector3(-.5, -64, .5);
				ps.minLifeTime = ps.maxLifeTime = .4;
				ps.minSize = .09;
				ps.maxSize = .13;
				ps.minScaleY = 8;
				ps.maxScaleY = 12;
				ps.emitRate = 6e3;
				ps.color1 = new _babylonjs_core.Color4(.85, .9, 1, .75);
				ps.color2 = new _babylonjs_core.Color4(.75, .82, .95, .6);
			} else {
				ps.direction1 = new _babylonjs_core.Vector3(-.6, -2.6, -.4);
				ps.direction2 = new _babylonjs_core.Vector3(.6, -3.2, .4);
				ps.minLifeTime = ps.maxLifeTime = 8;
				ps.minSize = .18;
				ps.maxSize = .34;
				ps.emitRate = 500;
				ps.color1 = new _babylonjs_core.Color4(1, 1, 1, .95);
				ps.color2 = new _babylonjs_core.Color4(.92, .95, 1, .85);
			}
			ps.colorDead = new _babylonjs_core.Color4(1, 1, 1, 0);
			ps.preWarmCycles = rain ? 60 : 300;
			ps.preWarmStepOffset = 5;
			this.precip.set(kind, ps);
			return ps;
		}
		dispose() {
			window.removeEventListener("resize", this.resize);
			this.engine.dispose();
			clearMaterialCache();
		}
	};
	// src/audio/AudioManager.ts
	var KEY = "jopoly.sound";
	var TUNE_KEY = "jopoly.tune";
	/** Background tunes the player can pick from: a scale, a chord loop and a feel. */
	var TUNES = {
		souk: {
			beat: .42,
			notes: .65,
			drum: true,
			wave: "triangle",
			scale: [
				293.66,
				311.13,
				369.99,
				392,
				440,
				466.16,
				523.25,
				587.33
			],
			chords: [
				[
					146.83,
					220,
					293.66
				],
				[
					130.81,
					196,
					261.63
				],
				[
					116.54,
					174.61,
					233.08
				],
				[
					146.83,
					185,
					220
				]
			]
		},
		calm: {
			beat: .62,
			notes: .45,
			drum: false,
			wave: "sine",
			scale: [
				261.63,
				293.66,
				311.13,
				349.23,
				392,
				415.3,
				493.88,
				523.25
			],
			chords: [
				[
					130.81,
					196,
					311.13
				],
				[
					174.61,
					261.63,
					415.3
				],
				[
					155.56,
					233.08,
					392
				],
				[
					196,
					246.94,
					293.66
				]
			]
		},
		festive: {
			beat: .3,
			notes: .75,
			drum: true,
			wave: "square",
			scale: [
				392,
				440,
				493.88,
				523.25,
				587.33,
				659.25,
				739.99,
				783.99
			],
			chords: [
				[
					196,
					246.94,
					293.66
				],
				[
					261.63,
					329.63,
					392
				],
				[
					293.66,
					369.99,
					440
				],
				[
					196,
					246.94,
					293.66
				]
			]
		}
	};
	var TUNE_IDS = Object.keys(TUNES);
	var AudioManager = class {
		ctx = null;
		gains = {};
		noise;
		muted = {
			music: false,
			street: false,
			fx: false
		};
		timers = [];
		musicTimer = 0;
		tune = "souk";
		weather = "summer";
		night = false;
		rainGain = null;
		windGain = null;
		constructor() {
			try {
				Object.assign(this.muted, JSON.parse(localStorage.getItem(KEY) ?? "{}"));
				const tn = localStorage.getItem(TUNE_KEY);
				if (tn && tn in TUNES) this.tune = tn;
			} catch {}
		}
		setTune(tn) {
			this.tune = tn;
			try {
				localStorage.setItem(TUNE_KEY, tn);
			} catch {}
			if (this.ctx) this.music();
		}
		/** Rain hiss, winter wind, or birds on a clear day. */
		setAmbience(weather, night) {
			this.weather = weather;
			this.night = night;
			if (!this.ctx) return;
			const t = this.ctx.currentTime;
			this.rainGain?.gain.setTargetAtTime(weather === "rain" ? .16 : 0, t, .8);
			this.windGain?.gain.setTargetAtTime(weather === "snow" ? .1 : weather === "cloudy" ? .04 : 0, t, .8);
		}
		/** Browsers only allow audio after a click: call from one. */
		start() {
			if (this.ctx) return void this.ctx.resume();
			const ctx = this.ctx = new AudioContext();
			const master = ctx.createGain();
			master.gain.value = .8;
			master.connect(ctx.destination);
			for (const ch of [
				"music",
				"street",
				"fx"
			]) {
				const g = this.gains[ch] = ctx.createGain();
				g.gain.value = this.muted[ch] ? 0 : 1;
				g.connect(master);
			}
			this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
			const d = this.noise.getChannelData(0);
			for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
			this.street();
			this.music();
		}
		setMuted(ch, on) {
			this.muted[ch] = on;
			try {
				localStorage.setItem(KEY, JSON.stringify(this.muted));
			} catch {}
			const g = this.gains[ch];
			if (g && this.ctx) g.gain.setTargetAtTime(on ? 0 : 1, this.ctx.currentTime, .1);
		}
		stop() {
			this.timers.forEach(clearInterval);
			clearInterval(this.musicTimer);
			this.ctx?.close();
			this.ctx = null;
		}
		tone(freq, at, dur, ch, vol = .2, type = "sine", glideTo) {
			const ctx = this.ctx;
			const o = ctx.createOscillator();
			const g = ctx.createGain();
			o.type = type;
			o.frequency.setValueAtTime(freq, at);
			if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, at + dur);
			g.gain.setValueAtTime(0, at);
			g.gain.linearRampToValueAtTime(vol, at + .01);
			g.gain.exponentialRampToValueAtTime(1e-4, at + dur);
			o.connect(g).connect(this.gains[ch]);
			o.start(at);
			o.stop(at + dur + .05);
		}
		burst(at, dur, ch, vol, filter, freq, q = 1) {
			const ctx = this.ctx;
			const s = ctx.createBufferSource();
			s.buffer = this.noise;
			const f = ctx.createBiquadFilter();
			f.type = filter;
			f.frequency.value = freq;
			f.Q.value = q;
			const g = ctx.createGain();
			g.gain.setValueAtTime(vol, at);
			g.gain.exponentialRampToValueAtTime(1e-4, at + dur);
			s.connect(f).connect(g).connect(this.gains[ch]);
			s.start(at, Math.random());
			s.stop(at + dur + .05);
		}
		get now() {
			return this.ctx?.currentTime ?? 0;
		}
		/** Two footsteps spread over one hop of `seconds`. */
		footsteps(seconds) {
			if (!this.ctx) return;
			for (const k of [.15, .65]) {
				const at = this.now + seconds * k;
				this.burst(at, .09, "fx", .35, "bandpass", 500 + Math.random() * 200, 1.2);
				this.tone(90, at, .08, "fx", .25, "sine", 50);
			}
		}
		diceRoll() {
			if (!this.ctx) return;
			for (let i = 0; i < 7; i++) this.burst(this.now + i * .08 + Math.random() * .03, .04, "fx", .3, "highpass", 2500, 1);
			this.burst(this.now + .75, .06, "fx", .5, "bandpass", 900, 2);
			this.burst(this.now + 1.05, .05, "fx", .3, "bandpass", 900, 2);
		}
		coins(gain) {
			if (!this.ctx) return;
			(gain ? [
				1318,
				1568,
				2093
			] : [
				1568,
				1175,
				880
			]).forEach((f, i) => this.tone(f, this.now + i * .07, .25, "fx", .12, "triangle"));
		}
		buy() {
			if (!this.ctx) return;
			[
				523,
				659,
				784,
				1047
			].forEach((f, i) => this.tone(f, this.now + i * .08, .35, "fx", .14, "triangle"));
			this.coins(false);
		}
		cardOpen() {
			if (!this.ctx) return;
			this.burst(this.now, .25, "fx", .25, "bandpass", 3e3, .7);
			this.tone(660, this.now + .1, .5, "fx", .12, "sine", 990);
			this.tone(990, this.now + .25, .6, "fx", .1, "sine");
		}
		sad() {
			if (!this.ctx) return;
			[
				392,
				370,
				349,
				330
			].forEach((f, i) => this.tone(f, this.now + i * .16, .3, "fx", .12, "square"));
		}
		click() {
			if (this.ctx) this.tone(1200, this.now, .05, "fx", .08, "square");
		}
		loop(filter, freq, q = .7) {
			const ctx = this.ctx;
			const s = ctx.createBufferSource();
			s.buffer = this.noise;
			s.loop = true;
			const f = ctx.createBiquadFilter();
			f.type = filter;
			f.frequency.value = freq;
			f.Q.value = q;
			const g = ctx.createGain();
			g.gain.value = 0;
			s.connect(f).connect(g).connect(this.gains.street);
			s.start(0, Math.random());
			return {
				g,
				f
			};
		}
		/** A calm city: a distant traffic hum that swells and fades, soft passing cars, no horns. */
		street() {
			const ctx = this.ctx;
			const hum = this.loop("lowpass", 180);
			hum.g.gain.value = .07;
			const lfo = ctx.createOscillator();
			const depth = ctx.createGain();
			lfo.frequency.value = .07;
			depth.gain.value = .025;
			lfo.connect(depth).connect(hum.g.gain);
			lfo.start();
			this.rainGain = this.loop("highpass", 1400).g;
			const wind = this.loop("bandpass", 380, .4);
			this.windGain = wind.g;
			const windLfo = ctx.createOscillator();
			const windDepth = ctx.createGain();
			windLfo.frequency.value = .13;
			windDepth.gain.value = 160;
			windLfo.connect(windDepth).connect(wind.f.frequency);
			windLfo.start();
			this.setAmbience(this.weather, this.night);
			this.timers.push(window.setInterval(() => {
				if (!this.ctx) return;
				if (Math.random() < .45) this.passingCar();
				if (this.weather === "summer" && !this.night && Math.random() < .35) this.bird();
			}, 2600));
		}
		passingCar() {
			const ctx = this.ctx;
			const at = this.now, dur = 3 + Math.random() * 1.5;
			const src = ctx.createBufferSource();
			src.buffer = this.noise;
			src.loop = true;
			const lp = ctx.createBiquadFilter();
			lp.type = "lowpass";
			lp.frequency.setValueAtTime(250, at);
			lp.frequency.linearRampToValueAtTime(700, at + dur / 2);
			lp.frequency.linearRampToValueAtTime(220, at + dur);
			const vg = ctx.createGain();
			vg.gain.setValueAtTime(1e-4, at);
			vg.gain.exponentialRampToValueAtTime(.09 + Math.random() * .05, at + dur / 2);
			vg.gain.exponentialRampToValueAtTime(1e-4, at + dur);
			const pan = ctx.createStereoPanner();
			const dir = Math.random() < .5 ? -1 : 1;
			pan.pan.setValueAtTime(-.8 * dir, at);
			pan.pan.linearRampToValueAtTime(.8 * dir, at + dur);
			src.connect(lp).connect(vg).connect(pan).connect(this.gains.street);
			src.start(at, Math.random());
			src.stop(at + dur + .1);
		}
		bird() {
			const at = this.now;
			const base = 2600 + Math.random() * 1400;
			const n = 2 + Math.floor(Math.random() * 3);
			for (let i = 0; i < n; i++) this.tone(base, at + i * .14, .09, "street", .018, "sine", base * 1.25);
		}
		/** A light looping tune in the chosen style. */
		music() {
			clearInterval(this.musicTimer);
			const tune = TUNES[this.tune];
			const { beat, scale, chords } = tune;
			let bar = 0;
			const playBar = () => {
				if (!this.ctx) return;
				const t0 = this.now + .05;
				chords[bar % 4].forEach((f) => this.tone(f, t0, beat * 8, "music", .03, "triangle"));
				for (let i = 0; i < 8; i++) {
					if (tune.drum) {
						if (i % 2 === 0) this.burst(t0 + i * beat, .05, "music", .08, "bandpass", 180, 3);
						else this.burst(t0 + i * beat, .03, "music", .05, "highpass", 3e3, 1);
					}
					if (Math.random() > tune.notes) continue;
					const n = scale[Math.floor(Math.random() * scale.length)];
					this.tone(n, t0 + i * beat, beat * 1.6, "music", tune.wave === "square" ? .025 : .05, tune.wave);
				}
				bar++;
			};
			playBar();
			this.musicTimer = window.setInterval(playBar, beat * 8 * 1e3);
		}
	};
	// src/app/GameDirector.ts
	var WEATHERS = [
		"summer",
		"cloudy",
		"rain",
		"snow"
	];
	/**
	* Bridges rules (TurnManager) and presentation (SceneManager): asks the rules what happened,
	* then plays it back as camera moves, a dice throw and token hops. React only reads snapshots.
	*/
	var GameDirector = class {
		turn;
		world;
		audio = new AudioManager();
		listeners = /* @__PURE__ */ new Set();
		snap;
		animating = false;
		landedTile = null;
		inspectTile = null;
		net = null;
		log = "";
		queue = [];
		pumping = false;
		ready = Promise.resolve();
		constructor(canvas, setups, lang, seed) {
			if (typeof seed === "number") {
				const rng = mulberry(seed);
				this.turn = new TurnManager(setups, new DiceManager(rng), () => CARDS[Math.floor(rng() * CARDS.length)]);
			} else this.turn = new TurnManager(setups);
			this.world = new SceneManager(canvas, this.turn.players.players, lang);
			this.world.onTilePicked = (i) => {
				this.inspectTile = i;
				this.emit();
			};
			this.emit();
		}
		subscribe = (fn) => {
			this.listeners.add(fn);
			return () => this.listeners.delete(fn);
		};
		getSnapshot = () => this.snap;
		emit() {
			const tm = this.turn;
			this.snap = {
				phase: tm.phase,
				players: tm.players.players.map((p) => ({ ...p })),
				currentId: tm.current.id,
				round: tm.turnNumber,
				animating: this.animating,
				lastRoll: tm.lastRoll?.value ?? null,
				landedTile: this.landedTile,
				inspectTile: this.inspectTile,
				speed: this.world.tw.speed,
				autoCam: this.world.cam.auto,
				night: this.world.night,
				owners: Object.fromEntries(tm.owners),
				canBuy: !this.animating && tm.canBuy(tm.current.id),
				events: [...tm.events],
				muted: { ...this.audio.muted },
				tune: this.audio.tune,
				weather: this.world.weather,
				online: !!this.net,
				mine: this.mine(),
				syncing: this.pumping || this.queue.length > 0
			};
			this.listeners.forEach((l) => l());
		}
		/** Runs one animated sequence; ignores input while one is playing. */
		async sequence(body) {
			if (this.animating) return;
			this.animating = true;
			this.emit();
			try {
				await body();
			} finally {
				this.world.tw.skipping = false;
				this.animating = false;
				this.emit();
			}
		}
		/** Opening shot: whole city, then fly to whoever plays first. */
		/** In an online match, is the player whose turn it is played on this device? */
		mine() {
			return !this.net || this.net.seats.includes(this.turn.currentIndex);
		}
		/** A player's action: r = roll, b = buy, e = end turn. Online, it is added to the shared log. */
		act(a) {
			if (!this.net) {
				if (a === "r") return this.roll();
				if (a === "e") return this.endTurn();
				if (a === "b") return this.buy();
				return;
			}
			const tm = this.turn;
			if (!this.mine() || this.animating || this.pumping || this.queue.length) return;
			if (a === "r" && tm.phase !== "awaitingRoll" || a === "e" && tm.phase !== "landed" || a === "b" && !tm.canBuy(tm.current.id)) return;
			this.log += a;
			this.net.publish(this.log);
			this.enqueue(a);
		}
		/** Another device's log: play whatever it has that this one doesn't yet. */
		remoteLog(l) {
			if (!this.net || typeof l !== "string" || l.length <= this.log.length || !l.startsWith(this.log) || !/^[rbe]*$/.test(l)) return;
			const extra = l.slice(this.log.length);
			this.log = l;
			this.net.publish(l);
			for (const c of extra) this.enqueue(c);
		}
		enqueue(a) {
			this.queue.push(a);
			this.pump();
		}
		async pump() {
			if (this.pumping) return;
			this.pumping = true;
			this.emit();
			try {
				await this.ready;
				while (this.queue.length) {
					while (this.animating) await new Promise((r) => setTimeout(r, 50));
					const a = this.queue.shift();
					const fast = this.queue.length > 0;
					if (a === "r") await this.roll(fast);
					else if (a === "e") await this.endTurn(fast);
					else if (a === "b") this.buy();
				}
			} finally {
				this.pumping = false;
				this.emit();
			}
		}
		begin() {
			return this.ready = this.sequence(async () => {
				this.markActive();
				this.audio.start();
				this.setWeather(WEATHERS[Math.floor(Math.random() * WEATHERS.length)]);
				await this.world.loadCharacters(this.turn.players.players);
				await this.world.tw.wait(.6);
				await this.focusCurrent();
			});
		}
		markActive() {
			for (const [id, tok] of this.world.tokens) tok.setActive(id === this.turn.current.id);
		}
		focusCurrent() {
			const p = this.turn.current;
			const tok = this.world.tokens.get(p.id);
			return this.world.cam.flyTo(this.world.cam.focusPose(tok.node.position, outwardAt(p.position)), 1.3);
		}
		roll(fast = false) {
			if (this.turn.phase !== "awaitingRoll") return;
			return this.sequence(async () => {
				if (fast) this.world.tw.skipping = true;
				const { tw, cam, dice, board } = this.world;
				const p = this.turn.current;
				const res = this.turn.roll(p.id);
				const tok = this.world.tokens.get(p.id);
				this.inspectTile = null;
				const f = tileFrame(res.from);
				const along = f.corner ? tileFrame((res.from + 1) % 36).along : f.along;
				const landAt = f.walk.add(along.scale(1.6)).add(f.out.scale(.2));
				this.audio.diceRoll();
				await dice.throw(tw, res.value, landAt.add(f.out.scale(5)).add(along.scale(-2)), landAt);
				this.emit();
				await tw.wait(.45);
				cam.follow(tok.node, outwardAt(res.from));
				for (const [i, idx] of res.path.entries()) {
					cam.setFollowDirection(outwardAt(idx));
					if (i === 0) dice.hide(tw);
					this.steps(tok);
					await tok.hop(tw, idx);
				}
				tok.play("idle");
				cam.stopFollow();
				this.turn.arrive(p.id);
				this.react();
				await this.playCardMoves(p.id);
				this.landedTile = p.position;
				board.highlightTile(p.position);
				await cam.flyTo(cam.focusPose(tileFrame(p.position).walk, outwardAt(p.position), true), .9);
			});
		}
		steps(tok) {
			if (!this.world.tw.skipping) this.audio.footsteps((tok.animated ? .5 : .32) / this.world.tw.speed);
		}
		/** Sounds for what just happened; the character gets angry when the tile costs them money. */
		react() {
			const ev = this.turn.events;
			const lost = ev.some((e) => e.type === "tax" && e.amount > 0 || e.type === "rent" || e.type === "card" && (e.amount ?? 0) < 0);
			if (ev.some((e) => e.type === "card")) this.audio.cardOpen();
			if (lost) {
				this.audio.coins(false);
				this.world.tokens.get(this.turn.current.id).play("angry", false);
			} else if (ev.some((e) => e.type === "salary" || e.type === "card" && (e.amount ?? 0) > 0)) this.audio.coins(true);
		}
		/** Show a drawn card, then play the moves it caused; a card that moves the player lands again. */
		async playCardMoves(playerId) {
			const { tw, cam } = this.world;
			if (this.turn.events.some((e) => e.type === "card")) {
				this.emit();
				await tw.wait(2.2);
			}
			while (this.turn.moves.length) {
				const m = this.turn.moves.shift();
				const tok = this.world.tokens.get(m.playerId);
				if (m.teleport) {
					await cam.flyTo(cam.focusPose(tileFrame(m.path[0]).walk, outwardAt(m.path[0])), .9);
					await tok.hop(tw, m.path[0], .8);
					await tw.wait(.4);
				} else {
					cam.follow(tok.node, outwardAt(m.path[0]));
					for (const idx of m.path) {
						cam.setFollowDirection(outwardAt(idx));
						this.steps(tok);
						await tok.hop(tw, idx);
					}
					tok.play("idle");
					cam.stopFollow();
				}
				if (m.playerId === playerId && this.turn.phase === "moving") {
					this.turn.arrive(playerId);
					this.react();
					this.emit();
				}
			}
		}
		endTurn(fast = false) {
			if (this.turn.phase !== "landed") return;
			return this.sequence(async () => {
				if (fast) this.world.tw.skipping = true;
				const { tw, cam, board } = this.world;
				const round = this.turn.turnNumber;
				this.turn.endTurn(this.turn.current.id);
				if (this.turn.turnNumber !== round && Math.random() < .5) this.setWeather(WEATHERS.filter((w) => w !== this.world.weather)[Math.floor(Math.random() * 3)]);
				this.landedTile = null;
				board.highlightTile(null);
				this.markActive();
				if (this.turn.events.some((e) => e.type === "skipped")) this.audio.sad();
				this.emit();
				await cam.overview(1.5);
				await tw.wait(.5);
				await this.focusCurrent();
			});
		}
		buy() {
			const p = this.turn.current;
			if (this.animating || !this.turn.canBuy(p.id)) return;
			this.turn.buy(p.id);
			this.audio.buy();
			this.world.board.setOwner(p.position, p.color);
			this.emit();
		}
		skip() {
			if (this.animating) this.world.tw.skipAll();
		}
		closeInspect() {
			this.inspectTile = null;
			this.emit();
		}
		setSpeed(s) {
			this.world.tw.speed = s;
			this.emit();
		}
		setAutoCam(on) {
			this.world.cam.auto = on;
			if (!on) this.world.cam.stopFollow();
			this.emit();
		}
		showOverview() {
			if (this.animating) return;
			this.sequence(() => this.world.cam.overview(1.2));
		}
		setNight(on) {
			this.world.setNight(on);
			this.audio.setAmbience(this.world.weather, on);
			this.emit();
		}
		setWeather(w) {
			this.world.setWeather(w);
			this.audio.setAmbience(w, this.world.night);
			this.emit();
		}
		/** The weather button: step to the next kind of weather. */
		nextWeather() {
			this.setWeather(WEATHERS[(WEATHERS.indexOf(this.world.weather) + 1) % WEATHERS.length]);
		}
		setTune(tn) {
			this.audio.setTune(tn);
			this.emit();
		}
		setLang(lang) {
			this.world.setLang(lang);
		}
		setMuted(ch, on) {
			this.audio.setMuted(ch, on);
			this.emit();
		}
		dispose() {
			this.audio.stop();
			this.listeners.clear();
			this.world.dispose();
		}
	};
	/** Direction the camera should sit in for a tile: outside the board, diagonal at corners. */
	function outwardAt(index) {
		const f = tileFrame(index);
		return f.corner ? f.out.subtract(f.along).normalize() : f.out;
	}
	// src/ui/TileCard.tsx
	var KIND_COLOR = {
		start: "#2e7d32",
		chance: "#8e44ad",
		tax: "#7f8c8d",
		jail: "#e67e22",
		hospital: "#e53935",
		parking: "#2c7be5",
		event: "#16a085",
		shortcut: "#c0392b"
	};
	function TileCard({ lang, index, snap, actionLabel, onAction, onBuy, onClose }) {
		const tile = TILES[index];
		const p = tile.property;
		const group = p ? groupById(p.groupId) : null;
		const color = group?.color ?? KIND_COLOR[tile.kind];
		const byId = (id) => snap.players.find((x) => x.id === id);
		const owner = snap.owners[index] ? byId(snap.owners[index]) : null;
		const me = byId(snap.currentId);
		const landedHere = !onClose && snap.landedTile === index;
		const card = /* @__PURE__ */ react.default.createElement("div", {
			className: "tile-card modal",
			role: "dialog",
			"aria-label": tile.name[lang],
			onClick: (e) => e.stopPropagation()
		}, /* @__PURE__ */ react.default.createElement("header", { style: { background: color } }, onClose && /* @__PURE__ */ react.default.createElement("button", {
			className: "x",
			"aria-label": t(lang, "close"),
			onClick: onClose
		}, "✕"), /* @__PURE__ */ react.default.createElement("small", null, group ? `${t(lang, "group")}: ${group.name[lang]}` : `#${index}`), /* @__PURE__ */ react.default.createElement("h3", null, tile.name[lang])), p ? /* @__PURE__ */ react.default.createElement("div", { className: "body" }, /* @__PURE__ */ react.default.createElement("div", { className: "row" }, /* @__PURE__ */ react.default.createElement("span", null, t(lang, "price")), /* @__PURE__ */ react.default.createElement("b", null, fmtMoney(lang, p.price))), /* @__PURE__ */ react.default.createElement("div", { className: "row" }, /* @__PURE__ */ react.default.createElement("span", null, t(lang, "owner")), /* @__PURE__ */ react.default.createElement("b", { style: owner ? { color: owner.color } : void 0 }, owner ? owner.name : t(lang, "bank"))), landedHere && !owner && !snap.canBuy && /* @__PURE__ */ react.default.createElement("p", { className: "notice" }, t(lang, "noCash")), /* @__PURE__ */ react.default.createElement("h4", null, t(lang, "rent")), p.rent.map((r, lvl) => /* @__PURE__ */ react.default.createElement("div", {
			className: "row",
			key: lvl
		}, /* @__PURE__ */ react.default.createElement("span", null, lvl === 0 ? t(lang, "rentBase") : t(lang, "rentLevel", { n: lvl })), /* @__PURE__ */ react.default.createElement("b", null, fmtMoney(lang, r)))), /* @__PURE__ */ react.default.createElement("div", { className: "row" }, /* @__PURE__ */ react.default.createElement("span", null, t(lang, "upgradeCost")), /* @__PURE__ */ react.default.createElement("b", null, fmtMoney(lang, p.upgradeCost))), /* @__PURE__ */ react.default.createElement("p", { className: "hint" }, t(lang, "groupBonus"))) : /* @__PURE__ */ react.default.createElement("div", { className: "body" }, /* @__PURE__ */ react.default.createElement("p", null, t(lang, `desc.${tile.kind}`, {
			amount: tile.amount ?? 0,
			cur: lang === "ar" ? "د.أ" : "JOD"
		}))), landedHere && snap.events.length > 0 && /* @__PURE__ */ react.default.createElement("div", { className: "notices" }, snap.events.map((e, i) => /* @__PURE__ */ react.default.createElement(EventLine, {
			key: i,
			e,
			lang,
			snap
		}))), tile.kind === "event" && /* @__PURE__ */ react.default.createElement("p", { className: "hint" }, t(lang, "phase2")), landedHere && tile.kind === "shortcut" && /* @__PURE__ */ react.default.createElement("p", { className: "notice good inset" }, t(lang, "shortcutNext")), landedHere && snap.canBuy && onBuy && /* @__PURE__ */ react.default.createElement("button", {
			className: "primary buy",
			onClick: onBuy
		}, t(lang, "buyFor", { price: fmtMoney(lang, p.price) }), /* @__PURE__ */ react.default.createElement("small", null, t(lang, "balanceAfter", { cash: fmtMoney(lang, me.cash - p.price) }))), actionLabel && /* @__PURE__ */ react.default.createElement("button", {
			className: landedHere && snap.canBuy && onBuy ? "ghost action" : "primary",
			onClick: onAction
		}, actionLabel));
		return /* @__PURE__ */ react.default.createElement("div", {
			className: `overlay ${onClose ? "" : "soft"}`,
			onClick: onClose
		}, card);
	}
	/** One line per thing that happened this turn: salary, tax, rent, card, sitting out. */
	function EventLine({ e, lang, snap }) {
		const name = (id) => snap.players.find((x) => x.id === id).name;
		const money = (n) => fmtMoney(lang, n);
		switch (e.type) {
			case "salary": return /* @__PURE__ */ react.default.createElement("p", { className: "notice good" }, t(lang, "salary", { amount: money(e.amount) }));
			case "tax": return /* @__PURE__ */ react.default.createElement("p", { className: "notice" }, e.exempt ? t(lang, "taxExempted") : t(lang, "taxPaid", { amount: money(e.amount) }));
			case "rent": return /* @__PURE__ */ react.default.createElement("p", { className: "notice" }, t(lang, "rentPaid", {
				amount: money(e.amount),
				name: name(e.to)
			}));
			case "card": return /* @__PURE__ */ react.default.createElement("div", { className: "chance-card" }, /* @__PURE__ */ react.default.createElement("small", null, t(lang, "chanceCard")), /* @__PURE__ */ react.default.createElement("b", null, e.card.title[lang]), /* @__PURE__ */ react.default.createElement("span", null, e.card.text[lang], e.target ? ` (${name(e.target)})` : ""));
			case "bumped": return /* @__PURE__ */ react.default.createElement("p", { className: "notice" }, t(lang, "bumped", { name: name(e.playerId) }));
			case "skipped": return /* @__PURE__ */ react.default.createElement("p", { className: "notice" }, t(lang, e.jailed ? "skippedJail" : "skippedFrozen", { name: name(e.playerId) }));
		}
	}
	// src/ui/Icon.tsx
	/** Line icons for the toolbar, drawn on a 24x24 grid in the current text color. */
	var PATHS = {
		map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15",
		camera: "M3 7h12v10H3zM15 10l6-3v10l-6-3",
		fast: "M3 6l8 6-8 6zM12 6l8 6-8 6z",
		sun: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
		moon: "M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
		cloud: "M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z",
		rain: "M7 15h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 8a3.5 3.5 0 0 0 1 7zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
		snow: "M7 15h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 8a3.5 3.5 0 0 0 1 7zM8 19h.01M12 21h.01M16 19h.01M10 18h.01M14 18h.01",
		globe: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18",
		sound: "M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
		muted: "M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6",
		menu: "M4 6h16M4 12h16M4 18h16"
	};
	function Icon({ name }) {
		return /* @__PURE__ */ react.default.createElement("svg", {
			className: "icon",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}, /* @__PURE__ */ react.default.createElement("path", { d: PATHS[name] }));
	}
	// src/app/online.ts
	var ROOM_PREFIX = "jopoly-";
	var SHARE_URL = location.origin + location.pathname;
	/** A room code carried in the page's address (?room=abcd or #room=abcd), from a shared link. */
	var linkRoom = (() => {
		try {
			const m = /[?#&]room=([a-z0-9]{1,12})/i.exec(location.search + "&" + location.hash);
			return m ? m[1].toLowerCase() : "";
		} catch {
			return "";
		}
	})();
	var randId = (n = 8) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
	/** This browser's id, so a player keeps their seat after a reload. */
	var myCid = (() => {
		try {
			let c = localStorage.getItem("jopoly.cid");
			if (!c || !/^[a-z0-9]{4,16}$/.test(c)) localStorage.setItem("jopoly.cid", c = randId());
			return c;
		} catch {
			return randId();
		}
	})();
	var roomPromise = null;
	/** Online rooms over Supabase Realtime presence, set up in config.js. Null where it isn't set up. */
	function getRoomApi() {
		return roomPromise ??= (async () => {
			const cfg = window.JOPOLY_CONFIG || {};
			if (!cfg.supabaseUrl || !cfg.supabaseKey || !window.supabase?.createClient) return null;
			try {
				return makeSupabaseRoomApi(cfg);
			} catch {
				return null;
			}
		})();
	}
	function makeSupabaseRoomApi(cfg) {
		const client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, { auth: { persistSession: false } });
		const myPeer = randId(12);
		return { join: (name) => new Promise((resolve, reject) => {
			const ch = client.channel(name, { config: { presence: { key: myPeer } } });
			const state = {};
			const listeners = new Set();
			let peers = [], subscribed = false, timer = null, done = false;
			const build = () => {
				const out = [];
				const ps = subscribed ? ch.presenceState() : {};
				for (const [k, metas] of Object.entries(ps)) {
					if (k === myPeer) continue;
					const { presence_ref, ...pres } = metas[metas.length - 1] || {};
					out.push({ peer: k, isMe: false, sameTab: false, presence: pres });
				}
				out.push({ peer: myPeer, isMe: true, sameTab: true, presence: { ...state } });
				peers = out;
				for (const f of listeners) f({ peers });
			};
			const push = () => {
				if (timer) return;
				timer = setTimeout(() => {
					timer = null;
					if (subscribed) ch.track({ ...state }).catch(() => {});
				}, 150);
			};
			ch.on("presence", { event: "sync" }, build);
			const api = {
				name,
				presence(patch) {
					for (const [k, v] of Object.entries(patch || {})) if (v === null || v === void 0) delete state[k]; else state[k] = v;
					build();
					push();
					return Promise.resolve();
				},
				peers: () => peers,
				onPeers(fn) {
					listeners.add(fn);
					setTimeout(() => listeners.has(fn) && fn({ peers }), 0);
					return () => listeners.delete(fn);
				},
				leave() {
					listeners.clear();
					subscribed = false;
					return client.removeChannel(ch).then(() => {}, () => {});
				}
			};
			ch.subscribe((st) => {
				if (st === "SUBSCRIBED") {
					subscribed = true;
					ch.track({ ...state }).catch(() => {});
					if (!done) {
						done = true;
						build();
						resolve(api);
					}
				} else if ((st === "CHANNEL_ERROR" || st === "TIMED_OUT") && !done) {
					done = true;
					client.removeChannel(ch);
					reject(new Error(st));
				}
			});
		}) };
	}
	var CHAR_IDS = CHARACTERS.map((c) => c.id);
	var HEX = /^#[0-9a-f]{6}$/i;
	var CID = /^[a-z0-9]{4,16}$/;
	/** What another device says about its player: untrusted, so keep only what fits. */
	function cleanMe(m, n = 1) {
		if (!m || typeof m !== "object") return null;
		return {
			name: (typeof m.name === "string" ? m.name.trim().slice(0, 16) : "") || `#${n}`,
			color: typeof m.color === "string" && HEX.test(m.color) ? m.color.toLowerCase() : PLAYER_COLORS[0],
			character: CHAR_IDS.includes(m.character) ? m.character : "classic"
		};
	}
	function cleanGame(g) {
		if (!g || typeof g !== "object" || typeof g.id !== "string" || !CID.test(g.id)) return null;
		if (typeof g.seed !== "number" || !Number.isFinite(g.seed) || !Array.isArray(g.players)) return null;
		if (g.players.length < 1 || g.players.length > 8) return null;
		const players = [];
		for (const [i, p] of g.players.entries()) {
			const m = cleanMe(p, i + 1);
			if (!m || typeof p.cid !== "string" || !CID.test(p.cid)) return null;
			players.push({
				...m,
				cid: p.cid
			});
		}
		if (new Set(players.map((p) => p.color)).size !== players.length) return null;
		return {
			id: g.id,
			seed: g.seed >>> 0,
			players
		};
	}
	/** Host side: one seat per browser in the room, with no two colors or characters alike. */
	function buildGame(peers) {
		const players = [];
		const seen = new Set();
		const meFirst = (p) => p.isMe && p.sameTab ? 0 : 1;
		const ordered = [...peers].sort((a, b) => meFirst(a) - meFirst(b) || (a.peer < b.peer ? -1 : 1));
		for (const p of ordered) {
			const pr = p.presence ?? {};
			if (typeof pr.cid !== "string" || !CID.test(pr.cid) || seen.has(pr.cid)) continue;
			const m = cleanMe(pr.me, players.length + 1);
			if (!m) continue;
			seen.add(pr.cid);
			players.push({
				...m,
				cid: pr.cid
			});
			if (players.length === 8) break;
		}
		const colors = /* @__PURE__ */ new Set(), chars = [];
		for (const p of players) {
			if (colors.has(p.color)) p.color = PLAYER_COLORS.find((c) => !colors.has(c));
			colors.add(p.color);
			if (p.character !== "classic" && chars.includes(p.character)) p.character = freeCharacter(chars);
			chars.push(p.character);
		}
		return {
			id: randId(),
			seed: crypto.getRandomValues(new Uint32Array(1))[0],
			players
		};
	}
	// src/ui/OnlineLobby.tsx
	function OnlineLobby({ lang, me, onStart }) {
		const [api, setApi] = (0, react.useState)(void 0);
		const [code, setCode] = (0, react.useState)("");
		const [room, setRoom] = (0, react.useState)(null);
		const [peers, setPeers] = (0, react.useState)([]);
		const [host, setHost] = (0, react.useState)(false);
		const [busy, setBusy] = (0, react.useState)(false);
		const [err, setErr] = (0, react.useState)("");
		const started = (0, react.useRef)(false);
		const [shareNote, setShareNote] = (0, react.useState)("");
		const autoJoined = (0, react.useRef)(false);
		(0, react.useEffect)(() => {
			if (api && linkRoom && !autoJoined.current) {
				autoJoined.current = true;
				setCode(linkRoom);
				enter(linkRoom, false);
			}
		}, [api]);
		const share = async () => {
			const url = `${SHARE_URL}?room=${code}`;
			const text = t(lang, "invite", { code: code.toUpperCase() });
			try {
				if (navigator.share) {
					await navigator.share({
						title: "Jo Poly",
						text,
						url
					});
					return;
				}
			} catch (e) {
				if (e?.name === "AbortError") return;
			}
			try {
				await navigator.clipboard.writeText(`${text}\n${url}`);
				setShareNote("copied");
			} catch {
				setShareNote("manual");
			}
		};
		(0, react.useEffect)(() => {
			let live = true;
			getRoomApi().then((a) => live && setApi(a));
			return () => {
				live = false;
			};
		}, []);
		(0, react.useEffect)(() => {
			if (room) room.presence({
				cid: myCid,
				me: cleanMe(me),
				host
			}).catch(() => {});
		}, [
			room,
			me.name,
			me.color,
			me.character,
			host
		]);
		(0, react.useEffect)(() => {
			if (!room) return;
			return room.onPeers((ch) => {
				setPeers(ch.peers);
				if (started.current) return;
				for (const p of ch.peers) {
					const g = cleanGame(p.presence?.game);
					if (g) {
						started.current = true;
						onStart(g, room);
						return;
					}
				}
			});
		}, [room]);
		const enter = async (name, asHost) => {
			name = name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12);
			if (!name || !api) return;
			setBusy(true);
			setErr("");
			try {
				const r = await api.join(ROOM_PREFIX + name);
				setCode(name);
				setHost(asHost);
				setRoom(r);
			} catch {
				setErr(t(lang, "joinFail"));
			} finally {
				setBusy(false);
			}
		};
		const leave = () => {
			room?.leave().catch(() => {});
			setRoom(null);
			setPeers([]);
			setHost(false);
		};
		const startMatch = () => {
			const g = buildGame(peers);
			if (g.players.length < 2) return;
			started.current = true;
			room.presence({
				cid: myCid,
				game: g,
				log: ""
			}).catch(() => {});
			onStart(g, room);
		};
		const h = react.default.createElement;
		if (api === void 0) return h("p", { className: "note" }, t(lang, "connecting"));
		if (api === null) return h("p", { className: "notice" }, t(lang, "noOnline"));
		if (!room) return h("div", { className: "lobby" }, h("div", { className: "lobby-row" }, h("button", {
			className: "primary",
			disabled: busy,
			onClick: () => enter(randId(4), true)
		}, t(lang, "newRoom")), h("input", {
			value: code,
			maxLength: 12,
			placeholder: t(lang, "roomCode"),
			"aria-label": t(lang, "roomCode"),
			dir: "ltr",
			onChange: (e) => setCode(e.target.value),
			onKeyDown: (e) => e.key === "Enter" && enter(code, false)
		}), h("button", {
			className: "ghost",
			disabled: busy || !code.trim(),
			onClick: () => enter(code, false)
		}, t(lang, "join"))), err && h("p", { className: "notice" }, err));
		const inRoom = peers.filter((p) => p.presence?.me && typeof p.presence.cid === "string");
		const count = new Set(inRoom.map((p) => p.presence.cid)).size;
		return h("div", { className: "lobby" }, h("div", { className: "room-code" }, h("small", null, t(lang, "roomCode")), h("b", { dir: "ltr" }, code.toUpperCase()), h("span", { className: "note" }, t(lang, "roomHint")), h("button", {
			className: "primary share",
			onClick: share
		}, "🔗 ", t(lang, "shareLink")), shareNote === "copied" && h("small", { className: "ok" }, t(lang, "copied")), shareNote === "manual" && h("label", { className: "manual" }, h("small", null, t(lang, "copyHere")), h("input", {
			readOnly: true,
			dir: "ltr",
			value: `${SHARE_URL}?room=${code}`,
			onFocus: (e) => e.target.select()
		}))), h("ul", { className: "setup" }, inRoom.map((p) => {
			const m = cleanMe(p.presence.me);
			return h("li", { key: p.peer }, h("span", {
				className: "dot",
				style: { background: m.color }
			}), m.character !== "classic" && h("img", {
				className: "mini",
				src: `./characters/${m.character}.png`,
				alt: ""
			}), h("b", null, m.name), p.isMe && p.sameTab && h("small", null, "(", t(lang, "you2"), ")"), p.presence.host === true && h("small", { className: "tag" }, t(lang, "host")));
		})), host ? h(react.default.Fragment, null, h("button", {
			className: "primary big",
			disabled: count < 2,
			onClick: startMatch
		}, t(lang, "startMatch")), count < 2 && h("p", { className: "note" }, t(lang, "needTwo"))) : h("p", { className: "note" }, t(lang, "waitHost")), h("button", {
			className: "ghost small",
			onClick: leave
		}, t(lang, "leaveRoom")));
	}
	// src/ui/GameView.tsx
	var WEATHER_ICON = {
		summer: "sun",
		cloudy: "cloud",
		rain: "rain",
		snow: "snow"
	};
	/** A toolbar button: a large icon over a short label. */
	function Tool({ icon, label, onClick, disabled, pressed, expanded, title }) {
		return /* @__PURE__ */ react.default.createElement("button", {
			className: `tool ${pressed ? "on" : ""}`,
			onClick,
			disabled,
			title,
			"aria-pressed": pressed,
			"aria-expanded": expanded
		}, /* @__PURE__ */ react.default.createElement(Icon, { name: icon }), /* @__PURE__ */ react.default.createElement("span", null, label));
	}
	function GameView({ lang, setLang, setups, net, onExit }) {
		const canvas = (0, react.useRef)(null);
		const [director, setDirector] = (0, react.useState)(null);
		(0, react.useEffect)(() => {
			const d = new GameDirector(canvas.current, setups, lang, net ? net.game.seed : void 0);
			if (net) d.net = {
				seats: net.game.players.map((p, i) => p.cid === myCid ? i : -1).filter((i) => i >= 0),
				publish: (log) => net.room.presence({
					cid: myCid,
					game: net.game,
					log
				}).catch(() => {})
			};
			setDirector(d);
			window.jopoly = d;
			d.begin();
			let off = null;
			if (net) {
				d.net.publish("");
				off = net.room.onPeers((ch) => {
					for (const p of ch.peers) if (p.presence?.game?.id === net.game.id) d.remoteLog(p.presence.log);
				});
			}
			return () => {
				off?.();
				d.dispose();
			};
		}, [setups]);
		(0, react.useEffect)(() => director?.setLang(lang), [director, lang]);
		return /* @__PURE__ */ react.default.createElement("div", { className: "game" }, /* @__PURE__ */ react.default.createElement("canvas", {
			ref: canvas,
			className: "world"
		}), director && /* @__PURE__ */ react.default.createElement(Hud, {
			d: director,
			lang,
			setLang,
			onExit
		}));
	}
	function Hud({ d, lang, setLang, onExit }) {
		const s = (0, react.useSyncExternalStore)(d.subscribe, d.getSnapshot);
		const current = s.players.find((p) => p.id === s.currentId);
		const [openTile, setOpenTile] = (0, react.useState)(null);
		const [confirmExit, setConfirmExit] = (0, react.useState)(false);
		const [soundOpen, setSoundOpen] = (0, react.useState)(false);
		const noticeKey = `${s.round}-${s.currentId}`;
		const [seenNotice, setSeenNotice] = (0, react.useState)("");
		const noticeOpen = !s.animating && s.phase === "awaitingRoll" && s.events.length > 0 && seenNotice !== noticeKey;
		const mine = Object.entries(s.owners).filter(([, id]) => id === s.currentId).map(([i]) => Number(i)).sort((a, b) => a - b);
		(0, react.useEffect)(() => {
			const onKey = (e) => {
				if (e.target.tagName === "INPUT") return;
				if (e.code === "Space") {
					e.preventDefault();
					if (s.animating || noticeOpen || !s.mine) return;
					if (s.phase === "awaitingRoll") d.act("r");
					else if (s.phase === "landed") d.act("e");
				} else if (e.code === "KeyS") d.skip();
			};
			window.addEventListener("keydown", onKey);
			return () => window.removeEventListener("keydown", onKey);
		}, [
			d,
			s.animating,
			s.phase,
			s.mine,
			noticeOpen
		]);
		return /* @__PURE__ */ react.default.createElement(react.default.Fragment, null, /* @__PURE__ */ react.default.createElement("div", { className: "side" }, /* @__PURE__ */ react.default.createElement("aside", { className: "panel players" }, /* @__PURE__ */ react.default.createElement("div", { className: "round" }, t(lang, "turn", { n: s.round })), s.players.map((p) => /* @__PURE__ */ react.default.createElement("div", {
			key: p.id,
			className: `player ${p.id === s.currentId ? "active" : ""}`
		}, p.character === "classic" ? /* @__PURE__ */ react.default.createElement("span", {
			className: "dot",
			style: { background: p.color }
		}) : /* @__PURE__ */ react.default.createElement("img", {
			className: "avatar",
			src: `./characters/${p.character}.png`,
			alt: "",
			style: { borderColor: p.color }
		}), /* @__PURE__ */ react.default.createElement("div", { className: "pinfo" }, /* @__PURE__ */ react.default.createElement("b", null, p.name, s.online && d.net.seats.includes(s.players.indexOf(p)) ? ` (${t(lang, "you2")})` : ""), /* @__PURE__ */ react.default.createElement("small", null, TILES[p.position].name[lang])), /* @__PURE__ */ react.default.createElement("span", { className: "cash" }, fmtMoney(lang, p.cash))))), /* @__PURE__ */ react.default.createElement("aside", {
			className: "panel deeds",
			"aria-label": t(lang, "myLands", { name: current.name })
		}, /* @__PURE__ */ react.default.createElement("div", { className: "round" }, t(lang, "myLands", { name: current.name })), mine.length === 0 && /* @__PURE__ */ react.default.createElement("small", { className: "empty" }, t(lang, "noLands")), mine.map((i) => {
			const tile = TILES[i];
			return /* @__PURE__ */ react.default.createElement("button", {
				key: i,
				className: "deed",
				style: { ["--gc"]: groupById(tile.property.groupId).color },
				onClick: () => setOpenTile(i)
			}, /* @__PURE__ */ react.default.createElement("b", null, tile.name[lang]), /* @__PURE__ */ react.default.createElement("small", null, t(lang, "rent"), ": ", fmtMoney(lang, tile.property.rent[0])));
		}))), /* @__PURE__ */ react.default.createElement("div", { className: "toolbar" }, /* @__PURE__ */ react.default.createElement(Tool, {
			icon: "map",
			label: t(lang, "overview"),
			onClick: () => d.showOverview(),
			disabled: s.animating
		}), /* @__PURE__ */ react.default.createElement(Tool, {
			icon: "camera",
			label: t(lang, "autoCam"),
			pressed: s.autoCam,
			onClick: () => d.setAutoCam(!s.autoCam)
		}), /* @__PURE__ */ react.default.createElement(Tool, {
			icon: "fast",
			label: `${t(lang, "speed")} ${s.speed}×`,
			onClick: () => d.setSpeed(s.speed % 3 + 1)
		}), /* @__PURE__ */ react.default.createElement(Tool, {
			icon: s.night ? "sun" : "moon",
			label: s.night ? t(lang, "day") : t(lang, "night"),
			onClick: () => d.setNight(!s.night)
		}), /* @__PURE__ */ react.default.createElement(Tool, {
			icon: WEATHER_ICON[s.weather],
			label: t(lang, `weather.${s.weather}`),
			title: t(lang, "weather"),
			onClick: () => d.nextWeather()
		}), /* @__PURE__ */ react.default.createElement(Tool, {
			icon: "globe",
			label: t(lang, "language"),
			onClick: () => setLang(lang === "ar" ? "en" : "ar")
		}), /* @__PURE__ */ react.default.createElement("div", { className: "pop" }, /* @__PURE__ */ react.default.createElement(Tool, {
			icon: s.muted.music && s.muted.street && s.muted.fx ? "muted" : "sound",
			label: t(lang, "sound"),
			expanded: soundOpen,
			onClick: () => setSoundOpen(!soundOpen)
		}), soundOpen && /* @__PURE__ */ react.default.createElement("div", { className: "panel pop-body" }, [
			"music",
			"street",
			"fx"
		].map((ch) => /* @__PURE__ */ react.default.createElement("label", {
			key: ch,
			className: "toggle"
		}, /* @__PURE__ */ react.default.createElement("input", {
			type: "checkbox",
			checked: !s.muted[ch],
			onChange: (e) => d.setMuted(ch, !e.target.checked)
		}), t(lang, `sound.${ch}`))), /* @__PURE__ */ react.default.createElement("fieldset", { className: "tunes" }, /* @__PURE__ */ react.default.createElement("legend", null, t(lang, "tune")), TUNE_IDS.map((tn) => /* @__PURE__ */ react.default.createElement("label", {
			key: tn,
			className: "toggle"
		}, /* @__PURE__ */ react.default.createElement("input", {
			type: "radio",
			name: "tune",
			checked: s.tune === tn,
			onChange: () => d.setTune(tn)
		}), t(lang, `tune.${tn}`)))))), /* @__PURE__ */ react.default.createElement(Tool, {
			icon: "menu",
			label: t(lang, "menu"),
			onClick: () => setConfirmExit(true)
		})), s.animating && s.events.map((e, i) => e.type === "card" && /* @__PURE__ */ react.default.createElement("div", {
			className: "overlay soft",
			key: i
		}, /* @__PURE__ */ react.default.createElement("div", {
			className: "tile-card modal",
			role: "status"
		}, /* @__PURE__ */ react.default.createElement("header", { style: { background: "#8e44ad" } }, /* @__PURE__ */ react.default.createElement("small", null, t(lang, "chanceCard")), /* @__PURE__ */ react.default.createElement("h3", null, e.card.title[lang])), /* @__PURE__ */ react.default.createElement("div", { className: "body" }, /* @__PURE__ */ react.default.createElement("p", { className: "lead" }, e.card.text[lang], e.target ? ` (${s.players.find((x) => x.id === e.target).name})` : ""))))), noticeOpen && /* @__PURE__ */ react.default.createElement("div", { className: "overlay soft" }, /* @__PURE__ */ react.default.createElement("div", {
			className: "tile-card modal",
			role: "alertdialog",
			"aria-label": t(lang, "notice")
		}, /* @__PURE__ */ react.default.createElement("header", { style: { background: "#e67e22" } }, /* @__PURE__ */ react.default.createElement("h3", null, t(lang, "notice"))), /* @__PURE__ */ react.default.createElement("div", { className: "body" }, s.events.map((e, i) => /* @__PURE__ */ react.default.createElement(EventLine, {
			key: i,
			e,
			lang,
			snap: s
		}))), /* @__PURE__ */ react.default.createElement("button", {
			className: "primary",
			autoFocus: true,
			onClick: () => setSeenNotice(noticeKey)
		}, t(lang, "ok")))), /* @__PURE__ */ react.default.createElement("div", { className: "actions" }, s.lastRoll !== null && /* @__PURE__ */ react.default.createElement("div", {
			className: "last-roll",
			title: t(lang, "lastRoll")
		}, /* @__PURE__ */ react.default.createElement("span", null, s.lastRoll)), s.animating ? /* @__PURE__ */ react.default.createElement("button", {
			className: "primary",
			onClick: () => d.skip()
		}, t(lang, "skip"), " ⏭") : !s.mine ? /* @__PURE__ */ react.default.createElement("div", {
			className: "waiting",
			style: { ["--pc"]: current.color }
		}, t(lang, "waitingFor", { name: current.name })) : s.phase === "awaitingRoll" ? /* @__PURE__ */ react.default.createElement("button", {
			className: "primary big roll",
			style: { ["--pc"]: current.color },
			onClick: () => void d.act("r")
		}, /* @__PURE__ */ react.default.createElement("small", null, t(lang, "turnOf", { name: current.name })), t(lang, "roll")) : null, /* @__PURE__ */ react.default.createElement("div", { className: "keys" }, t(lang, "keys"))), s.phase === "landed" && s.landedTile !== null && !s.animating && /* @__PURE__ */ react.default.createElement(TileCard, {
			lang,
			index: s.landedTile,
			snap: s,
			onBuy: s.mine ? () => d.act("b") : void 0,
			actionLabel: s.mine ? t(lang, "endTurn") : void 0,
			onAction: () => void d.act("e")
		}), s.inspectTile !== null && !(s.phase === "landed" && s.landedTile !== null) && /* @__PURE__ */ react.default.createElement(TileCard, {
			lang,
			index: s.inspectTile,
			snap: s,
			actionLabel: t(lang, "close"),
			onAction: () => d.closeInspect()
		}), openTile !== null && /* @__PURE__ */ react.default.createElement(TileCard, {
			lang,
			index: openTile,
			snap: s,
			onClose: () => setOpenTile(null)
		}), confirmExit && /* @__PURE__ */ react.default.createElement("div", {
			className: "overlay",
			onClick: () => setConfirmExit(false)
		}, /* @__PURE__ */ react.default.createElement("div", {
			className: "confirm",
			role: "alertdialog",
			"aria-label": t(lang, "exitQ"),
			onClick: (e) => e.stopPropagation()
		}, /* @__PURE__ */ react.default.createElement("h3", null, t(lang, "exitQ")), /* @__PURE__ */ react.default.createElement("p", null, t(lang, "exitNote")), /* @__PURE__ */ react.default.createElement("div", { className: "row-btns" }, /* @__PURE__ */ react.default.createElement("button", {
			className: "primary",
			autoFocus: true,
			onClick: () => setConfirmExit(false)
		}, t(lang, "keepPlaying")), /* @__PURE__ */ react.default.createElement("button", {
			className: "ghost",
			onClick: onExit
		}, t(lang, "exitGame"))))));
	}
	// src/ui/App.tsx
	function App() {
		const [lang, setLang] = (0, react.useState)(() => {
			try {
				return localStorage.getItem("jopoly.lang") || "ar";
			} catch {
				return "ar";
			}
		});
		const [setups, setSetups] = (0, react.useState)(null);
		const [net, setNet] = (0, react.useState)(null);
		const [fontsReady, setFontsReady] = (0, react.useState)(false);
		(0, react.useEffect)(() => {
			document.documentElement.lang = lang;
			document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
			try {
				localStorage.setItem("jopoly.lang", lang);
			} catch {}
		}, [lang]);
		(0, react.useEffect)(() => {
			Promise.all([
				"400",
				"700",
				"800",
				"900"
			].map((w) => document.fonts.load(`${w} 32px Cairo`, "جو بولي Jo"))).catch(() => {}).finally(() => setFontsReady(true));
		}, []);
		if (!setups || !fontsReady) return /* @__PURE__ */ react.default.createElement(MainMenu, {
			lang,
			setLang,
			onStart: (s) => {
				setNet(null);
				setSetups(s);
			},
			onStartOnline: (game, room) => {
				setNet({
					game,
					room
				});
				setSetups(game.players.map(({ name, color, character }) => ({
					name,
					color,
					character
				})));
			},
			ready: fontsReady
		});
		return /* @__PURE__ */ react.default.createElement(GameView, {
			lang,
			setLang,
			setups,
			net,
			onExit: () => {
				net?.room.leave().catch(() => {});
				setNet(null);
				setSetups(null);
			}
		});
	}
	// src/main.tsx
	(0, react_dom_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ react.default.createElement(App, null));
})(React, ReactDOM, BABYLON);
