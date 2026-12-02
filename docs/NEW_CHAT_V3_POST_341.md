# 새 채팅 인수인계 — Ventilator Simulator V3.4.1 → V3.4.2

이전 프로젝트를 GitHub에서 이어서 개발한다.

## 확인된 기준(2026-12-02 기준, 작업 시작 시 실제 재조회)
- 저장소: `pchjesus/ventilator-simulator`
- 운영 Pages: https://pchjesus.github.io/ventilator-simulator/
- V3.4.1 운영 기준 main: `ce1d9e6006dc439b61b1cd9a8fac50e554db8478`; V3.1 구버전 회귀 기준 `f2600b049d2ac4c167ce02f2ccc783c825c39a12`.
- 개발 PR #38 병합 완료. main CI #285: https://github.com/pchjesus/ventilator-simulator/actions/runs/46830445302 (**scope/test/browser/package SUCCESS, Node 102/102**).
- Pages 배포: https://github.com/pchjesus/ventilator-simulator/actions/runs/46830441554 (SUCCESS).
- 확정 로드맵: `docs/ROADMAP_V3_POST_341.md` (필독); `docs/ROADMAP.md`는 0.x 개발 이력도 포함.

## 이미 사용자가 결정한 UX — 재질문 금지
1. **Boyacto 이동 보호 U1: A안.** 메인↔독립 학습실 양방향에서 실제 작성·응답·Pending 등 잃을 정보가 있을 때만 명시적 이동 확인. 취소/Escape는 원상태 유지, 진행 없는 방문은 바로 이동. 자동저장/교차문서 세션 공유/영구 기록 불가; 구현 목표는 V3.5.
2. **학생 활동지 U2: A안.** 메인 학습과 연결되는 **정답 없는 정적 인쇄형 worksheet.html**, A4/모바일 및 교수자 자료 분리 검증. 구현 목표는 V3.7.
3. **V4.0 방향 U3: V3.8 실사용/전문가 검토 이후 결정.** 분기형 CASE와 독립 생리 모델을 미리 구현하지 않는다.

## 현재 기능·보존 규칙
- PB980 참고형 장비 7설정 Pending/Accept/Cancel, 7고정 예시 모니터, 3생성 파형/분석.
- CORE 6개념/기본 10문항/별도 심화 6문항; LAB 3개×비채점 2문항(예상/관찰/해석/정리) 및 추가 해석; 4 CASE 기본 12·심화 12문항, 검체/시점 있는 정적 MAS/RSV 자료, SBAR/디브리핑.
- `index.html`·Boyacto `learn.html`은 **별도 페이지·RAM 세션**. 모드/탭 이동이 답안을 리셋하지 않아야 하고 새로고침/페이지 이동은 기록 소실 가능.
- 4가지 자료(교육용 설정, 독립 고정 모니터, 모델 생성 파형, 가상 CASE) 구분. 임상 전문가 미감수, 실기기 미검증. 기존 정답/모델/콘텐츠 Git blob 잠금 테스트 보존.

## 다음 작업: V3.4.2
1. GitHub에서 최신 main HEAD/CI/Pages·관련 코드/문서를 확인한다. `AGENTS.md`, `docs/ROADMAP_V3_POST_341.md`, `docs/AI_ASSISTED_DEVELOPMENT_BPLUS_v1.0.md`, `docs/EDUCATIONAL_UI_DESIGN_STANDARD_v1.1.md` 우선.
2. 낡은 README, PROJECT_SPEC, DEPLOYMENT, DEVLOG, TEST_REPORT, ROADMAP의 'private/PR #35 진행 중' 같은 최신 상태와 충돌하는 표현을 시점별 역사로 정리한다. Workbench V3.4.1과 엔진/패키지 버전 0.5.4의 의미를 확인하여 사용자 표시를 일관화한다.
3. 실제 사용자가 새로 보고한 버그만 재현·원인·영향 범위부터 확인해 수정한다. 기존 장비/학습 엔진의 원본 잠금과 학습 상태 독립성을 지킨다.
4. 문서 전용 변경과 UI/JS 변경을 구분해 B+ FAST/FOCUSED/FULL 검사를 수행. 변경 내용·테스트 정확한 SHA·실기기/임상 한계를 보고하고 사용자 승인 뒤 main 병합/Pages 반영한다.
5. **V3.5~V3.8 구현은 별도 버전별 PR**로 진행. 이번 로드맵 승인만으로 모든 기능을 선구현/선배포하지 않는다.

중요: 새 채팅에서는 이미 확정된 U1/U2/U3를 반복 질문하지 말고, 현재 main과 실제 코드에 맞춰 V3.4.2 작업을 이어가라.
