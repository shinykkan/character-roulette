# CHARACTER ROULETTE

보라색/검은색 서브컬쳐풍 랜덤 캐릭터 추첨 사이트입니다. GitHub Pages에 바로 배포할 수 있는 정적 웹사이트입니다.

## 로컬에서 확인
`index.html`을 브라우저에서 열면 됩니다.

## GitHub Pages로 무료 배포
1. GitHub에 로그인하고 새 Public 저장소(repository)를 만듭니다. 예: `character-roulette`
2. 이 폴더 안의 `index.html`, `style.css`, `script.js`, `characters.js` 네 파일을 저장소 최상위에 업로드합니다.
3. 저장소의 **Settings → Pages**로 이동합니다.
4. **Build and deployment**에서 `Deploy from a branch`를 선택합니다.
5. Branch는 `main`, 폴더는 `/ (root)`로 선택하고 Save를 누릅니다.
6. 잠시 기다리면 `https://깃허브아이디.github.io/character-roulette/` 형태의 주소가 생성됩니다.

## 캐릭터 추가/수정
`characters.js` 파일의 `CHARACTERS` 배열에 아래 형식으로 항목을 추가합니다.

```js
{
  "work": "작품명",
  "name": "캐릭터 이름",
  "type": "게임",
  "wiki": "https://namu.wiki/w/정확한_문서명",
  "image": "https://이미지주소"
}
```

- `type`은 `게임` 또는 `버튜버`로 입력합니다.
- `wiki`에는 실제 나무위키 문서 주소를 넣는 것이 가장 정확합니다. 초깃값은 이름을 바탕으로 만든 주소이므로 일부 문서는 직접 확인/수정해 주세요.
- `image`는 공개적으로 접근 가능한 이미지 주소를 입력합니다. 비워 두면 기본 그래픽이 표시됩니다. 이미지 사용 권한과 사이트 이용 조건을 확인하세요.
- 캐릭터 데이터는 `characters.js`에 모아 두었고, 화면 디자인/동작은 각각 `style.css`, `script.js`에 분리되어 있습니다.

## 기능
- 전체 / 게임 / 버튜버 필터
- 작품별 필터
- 이름과 이미지(이미지 URL 등록 시) 미리보기
- 나무위키 새 탭 열기
- 중복 방지 및 추첨 기록 초기화

## 참고
이 프로젝트는 비공식 팬 제작 도구이며 게임/캐릭터/나무위키와 제휴하거나 공식적으로 연관되어 있지 않습니다. 캐릭터 목록은 시작용 예시 데이터이며, 원하는 작품과 캐릭터를 계속 추가할 수 있습니다.
