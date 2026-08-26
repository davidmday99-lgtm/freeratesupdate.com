const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const POSTS_DIR = path.join(ROOT, 'blog', 'posts');
const REVIEW_DATE = 'August 26, 2026';

const sources = {
  loanEstimate: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
  compare: 'https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/',
  shopping: 'https://www.consumerfinance.gov/consumer-tools/mortgages/shopping-for-a-mortgage/',
  fixedArm: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-fixed-rate-and-adjustable-rate-mortgage-arm-loan-en-100/',
  armTerms: 'https://www.consumerfinance.gov/ask-cfpb/for-an-adjustable-rate-mortgage-arm-what-are-the-index-and-margin-and-how-do-they-work-en-1949/',
  apr: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/',
  refinance: 'https://files.consumerfinance.gov/f/documents/cfpb_should_i_refinance_handout.pdf',
  helocVsHel: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-home-equity-loan-and-a-home-equity-line-of-credit-heloc-en-247/',
  heloc: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/',
  pmms: 'https://www.freddiemac.com/pmms',
  hudFha: 'https://www.hud.gov/buying/loans',
  va: 'https://www.va.gov/housing-assistance/home-loans/loan-types/purchase-loan/',
  usda: 'https://www.rd.usda.gov/programs-services/single-family-housing-programs',
  fhfa: 'https://www.fhfa.gov/data/conforming-loan-limit'
};

const safePosts = {
  '2026-04-29-understanding-your-loan-estimate.html': {
    title: 'Understanding Your Loan Estimate',
    description: 'A source-backed checklist for reviewing and comparing the mortgage Loan Estimate you receive from a lender.',
    sections: [
      ['What the document is for', [
        `A Loan Estimate summarizes important details of a mortgage loan you requested. Use it to confirm that the loan amount, product, rate structure, projected payment, closing costs, and cash to close match what you discussed.`,
        `If any item differs from what you expected, ask the lender to explain or correct it before you proceed.`
      ]],
      ['What to compare', [
        `Compare Loan Estimates for the same loan type and amount issued on the same day. Review the interest rate, APR, monthly payment, mortgage insurance if applicable, origination charges, lender credits, cash to close, and the five-year cost shown in the Comparisons section.`,
        `APR is broader than the interest rate because it includes the rate and certain other charges. Do not use APR by itself to compare different product types.`
      ]],
      ['Primary sources', [
        link('CFPB Loan Estimate explainer', sources.loanEstimate),
        link('CFPB guide to comparing Loan Estimates', sources.compare),
        link('CFPB explanation of interest rate versus APR', sources.apr)
      ]]
    ]
  },
  '2026-05-03-mortgage-rate-trends-what-they-mean-for-buyers.html': {
    title: 'Mortgage Rate Context: Survey Averages vs. Personal Offers',
    description: 'Learn the difference between a weekly national mortgage-rate survey and a personalized lender offer.',
    sections: [
      ['A survey average is not your quote', [
        `Freddie Mac publishes weekly national averages through its Primary Mortgage Market Survey. The survey uses defined criteria and is useful for broad market context, but it is not a personalized offer and does not establish the rate or APR available to you.`,
        `FreeRatesUpdate.com does not reproduce a current number on this page because the official source changes over time.`
      ]],
      ['Compare real offers consistently', [
        `Interest rates can change daily. Ask for written Loan Estimates for the same scenario on the same day, then compare rate, APR, points, lender credits, closing costs, cash to close, and payment.`,
        `Confirm whether a rate is locked, how long the lock lasts, and which fees or points are tied to it.`
      ]],
      ['Primary sources', [
        link('Freddie Mac Primary Mortgage Market Survey', sources.pmms),
        link('CFPB mortgage-shopping guide', sources.shopping),
        link('CFPB guide to comparing Loan Estimates', sources.compare)
      ]]
    ]
  },
  '2026-05-17-arm-vs-fixed-rate-mortgages-which-is-right-for-you.html': {
    title: 'Fixed-Rate and Adjustable-Rate Mortgages',
    description: 'A neutral, source-backed checklist for comparing fixed-rate mortgages and adjustable-rate mortgages.',
    sections: [
      ['Fixed-rate mortgage', [
        `With a fixed-rate mortgage, the interest rate does not change during the loan term. Taxes, insurance, or other parts of the total monthly payment can still change.`,
        `Review the term, monthly principal-and-interest payment, APR, points, fees, and prepayment provisions in the written offer.`
      ]],
      ['Adjustable-rate mortgage', [
        `An adjustable-rate mortgage can change after an initial period. The later rate is generally based on an index plus a lender-set margin, subject to the loan's adjustment caps.`,
        `Before choosing an ARM, review when adjustments begin, how often they can occur, the index, margin, initial and lifetime caps, and the highest payment permitted by the loan terms.`
      ]],
      ['Primary sources', [
        link('CFPB fixed-rate versus ARM overview', sources.fixedArm),
        link('CFPB explanation of ARM index and margin', sources.armTerms),
        link('CFPB Loan Estimate explainer', sources.loanEstimate)
      ]]
    ]
  },
  '2026-06-06-fha-va-usda-conventional-loans-comparison.html': {
    title: 'Official Sources for Common Mortgage Program Types',
    description: 'Use current government sources to review FHA, VA, USDA, and conforming-loan program information.',
    sections: [
      ['Why official sources matter', [
        `Program requirements, limits, fees, property rules, and lender overlays can change. A short comparison article cannot determine eligibility or reproduce every current rule.`,
        `Use the program administrator's current guidance and a written offer from an approved or participating lender for your specific scenario.`
      ]],
      ['Program directory', [
        link('HUD information about FHA-insured loans', sources.hudFha),
        link('VA purchase-loan eligibility and program guidance', sources.va),
        link('USDA Rural Development single-family housing programs', sources.usda),
        link('FHFA conforming loan limits', sources.fhfa)
      ]],
      ['Compare costs, not labels', [
        `For any program, compare the same loan amount and term. Review the rate, APR, points, mortgage insurance or program fees when applicable, closing costs, cash to close, and total payment shown in the provider's disclosures.`
      ]]
    ]
  },
  '2026-05-26-closing-costs-explained.html': {
    title: 'Mortgage Closing Costs: What to Compare',
    description: 'A source-backed checklist for reviewing mortgage closing costs and cash to close.',
    sections: [
      ['Closing costs and cash to close are different', [
        `Closing costs are upfront costs associated with obtaining the loan and transferring the property. Estimated Cash to Close includes closing costs plus other amounts and adjustments shown on the Loan Estimate.`,
        `Use the Loan Estimate to confirm both figures and ask about anything that differs from what you discussed.`
      ]],
      ['Compare the entries that vary', [
        `When comparing offers, review origination charges, services listed by the lender, lender credits, points, and the services the form says you can shop for.`,
        `A lower fee in one area does not necessarily mean a lower-cost loan overall. Compare the full written disclosures for the same scenario.`
      ]],
      ['Primary sources', [
        link('CFPB Loan Estimate explainer', sources.loanEstimate),
        link('CFPB guide to comparing lender costs', sources.compare)
      ]]
    ]
  },
  '2026-05-23-refinancing-strategies-when-it-makes-sense.html': {
    title: 'Refinancing: Compare the Costs With Your Goal',
    description: 'A neutral checklist for evaluating a mortgage refinance using written costs and terms.',
    sections: [
      ['Start with the goal', [
        `A refinance replaces an existing mortgage with a new loan. Define the goal first, such as changing the term, payment structure, or other loan features.`,
        `A lower monthly payment can result from a longer term and does not by itself establish that the new loan costs less overall.`
      ]],
      ['Review the full cost', [
        `Compare the new Loan Estimate with your current loan documents. Review closing costs, the new term, interest rate, APR, payment, cash required, and any prepayment penalty on the existing or proposed loan.`,
        `Consider how long you expect to keep the loan and whether the expected benefit justifies the upfront and long-term cost.`
      ]],
      ['Primary sources', [
        link('CFPB Should I Refinance? worksheet', sources.refinance),
        link('CFPB Loan Estimate explainer', sources.loanEstimate),
        link('CFPB mortgage-shopping guide', sources.shopping)
      ]]
    ]
  },
  '2026-06-21-home-equity-line-of-credit-vs-home-equity-loan.html': {
    title: 'Home Equity Loan and HELOC: Key Differences',
    description: 'A source-backed overview of home equity loans and home equity lines of credit.',
    sections: [
      ['How the structures differ', [
        `A home equity loan generally provides a lump sum secured by home equity. A home equity line of credit is a revolving line that may allow repeated borrowing up to an approved limit during its draw period.`,
        `Either product can create an additional payment alongside an existing first mortgage.`
      ]],
      ['Risk and comparison questions', [
        `Both products use the home as collateral, so missed payments can put the home at risk. HELOCs commonly have variable rates, and payments can change.`,
        `Compare the rate structure, fees, draw and repayment periods, minimum payments, maximum possible payment, and what happens if property value or financial circumstances change.`
      ]],
      ['Primary sources', [
        link('CFPB home equity loan versus HELOC overview', sources.helocVsHel),
        link('CFPB HELOC guide', sources.heloc)
      ]]
    ]
  }
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function link(label, url) {
  return `<a href="${escapeHtml(url)}">${escapeHtml(label)} ↗</a>`;
}

function styles() {
  return `
    :root{--bg:#eef6ff;--card:#fff;--text:#0b1220;--muted:#4b5565;--line:rgba(11,18,32,.12);--blue:#2563eb;--navy:#0b1a3b}
    *{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:var(--text);background:linear-gradient(180deg,var(--bg),#fff)}
    a{color:var(--blue)}.wrap{max-width:820px;margin:0 auto;padding:20px 14px 64px}.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
    .top a{display:inline-flex;padding:10px 13px;border:1px solid var(--line);border-radius:999px;background:#fff;font-weight:800;text-decoration:none}
    article{margin-top:16px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:28px;box-shadow:0 18px 55px rgba(11,18,32,.08)}
    h1{font-size:clamp(28px,5vw,38px);line-height:1.15;margin:0 0 10px}h2{font-size:21px;margin:28px 0 10px}.meta{font-size:13px;color:var(--muted);padding-bottom:18px;border-bottom:1px solid var(--line)}
    p,li{font-size:16px;line-height:1.75;color:var(--muted)}ul{padding-left:22px}.sources{background:#f7f9ff;border:1px solid var(--line);border-radius:14px;padding:16px 18px}.sources p{margin:8px 0}.notice{background:#fff7ed;border:1px solid #fed7aa;border-radius:14px;padding:16px 18px;margin:22px 0}
    .footer-note{font-size:12px;margin-top:30px;padding-top:18px;border-top:1px solid var(--line)}
    @media(max-width:520px){article{padding:20px}.wrap{padding:14px 12px 50px}}
  `;
}

function renderSafe(filename, post) {
  const url = `/blog/posts/${filename}`;
  const sections = post.sections.map(([heading, paragraphs]) => {
    const body = paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('\n');
    const className = heading === 'Primary sources' || heading === 'Program directory' ? ' class="sources"' : '';
    return `<section${className}><h2>${escapeHtml(heading)}</h2>${body}</section>`;
  }).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(post.title)} — FreeRatesUpdate.com</title>
  <link rel="canonical" href="https://freeratesupdate.com${url}" />
  <meta name="description" content="${escapeHtml(post.description)}" />
  <meta name="theme-color" content="#eef6ff" />
  <style>${styles()}</style>
</head>
<body>
  <div class="wrap">
    <nav class="top"><a href="/blog/">← Resource center</a><a href="/mortgage-rates.html">Rate sources</a></nav>
    <article>
      <h1>${escapeHtml(post.title)}</h1>
      <div class="meta">Primary source links checked ${REVIEW_DATE}</div>
      <div class="notice"><p><strong>General information only.</strong> This page is not a loan offer, application, approval, or personalized financial advice. Rates, costs, eligibility, and program rules depend on the provider, date, borrower, property, and loan terms.</p></div>
      ${sections}
      <p class="footer-note">FreeRatesUpdate.com is an information and marketing lead-generation service, not a lender. Do not submit an SSN, date of birth, or account number through this website.</p>
    </article>
  </div>
</body>
</html>
`;
}

function renderRetired(filename) {
  const url = `/blog/posts/${filename}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex,follow" />
  <title>Article retired — FreeRatesUpdate.com</title>
  <link rel="canonical" href="https://freeratesupdate.com${url}" />
  <meta name="description" content="This mortgage article has been retired because its information may no longer be current." />
  <meta name="theme-color" content="#eef6ff" />
  <style>${styles()}</style>
</head>
<body>
  <div class="wrap">
    <nav class="top"><a href="/blog/">← Resource center</a><a href="/mortgage-rates.html">Rate sources</a></nav>
    <article>
      <h1>This mortgage article has been retired</h1>
      <div class="meta">Retired ${REVIEW_DATE}</div>
      <div class="notice"><p><strong>This article has been retired.</strong> Mortgage rates, costs, eligibility standards, and program rules can change. The previous version was removed because it did not meet this site's current sourcing and review standard.</p></div>
      <h2>Use current, named sources</h2>
      <p>For weekly national survey context, visit <a href="${sources.pmms}">Freddie Mac PMMS ↗</a>. For help reviewing and comparing written mortgage offers, use the <a href="${sources.loanEstimate}">CFPB Loan Estimate explainer ↗</a> and <a href="${sources.compare}">CFPB comparison guide ↗</a>.</p>
      <p class="footer-note">FreeRatesUpdate.com is an information and marketing lead-generation service, not a lender. This page is excluded from search indexing while retained for link continuity.</p>
    </article>
  </div>
</body>
</html>
`;
}

function main() {
  const files = fs.readdirSync(POSTS_DIR).filter((name) => name.endsWith('.html')).sort();
  let kept = 0;
  let retired = 0;
  for (const filename of files) {
    const filePath = path.join(POSTS_DIR, filename);
    const safePost = safePosts[filename];
    if (safePost) {
      fs.writeFileSync(filePath, renderSafe(filename, safePost));
      kept += 1;
    } else {
      fs.writeFileSync(filePath, renderRetired(filename));
      retired += 1;
    }
  }

  const index = Object.entries(safePosts)
    .map(([filename, post]) => ({
      title: post.title,
      date: `Reviewed ${REVIEW_DATE}`,
      url: `/blog/posts/${filename}`
    }))
    .sort((a, b) => b.url.localeCompare(a.url));
  fs.writeFileSync(path.join(POSTS_DIR, 'index.json'), `${JSON.stringify({ posts: index }, null, 2)}\n`);
  console.log(`Blog repair complete: ${kept} source-backed guides; ${retired} retired pages.`);
}

main();
