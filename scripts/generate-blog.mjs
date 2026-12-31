#!/usr/bin/env node
/**
 * Syntraxel High-RPM Blog & Tutorials Generator
 * Generates /blog/index.html and 12 dedicated SEO tutorial articles (/blog/<slug>.html).
 * Usage: node scripts/generate-blog.mjs [baseUrl]
 */
import fs from "fs";
import path from "path";

const ROOT = "/Users/skarunamuthan/GP-3";
const BLOG_DIR = path.join(ROOT, "blog");
const BASE_URL = (process.argv[2] || "https://syntraxel.vercel.app").replace(/\/+$/, "");
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const ARTICLES = [
  {
    slug: "how-emi-is-calculated",
    category: "Finance",
    readTime: "4 min read",
    title: "How EMI Is Calculated: Formula, Example & Tips to Save Interest",
    desc: "Learn the exact EMI formula used by banks for home, car, and education loans, see a step-by-step worked example, and discover 3 proven ways to cut total interest.",
    toolId: "emi-calc",
    toolName: "Loan & EMI Calculator",
    toolDesc: "Calculate monthly EMI, total interest payable, and principal breakdown instantly.",
    body: `
      <p>Whether you are taking an education loan, buying a car, or financing a home, understanding how your <strong>Equated Monthly Installment (EMI)</strong> is calculated helps you compare lenders accurately and avoid overpaying lakhs in interest.</p>
      <h2>The Official Bank EMI Formula</h2>
      <p>Banks calculate EMI using the reducing-balance compound interest formula:</p>
      <pre>EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]</pre>
      <ul>
        <li><strong>P</strong> = Principal loan amount (e.g., ₹5,00,000)</li>
        <li><strong>r</strong> = Monthly interest rate = Annual Rate ÷ (12 × 100)</li>
        <li><strong>n</strong> = Loan tenure in months (e.g., 5 years = 60 months)</li>
      </ul>
      <h2>Step-by-Step Worked Example</h2>
      <p>Suppose you borrow <strong>₹5,00,000</strong> at <strong>9% annual interest</strong> for <strong>4 years (48 months)</strong>:</p>
      <table>
        <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
        <tbody>
          <tr><td>Principal (P)</td><td>₹5,00,000</td></tr>
          <tr><td>Monthly Rate (r)</td><td>9 / 1200 = 0.0075</td></tr>
          <tr><td>Tenure (n)</td><td>48 months</td></tr>
          <tr><td><strong>Monthly EMI</strong></td><td><strong>₹12,443</strong></td></tr>
          <tr><td>Total Interest Paid</td><td>₹97,242</td></tr>
          <tr><td>Total Amount Payable</td><td>₹5,97,242</td></tr>
        </tbody>
      </table>
      <h2>3 Proven Ways to Reduce Your Total Interest</h2>
      <ol>
        <li><strong>Make 1 extra EMI prepayment each year:</strong> Because prepayments reduce the principal directly, even one extra payment per year can shave 2–3 years off a long-term home loan.</li>
        <li><strong>Choose the shortest tenure you can comfortably afford:</strong> Stretching a loan from 3 years to 7 years lowers the monthly EMI but more than doubles the total interest paid.</li>
        <li><strong>Compare processing fees and floating rate spreads:</strong> A 0.5% lower interest rate on a ₹30 lakh loan saves over ₹2.5 lakh across 20 years.</li>
      </ol>
    `,
    faqs: [
      { q: "Does EMI stay the same every month?", a: "For fixed-rate loans, yes. For floating-rate loans, banks usually adjust the tenure first or revise the EMI when central bank repo rates change." },
      { q: "Why is interest higher in the early months of a loan?", a: "In the reducing-balance method, interest is charged on the remaining principal. Early on, the principal is highest, so a larger slice of your EMI goes toward interest." }
    ]
  },
  {
    slug: "beat-ats-resume-scanners",
    category: "Career",
    readTime: "5 min read",
    title: "How to Beat ATS Resume Scanners in 2026 (Complete Checklist)",
    desc: "Over 75% of resumes are filtered by Applicant Tracking Systems before a human sees them. Follow this practical ATS formatting and keyword checklist to land more interviews.",
    toolId: "resume-builder",
    toolName: "ATS Resume Builder (PDF)",
    toolDesc: "Build a clean, single-column, ATS-safe resume and export a crisp print-ready PDF.",
    body: `
      <p>Before a recruiter ever reads your resume, software called an <strong>Applicant Tracking System (ATS)</strong> parses your PDF, extracts your skills and job titles, and scores how closely you match the job description. Fancy two-column Canva designs and skill progress bars often break ATS parsers.</p>
      <h2>The 6 Rules of an ATS-Proof Resume</h2>
      <ol>
        <li><strong>Use a single-column layout:</strong> Multi-column tables, text boxes, and floating icons scramble text order during parsing.</li>
        <li><strong>Stick to standard section headings:</strong> Use <code>Experience</code>, <code>Projects</code>, <code>Education</code>, and <code>Skills</code> — avoid clever headings like "My Journey".</li>
        <li><strong>Mirror keywords naturally from the job description:</strong> If the JD mentions <em>REST APIs</em>, <em>TypeScript</em>, and <em>CI/CD</em>, include those exact terms in your skills and project bullets.</li>
        <li><strong>Quantify impact using the Google XYZ formula:</strong> <em>"Accomplished [X] as measured by [Y], by doing [Z]."</em> Example: <em>"Reduced API p95 latency by 42% by adding Redis caching and SQL composite indexes."</em></li>
        <li><strong>Export as a text-selectable PDF:</strong> Never upload a scanned image or PNG saved as PDF — ATS scanners cannot read flattened images.</li>
        <li><strong>Keep it to 1 page</strong> for students and candidates with under 7 years of experience.</li>
      </ol>
      <h2>Weak vs. Strong Resume Bullet Points</h2>
      <table>
        <thead><tr><th>Weak Bullet</th><th>Strong ATS Bullet (XYZ Formula)</th></tr></thead>
        <tbody>
          <tr><td>Worked on the backend API</td><td>Built 14 Node.js REST endpoints serving 25k daily requests with 99.95% uptime</td></tr>
          <tr><td>Made a React website</td><td>Engineered a responsive React dashboard that cut customer support tickets by 31%</td></tr>
          <tr><td>Good at SQL and Python</td><td>Automated weekly ETL pipelines in Python and PostgreSQL, saving 8 engineering hours/week</td></tr>
        </tbody>
      </table>
    `,
    faqs: [
      { q: "Should I put a photo on my resume?", a: "For tech roles in the US, UK, Canada, and most multinational companies in India, skip photos to avoid ATS parsing issues and unconscious bias." },
      { q: "Are PDF or DOCX files better for ATS?", a: "Modern ATS platforms (Greenhouse, Lever, Workday) parse clean, text-based PDFs reliably while preserving your exact typography." }
    ]
  },
  {
    slug: "sip-vs-fd-investing-guide",
    category: "Finance",
    readTime: "5 min read",
    title: "SIP vs FD: Where Should Students & Beginners Invest?",
    desc: "Compare Systematic Investment Plans (SIP) and Fixed Deposits (FD) on returns, risk, inflation, liquidity, and compounding with real 5-year and 10-year numbers.",
    toolId: "sip-calc",
    toolName: "SIP & Compound Interest Calculator",
    toolDesc: "Project your future wealth, total invested capital, and compounding returns.",
    body: `
      <p>Starting early — even with ₹1,000 or ₹2,000 per month — gives compounding decades to work for you. The most common beginner question is whether to put savings into a <strong>Fixed Deposit (FD)</strong> or start a mutual fund <strong>Systematic Investment Plan (SIP)</strong>.</p>
      <h2>SIP vs FD: Side-by-Side Comparison</h2>
      <table>
        <thead><tr><th>Feature</th><th>Fixed Deposit (FD)</th><th>Equity Mutual Fund SIP</th></tr></thead>
        <tbody>
          <tr><td>Typical Annual Return</td><td>6% – 7.5% (fixed)</td><td>11% – 13% (historical long-term avg)</td></tr>
          <tr><td>Risk Level</td><td>Very Low</td><td>Moderate to High (short term)</td></tr>
          <tr><td>Beats Inflation (6%)?</td><td>Barely (after tax)</td><td>Yes, significantly over 5+ years</td></tr>
          <tr><td>Best Time Horizon</td><td>6 months – 3 years</td><td>5 – 20+ years</td></tr>
        </tbody>
      </table>
      <h2>Real Compounding Example: ₹5,000/month for 10 Years</h2>
      <p>Total money you invest over 10 years = <strong>₹6,00,000</strong>.</p>
      <ul>
        <li><strong>In an FD at 7%:</strong> Final corpus ≈ <strong>₹8.65 Lakh</strong> (profit: ₹2.65 Lakh)</li>
        <li><strong>In an Index SIP at 12%:</strong> Final corpus ≈ <strong>₹11.61 Lakh</strong> (profit: ₹5.61 Lakh)</li>
      </ul>
      <h2>The Smart Hybrid Rule</h2>
      <p>You do not have to pick only one. Keep your <strong>emergency fund and short-term goals (&lt;3 years)</strong> in an FD or liquid fund for safety, and invest <strong>long-term wealth (5+ years)</strong> via a low-cost Nifty 50 / S&amp;P 500 index SIP.</p>
    `,
    faqs: [
      { q: "Can I pause or stop a SIP anytime?", a: "Yes, open-ended mutual fund SIPs have no lock-in (except ELSS tax-saving funds which have a 3-year lock-in)." },
      { q: "What is Rupee Cost Averaging?", a: "Investing a fixed amount every month automatically buys more units when markets dip and fewer when markets peak, lowering your average purchase price." }
    ]
  },
  {
    slug: "gst-calculation-guide",
    category: "Finance",
    readTime: "4 min read",
    title: "GST Calculation Formula: Inclusive vs Exclusive GST Made Easy",
    desc: "Master GST-exclusive and GST-inclusive formulas with CGST/SGST splits for 5%, 12%, 18%, and 28% slabs — essential for freelancers and small businesses.",
    toolId: "gst-calc",
    toolName: "GST & Tax Calculator",
    toolDesc: "Instantly add or remove GST with automatic CGST and SGST breakdown.",
    body: `
      <p>When creating client invoices or checking vendor quotes, mixing up <strong>GST-exclusive</strong> and <strong>GST-inclusive</strong> pricing is a common mistake that eats into your profit margin.</p>
      <h2>1. Adding GST (GST-Exclusive Price)</h2>
      <p>Use this when your base fee is ₹10,000 and you need to add 18% GST on top:</p>
      <pre>GST Amount = Base Price × (GST% / 100)
Final Invoice Total = Base Price + GST Amount</pre>
      <p>For ₹10,000 at 18%: GST = ₹1,800 (CGST ₹900 + SGST ₹900), Total = <strong>₹11,800</strong>.</p>
      <h2>2. Removing GST (GST-Inclusive Price)</h2>
      <p>Never subtract 18% directly from an inclusive price! Use the reverse formula:</p>
      <pre>Base Price = Inclusive Total / (1 + GST% / 100)
GST Amount = Inclusive Total − Base Price</pre>
      <p>For ₹11,800 inclusive of 18% GST: Base = 11,800 ÷ 1.18 = <strong>₹10,000</strong>, GST = <strong>₹1,800</strong>.</p>
      <h2>CGST vs SGST vs IGST</h2>
      <ul>
        <li><strong>Intra-state (same state):</strong> Split evenly into <strong>CGST (9%)</strong> + <strong>SGST (9%)</strong>.</li>
        <li><strong>Inter-state (different states):</strong> Charged as a single <strong>IGST (18%)</strong>.</li>
      </ul>
    `,
    faqs: [
      { q: "What GST slab applies to software & freelance web development?", a: "IT, software consulting, and digital services fall under the 18% GST slab (SAC code 998314)." },
      { q: "Do freelancers need GST registration immediately?", a: "In India, service providers generally need GST registration once aggregate turnover crosses ₹20 lakh per financial year (or for certain inter-state/export cases)." }
    ]
  },
  {
    slug: "ctc-to-in-hand-salary-explained",
    category: "Career",
    readTime: "4 min read",
    title: "CTC vs In-Hand Salary Explained: Why Your Take-Home Is Lower",
    desc: "Understand every component of a job offer letter — Basic Pay, HRA, EPF, Gratuity, Variable Bonus, and Income Tax — so you know your real monthly take-home pay.",
    toolId: "salary-calc",
    toolName: "CTC to In-Hand Salary Calculator",
    toolDesc: "Estimate your real monthly take-home salary after PF, bonus, and tax deductions.",
    body: `
      <p>Receiving a ₹12 LPA offer does not mean ₹1,00,000 lands in your bank account every month. <strong>CTC (Cost to Company)</strong> includes employer contributions, performance bonuses, and insurance that are not part of your fixed monthly cash payout.</p>
      <h2>What Makes Up Your CTC?</h2>
      <table>
        <thead><tr><th>Component</th><th>Included in Monthly Cash?</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Basic Salary (40–50%)</td><td>Yes</td><td>Fully taxable; determines PF &amp; gratuity</td></tr>
          <tr><td>HRA &amp; Special Allowance</td><td>Yes</td><td>Part of monthly gross pay</td></tr>
          <tr><td>Employer EPF &amp; Gratuity</td><td>No</td><td>Long-term retirement benefits</td></tr>
          <tr><td>Variable / Performance Bonus</td><td>No (Annual/Quarterly)</td><td>Depends on company &amp; personal ratings</td></tr>
        </tbody>
      </table>
      <h2>Quick Rule of Thumb</h2>
      <p>Divide your <strong>Fixed Gross</strong> (CTC minus variable bonus and employer PF) by 12, then subtract employee PF (typically ₹1,800/month), professional tax (₹200/month), and estimated monthly TDS income tax.</p>
    `,
    faqs: [
      { q: "Should I negotiate CTC or Fixed Base Salary?", a: "Always negotiate your Fixed Base Salary. Joining bonuses are one-time and variable pay is never 100% guaranteed." }
    ]
  },
  {
    slug: "jwt-authentication-explained",
    category: "Developer",
    readTime: "5 min read",
    title: "JWT Authentication Explained Simply (Header, Payload, Signature & Security)",
    desc: "Learn how JSON Web Tokens work under the hood, when to use HS256 vs RS256, and the top 5 security mistakes developers make with JWTs.",
    toolId: "jwt",
    toolName: "JWT Decoder & Inspector",
    toolDesc: "Decode JWT headers, inspect claims, and check expiration timestamps locally.",
    body: `
      <p>A <strong>JSON Web Token (JWT)</strong> is a compact, self-contained string used to securely transmit claims between a browser or mobile app and a backend API without hitting a session database on every request.</p>
      <h2>Anatomy of a JWT</h2>
      <pre>eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NSIsInJvbGUiOiJhZG1pbiJ9.signature</pre>
      <ul>
        <li><strong>Header:</strong> Declares the token type (<code>JWT</code>) and signing algorithm (<code>HS256</code> symmetric HMAC or <code>RS256</code> asymmetric RSA).</li>
        <li><strong>Payload:</strong> JSON claims like <code>sub</code> (user ID), <code>iat</code> (issued at), and <code>exp</code> (expiry Unix timestamp).</li>
        <li><strong>Signature:</strong> Cryptographic proof that neither the header nor payload was altered in transit.</li>
      </ul>
      <h2>Top 5 JWT Security Rules</h2>
      <ol>
        <li><strong>Never store secrets in the payload:</strong> Base64URL is encoding, not encryption — anyone can decode it.</li>
        <li><strong>Store tokens in <code>HttpOnly; Secure; SameSite=Lax</code> cookies</strong> instead of <code>localStorage</code> to defend against XSS token theft.</li>
        <li><strong>Keep access tokens short-lived (15 min)</strong> and pair them with rotating refresh tokens.</li>
        <li><strong>Always whitelist algorithms server-side</strong> to block the classic <code>"alg": "none"</code> bypass attack.</li>
        <li><strong>Validate <code>iss</code>, <code>aud</code>, and <code>exp</code> claims</strong> on every protected API endpoint.</li>
      </ol>
    `,
    faqs: [
      { q: "Is a JWT encrypted?", a: "Standard JWS (signed JWTs) are signed, not encrypted. Anyone holding the token can read the Base64URL payload, though they cannot forge a valid signature." }
    ]
  },
  {
    slug: "cidr-subnetting-complete-guide",
    category: "CS & Linux",
    readTime: "5 min read",
    title: "IPv4 CIDR Subnetting Guide: Masks, Usable Hosts & Cloud VPCs",
    desc: "Demystify /24, /26, /16, and /30 CIDR blocks with a fast mental-math cheat table for AWS VPC design, networking exams, and DevOps interviews.",
    toolId: "subnet",
    toolName: "IPv4 / CIDR Subnet Calculator",
    toolDesc: "Calculate network ID, broadcast address, wildcard mask, and usable host range.",
    body: `
      <p>Every IPv4 address consists of <strong>32 bits</strong> grouped into four 8-bit octets. In <strong>CIDR notation</strong> (like <code>10.0.1.0/24</code>), the prefix length after the slash specifies how many bits represent the network; the remaining <code>32 − prefix</code> bits identify individual hosts.</p>
      <h2>Essential CIDR Cheat Table</h2>
      <table>
        <thead><tr><th>CIDR</th><th>Subnet Mask</th><th>Total IPs</th><th>Usable Hosts</th><th>Common Use</th></tr></thead>
        <tbody>
          <tr><td><code>/16</code></td><td>255.255.0.0</td><td>65,536</td><td>65,534</td><td>AWS / GCP VPC</td></tr>
          <tr><td><code>/24</code></td><td>255.255.255.0</td><td>256</td><td>254</td><td>Office LAN / Subnet</td></tr>
          <tr><td><code>/26</code></td><td>255.255.255.192</td><td>64</td><td>62</td><td>Small microservice subnet</td></tr>
          <tr><td><code>/28</code></td><td>255.255.255.240</td><td>16</td><td>14</td><td>DMZ / NAT subnet</td></tr>
          <tr><td><code>/30</code></td><td>255.255.255.252</td><td>4</td><td>2</td><td>Point-to-point router link</td></tr>
        </tbody>
      </table>
      <h2>Fast Mental-Math Formula</h2>
      <p>Total addresses = <code>2^(32 − prefix)</code>. Subtract 2 (one for the network ID, one for the broadcast address) to get usable host IPs. Note: AWS reserves 5 IPs per subnet instead of 2.</p>
    `,
    faqs: [
      { q: "Why does a /24 subnet have 254 usable hosts instead of 256?", a: "The first address (.0) is reserved as the Network ID and the last address (.255) is reserved as the Broadcast address." }
    ]
  },
  {
    slug: "linux-chmod-permissions-guide",
    category: "CS & Linux",
    readTime: "4 min read",
    title: "Linux chmod Explained: 755 vs 644 vs 600 Permissions Made Simple",
    desc: "Understand Unix rwx permission bits, octal numbers, and safe production permissions for SSH keys, scripts, and web servers.",
    toolId: "chmod",
    toolName: "Linux Chmod Calculator",
    toolDesc: "Toggle read, write, and execute checkboxes to generate exact octal & symbolic chmod commands.",
    body: `
      <p>Every file and directory in Linux has permissions for three groups: <strong>User (Owner)</strong>, <strong>Group</strong>, and <strong>Others</strong>. Each digit in a chmod number is simply the sum of three binary weights: <strong>Read = 4</strong>, <strong>Write = 2</strong>, <strong>Execute = 1</strong>.</p>
      <h2>The 4 Permissions You Use 99% of the Time</h2>
      <table>
        <thead><tr><th>Octal</th><th>Symbolic</th><th>Meaning &amp; Best Use</th></tr></thead>
        <tbody>
          <tr><td><code>644</code></td><td><code>-rw-r--r--</code></td><td>Owner edits, everyone reads. Best for HTML, CSS, configs, and source files.</td></tr>
          <tr><td><code>755</code></td><td><code>-rwxr-xr-x</code></td><td>Owner edits/runs, others read/run. Best for directories and executable scripts.</td></tr>
          <tr><td><code>600</code></td><td><code>-rw-------</code></td><td>Private to owner only. Required by SSH for <code>~/.ssh/id_ed25519</code> and <code>.env</code> secrets.</td></tr>
          <tr><td><code>700</code></td><td><code>drwx------</code></td><td>Private directory (like <code>~/.ssh</code>).</td></tr>
        </tbody>
      </table>
      <h2>Never Use <code>chmod 777</code> in Production</h2>
      <p><code>777</code> gives every user and compromised service on the machine permission to overwrite or execute your files. Always grant the minimum privilege required.</p>
    `,
    faqs: [
      { q: "Why does SSH refuse my key with 'Permissions 0644 are too open'?", a: "OpenSSH enforces strict security and refuses private keys readable by group or others. Run chmod 600 ~/.ssh/id_ed25519 to fix it." }
    ]
  },
  {
    slug: "regex-patterns-cheat-guide",
    category: "Developer",
    readTime: "5 min read",
    title: "20 Essential Regex Patterns Every Developer Should Bookmark",
    desc: "Copy-paste battle-tested regular expressions for emails, URLs, ISO dates, strong passwords, IPv4 addresses, and log parsing — plus ReDoS safety tips.",
    toolId: "regex",
    toolName: "Live Regex Tester",
    toolDesc: "Test regular expressions with real-time match highlighting and capture group inspection.",
    body: `
      <p>Regular expressions turn multi-line parsing code into a single declarative pattern. Here are the most practical production patterns to keep handy:</p>
      <table>
        <thead><tr><th>Use Case</th><th>Regex Pattern</th></tr></thead>
        <tbody>
          <tr><td>ISO Date (YYYY-MM-DD)</td><td><code>\\b\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])\\b</code></td></tr>
          <tr><td>Email Address</td><td><code>^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$</code></td></tr>
          <tr><td>URL Slug</td><td><code>^[a-z0-9]+(?:-[a-z0-9]+)*$</code></td></tr>
          <tr><td>Hex Color</td><td><code>^#(?:[0-9a-fA-F]{3}){1,2}$</code></td></tr>
          <tr><td>Strong Password (8+ chars)</td><td><code>^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$</code></td></tr>
        </tbody>
      </table>
      <h2>Avoiding Catastrophic Backtracking (ReDoS)</h2>
      <p>Never nest quantifiers like <code>(a+)+$</code> on untrusted user input. Malicious strings can cause exponential CPU backtracking and freeze your Node.js event loop.</p>
    `,
    faqs: [
      { q: "What do the g, i, and m regex flags mean?", a: "g finds all matches (global), i makes matching case-insensitive, and m makes ^ and $ match the start/end of every line." }
    ]
  },
  {
    slug: "cgpa-to-percentage-conversion",
    category: "Career",
    readTime: "3 min read",
    title: "CGPA to Percentage Formula: CBSE, VTU, Anna University & 10-Point Scale",
    desc: "Convert your 10-point CGPA to percentage accurately for campus placements, GATE, and university applications using official conversion formulas.",
    toolId: "cgpa-calc",
    toolName: "CGPA & Percentage Calculator",
    toolDesc: "Compute semester GPA, cumulative CGPA, and instant percentage conversion.",
    body: `
      <p>Campus placement portals and graduate admissions forms almost always ask for your score as a <strong>percentage</strong>, even when your university transcript reports a 10-point <strong>CGPA</strong>.</p>
      <h2>Standard University Conversion Formulas</h2>
      <table>
        <thead><tr><th>Board / University</th><th>Official Formula</th><th>Example (8.5 CGPA)</th></tr></thead>
        <tbody>
          <tr><td>CBSE / AICTE Default</td><td><code>CGPA × 9.5</code></td><td>80.75%</td></tr>
          <tr><td>VTU (2018+ Scheme)</td><td><code>(CGPA − 0.75) × 10</code></td><td>77.50%</td></tr>
          <tr><td>Anna University / IITs</td><td><code>CGPA × 10</code></td><td>85.00%</td></tr>
          <tr><td>Mumbai University</td><td><code>7.1 × CGPA + 11</code></td><td>71.35%</td></tr>
        </tbody>
      </table>
      <p><strong>Tip:</strong> Always check the back of your official marksheet first — if your university prints its own conversion certificate, use that exact formula on job applications.</p>
    `,
    faqs: [
      { q: "How do I convert a 10-point CGPA to a 4.0 US GPA?", a: "A common rough estimate is (CGPA / 10) × 4.0, though US universities evaluate transcripts using WES or their own grading scales." }
    ]
  },
  {
    slug: "compress-images-for-web-seo",
    category: "Developer",
    readTime: "4 min read",
    title: "How Image Compression Boosts Core Web Vitals, SEO & AdSense Earnings",
    desc: "Learn why unoptimized PNGs destroy Lighthouse LCP scores, when to choose WebP vs JPEG vs PNG, and how to shrink images 80% without visible quality loss.",
    toolId: "image-compressor",
    toolName: "Client-Side Image Compressor",
    toolDesc: "Compress and convert PNG, JPEG, and WebP images privately in your browser.",
    body: `
      <p>Images account for over <strong>50% of total page weight</strong> on the average website. Heavy 3 MB hero images slow down Largest Contentful Paint (LCP), hurt Google rankings, and cause mobile visitors to bounce before ads even load.</p>
      <h2>Which Image Format Should You Choose?</h2>
      <table>
        <thead><tr><th>Format</th><th>Best For</th><th>Typical Size Savings</th></tr></thead>
        <tbody>
          <tr><td><strong>WebP</strong></td><td>Photos, blog images, UI graphics (modern web default)</td><td>25% – 80% smaller than JPEG/PNG</td></tr>
          <tr><td><strong>JPEG (75–85%)</strong></td><td>Legacy photo compatibility &amp; email attachments</td><td>60% smaller than PNG</td></tr>
          <tr><td><strong>SVG</strong></td><td>Logos, icons, and crisp vector diagrams</td><td>Tiny &amp; infinitely sharp</td></tr>
        </tbody>
      </table>
      <h2>Quick Optimization Checklist</h2>
      <ul>
        <li>Resize photos to the maximum display width (e.g., 1200px wide for blog banners, not 4000px camera originals).</li>
        <li>Export at <strong>75%–82% WebP quality</strong> — virtually indistinguishable to the human eye at a fraction of the file size.</li>
        <li>Add <code>loading="lazy"</code> on below-the-fold images and explicit <code>width</code>/<code>height</code> attributes to prevent layout shift (CLS).</li>
      </ul>
    `,
    faqs: [
      { q: "Does browser-based image compression upload my photos to a server?", a: "No. Syntraxel's Image Compressor uses the HTML5 Canvas API locally in your browser — your files never leave your device." }
    ]
  },
  {
    slug: "sql-joins-explained-visually",
    category: "CS & Linux",
    readTime: "5 min read",
    title: "SQL JOINs Explained Visually: INNER, LEFT, RIGHT & FULL OUTER JOIN",
    desc: "Master SQL JOINs for technical interviews and real-world analytics with clear examples, NULL handling rules, and an interactive in-browser SQLite sandbox.",
    toolId: "sql-lab",
    toolName: "Live SQLite Sandbox",
    toolDesc: "Write and execute real SQL queries in your browser using WebAssembly SQLite.",
    body: `
      <p>SQL JOINs appear in nearly every backend, data analyst, and campus placement interview. The easiest way to master them is to remember <strong>which table's unmatched rows are kept</strong>.</p>
      <h2>The 4 Core SQL JOIN Types</h2>
      <table>
        <thead><tr><th>JOIN Type</th><th>What It Returns</th></tr></thead>
        <tbody>
          <tr><td><code>INNER JOIN</code></td><td>Only rows that have matching keys in <strong>both</strong> tables.</td></tr>
          <tr><td><code>LEFT JOIN</code></td><td>All rows from the <strong>left</strong> table, plus matching rows from the right (or <code>NULL</code> if no match).</td></tr>
          <tr><td><code>RIGHT JOIN</code></td><td>All rows from the <strong>right</strong> table, plus matching rows from the left.</td></tr>
          <tr><td><code>FULL OUTER JOIN</code></td><td>All rows from both tables, filling unmatched sides with <code>NULL</code>.</td></tr>
        </tbody>
      </table>
      <h2>Classic Interview Query: Find Customers With Zero Orders</h2>
      <pre>SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;</pre>
      <p><strong>Interview Gotcha:</strong> Putting a filter on the right table inside <code>WHERE</code> (e.g., <code>WHERE o.status = 'PAID'</code>) silently turns a <code>LEFT JOIN</code> into an <code>INNER JOIN</code>! Move right-table conditions into the <code>ON</code> clause instead.</p>
    `,
    faqs: [
      { q: "What is the difference between WHERE and HAVING in SQL?", a: "WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY." }
    ]
  }
];

function navHeader(active) {
  return `<header class="site-header">
    <div class="header-inner">
      <a href="../index.html#home" class="brand">
        <span class="brand-icon"><img src="../favicon.svg" alt="Syntraxel" /></span>
        <span data-site-name>Syntraxel</span>
      </a>
      <nav class="top-nav" aria-label="Main navigation">
        <a href="../index.html#home">Tools</a>
        <a href="../blog/index.html"${active === "blog" ? ' class="active"' : ""}>Blog</a>
        <a href="../templates/index.html"${active === "templates" ? ' class="active"' : ""}>Templates</a>
        <a href="../interview/index.html"${active === "interview" ? ' class="active"' : ""}>Interview</a>
        <a href="../daily/index.html"${active === "daily" ? ' class="active"' : ""}>Daily</a>
        <a href="../resources/index.html"${active === "resources" ? ' class="active"' : ""}>Resources</a>
      </nav>
      <div class="header-actions">
        <button id="themeToggleBtn" class="icon-btn" type="button" aria-label="Toggle color theme">🌙</button>
        <a data-support-link href="https://buymeacoffee.com/syntraxel" target="_blank" rel="noopener noreferrer" class="coffee-btn">
          <span>☕</span>
          <span data-support-label>Buy me a coffee</span>
        </a>
      </div>
    </div>
  </header>`;
}

function siteFooter() {
  return `<footer class="site-footer">
    <div class="footer-inner">
      <div><strong><span data-site-name>Syntraxel</span></strong> — 150 free browser tools, tutorials, templates &amp; interview prep.</div>
      <div class="footer-links">
        <a href="../index.html">All Tools</a>
        <a href="../blog/index.html">Blog</a>
        <a href="../templates/index.html">Templates</a>
        <a href="../interview/index.html">Interview</a>
        <a href="../shortcuts/index.html">Shortcuts</a>
        <a href="../glossary/index.html">Glossary</a>
        <a href="../daily/index.html">Daily</a>
        <a href="../resources/index.html">Resources</a>
        <a href="../privacy.html">Privacy</a>
        <a href="../contact.html">Contact</a>
      </div>
    </div>
  </footer>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <script src="../js/site.js"></script>`;
}

function buildArticlePage(a) {
  const url = `${BASE_URL}/blog/${a.slug}.html`;
  const related = ARTICLES.filter((x) => x.slug !== a.slug)
    .sort((x, y) => (y.category === a.category ? 1 : 0) - (x.category === a.category ? 1 : 0))
    .slice(0, 3);

  const ld = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.desc,
      datePublished: TODAY,
      dateModified: TODAY,
      author: { "@type": "Organization", name: "Syntraxel" },
      publisher: { "@type": "Organization", name: "Syntraxel" },
      mainEntityOfPage: url
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    }
  ]);

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(a.title)} — Syntraxel Blog</title>
  <meta name="description" content="${esc(a.desc)}" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:title" content="${esc(a.title)}" />
  <meta property="og:description" content="${esc(a.desc)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:image" content="${BASE_URL}/syntraxel-cover-1200x400.png" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
  <script type="application/ld+json">${ld}</script>
  <script src="../config.js"></script>
</head>
<body>
  ${navHeader("blog")}
  <main class="article-wrap">
    <div style="margin-bottom:1rem"><a href="index.html" class="btn btn-sm">← Back to Blog</a></div>
    <div class="ad-slot-wrapper" data-ad-slot="topBanner" style="margin-bottom:1.25rem" aria-label="Advertisement"></div>

    <article class="article-card">
      <div class="hub-card-top">
        <span class="hub-tag">${esc(a.category)}</span>
        <span class="hub-meta">${esc(a.readTime)} · Updated ${TODAY}</span>
      </div>
      <h1>${esc(a.title)}</h1>
      <p style="color:var(--text-muted);font-size:1.05rem">${esc(a.desc)}</p>

      <div class="tool-cta-box">
        <div>
          <strong style="display:block;font-size:0.98rem">Try it live: ${esc(a.toolName)}</strong>
          <span style="font-size:0.86rem;color:var(--text-muted)">${esc(a.toolDesc)}</span>
        </div>
        <a href="../tools/${esc(a.toolId)}.html" class="btn btn-primary btn-sm">Open Free Tool →</a>
      </div>

      ${a.body}

      <div class="ad-slot-wrapper" data-ad-slot="inContent" style="margin:1.5rem 0" aria-label="Advertisement"></div>

      <h2>Frequently Asked Questions</h2>
      <ul>
        ${a.faqs.map((f) => `<li><strong>${esc(f.q)}</strong> ${esc(f.a)}</li>`).join("\n        ")}
      </ul>

      <div class="tool-cta-box" style="margin-top:1.75rem">
        <div>
          <strong style="display:block">Ready to run the numbers yourself?</strong>
          <span style="font-size:0.86rem;color:var(--text-muted)">Use the free ${esc(a.toolName)} right in your browser — no sign-up required.</span>
        </div>
        <a href="../tools/${esc(a.toolId)}.html" class="btn btn-primary">Launch ${esc(a.toolName)} →</a>
      </div>
    </article>

    <div class="support-banner" style="margin-top:1.5rem">
      <div>
        <strong>Found this guide useful?</strong>
        <span>Help keep <span data-site-name>Syntraxel</span> 100% free and ad-light forever.</span>
      </div>
      <a data-support-link href="https://buymeacoffee.com/syntraxel" target="_blank" rel="noopener noreferrer" class="coffee-btn">
        <span>☕</span><span data-support-label>Buy me a coffee</span>
      </a>
    </div>

    <section style="margin-top:2rem">
      <h2 style="font-size:1.2rem;margin-bottom:0.85rem">Related Articles</h2>
      <div class="hub-grid" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr))">
        ${related.map((r) => `<a class="hub-card" href="${esc(r.slug)}.html">
          <div class="hub-card-top"><span class="hub-tag">${esc(r.category)}</span><span class="hub-meta">${esc(r.readTime)}</span></div>
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.desc)}</p>
        </a>`).join("\n        ")}
      </div>
    </section>

    <div class="ad-slot-wrapper" data-ad-slot="footerBanner" style="margin-top:1.5rem" aria-label="Advertisement"></div>
  </main>
  ${siteFooter()}
</body>
</html>`;
}

function buildBlogIndex() {
  const url = `${BASE_URL}/blog/index.html`;
  const cats = ["All", "Finance", "Career", "Developer", "CS & Linux"];
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Blog &amp; Tutorials — Finance, Career &amp; Developer Guides | Syntraxel</title>
  <meta name="description" content="Practical, formula-backed tutorials on EMI & SIP investing, ATS resumes, GST, JWT security, CIDR subnetting, Linux chmod, Regex, and SQL — paired with free interactive tools." />
  <link rel="canonical" href="${esc(url)}" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
  <script src="../config.js"></script>
</head>
<body>
  ${navHeader("blog")}
  <main class="hub-shell">
    <section class="hub-hero">
      <h1>Blog &amp; Practical Tutorials</h1>
      <p>Clear, formula-backed guides for personal finance, career growth, and software engineering — every article pairs directly with a free interactive tool on Syntraxel.</p>
      <div class="hub-controls">
        <input id="blogSearch" class="input hub-search" type="search" placeholder="Search articles (e.g. EMI, ATS, SIP, JWT, SQL)..." aria-label="Search blog articles" />
        <div class="category-bar" style="margin:0" id="blogCats">
          ${cats.map((c, i) => `<button type="button" class="cat-pill${i === 0 ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>
      </div>
    </section>

    <div class="ad-slot-wrapper" data-ad-slot="topBanner" style="margin-bottom:1.5rem" aria-label="Advertisement"></div>

    <section class="hub-grid" id="blogGrid">
      ${ARTICLES.map((a) => `<article class="hub-card" data-cat="${esc(a.category)}" data-search="${esc((a.title + " " + a.desc + " " + a.category).toLowerCase())}">
        <div class="hub-card-top">
          <span class="hub-tag">${esc(a.category)}</span>
          <span class="hub-meta">${esc(a.readTime)}</span>
        </div>
        <h2><a href="${esc(a.slug)}.html" style="text-decoration:none;color:inherit">${esc(a.title)}</a></h2>
        <p>${esc(a.desc)}</p>
        <div class="hub-card-actions">
          <a href="${esc(a.slug)}.html" class="btn btn-primary btn-sm">Read Guide →</a>
          <a href="../tools/${esc(a.toolId)}.html" class="btn btn-sm">Open Tool</a>
        </div>
      </article>`).join("\n      ")}
    </section>

    <div class="ad-slot-wrapper" data-ad-slot="footerBanner" style="margin-top:1.75rem" aria-label="Advertisement"></div>
  </main>
  ${siteFooter()}
  <script>
    (function () {
      let activeCat = "All";
      const search = document.getElementById("blogSearch");
      const cards = [...document.querySelectorAll("#blogGrid .hub-card")];
      function filter() {
        const q = (search.value || "").trim().toLowerCase();
        cards.forEach((c) => {
          const okCat = activeCat === "All" || c.dataset.cat === activeCat;
          const okQ = !q || c.dataset.search.includes(q);
          c.style.display = okCat && okQ ? "" : "none";
        });
      }
      document.querySelectorAll("#blogCats .cat-pill").forEach((b) => {
        b.addEventListener("click", () => {
          document.querySelectorAll("#blogCats .cat-pill").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          activeCat = b.dataset.cat;
          filter();
        });
      });
      search.addEventListener("input", filter);
    })();
  </script>
</body>
</html>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(BLOG_DIR, { recursive: true });
  fs.writeFileSync(path.join(BLOG_DIR, "index.html"), buildBlogIndex(), "utf8");
  for (const a of ARTICLES) {
    fs.writeFileSync(path.join(BLOG_DIR, `${a.slug}.html`), buildArticlePage(a), "utf8");
  }
  console.log(`Generated /blog/index.html + ${ARTICLES.length} SEO blog articles for ${BASE_URL}`);
}
