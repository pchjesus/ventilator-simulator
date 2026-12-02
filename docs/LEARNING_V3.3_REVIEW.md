# V3.3 — 학습 문구와 단색 조작 체계 / 심화 평가 1차

- V3.2 검증 기준: ab15e9679f41dd18d64e0a4e59d61dcac9266804, CI #274 success. Main/Pages와 Boyacto 유지.
- 6개 개념에서 정의→예시→관찰→오개념/주의→원리→앱 자료 범위로 분리. 기본에서도 주의와 앱 한계를 확인 가능; 원리는 상세 우선. 고정 모니터를 실측으로 오인하지 않도록 문구 유지.
- 디자인 깎기 승인 v1.3, SRC-31, SRC-24 참조: 동일 행동은 단색 표면과 동일 강조색, 의미가 있는 상태색 별도. 카드 장식·그림자·색 띠 제거, 파형 색 유지.
- 기본 10문항 보존, 상세 6문항 별도 가상 상황 판단 평가. 각 세션 RAM 독립, 모드/탭 이동 시 유지, 새로고침 초기화. CASE 01–02 기본/03–04 상세 권장만 표시; 접근/진행/정답 제한 없음. 기존 LAB 엔진·채점은 유지하고 상세 모드에서 완료 후 3개 실험별 추가 해석 과제를 제공. 심화 문항은 AARC 2024 환자–인공호흡기 사정 지침 및 기존 CORE 출처에 근거한 교육적 추론, 전문가 감수 전.
- 후속: CASE 심화 임상자료·피드백 설계 및 LAB 추가 과제의 사용자 평가, 실제 학생/전문가 검토; Boyacto는 별도 작업.

References: https://github.com/pchjesus/design-kkakgi/blob/main/guidelines/universal/Universal_Visual_Design_UI_UX_Guidelines_v1.3.md ; https://github.com/pchjesus/design-kkakgi/blob/main/references/MODERN_UI_CONVENTIONS_CRITIQUE_v0.1_20261119.md ; https://github.com/pchjesus/design-kkakgi/blob/main/references/UI_LIST_PRESENTATION_ATLAS_v0.1_20261112.md ; https://doi.org/10.4187/respcare.12007

## 콘텐츠 원본 보존
기존 content-source-lock에서 변경 감지(초기 CI #276). 해시를 수정하지 않고 원본 두 파일을 복원했다. V3.3의 문구 오버라이드·새 문항/세션 함수는 `src/learning-v33.js`에 분리하고 새 화면만 사용한다. 기존 fixture는 기존 문구를 사용한다. 오프라인 번들 및 패키지 staging에도 모듈 포함.
