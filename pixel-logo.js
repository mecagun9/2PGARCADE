/* 상단바 로고: games.html과 같은 노란 픽셀 디스켓을 <canvas id="logo">에 그린다.
   (games.html의 diskSprite/art 그리기 방식을 그대로 옮긴 것) */
(function () {
  var cv = document.getElementById('logo');
  if (!cv || !cv.getContext) return;
  var x = cv.getContext('2d');
  var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); };
  var hex = function (a) { return '#' + a.map(function (v) { return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'); }).join(''); };
  var mul = function (a, k) { return a.map(function (v) { return v * k; }); };

  var col = '#ffc23d', bg = '#fff0c8';
  var C = rgb(col), D = hex(mul(C, .72)), Lt = hex(C.map(function (v) { return v + (255 - v) * .3; }));
  x.clearRect(0, 0, 40, 42);
  for (var py = 0; py < 42; py++) for (var px = 0; px < 40; px++) {
    if (px > 36 && py < px - 36) continue;
    var edge = px === 0 || px === 39 || py === 0 || py === 41 || (px > 36 && py === px - 36);
    x.fillStyle = edge ? D : (px === 1 || py === 1 ? Lt : col);
    x.fillRect(px, py, 1, 1);
  }
  x.fillStyle = '#cfd3da'; x.fillRect(11, 0, 18, 13);
  x.fillStyle = '#e9ecf0'; x.fillRect(11, 0, 18, 1);
  x.fillStyle = '#a7aeb8'; x.fillRect(11, 12, 18, 1);
  x.fillStyle = '#5b6270'; x.fillRect(20, 2, 4, 9);
  x.fillStyle = '#fbf7ee'; x.fillRect(5, 16, 30, 26);
  x.fillStyle = '#e9e2d4'; x.fillRect(5, 16, 30, 1);
  x.fillStyle = '#2b1a2e'; x.fillRect(2, 37, 3, 3);

  /* 라벨 그림: 1P(토마토)와 2P(하늘색)가 마주 선 대전 장면 */
  x.save(); x.translate(7, 18);
  var s = 26 / 52;
  var R = function (a, b, w, h, c) { x.fillStyle = c; x.fillRect(Math.round(a * s), Math.round(b * s), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s))); };
  var guy = function (gx, gy, c, f) {
    R(gx, gy - 8, 6, 8, c); R(gx, gy - 1, 6, 1, hex(mul(rgb(c), .7)));
    R(f > 0 ? gx + 3 : gx + 1, gy - 6, 2, 2, '#fff'); R(f > 0 ? gx + 4 : gx + 1, gy - 5, 1, 1, '#120a17');
  };
  R(0, 0, 52, 26, bg);
  R(0, 20, 52, 6, hex(mul(rgb(bg), .82)));
  guy(15, 20, '#ff5b3a', 1); guy(31, 20, '#49b6ff', -1);
  R(25, 9, 2, 6, '#ffc23d'); R(23, 11, 6, 2, '#ffc23d');
  x.restore();
})();
