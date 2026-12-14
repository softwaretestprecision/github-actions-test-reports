# Video 7 — Run Playwright & Selenium Tests in GitHub Actions (with a Shareable HTML/Allure Report)

Push this folder as the root of a GitHub repo and you get:

| Workflow | Trigger | What it does |
|---|---|---|
| `.github/workflows/playwright.yml` | pull requests, manual | Runs the Playwright suite, uploads the HTML report as an artifact |
| `.github/workflows/selenium.yml` | pull requests, manual | Runs the Selenium/TestNG suite, builds an Allure report, uploads both |
| `.github/workflows/publish-reports.yml` | push to `main`, weekdays 06:00 UTC, manual | Reuses both workflows, then publishes both reports to GitHub Pages |

```
code/
├── .github/workflows/
├── playwright/      <- the POM + fixtures project from video 4
└── selenium-java/   <- the TestNG framework from video 5, plus allure-testng
```

## One-time GitHub setup
1. Create a repo and push this folder's contents to `main`.
2. Settings → Pages → **Source: GitHub Actions**.
3. Settings → Actions → General → Workflow permissions: leave default (the workflow asks for `pages: write` itself).
4. Push again (or run **Test and publish reports** manually). The deploy step prints the Pages URL.

## Run the same steps locally
```bash
# Playwright
cd playwright && npm ci && npx playwright install --with-deps chromium && CI=true npx playwright test

# Selenium + Allure (needs Java 17, Maven, Chrome)
cd selenium-java && mvn -B test
npx --yes allure-commandline@2 generate target/allure-results --clean -o target/allure-report
npx --yes allure-commandline@2 open target/allure-report
```

## Notes
- The report steps use `if: ${{ !cancelled() }}`, so you still get a report when tests fail. That is when you need it most.
- Secrets (e.g. `PASSWORD`) go in Settings → Secrets and variables → Actions, then `env: PASSWORD: ${{ secrets.PASSWORD }}` on the test step.
- Public practice sites used: saucedemo.com.

The Pro framework (video 8) ships with this CI already wired up, plus a lint/typecheck gate, 2-shard runs, and merged HTML + Allure reports: https://softwaretestprecision.com/templates

---

## Software Test Precision
- 📺 YouTube: https://www.youtube.com/@softwaretestprecision
- 🧰 Templates & starter frameworks: https://softwaretestprecision.com/templates

License: MIT (see `LICENSE`).
