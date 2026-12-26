# গীতির জমার খাতা

`Code.gs` runs as a Google Apps Script web app in the Geeti Google account. It takes what people send with "গীতিকে দিন",
keeps it private in that account's Drive, and gives the site only the rows marked অনুমোদিত.

## একবারের সেটআপ
1. গীতির Gmail দিয়ে https://script.google.com খুলে **New project** চাপুন।
2. যা লেখা আছে মুছে `Code.gs`-এর পুরো লেখা বসিয়ে সেভ করুন।
3. উপরের তালিকায় **setup** বেছে **Run** চাপুন, অনুমতি দিন। ড্রাইভে "গীতি: যাচাইয়ের অপেক্ষায়" নামে গোপন ফোল্ডার আর খাতা তৈরি হবে।
4. **Deploy > New deployment > Web app**। Execute as: **Me**। Who has access: **Anyone**। তারপর **Deploy**।
5. `/exec` দিয়ে শেষ হওয়া লিংকটি `site/config.js`-এর `GEETI_INBOX`-এ বসবে।

## রোজকার কাজ
খাতায় রেকর্ডিং শুনে "অবস্থা" ঘরে **অনুমোদিত** বা **বাতিল** বাছুন। অনুমোদিত হলে গীতিতে দেখা যায়, আর রেকর্ডিংটি
[সবার দেওয়া কণ্ঠ](https://drive.google.com/drive/folders/1xWbQNN6oG372VEgAQ2e42LaElVkZsGNB) ফোল্ডারে যায়, যা লিংক থাকলে যে কেউ দেখতে পারেন।
বাতিল করলে সঙ্গে সঙ্গে গীতি থেকে সরে যায়, আর রাতে রেকর্ডিং, নাম, এলাকা ও লেখা মুছে যায়।
কেউ রসিদ নম্বর দিয়ে নিজেরটা সরাতে বললে সেই সারিটি বাতিল করুন।

After changing `Code.gs`: **Deploy > Manage deployments > Edit > New version**, so the address stays the same.
