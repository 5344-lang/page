#!/bin/sh
# 새 주소(talksimmind.web.app)에 올리기. Firebase에 로그인된 곳(예: Cloud Shell)에서 실행합니다.
# 사용법: curl -sL https://raw.githubusercontent.com/5344-lang/page/web-app-move/tools/deploy.sh | sh
set -e
D=$(mktemp -d); cd "$D"
git clone -q -b "${PAGE_BRANCH:-web-app-move}" https://github.com/5344-lang/page
git clone -q https://github.com/5344-lang/kids
node page/tools/build-web-app.mjs kids out
cd out
firebase deploy --only hosting --project un-rights-game --non-interactive
