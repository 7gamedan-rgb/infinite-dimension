# INFINITE DIMENSION — Supabase 연동 버전

기존 정적 사이트 구조를 유지하며 Supabase JS v2 CDN을 통해 DB와 Auth를 연결합니다. 별도 서버나 빌드 과정은 필요하지 않습니다.

## 포함 기능
- 기존 HOME / CHARACTERS / WORLD / ABOUT 화면 유지
- 기존 캐릭터 10명 및 세계관 초기 자료 유지
- Supabase 공개 데이터 읽기
- Supabase Auth 이메일/비밀번호 로그인
- `admin_users`에 등록된 계정만 캐릭터/세계관 저장 및 삭제
- 초기 자료 서버 등록, 서버 데이터 새로고침, JSON 백업/가져오기

## 1. 데이터베이스 준비
1. Supabase 프로젝트 생성 → SQL Editor 열기
2. `supabase-schema.sql` 전체를 실행
3. Project Settings → API에서 Project URL과 anon 또는 publishable key 확인

## 2. 관리자 등록
1. Authentication → Users에서 관리자 사용자를 생성/초대
2. 사용자의 UUID를 복사
3. SQL Editor에서 다음 쿼리를 실행하고 UUID를 교체:

```sql
insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');
```

## 3. 사이트 연결
1. `index.html`, `styles.css`, `app.js`를 GitHub Pages 저장소에 업로드
2. 사이트의 ADMIN → 데이터 / 백업으로 이동
3. Project URL과 anon/publishable 키 입력 → 연결 설정 저장 → 연결 테스트
4. 관리자 이메일/비밀번호로 로그인
5. 최초 1회 `초기 자료를 Supabase에 등록` 실행

## 보안 주의
- 웹사이트에는 anon/publishable 키만 사용합니다. `service_role` 또는 secret key는 절대 프론트엔드나 GitHub에 넣지 마세요.
- 공개 읽기/관리자 쓰기 권한은 RLS 정책으로 통제합니다. 관리자 UUID를 `admin_users`에 등록한 사용자만 쓰기 가능합니다.
- Project URL과 anon/publishable 키는 브라우저 localStorage에 저장되므로 기기별로 한 번 입력해야 합니다.
- 로그인 세션은 Supabase Auth가 브라우저에 저장합니다.

## 범위 및 주의
- 이 버전은 정적 웹사이트를 유지합니다. 이미지 Storage 업로드, 소설 관리, 게임 다운로드 기능은 아직 포함하지 않습니다.
- 세계관 문서 편집은 기존 UI처럼 추가/수정 기능을 제공합니다.
- Supabase 연결 실패 시 로컬 캐시 또는 초기 데이터가 표시될 수 있습니다. ADMIN 화면 상태 메시지로 서버 저장 성공 여부를 확인하세요.


## v2 관리자 분류 추가
- WORLD ARCHIVE에 경계, 지식, 허무, 심연, 공허, 상실의 6개 관리자 분류 칸을 추가했습니다.
- 현재는 분류와 이름만 배치했으며, 개별 설정·권능·과거·구원 서사는 추후 자료를 받아 추가합니다.
- 정적 HTML/CSS/JavaScript 구조를 유지하며 Supabase 연결은 변경하지 않았습니다.


## v3 홈 화면 디자인 업데이트
- 제공된 보라색 판타지 캐릭터 이미지를 홈 화면 메인 배경으로 적용했습니다.
- 상단 네비게이션을 반투명 다크 스타일로 조정했습니다.
- INFINITE DIMENSION 타이틀, 버튼, 보라색 강조 색상을 참고 이미지의 배치에 맞게 조정했습니다.
- 상단/하단 브랜드 표기를 겜단교 / GAME DAN GYO로 변경했습니다.
- 기존 캐릭터 데이터, 관리자 메뉴, Supabase 연동 코드 및 데이터베이스 스키마는 유지했습니다.


## v5 캐릭터 이미지 추가
- 리몬이스: `assets/characters/limonice.webp` (사용자가 제공한 첫 번째 이미지)
- 컨텐츠의 마왕: `assets/characters/content-ell.webp` (사용자가 제공한 두 번째 이미지)
- 도파민의 악마: `assets/characters/dopamine.webp` (사용자가 제공한 세 번째 이미지)
- 캐릭터 목록 카드와 캐릭터 상세 화면에서 동일한 이미지가 표시됩니다.
- 기존 Supabase 데이터나 브라우저 저장 데이터가 있어도 세 캐릭터의 지정 이미지가 우선 표시됩니다.


## 이번 업데이트
- 드로잉(`drawing`)과 카르팃(`kartit`) 캐릭터 초상화 추가
- 캐릭터 카드와 상세 페이지에서 동일한 초상화를 사용
- Supabase에 두 캐릭터가 아직 없으면 공개 화면에 기본 항목을 보완 표시
- 기존 Supabase 캐릭터 데이터는 유지하며, 기존 서버 데이터가 우선 적용됨

기존 Supabase 데이터에 두 캐릭터를 영구 저장하려면 관리자 로그인 후 관리자 페이지의 초기 자료 등록 기능을 사용하세요.
