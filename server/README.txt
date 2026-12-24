গীতি সার্ভার / Geeti server

চালু করা
1. start.command-এ ডাবল-ক্লিক করুন। Node.js না থাকলে ডাউনলোড পাতা খুলবে; ইনস্টল করে আবার ডাবল-ক্লিক করুন।
   (macOS আটকালে: System Settings > Privacy & Security > Open Anyway)
2. প্রথমবার তিনটি জিনিস চাইবে: কোড পাঠানোর Gmail, তার App password, আর আপনার নিজের ইমেইল।
   App password: https://myaccount.google.com/apppasswords (2-Step Verification চালু থাকতে হবে)
   Gmail খালি রাখলে কোডগুলো এই উইন্ডোতেই দেখাবে। শুধু পরীক্ষার জন্য।
3. http://localhost:8080 খুলবে। "আপনার নিজের ইমেইল" দিয়ে অ্যাকাউন্ট খুললে প্রোফাইলে "যাচাই" পাতা পাবেন।

সবার জন্য খোলা
share-online.command চালান। এটি একটি অস্থায়ী ঠিকানা দেয়, প্রতিবার নতুন। স্থায়ী ঠিকানার জন্য নিজের ডোমেইন ও Cloudflare অ্যাকাউন্ট লাগবে।
Mac বন্ধ, ঘুমে বা অফলাইনে থাকলে সাইটও বন্ধ।

তথ্য কোথায়
সব data ফোল্ডারে: geeti.db (অ্যাকাউন্ট, হিস্ট্রি, পয়েন্ট), uploads (ফাইল), backup (শেষ ৭ দিনের ডেটাবেস কপি), config.json (ইমেইল সেটিং)।
data ফোল্ডার কাউকে দেবেন না। মাঝে মাঝে বাইরের ড্রাইভে কপি রাখুন। Documents iCloud-এ সিঙ্ক হলে এই তথ্যও iCloud-এ যাবে।
সেটিং বদলাতে data/config.json মুছে start.command আবার চালান।

অধিকার: বইগুলো bongboi সংগ্রহ (github.com/eedeidk/bongboi), CC BY-NC 4.0: ক্রেডিট দিন, বাণিজ্যিক ব্যবহার নয়।
