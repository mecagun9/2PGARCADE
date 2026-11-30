# 2P 게임 아케이드

함께 플레이하는 즐거움, 협력과 경쟁이 만드는 새로운 경험

## 🎮 게임 아카이브에 게임 추가하기

게임 아카이브 페이지(`games.html`)에 새로운 게임을 추가하려면 다음 단계를 따르세요.

### 1단계: 게임 타입 결정

게임은 다음 세 가지 타입 중 하나로 추가할 수 있습니다:

#### 🎮 웹 게임 (HTML5)
브라우저에서 바로 플레이할 수 있는 HTML5 게임

#### 💾 Windows 다운로드
Windows 실행 파일(.exe)을 포함한 다운로드 가능한 게임

#### 🎮💾 하이브리드
웹 버전과 다운로드 버전 모두 제공

---

### 2단계: 게임 파일 준비

#### 웹 게임의 경우:
1. `games/` 폴더에 게임 ID로 새 폴더 만들기 (예: `games/my-game/`)
2. 게임의 `index.html`과 필요한 모든 파일을 해당 폴더에 넣기
3. 썸네일/커버 이미지를 `assets/` 폴더에 추가

```
games/
  my-game/
    index.html
    game.js
    style.css
    sprites/
      ...
assets/
  my-game-cover.jpg
```

#### Windows 다운로드 게임의 경우:

**중요: GitHub Pages는 파일당 100MB 제한이 있습니다!**

게임 파일이 100MB 이상인 경우 다음 옵션 중 하나를 사용하세요:

**옵션 A: GitHub Releases 사용 (권장)**
1. 게임을 `.zip`으로 압축
2. GitHub 레포지토리의 Releases 탭에서 새 릴리스 생성
3. `.zip` 파일을 릴리스에 업로드
4. 다운로드 URL 복사 (예: `https://github.com/owner/repo/releases/download/v1.0/game.zip`)

**옵션 B: itch.io 사용**
1. itch.io에 게임 업로드
2. itch.io 다운로드 URL 사용

**옵션 C: 100MB 미만의 작은 게임**
- `games/game-id/` 폴더에 `.zip` 파일 직접 추가 가능

---

### 3단계: games.json 업데이트

`games.json` 파일에 게임 정보를 추가하세요:

#### 웹 게임 예시:
```json
{
  "id": "my-awesome-game",
  "title": "내 멋진 게임",
  "author": "개발자 이름",
  "contest": "1.44MB 공모전",
  "year": "2025",
  "description": "게임에 대한 짧은 설명을 여기에 작성하세요.",
  "thumbnail": "assets/my-game-cover.jpg",
  "playType": "web",
  "webPath": "games/my-awesome-game/index.html",
  "tags": ["액션", "협동", "웹"],
  "award": null
}
```

#### Windows 다운로드 게임 예시:
```json
{
  "id": "super-game",
  "title": "슈퍼 게임",
  "author": "개발자 이름",
  "contest": "1.44MB 공모전",
  "year": "2025",
  "description": "다운로드 후 압축을 풀고 .exe 파일을 실행하세요.",
  "thumbnail": "assets/super-game-cover.jpg",
  "playType": "download",
  "downloadUrl": "https://github.com/owner/repo/releases/download/v1.0/super-game.zip",
  "downloadSize": "120MB",
  "tags": ["액션", "싱글플레이", "Windows"],
  "award": "🥇 1등"
}
```

#### 하이브리드 게임 예시 (웹 + 다운로드):
```json
{
  "id": "hybrid-game",
  "title": "하이브리드 게임",
  "author": "개발자 이름",
  "contest": "1.44MB 공모전",
  "year": "2025",
  "description": "웹에서 플레이하거나 고성능 Windows 버전을 다운로드하세요.",
  "thumbnail": "assets/hybrid-cover.jpg",
  "playType": "both",
  "webPath": "games/hybrid-game/index.html",
  "downloadUrl": "https://github.com/owner/repo/releases/download/v1.0/hybrid-full.zip",
  "downloadSize": "250MB",
  "tags": ["액션", "웹", "Windows"],
  "award": null
}
```

---

### 필드 설명

| 필드 | 필수 | 설명 |
|------|------|------|
| `id` | ✅ | 고유 식별자 (URL 해시에 사용, 영문/숫자/하이픈만) |
| `title` | ✅ | 게임 제목 |
| `author` | ✅ | 개발자/팀 이름 |
| `contest` | ✅ | 공모전 이름 |
| `year` | ✅ | 연도 |
| `description` | ✅ | 게임 설명 (1-2문장) |
| `thumbnail` | ✅ | 썸네일 이미지 경로 |
| `playType` | ✅ | `"web"`, `"download"`, 또는 `"both"` |
| `webPath` | ⚠️ | playType이 "web" 또는 "both"일 때 필수 |
| `downloadUrl` | ⚠️ | playType이 "download" 또는 "both"일 때 필수 |
| `downloadSize` | ❌ | 다운로드 파일 크기 (선택사항, 예: "120MB") |
| `tags` | ✅ | 태그 배열 |
| `award` | ❌ | 수상 내역 (없으면 `null`) |

---

### 4단계: 테스트

1. 로컬에서 사이트 실행:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # 또는 Python 2
   python -m SimpleHTTPServer 8000
   ```

2. 브라우저에서 `http://localhost:8000/games.html` 열기

3. 게임 카드가 올바르게 표시되는지 확인
   - 웹 게임: "🎮 플레이" 버튼 클릭하여 게임 실행 확인
   - 다운로드 게임: "💾 Windows 다운로드" 버튼 확인

4. URL 해시 테스트: `games.html#my-game-id`로 직접 접근

---

### 5단계: 커밋 및 푸시

```bash
git add games.json games/ assets/
git commit -m "Add [게임 이름] to game archive"
git push
```

GitHub Pages가 자동으로 업데이트됩니다 (1-2분 소요).

---

## 🎨 썸네일 이미지 가이드

- **권장 크기**: 1280x800 픽셀 (16:10 비율)
- **형식**: JPG 또는 PNG
- **파일 크기**: 500KB 이하 권장
- **내용**: 게임의 대표 스크린샷 또는 커버 아트

---

## 💡 팁

- **외부 임베드**: itch.io의 웹 임베드 URL도 `webPath`에 사용 가능합니다
- **큰 파일**: 100MB 이상의 게임은 반드시 GitHub Releases나 itch.io 사용
- **해시 링크**: 게임 URL을 공유할 때 `https://yourdomain.com/games.html#game-id` 형식 사용
- **수상작 표시**: `award` 필드에 "🥇 1등", "🏆 대상" 등 입력

---

## 📧 문의

게임 추가나 문제가 있으면 이슈를 등록하거나 인스타그램 [@2pgamearcade](https://www.instagram.com/2pgamearcade)로 연락주세요.

---

© 2025 2P 게임 아케이드 | made by mecagun / ji soo
