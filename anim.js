(function () {
  try {
    var rw = document.querySelector(".ringw"), ph = document.getElementById("ph"), pt = document.getElementById("pt");
    if (!rw || !ph || !pt) return;
    var css = `
#tm{inset:auto 0 26px 0!important;display:block!important;font-size:42px!important;text-align:center}
#fg{position:absolute;left:0;right:0;top:34px;height:110px;display:grid;place-items:center;pointer-events:none}
.f line{stroke:#FF6B6B;stroke-width:5;stroke-linecap:round}
.f line.gr{stroke:#FFD9D9;stroke-width:3}
.f .hd{fill:#FF6B6B}
.f .al,.f .ar,.f .ll,.f .lr,.f .lg,.f .bd,.f .pt,.f .pa,.f .la,.f .lb{transform-box:view-box}
.f .al,.f .ar{transform-origin:50px 32px}
.f .ll,.f .lr,.f .lg{transform-origin:50px 58px}
.f .al{transform:rotate(10deg)}.f .ar{transform:rotate(-10deg)}
.f .ll{transform:rotate(6deg)}.f .lr{transform:rotate(-6deg)}
.f .pt{transform-origin:86px 76px}.f .pa{transform-origin:32px 78px}
.f .la,.f .lb{transform-origin:60px 82px}
.a.sq .bd{animation:sqb 1.2s ease-in-out infinite}.a.sq .lg{animation:sql 1.2s ease-in-out infinite}
@keyframes sqb{50%{transform:translateY(15px)}}@keyframes sql{50%{transform:scaleY(.5)}}
.a.jack .al{animation:jal 1s ease-in-out infinite}.a.jack .ar{animation:jar 1s ease-in-out infinite}
.a.jack .ll{animation:jll 1s ease-in-out infinite}.a.jack .lr{animation:jlr 1s ease-in-out infinite}
@keyframes jal{50%{transform:rotate(150deg)}}@keyframes jar{50%{transform:rotate(-150deg)}}
@keyframes jll{50%{transform:rotate(22deg)}}@keyframes jlr{50%{transform:rotate(-22deg)}}
.a.march .ll{animation:ml .8s ease-in-out infinite}.a.march .lr{animation:ml .8s ease-in-out infinite -.4s}
.a.march .al{animation:ma .8s ease-in-out infinite -.4s}.a.march .ar{animation:ma .8s ease-in-out infinite}
@keyframes ml{50%{transform:rotate(-70deg)}}@keyframes ma{50%{transform:rotate(-35deg)}}
.a.push .pt{animation:ppt 1.4s ease-in-out infinite}.a.push .pa{animation:ppa 1.4s ease-in-out infinite}
@keyframes ppt{50%{transform:rotate(-13deg)}}@keyframes ppa{50%{transform:scaleY(.55)}}
.a.plank .pt{animation:pp 1.6s ease-in-out infinite}
@keyframes pp{50%{transform:rotate(-2.5deg)}}
.a.lie .la{animation:lg 1.1s ease-in-out infinite}.a.lie .lb{animation:lg 1.1s ease-in-out infinite -.55s}
@keyframes lg{50%{transform:rotate(-75deg)}}
@media (prefers-reduced-motion:reduce){.f *{animation:none!important}}`;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var fg = document.createElement("div"); fg.id = "fg"; rw.appendChild(fg);

    function typ(n) {
      n = n.toLowerCase();
      if (/push|dip/.test(n)) return "push";
      if (/plank|mountain|shoulder tap|bird|donkey|hydrant/.test(n)) return "plank";
      if (/squat|lunge|burpee/.test(n)) return "sq";
      if (/jack|skater|reach|circle|inchworm|squeeze/.test(n)) return "jack";
      if (/march|high knees/.test(n)) return "march";
      return "lie";
    }
    function svg(t, work) {
      var cls = "f " + (work ? "a " : "") + t, h = '<svg viewBox="0 0 100 100" width="110" height="110" class="' + cls + '">';
      if (t === "sq" || t === "jack" || t === "march") {
        h += '<g class="bd"><circle class="hd" cx="50" cy="16" r="8"/><line x1="50" y1="26" x2="50" y2="58"/>' +
          '<line class="al" x1="50" y1="32" x2="50" y2="56"/><line class="ar" x1="50" y1="32" x2="50" y2="56"/>' +
          '<g class="lg"><line class="ll" x1="50" y1="58" x2="50" y2="88"/><line class="lr" x1="50" y1="58" x2="50" y2="88"/></g></g>';
      } else if (t === "push" || t === "plank") {
        h += '<line class="gr" x1="8" y1="80" x2="96" y2="80"/><line class="pa" x1="32" y1="52" x2="32" y2="78"/>' +
          '<g class="pt"><circle class="hd" cx="22" cy="46" r="7"/><line x1="30" y1="52" x2="86" y2="74"/></g>';
      } else {
        h += '<line class="gr" x1="6" y1="88" x2="96" y2="88"/><circle class="hd" cx="14" cy="78" r="7"/>' +
          '<line x1="22" y1="82" x2="60" y2="82"/><line class="la" x1="60" y1="82" x2="92" y2="82"/><line class="lb" x1="60" y1="82" x2="92" y2="82"/>';
      }
      return h + "</svg>";
    }
    var last = "";
    function upd() {
      var work = ph.textContent === "WORK", n = pt.textContent.replace(/^Up next:\s*/, ""), k = n + "|" + work;
      if (k === last) return; last = k;
      fg.innerHTML = n ? svg(typ(n), work) : "";
    }
    var mo = new MutationObserver(upd);
    [ph, pt].forEach(function (e) { mo.observe(e, { childList: true, characterData: true, subtree: true }); });
  } catch (e) {}
})();
