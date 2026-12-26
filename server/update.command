#!/bin/bash
# Double-click to bring গীতি's pages up to date on this Mac.
cd "$(dirname "$0")"; export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
echo "গীতির নতুন পাতাগুলো নামানো হচ্ছে… (প্রথমবার ১০০ মেগাবাইটের মতো, কয়েক মিনিট)"
tmp=$(mktemp -d) || exit 1
curl -fL --progress-bar -o "$tmp/g.zip" https://codeload.github.com/hasibalsarker771-dot/geeti-bangla/zip/refs/heads/main || { echo "নামানো গেল না। ইন্টারনেট দেখুন।"; read -n1 -p "বন্ধ করতে যেকোনো কী চাপুন"; exit 1; }
unzip -qo "$tmp/g.zip" -d "$tmp" || exit 1
rm -rf site.old; [ -d site ] && mv site site.old
mv "$tmp/geeti-bangla-main/site" ./site && rm -rf site.old "$tmp"
echo "হয়ে গেছে। এখন start.command চালান।"
