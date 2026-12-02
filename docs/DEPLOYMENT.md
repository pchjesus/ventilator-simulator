# Deployment — 공개 GitHub Pages 운영 (2026-12-02 확인)

## 현재 운영 기준선

- Repository: **public** [pchjesus/ventilator-simulator](https://github.com/pchjesus/ventilator-simulator). 호스팅 URL: https://pchjesus.github.io/ventilator-simulator/
- Workbench **V3.4.1** 운영 main: `f9bcb48c6f31ec2c1ba6332d0e02aa2612aa7d47` (기능 PR #38 병합 + 로드맵 문서 승인). [해당 SHA의 CI 성공](https://github.com/pchjesus/ventilator-simulator/actions/runs/46834700771), [Pages 배포 성공](https://github.com/pchjesus/ventilator-simulator/actions/runs/46834699847).
- Workbench **V3.4.2**는 별도 개발 브랜치의 후보. 승인·병합·배포 전에는 공개 운영 버전이라고 주장하지 않는다. 내부 모델과 npm 패키지 버전은 v0.5.4로 유지된다.
- CI는 정적 학생 ZIP을 **화이트리스트 파일만**으로 생성하고 `docs/` 교수자 자료를 제외한다. 원본 공개 저장소/JavaScript에서는 답안을 읽을 수 있어 보안 시험 환경이 아니다.

## V3.4.2 이후 표준 릴리스 절차

1. 별도 PR에서 변경 범위/기존 기능·상태/의학·교육 한계를 검토하고 `scope`, `test`, `browser`, `package` 검사의 **정확한 PR HEAD SHA** 및 통과 여부를 기록한다.
2. 학생 ZIP 구성/HTTP import와 CORE·LAB·CASE·Boyacto, Pending/Accept/Cancel, 고정 모니터와 생성 파형 분리를 확인한다. 모델/정답/검토 상태를 임의로 바꾸지 않는다.
3. 사용자 승인 전에는 **main 병합이나 Pages 배포를 하지 않는다**. 승인 후 main 병합 SHA와 해당 `main` CI·Pages build/deploy의 상태를 다시 확인한다.
4. 실제 배포 URL에서 데스크톱·모바일 진입, 경로/학습실 복귀, 제출·피드백·키보드 조작·가로 넘침 여부를 확인한다. 자동 브라우저 테스트나 Pages 성공 기록으로 물리 기기/사용자 검증을 대체하지 않는다.
5. P0 결함 시 이후 배포를 보류하고 정상 기준 커밋으로 되돌릴 수 있도록 변경 PR/머지 SHA를 보존한다. 최종 확인 결과는 TEST_REPORT에 기록한다.

## 안전·범위 제한

- PB980 **참고형 교육용**이며 제조사 동작/실제 환자 반응/임상 판단을 검증한 시스템이 아니다.
- 독립 `index.html`/`learn.html` 페이지 RAM 상태는 자동 저장되지 않는다. 브라우저 새로고침/이동 시 소실 가능. 조건부 이동 보호는 V3.5 계획.
- GitHub Pages 제공 여부와 실제 브라우저 접속 가능 여부는 서로 다른 확인 항목이다.

---

## 2026-10월 과거 Private 저장소 배포 구상 (역사적 참고; 현재 사용 금지)

다음 내용은 당시 **아직 공개 배포하기 전**의 검토 기록이다. 아래의 별도 저장소 생성·비공개 유지·파일 여섯 개 배포 절차는 현행 운영과 일치하지 않으며 실행 지침이 아니다.

# Future web deployment option — private development source

## Historical optional plan (not enabled)
**2026-10월 당시 결정: 원본 저장소 비공개 유지, 공개 웹 미배포. 현재 운영 결정이 아님.** GitHub-only source/test review is documented in [PRIVATE_GITHUB_WORKFLOW.md](PRIVATE_GITHUB_WORKFLOW.md). The steps below are an optional future deployment plan, not a required task.

Keep `pchjesus/ventilator-simulator` **private**.
Deploy only five runnable code files and `.nojekyll` to a separate public repository.
Do **not** publish the lecture reference image, internal notes, or other assets by default.

## Before deployment
1. Confirm that project is an educational *PB980-inspired UI prototype* and not a clinically validated PB980 emulator.
2. Re-run GitHub Actions tests; require `test` and `browser` jobs to succeed.
3. Download the `pb980-web-only` artifact from Actions and unzip it.
4. Confirm the archive contains only:
   - `index.html`
   - `styles.css`
   - `src/app.js`
   - `src/sim-model.js`
   - `src/waveform-model.js`
   - `.nojekyll`

## One-time manual setup
Create an **empty public repository**, suggested name `ventilator-simulator-web`, under the same GitHub account.
Do not switch the original source repository to public.
Once created and connected to the GitHub app, upload **only** the six site files to its main branch, preserving `src/` paths.

In the public deploy repository:
- Settings → Pages → Build and deployment
- Source: Deploy from a branch
- Branch: `main`, folder `/(root)`; Save

Wait for Pages deployment. Visit the exact URL shown by GitHub Settings → Pages and verify it actually loads. Never assume publication from a successfully completed push alone.

## Acceptance checklist after deployment
- Desktop: header + top measurements + waveforms + setting controls visible
- Increment/decrement + reset work without JS errors
- Help and all CIRCUIT views work
- Mobile view has no page-level horizontal overflow
- Refresh and direct URL visit work
- Public repo contains no classroom image or other unapproved content

## Limitations
- GitHub Free Pages requires a public repository; private repository Pages is plan-dependent.
- The private source's `GITHUB_TOKEN` cannot simply write to another public repo without explicitly scoped cross-repo authorization.
- Initial deployment is manual; cross-repository automation should be considered only after reviewing secrets and permissions.
- No backend, no patient data, no medical device connectivity.
