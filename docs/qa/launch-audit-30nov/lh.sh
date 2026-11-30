#!/bin/bash
cd /tmp/claude-0/qa
AUTH="Basic $(base64 -w0 < (password file outside the repo))"
H="{\"Authorization\":\"$AUTH\"}"
for p in / /p/about/ /rituals/ /rituals/toothpaste/ /daily-ritual/ /guide/ /boutique/ /boutique/toothpaste-fluoride/ /health/ /health/bleeding-gums/; do
  n=$(echo "en$p" | tr '/' '_' | sed 's/_$//')
  CHROME_PATH=/opt/pw-browsers/chromium npx lighthouse "https://www.orarito.app/en$p" --quiet --only-categories=performance \
    --extra-headers="$H" --output=json --output-path=lh/$n.json \
    --chrome-flags="--headless=new --no-sandbox --proxy-server=$HTTPS_PROXY --ignore-certificate-errors-spki-list=" >/dev/null 2>lh/$n.err
  echo "$p done $?"
done
