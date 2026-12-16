Each game module is a classic script usable in Node require after dist/core.js and in browser. No imports. Register in display order inside an IIFE. I supply core.js and entire shell. Use exactly this API:

    const {add,btn,esc,copy}=CodeBay;
    add(0,'droid',{
      name:'潜艇程序员', brief:'写指令，绕开礁石', // max 6 and 10 Chinese chars
      skills:['按序执行','...','...','...','...'], // 5 concrete distinct learning outcomes, one per tier, <=12 chars
      make(c){ // c.d 0..4 difficulty, c.n 0..3 handcrafted scenario index, c.seed, c.int(min,max) inclusive, c.pick(array), c.mix(array) returns shuffled copy, c.rand() 0..1, c.extra boolean true for dynamic beyond base.
        return {goal:'让潜艇抵达宝箱',tip:'点箭头排程序，点运行试一试',hint:'具体有用的提示',idea:'通关后的一句小知识',start:{...},...}; // goal <=16 Chinese chars, tip<=22, hint/idea<=34. JSON-safe. optional q.test button label 2–5 chars default 验证
      },
      html(q,b){return btn('up','↑','gear-key','aria-label="向上"')}, // return board inner HTML only, no nested data-act, btn renders <button type="button" data-act="step" data-v="up" class="gear-key" aria-label=...>↑</button>. label is raw HTML, esc(text) available. Use unique string keys. No external libraries. Board is .cb-board, container-type:size, position:relative, overflow:hidden, width 285-442, height 210-550px, white text. html must have single root filling board, dark sea (#07596b) background behind. Global CSS reset box-sizing:border-box, margin:0; button{border:0;padding:0;background:none;color:inherit;font:inherit;touch-action:manipulation}. Scope all styles with own prefix, use cqw cqh and @container. target 40px taps minimum, check narrow phone.
      move(q,b,key){ /* key always string. b already deep copied, may mutate it, return new or changed b, invalid move return null. No extra events. Each move re-renders board. */ return b },
      solve(q){return ['up','...']}, // ordered string keys from q.start, must always work including buttons at each step. Demo/undo/reset/hint/retry/pause/submit by shell.
      judge(q,b){return {ok:true,msg:'具体错误或成功信息',optimal:true}}, // must be pure; non-solved ok:false. msg <=30. optional optimal boolean for achieving best solution (absent if no optimization). optional score string eg '航程 6 / 最短 6' <=16. Any legal solution awarded. Initial state never passes.
      frames(q,b){return [b1,b2,...]}, // optional, on submit show sequence playback via html each ~260ms, then shell calls judge on original b. Use for programs. Keep <=16 frames. No timers in module.
    });
No user input execution. Source files UTF-8. No inline handlers. Each script can use own SVG/HTML, CSS transitions, no remote requests. Use board to actually manipulate game state rather than quizzes, game controls intuitive. Core's copy(v) is JSON clone. Test generation via CodeBay.make(id,d,n,seed,extra=false) (q augmented with id,d,n,seed,extra), spec=CodeBay.games[id]. Core will be ready soon. IMPORTANT include a short tip for what to tap, allow undo by shell. QA test many seeds. Dynamic stages may reuse scenarios but must have meaningful variety. Static base seeds are CodeBay.base(id,d,n), deterministic unsigned int. No imports of server or deployment.
