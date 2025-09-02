# 큐레이션 + 견적서 프로젝트

- https://console.cloud.google.com/iam-admin/serviceaccounts
- https://docs.google.com/spreadsheets/d/1tKGAKQ7A1C-FWqoy6Q8YMFvX2KAJleHps90VDeelWGw/edit?gid=0#gid=0

# protocol 추가

git submodule add https://github.com/lokalpage/lokalpage-protocol.git src/protocol/repo

# protocol build

cd src/protocol/repo

git pull

```
protoc \
--plugin=protoc-gen-ts_proto=../../../node_modules/.bin/protoc-gen-ts_proto \
--ts_proto_out=../proto-typescript \
--ts_proto_opt=esModuleInterop=true \
--ts_proto_opt=stringEnums=true \
--ts_proto_opt=outputEncodeMethods=false \
--ts_proto_opt=outputJsonMethods=false \
--ts_proto_opt=outputPartialMethods=false \
--ts_proto_opt=outputClientImpl=false \
--ts_proto_opt=outputExtensions=false \
--ts_proto_opt=outputSchema=false \
--proto_path=./proto \
$(find ./proto -name '*.proto')
```

### 추후 방향

- 마리트 최초등록 해보기
- 패키지. 썸네일 제작 -> 이너트립 참고
- 패키지. 한국인가이드 추가 (day는 따로 없음)
- 패키지. 기타상품. 코카콜라 기업방문
- 패키지. 기능. 최소마진 최대마진 나타내기
- 패키지. 기능. 후기. 작성할 수 있도록
- 패키지. 기능. 후기. 후기 자체가 상품이 되도록
- 패키지. 기능. 비슷한 패키지 보기 (카테고리 기반으로 비슷한 것 추천해주기)
- 패키지. 기능. 바로구매
- 쿠폰. 여행자 보험: 0원이지만 혜택이 있음
- NEW. 설문조사 추가
- NEW. 직접 스케줄 수정할수 있도록

### TODO

- 도메인 -> 세부보홀스캐너
- 메인 홈 -> 필터 선택시 그에 맞는 패키지들 나오도록 변경
- 메인 홈 https://www.canva.com/logos/templates/
- B2B전용 탭 만들기
- 자주 묻는 질문들
- 탭. 이런 일정 만들어주세요
- 패키지. 취소 환불 규정
