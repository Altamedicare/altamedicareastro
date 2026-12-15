# Bret: six things that decide whether AltaMedicare shows up locally

When someone in Utah County or Salt Lake County searches "Medicare agent near me", Google
shows a map with three businesses. Those three get most of the calls. Which three appear is
decided mainly by your **Google Business Profile**, not by the website. The website work is
done. These six items are the rest, and only you can do them. Most take a few minutes.

---

## 1. Pick one phone number and one set of hours (10 minutes)

Right now Google sees two versions of your business:

| | Website | Google Business Profile |
|---|---|---|
| Phone | (435) 292-5548 | (801) 368-0700 |
| Hours | Mon–Fri 9am–6pm | closes 5pm |
| Town | Alpine | Alpine (but MapQuest lists Lehi, 84043) |

Google's own summary of your business currently shows both phone numbers and both sets of
hours. Decide which phone and which hours are correct and tell Rocco. He will make the
website match; you make the profile match (step 2).

## 2. Update the Google Business Profile (15 minutes)

Go to google.com/business, open "Alta Medicare", choose Edit profile.

- **Primary category:** change from "Insurance broker" to **Health insurance agency**. Every
  business now showing in the map for "Medicare agent" in both counties uses that category.
  Keep "Insurance broker" and add "Insurance agency" as additional categories.
- **Service area:** add **Utah County** and **Salt Lake County** by name, then the states you
  are licensed in (Utah, Arizona, Colorado, Idaho, Nevada, Wyoming). The counties help you
  show up locally; the states tell clients you are not a two-county agency. Do not add a second profile or a second address.
- **Phone and hours:** set to the ones you chose in step 1.
- **Services:** add each of these as a service: Medicare Advantage plans, Medicare
  Supplement (Medigap) plans, Medicare Part D prescription drug plans, Turning 65 Medicare
  enrollment, Annual plan review, Dual-eligible (Medicare and Medicaid) plans.
- **Description:** paste this (edit anything that is not accurate):

> AltaMedicare is an independent Medicare agency in Alpine, Utah, founded by licensed agent
> Bret Swope, licensed in Utah, Arizona, Colorado, Idaho, Nevada, and Wyoming. We help people
> in Utah County, Salt Lake County, and across those six states understand Medicare and
> compare Medicare Advantage, Medicare Supplement (Medigap), and Part D prescription drug
> plans. Consultations are free and there is never any pressure: we look at your doctors,
> your prescriptions, and your budget, explain the trade-offs in plain English, and help you
> enroll if you choose to. We also review your plan each fall. Meet by phone, by video, or in
> person by appointment. We do not offer every plan available in your area; please contact
> Medicare.gov, 1-800-MEDICARE, or your local State Health Insurance Program for information
> on all of your options.

Check that last sentence, and the whole description, against your carriers' current
marketing rules before saving.

## 3. Ask every client for a review (ongoing)

You have 39 reviews at 5.0. The three businesses in the map for Utah County have 35, 269,
and about 2,800. Reviews are the part of this you can keep improving all year.

- Ask **every** client at the end of an enrollment or annual review, not only the happy ones.
  Google does not allow asking selectively.
- Never offer anything in return: no gift cards, no drawings. That breaks Google's rules and
  the FTC's.
- Check your carriers' and CMS rules on soliciting reviews and testimonials first.
- Send this link by text or email: https://g.page/r/CT2eqRa82Vo4EBM/review

Suggested wording:

> Thank you for trusting me with your Medicare coverage. If you have a minute, an honest
> review on Google helps other people in our area find local help:
> https://g.page/r/CT2eqRa82Vo4EBM/review

- Reply to each review in a sentence or two, as you already do.

## 4. Let Google and Bing re-read the new pages (10 minutes)

In Google Search Console (search.google.com/search-console) for altamedicare.com:

1. Settings → Users and permissions → add **roccordeluca@gmail.com** (Full).
2. Sitemaps → submit `sitemap.xml` again.
3. URL inspection → paste each address below → Request indexing:
   - https://altamedicare.com/
   - https://altamedicare.com/utah/utah-county
   - https://altamedicare.com/utah/salt-lake-county
   - https://altamedicare.com/about

Then add the site at bing.com/webmasters (it can import from Search Console in one click).

## 5. Check Cloudflare is not blocking AI search (5 minutes)

In the Cloudflare dashboard for altamedicare.com, open **AI Crawl Control** (or Security →
Bots). Our test suggests **PerplexityBot** is being refused. If the log confirms it, set
PerplexityBot to Allow. Blocking GPTBot and ClaudeBot only opts out of AI training and is
your choice.

## 6. Get listed where a Utah Medicare agent belongs (an hour, once)

Use exactly the same business name, phone, and hours everywhere.

- Fix or claim the MapQuest listing that says Lehi.
- Bing Places and Apple Business Connect (both free).
- NABIP (National Association of Benefits and Insurance Professionals) member directory.
- Your local chamber of commerce (Alpine / Lehi / American Fork area).
- Better Business Bureau profile.

---

**What to expect:** nothing here is instant and nobody can promise a ranking. Category and
service-area changes usually show within days; reviews and listings build over months.
Rocco will compare Search Console and Business Profile numbers a month after these are done.
