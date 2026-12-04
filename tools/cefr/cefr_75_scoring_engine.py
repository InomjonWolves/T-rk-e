"""
Turk tili Milliy sertifikat (CEFR / Multi-level) 75 ballik baholash tizimi.
O'zbekiston Respublikasi Bilim va malakalarni baholash agentligi (BMBA)
metodikasi asosida veb-sayt uchun ishlab chiqilgan hisoblash moduli.
"""

from dataclasses import dataclass
import math
import re
from typing import Dict, List, Optional, Tuple


# ---------------------------------------------------------------------------
# 1. CEFR daraja chegaralari (0–75 shkala)
# ---------------------------------------------------------------------------
def get_cefr_level(score: float) -> Tuple[str, bool]:
    """0–75 ballik natijani CEFR darajasiga va sertifikat holatiga o'giradi."""
    rounded = round(score)
    if rounded >= 65:
        return "C1", True
    if rounded >= 51:
        return "B2", True
    if rounded >= 38:
        return "B1", True
    return "B1 dan quyi (A1–A2)", False


# ---------------------------------------------------------------------------
# 2. Tinglash va O'qish: Rasch (1PL IRT) modeli + Z/T standartlashtirish
# ---------------------------------------------------------------------------
def estimate_rasch_theta(
    responses: List[int],
    item_difficulties: List[float],
    max_iter: int = 40,
    tol: float = 1e-4,
) -> float:
    """
    Newton-Raphson Maximum Likelihood Estimation (MLE) yordamida
    talabgorning Rasch qobiliyat ko'rsatkichini (theta, logit) hisoblaydi.

    responses: 0 (noto'g'ri) yoki 1 (to'g'ri) javoblar ro'yxati (35 ta savol).
    item_difficulties: har bir savolning qiyinlik darajasi (beta_i, logit).
    """
    if len(responses) != len(item_difficulties):
        raise ValueError("Javoblar va savol qiyinliklari soni teng bo'lishi kerak.")
    if not responses:
        raise ValueError("Javoblar ro'yxati bo'sh bo'lmasligi kerak.")

    raw_sum = sum(responses)
    n = len(responses)

    # Chegaraviy holatlar: barcha javob xato (0%) yoki barcha javob to'g'ri (100%)
    if raw_sum == 0:
        return -4.0
    if raw_sum == n:
        return 4.0

    # Boshlang'ich taxmin: log-odds
    p = raw_sum / n
    theta = math.log(p / (1.0 - p))

    for _ in range(max_iter):
        first_deriv = 0.0
        second_deriv = 0.0
        for x_i, beta_i in zip(responses, item_difficulties):
            prob = 1.0 / (1.0 + math.exp(-(theta - beta_i)))
            first_deriv += x_i - prob
            second_deriv -= prob * (1.0 - prob)

        if abs(second_deriv) < 1e-9:
            break
        step = first_deriv / second_deriv
        theta -= step
        theta = max(-4.0, min(4.0, theta))
        if abs(step) < tol:
            break

    return round(theta, 4)


def rasch_to_75_scale(theta: float, mu: float = 0.0, sigma: float = 1.0) -> float:
    """
    Rasch qobiliyatini (theta) Z-ball va T-shkala orqali 0–75 ballga o'tkazadi.
    Z >= +2.5 bo'lgan barcha natijalar 75 ball deb olinadi.
    """
    if sigma <= 0:
        raise ValueError("Standart tafovut (sigma) musbat bo'lishi kerak.")
    z_score = (theta - mu) / sigma
    t_score = 50.0 + 10.0 * z_score
    capped = max(0.0, min(75.0, t_score))
    return round(capped, 2)


def score_receptive_skill(
    responses: List[int],
    item_difficulties: List[float],
    mu: float = 0.0,
    sigma: float = 1.0,
) -> Dict[str, float]:
    """Tinglash yoki O'qish bo'limini to'liq baholaydi."""
    theta = estimate_rasch_theta(responses, item_difficulties)
    z_score = round((theta - mu) / sigma, 4)
    score_75 = rasch_to_75_scale(theta, mu=mu, sigma=sigma)
    level, _ = get_cefr_level(score_75)
    return {
        "raw_correct": sum(responses),
        "total_questions": len(responses),
        "theta_logit": theta,
        "z_score": z_score,
        "score_75": score_75,
        "approx_level": level,
    }


# ---------------------------------------------------------------------------
# 3. Yozma ish (Writing): 2025–2026 yilgi 3 topshiriqli format
# ---------------------------------------------------------------------------
WRITING_WORD_LIMITS = {
    "task_1_1": {"target": 50, "min_ok": 35, "max_ok": 70, "level": "B1"},
    "task_1_2": {"target": 135, "min_ok": 110, "max_ok": 165, "level": "B2"},
    "task_2": {"target": 190, "min_ok": 165, "max_ok": 220, "level": "C1"},
}


def count_words_turkish(text: str) -> int:
    """Turk tilidagi matnda so'zlar sonini hisoblaydi."""
    tokens = re.findall(r"[A-Za-zÇçĞğİıÖöŞşÜü0-9'-]+", text.strip())
    return len(tokens)


def check_writing_word_count(text: str, task_id: str) -> Dict[str, object]:
    """Matn hajmini BMBA talabiga mosligini tekshiradi."""
    if task_id not in WRITING_WORD_LIMITS:
        raise ValueError(f"Noma'lum topshiriq turi: {task_id}")
    spec = WRITING_WORD_LIMITS[task_id]
    wc = count_words_turkish(text)
    in_range = spec["min_ok"] <= wc <= spec["max_ok"]

    # Agar hajm me'yordan keskin chetlashsa, Task Achievement bali cheklanadi
    if wc < spec["min_ok"] * 0.6 or wc > spec["max_ok"] * 1.6:
        max_task_score = 3.0
        status = "keskin_buzilgan"
    elif not in_range:
        max_task_score = 4.5
        status = "biroz_chetlashgan"
    else:
        max_task_score = 6.0
        status = "mos"

    return {
        "word_count": wc,
        "target_range": f"{spec['min_ok']}–{spec['max_ok']}",
        "status": status,
        "max_allowed_task_score": max_task_score,
    }


@dataclass
class WritingTaskRubric:
    """Har bir yozma topshiriq uchun 5 ta rasmiy mezon (har biri 0–6 ball)."""
    task_achievement_register: float
    grammar: float
    vocabulary: float
    cohesion_coherence: float
    spelling_punctuation: float

    def overall_task_score(self, max_cap: float = 6.0) -> float:
        vals = [
            self.task_achievement_register,
            self.grammar,
            self.vocabulary,
            self.cohesion_coherence,
            self.spelling_punctuation,
        ]
        avg = sum(vals) / len(vals)
        return round(min(max_cap, max(0.0, avg)), 2)


def writing_raw_18_to_75(raw_total: float) -> float:
    """
    3 topshiriq yig'indisini (0–18 ball) 0–75 standart shkalaga o'tkazadi.
    BMBA rasmiy namunalari (8/18 -> 47, 12/18 -> 61, 18/18 -> 75) asosida
    bo'lakli-chiziqli interpolyatsiya.
    """
    x = max(0.0, min(18.0, raw_total))
    anchors = [
        (0.0, 0.0),
        (2.0, 18.0),
        (5.5, 38.0),   # B1 chegarasi
        (8.0, 47.0),   # BMBA rasmiy 1-namuna
        (9.2, 51.0),   # B2 chegarasi
        (12.0, 61.0),  # BMBA rasmiy 2-namuna
        (13.5, 65.0),  # C1 chegarasi
        (18.0, 75.0),  # Maksimal ball
    ]
    for i in range(len(anchors) - 1):
        x0, y0 = anchors[i]
        x1, y1 = anchors[i + 1]
        if x0 <= x <= x1:
            val = y0 + (x - x0) * (y1 - y0) / (x1 - x0)
            return round(val, 2)
    return 75.0


def score_writing_section(
    texts: Dict[str, str],
    rubrics: Dict[str, WritingTaskRubric],
) -> Dict[str, object]:
    """3 ta yozma topshiriqni hajm va mezonlar bo'yicha baholab 75 ballga o'giradi."""
    task_results = {}
    raw_total = 0.0
    for task_id in ("task_1_1", "task_1_2", "task_2"):
        wc_info = check_writing_word_count(texts[task_id], task_id)
        t_score = rubrics[task_id].overall_task_score(
            max_cap=float(wc_info["max_allowed_task_score"])
        )
        raw_total += t_score
        task_results[task_id] = {
            **wc_info,
            "task_score_0_6": t_score,
        }

    score_75 = writing_raw_18_to_75(raw_total)
    level, _ = get_cefr_level(score_75)
    return {
        "tasks": task_results,
        "raw_total_18": round(raw_total, 2),
        "score_75": score_75,
        "approx_level": level,
    }


# ---------------------------------------------------------------------------
# 4. Gapirish (Speaking): 3 qism bo'yicha umumlashgan ekspert bahosi
# ---------------------------------------------------------------------------
def score_speaking_section(rater_scores_0_to_36: List[float]) -> Dict[str, object]:
    """
    Bir yoki bir nechta ekspert (yoki AI + ekspert) tomonidan qo'yilgan
    umumlashgan ballarning o'rta arifmetigini 75 ballik shkalaga o'tkazadi.
    BMBA 36 ballik shkalasi asosida konvertatsiya qilinadi.
    """
    if not rater_scores_0_to_36:
        raise ValueError("Kamida bitta baholovchi natijasi kerak.")
    avg_raw = sum(rater_scores_0_to_36) / len(rater_scores_0_to_36)
    x = max(0.0, min(36.0, avg_raw))

    if x == 0:
        score_75 = 0.0
    else:
        anchors = [
            (0.1, 10.0),
            (14.3, 38.0),  # B1 chegarasi
            (20.8, 51.0),  # B2 chegarasi
            (28.5, 65.0),  # C1 chegarasi
            (35.5, 75.0),  # Maksimal ball
            (36.0, 75.0),
        ]
        score_75 = 75.0
        for i in range(len(anchors) - 1):
            x0, y0 = anchors[i]
            x1, y1 = anchors[i + 1]
            if x0 <= x <= x1:
                score_75 = y0 + (x - x0) * (y1 - y0) / (x1 - x0)
                break
        score_75 = round(min(75.0, score_75), 2)

    level, _ = get_cefr_level(score_75)
    return {
        "raw_avg_36": round(avg_raw, 2),
        "score_75": score_75,
        "approx_level": level,
    }


# ---------------------------------------------------------------------------
# 5. Yakuniy 4-ko'nikma natijasini hisoblash
# ---------------------------------------------------------------------------
def calculate_final_cefr(
    listening_75: float,
    reading_75: float,
    writing_75: float,
    speaking_75: float,
) -> Dict[str, object]:
    """4 ta ko'nikma ballaridan yakuniy o'rtacha ball va CEFR darajasini chiqaradi."""
    scores = {
        "Tinglash": listening_75,
        "O'qish": reading_75,
        "Yozish": writing_75,
        "Gapirish": speaking_75,
    }
    avg_score = round(sum(scores.values()) / 4.0, 2)
    cefr_level, eligible = get_cefr_level(avg_score)
    weakest_skill = min(scores, key=scores.get)
    strongest_skill = max(scores, key=scores.get)

    return {
        "section_scores": scores,
        "final_average_75": avg_score,
        "cefr_level": cefr_level,
        "certificate_eligible": eligible,
        "strongest_skill": strongest_skill,
        "weakest_skill": weakest_skill,
    }


# ---------------------------------------------------------------------------
# Tezkor test (Self-test)
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    # 1. Rasch testi (35 savoldan 24 ta to'g'ri javob)
    difficulties = [-1.5 + 3.0 * (i / 34.0) for i in range(35)]
    sample_resp = [1] * 24 + [0] * 11
    l_res = score_receptive_skill(sample_resp, difficulties, mu=0.0, sigma=1.0)
    print("Tinglash (Rasch):", l_res)

    # 2. Yozish testi (3 topshiriq)
    sample_texts = {
        "task_1_1": "Merhaba Ali, " + " ".join(["kelime"] * 48),
        "task_1_2": "Sayın Müdürüm, " + " ".join(["kelime"] * 130),
        "task_2": "Büyük şehirde yaşamak " + " ".join(["kelime"] * 185),
    }
    sample_rubrics = {
        "task_1_1": WritingTaskRubric(5, 5, 5, 5, 5),
        "task_1_2": WritingTaskRubric(3, 3, 3, 3, 3),
        "task_2": WritingTaskRubric(4, 4, 4, 4, 4),
    }
    w_res = score_writing_section(sample_texts, sample_rubrics)
    print("Yozish:", w_res["raw_total_18"], "->", w_res["score_75"], w_res["approx_level"])

    # 3. Gapirish testi
    s_res = score_speaking_section([21.0, 22.0])
    print("Gapirish:", s_res)

    # 4. Yakuniy natija
    final = calculate_final_cefr(60.0, 55.0, 47.0, 52.0)
    print("Yakuniy natija (Dilshod misoli):", final)