# 직장인 키우기

[게임 시작](https://koreastatus.com/) · [배포 상태](https://github.com/0ung/Office_Life/actions)

25세부터 분기마다 행동을 선택해 60세에 재직 중인 상태로 정년퇴직하세요. 실직하면 자금이 바닥나기 전 재취업에 도전하세요.

## 실행과 배포

- 로컬에서는 site/index.html을 브라우저로 엽니다. 진행 상황은 도메인별 브라우저 저장소에 남으며 DB에 전송되지 않습니다.
- Node.js 22 이상에서 `node --test`로 게임 로직을 검증합니다.
- main에 푸시하면 GitHub Actions가 검증 후 live 브랜치에 정적 파일을 게시합니다. 공개 저장소를 전제로 하며 두 웹 서버가 약 90초마다 배포본을 확인합니다.
- ops/install.sh는 새 Ubuntu 서버에 Nginx와 git, curl, iptables-persistent 및 원본 인증서와 키를 준비한 뒤 실행합니다. 운영 설정 변경은 게임 자동 배포 대상에서 제외합니다.
- Cloudflare SSL은 Full (strict)를 사용합니다. 로드밸런서는 TCP 443을 두 서버로 전달하며 Nginx가 TLS를 처리합니다. 원본 인증서 교체 시 두 서버 모두 갱신해야 합니다.
- 초기 구축 후 추가한 443 리스너와 백엔드 세트 및 두 백엔드는 OCI 콘솔에서 생성했습니다. Terraform 적용 전 해당 리소스를 가져오고 중복 생성이 없는지 계획을 확인하세요.
