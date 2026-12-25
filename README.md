# IQ MAX8: daily logic training, free and privacy-first

**Live:** https://iqmax8.com · **Languages:** Vietnamese, English, Chinese · **Audience:** adults 18+ (university students and working professionals)

Built by **Dũng Phạm (Dũng Hồng Vũ)**, founder of Hồng Vũ AI Media Group, Vietnam. Hi there 👋

IQ MAX8 is a free web platform for practising visual and numerical logic every day. There is no paywall and no mandatory registration, and you get step-by-step explanations right after every answer.

> **Motto:** One puzzle a day, train your thinking every day.

<p>
<img src="docs/screenshots/home-desktop.webp" alt="IQ MAX8 home page" width="49%">
<img src="docs/screenshots/test-question-desktop.webp" alt="A question in the 10-question quick test" width="49%">
</p>
<p><img src="docs/screenshots/home-mobile.webp" alt="IQ MAX8 on a phone" width="220"></p>

## ✨ What you can do

| | |
|---|---|
| 🎮 **Play** | Daily Puzzle (new every 24 h), 60-Second Speed challenge, Tower Climb |
| 📚 **Learn** | 5 short lessons with worked solutions: matrices, number patterns, spatial rotation, odd-one-out, counting |
| 📝 **Test** | Procedurally generated 30-question practice test (20 min), 10-question quick test (5 min), 25-item EQ self-assessment |
| 🏆 **Compete** | Weekly leaderboard, shareable result image, challenge-a-friend link |
| 📖 **Read** | Sourced articles: [What IQ counts as smart?](https://iqmax8.com/iq-bao-nhieu-la-thong-minh/), [Can you measure IQ at home?](https://iqmax8.com/cach-do-iq-tai-nha/), [IQ vs EQ at work](https://iqmax8.com/iq-va-eq/) (Vietnamese) |

**What the score means:** IQ MAX8 reports an experimental *thinking score* out of 100, plus a score for each skill. It is **not** a standardized IQ score, and it must not be used for diagnosis or hiring decisions. The EQ test is a self-assessment, not a diagnostic tool. We state this on every result screen.

## 🛠️ Technical highlights

- **Static and fast.** Pre-rendered pages on GitHub Pages (Fastly CDN). Local Lighthouse mobile scores: Performance 96–98, Accessibility 100, Best Practices 100, SEO 100, CLS about 0.06.
- **Privacy-first.**
  - Questions are generated in the browser, and progress is stored locally.
  - No cookies, no email wall.
  - Analytics are anonymous event counts only: no names, emails or IP addresses ([privacy policy](https://iqmax8.com/chinh-sach-rieng-tu/), Vietnamese).
- **Multilingual.** Full vi / en / zh interface. On a first visit the language is picked from the browser language and time zone; a choice made by the user is always kept.
- **Installable (PWA).** Add to home screen and play offline.
- **Search and AI ready.** JSON-LD (Organization, Quiz, Article, FAQ, Breadcrumb), sitemap, and [`llms.txt`](https://iqmax8.com/llms.txt) for AI assistants.

## 🔊 Roadmap: voice (2027)

IQ MAX8 is text and visual only today. Next, we want to make logic training accessible by **voice**:

1. **Maxi speaks.** Our fox mascot reads each question and its explanation aloud in Vietnamese, English and Chinese. This helps learners who prefer listening and users with visual impairments.
2. **Voice tutor.** After submitting a test, ask "Why is the answer to question 7 C?" and get a spoken, step-by-step explanation from a conversational agent.
3. **Daily puzzle audio.** A short narrated version of each day's puzzle for listening on the go and for short videos.

We plan to build these with a high-quality multilingual text-to-speech and conversational voice platform.

## 📈 Status (honest numbers)

IQ MAX8 launched in December 2026 and is at an **early stage**:
- Traffic is small but growing.
- The site is indexed by Google.
- Revenue streams (premium certificate, optional support) are live but not yet earning.

We publish what we measure, and we do not inflate scores.

## 🌐 Find IQ MAX8

- Website: https://iqmax8.com · About: https://iqmax8.com/gioi-thieu/ · Contact: hongvu@iqmax8.com
- Facebook: https://www.facebook.com/iqmax8/ · Facebook group: https://www.facebook.com/groups/iqmax8
- Threads: https://www.threads.com/@iqmax8logic
- Product Hunt: https://www.producthunt.com/products/iq-max8 · AlternativeTo: https://alternativeto.net/software/iqmax8/
- Google Sites: https://sites.google.com/view/iqmax8
- Founder on LinkedIn: https://www.linkedin.com/in/dunghongvu/

---

*This repository contains the built static site served at iqmax8.com. © Hồng Vũ AI Media Group.*
