# Turk tili ta'lim platformasi uchun CEFR (75 ballik) baholash tizimi: Texnik yo'riqnoma va ishlar ro'yxati

Ushbu hujjat O'zbekiston Respublikasi Bilim va malakalarni baholash agentligi (BMBA) tomonidan qo'llaniladigan ko'p darajali (Multi-level) **75 ballik baholash tizimini** turk tili o'rgatish veb-saytingizga to'liq integratsiya qilish uchun tayyorlangan.

---

## 1. Umumiy arxitektura va baholash mantig'i

Saytdagi har bir to'liq test yoki mashq bloki 4 ta ko'nikmani (**Tinglash, O'qish, Yozish, Gapirish**) alohida **0–75 ball** shkalasida baholaydi va yakuniy darajani ularning o'rta arifmetigi orqali chiqaradi:

- **Yakuniy ball** = `(Tinglash + O'qish + Yozish + Gapirish) / 4`
- **65 – 75 ball** → **C1** (Sertifikat beriladi)
- **51 – 64 ball** → **B2** (Sertifikat beriladi)
- **38 – 50 ball** → **B1** (Sertifikat beriladi)
- **0 – 37 ball** → **B1 dan quyi (A1–A2)** (Sertifikat berilmaydi)

---

## 2. Qilinadigan ishlar ro'yxati (Implementation Roadmap)

### 1-bosqich: Ma'lumotlar bazasi (Database) va Savollar banki
- [ ] **Savollarni kalibrlash maydonini qo'shish:** `questions` jadvaliga `difficulty_logit` ($\beta_i$, `-3.0` dan `+3.0` gacha) maydonini qo'shing. B1 savollariga `-1.2 .. -0.3`, B2 savollariga `-0.2 .. +1.0`, C1 savollariga `+1.1 .. +2.5` boshlang'ich qiyinlik bering.
- [ ] **Test varianti parametrlari:** `test_variants` jadvaliga `cohort_mu` (standart `0.0`) va `cohort_sigma` (standart `1.0`) maydonlarini kiriting. Foydalanuvchilar soni 200+ ga yetgach, haqiqiy statistikadan kelib chiqib $\mu$ va $\sigma$ ni avtomatik yangilab boring.
- [ ] **Yozma ish topshiriqlari shablonlari:** 2025-yil oktabr formatiga mos 3 ta topshiriq turini (`task_1_1`: ~50 so'z, `task_1_2`: 120–150 so'z, `task_2`: 180–200 so'z) bazaga kiriting.

### 2-bosqich: Tinglash va O'qish (Rasch / IRT backend)
- [ ] **Vaqt va urinish cheklovi:** Tinglash uchun `45 daqiqa + 10 daqiqa` (audio har biri 2 marta qo'yiladi), O'qish uchun `60 daqiqa` taymer o'rnating.
- [ ] **Rasch hisoblash moduli:** Ilova qilingan `cefr_75_scoring_engine.py` dagi `score_receptive_skill()` funksiyasini backend API (`POST /api/evaluate/receptive`) ga ulang.
- [ ] **Natija chiqarish:** Foydalanuvchiga nafaqat "35 tadan 22 ta to'g'ri", balki savollar qiyinligiga qarab hisoblangan $\theta$ (logit), $Z$-ball va 75 ballik yakuniy natijani ko'rsating.

### 3-bosqich: Yozma ish (Klaviatura + Qo'lda yozilgan varaq / OCR)
- [ ] **Klaviatura kiritish oynasi:** Real vaqtda turkcha so'zlar sonini sanovchi (`count_words_turkish`) hisoblagich va me'yor indikatori (yashil/sariq/qizil) qo'shing.
- [ ] **Qo'lda yozilgan varaq (List) yuklash oqimi:**
  1. Foydalanuvchi rasm (JPG/PNG/PDF) yuklaydi (`POST /api/writing/upload-handwritten`).
  2. Vision/OCR modeli (masalan, Gemini Vision yoki Google Cloud Vision OCR `tr` tili bilan) qo'lyozmani matnga o'giradi.
  3. Olingan matn foydalanuvchiga tasdiqlash uchun ko'rsatiladi (OCR xatosi bo'lsa tuzatishi uchun) va keyin baholashga yuboriladi.
- [ ] **AI + Rubrika baholash:** LLM ga tizimli prompt berib, matnni 5 ta rasmiy BMBA mezoni (topshiriq bajarilishi va uslub, grammatika, so'z boyligi, matn yaxlitligi, imlo) bo'yicha **0–6 ball**dan baholating, `check_writing_word_count()` orqali hajm cheklovini qo'llang va `writing_raw_18_to_75()` bilan 75 ballga o'giring.

### 4-bosqich: Gapirish (Speaking — Audio va Shaffof Baholash)
- [ ] **3 bosqichli suhbat interfeysi:**
  - *1-qism:* Shaxsiy savollar (qisqa javoblar).
  - *2-qism:* Rasm/mavzu bo'yicha 1 daqiqa tayyorgarlik + 2 daqiqa uzluksiz nutq (taymer bilan avtomatik yozib olish).
  - *3-qism:* Fikrni asoslash va bahs savollari.
- [ ] **Audio tahlil va baholash:** WebRTC/MediaRecorder orqali olingan audio (`webm`/`wav`) Speech-to-Text (turk tili ASR) va audio-tahlil modeliga uzatiladi. Talaffuz, ravonlik (pauzalar soni), grammatika, leksika va mantiqiy bog'liqlik bo'yicha umumlashgan baho (0–36 shkala) qo'yilib, `score_speaking_section()` orqali 75 ballga aylantiriladi.
- [ ] **Shaffoflik:** Foydalanuvchiga ovoz yozuvi transkripti, har bir mezon bo'yicha izoh va xatolar ro'yxatini ko'rsating.

### 5-bosqich: Yakuniy natija va Sertifikat generatori
- [ ] **Umumiy hisob:** `calculate_final_cefr()` funksiyasi orqali 4 ta ko'nikma o'rtachasini hisoblang.
- [ ] **Sertifikat sharti:** Faqat `>= 38` ball olgan foydalanuvchilarga (B1, B2, C1) QR-kodli sinov sertifikati generatsiya qiling; `0–37` ball olganlarga eng zaif ko'nikma (`weakest_skill`) bo'yicha tavsiya bering.

---

## 3. Backend API shartnomasi (Namuna JSON)

```json
POST /api/evaluate/final
{
  "listening_75": 60.0,
  "reading_75": 55.0,
  "writing_75": 47.0,
  "speaking_75": 52.0
}
```

**Javob:**
```json
{
  "section_scores": {
    "Tinglash": 60.0,
    "O'qish": 55.0,
    "Yozish": 47.0,
    "Gapirish": 52.0
  },
  "final_average_75": 53.5,
  "cefr_level": "B2",
  "certificate_eligible": true,
  "strongest_skill": "Tinglash",
  "weakest_skill": "Yozish"
}
```
