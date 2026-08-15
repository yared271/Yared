# 🚀 FitBot Telegram - 24/7 Render & GitHub Deployment Guide
# የቴሌግራም ስፖርት ቦት በ GitHub እና በ Render.com ላይ 24 ሰዓት ሙሉ እንዲሰራ የማድረጊያ መመሪያ

ይህ ፋይል ፕሮጀክቱን ወደ **GitHub** ሰቅለው በ **Render.com** ላይ 24 ሰዓት ያለማቋረጥ (24/7) እንዲሰራ የሚያደርጉበትን ሙሉ ዝርዝር ደረጃ በደረጃ ያስረዳል።

---

## 📋 ደረጃ 1፡ ፋይሎችን በ GitHub ላይ Save ለማድረግ (Push to GitHub)

ኮምፒውተርዎ ላይ ወይም ተርሚናል ላይ የሚከተሉትን ትዕዛዞች በቅደም ተከተል ያስገቡ፡

```bash
# 1. አዲስ Git ማከማቻ ያስጀምሩ
git init

# 2. ሁሉንም የቦት ፋይሎች ይጨምሩ
git add .

# 3. የመጀመሪያውን Commit ያድርጉ
git commit -m "FitBot Telegram 24/7 Full Body Fitness Bot"

# 4. ቅርንጫፉን ወደ main ይቀይሩ
git branch -M main

# 5. የራስዎን የ GitHub Repository Link ያገናኙ (በ GitHub ላይ አዲስ Repo ከከፈቱ በኋላ)
git remote add origin https://github.com/<የእርስዎ-GitHub-ስም>/fitbot-telegram.git

# 6. ኮዱን ወደ GitHub ይላኩ (Push)
git push -u origin main
```

---

## 🌐 ደረጃ 2፡ በ Render.com ላይ 24/7 Deploy ማድረግ

1. ወደ **[https://render.com](https://render.com)** ይግቡ (Sign up / Log in with GitHub)።
2. የ **New +** የሚለውን ቁልፍ ይጫኑና **Web Service** የሚለውን ይምረጡ።
3. አሁን ወደ GitHub የሰቀሉትን **`fitbot-telegram`** repository ይምረጡ እና **Connect** ይበሉት።
4. የሚከተሉትን መረጃዎች ያስገቡ፡
   - **Name:** `fitbot-telegram-service`
   - **Language / Environment:** `Node`
   - **Branch:** `main`
   - **Region:** `Frankfurt (EU)` ወይም የሚቀርብዎትን ይምረጡ
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free` (ነፃ)

---

## 🔑 ደረጃ 3፡ Environment Variables (ሚስጥራዊ ቁልፎች) ማስገባት

በ Render ገጽ ላይ **Environment Variables** የሚለውን ክፍል ከፍተው የሚከተሉትን 3 ቁልፎች ያስገቡ፡

| Key | Value (ዋጋ) | ማብራሪያ |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | `8840553329:AAEjLOAQhfZsXGDgML3XgzLpqkVMVqk6_rY` | የእርስዎ የቴሌግራም ቦት ቶከን |
| `DEFAULT_CHAT_ID` | `6689699811` | የእርስዎ ቴሌግራም Chat ID |
| `NODE_ENV` | `production` | ፕሮዳክሽን ሞድ |
| `GEMINI_API_KEY` | *(የእርስዎ Gemini API Key)* | ለአይ አሰልጣኝ ጥያቄዎች (አማራጭ) |

5. በመጨረሻም ከስር **Create Web Service** የሚለውን ይጫኑ!

---

## 🎉 ውጤት (Success!)

* Render በራሱ ፕሮጀክቱን ይገነባል (`npm run build`) እና ሰርቨሩን ያስጀምረዋል (`npm start`)።
* ቦትዎ **24 ሰዓት ሙሉ** ኮምፒውተርዎ ወይም ብራውዘርዎ ቢዘጋም እንኳ በቴሌግራም ላይ በቋሚነት ምላሽ ይሰጣል!
* በቴሌግራም ላይ `/start` ወይም `/fullbody` ብለው ሲልኩ ወዲያውኑ መልስ ይሰጣል።

---

## 🛠 የተካተቱ የፕሮጀክት ፋይሎች፡
* `render.yaml` - የ Render Blueprint አውቶማቲክ ማዋቀሪያ
* `Dockerfile` - ለኮንቴነር ማሰሪያ
* `server.ts` - የ Node.js & Express 24/7 የቴሌግራም ፖሊንግ ሰርቨር
* `src/` - የሙሉ ሰውነት ስፖርት፣ አኒሜሽን፣ እና የዳሽቦርድ ኮዶች
