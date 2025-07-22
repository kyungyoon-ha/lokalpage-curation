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
