<h1 align="center">Debjoy Mitra</h1>

<p align="center">
  <b>Full-Stack Engineer · React · React Native · Next.js · Node.js · AWS</b><br>
  <i>13+ years building banking, fintech, e-commerce, healthcare and construction-tech SaaS · Bengaluru, India</i>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/debjoy-mitra/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="https://dmitra088.github.io"><img src="https://img.shields.io/badge/Portfolio-111827?style=for-the-badge&logo=githubpages&logoColor=white" alt="Portfolio"></a>
  <a href="mailto:dmitra088@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
  <a href="https://leetcode.com/u/dmitra088/"><img src="https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=black" alt="LeetCode"></a>
  <a href="https://140-245-254-0.sslip.io"><img src="https://img.shields.io/badge/NextShop-Live_demo-2EA44F?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="NextShop live demo"></a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.svg">
    <img src="assets/stats-light.svg" alt="Debjoy Mitra's GitHub stats" height="170">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/languages-dark.svg">
    <img src="assets/languages-light.svg" alt="Top languages across Debjoy Mitra's repositories" height="170">
  </picture>
</p>

---

### About

Staff / Lead Software Engineer with 13+ years building banking, fintech, e-commerce, healthcare and construction-tech
SaaS platforms for Wells Fargo, Intuit QuickBooks, Fiserv, Ticketmaster, Change Healthcare and ConstructivIQ. I've led
teams of up to 8 engineers, owning system design, React.js/TypeScript architecture and SOC 2 compliance.

### Career highlights

- **Cut release cycles by 80%** with the micro-frontend architecture I proposed for Wells Fargo's AIMS modernization
- **Raised test coverage from 5% to 90% in 30 days** with AI-assisted testing at ConstructivIQ
- **Reduced coding time by 35%** with an internal code-generation tool built at Wells Fargo
- **Helped win 8 new customers** with Apache Superset analytics in ConstructivIQ's sales demos
- **Saved customers 30% of their material-scheduling effort** with the Master Planning Mapper
- **Best Performer awards** at Wells Fargo (2024) and Synechron (2019)

The full story is on [LinkedIn](https://www.linkedin.com/in/debjoy-mitra/) and my [portfolio](https://dmitra088.github.io).

---

### Featured project: [NextShop](https://github.com/dmitra088/nextshop-infra)

A demo shop built as **Next.js 16 multi-zone microfrontends** with **Express 5 + PostgreSQL** services behind one
origin, deployed by GitHub Actions, plus a **React Native app** for iOS and Android on the same APIs.
**[Live demo](https://140-245-254-0.sslip.io)** ·
[Architecture](https://github.com/dmitra088/nextshop-infra/blob/main/docs/architecture.md) ·
[All eleven repos](https://github.com/dmitra088/nextshop-infra#repos)

| Repositories | What they are | Highlights |
|---|---|---|
| [**nextshop-infra**](https://github.com/dmitra088/nextshop-infra) | Workspace root: Caddy gateway, CloudFormation stack, reusable deploy workflow, Playwright e2e tests, docs | One origin for 4 zones and 3 services · AWS deploys over OIDC with no stored keys · daily smoke test |
| [**storefront**](https://github.com/dmitra088/nextshop-storefront) · [**checkout**](https://github.com/dmitra088/nextshop-checkout) · [**account**](https://github.com/dmitra088/nextshop-account) · [**admin**](https://github.com/dmitra088/nextshop-admin) | Four Next.js 16 zones (React, Tailwind CSS) | 22 screens in light and dark · one shared session, no CORS |
| [**mobile**](https://github.com/dmitra088/nextshop-mobile) | React Native app for iOS and Android (Expo SDK 58, Expo Router, TypeScript) | Sign-in sheet that returns you to where you were · real sign-in and catalog APIs · light and dark |
| [**auth-service**](https://github.com/dmitra088/nextshop-auth-service) · [**catalog-service**](https://github.com/dmitra088/nextshop-catalog-service) · [**order-service**](https://github.com/dmitra088/nextshop-order-service) | Express 5 + PostgreSQL 17 microservices | Better Auth with Google and email sign-in · a database per service · Drizzle migrations |
| [**web-kit**](https://github.com/dmitra088/nextshop-web-kit) · [**service-kit**](https://github.com/dmitra088/nextshop-service-kit) | Shared kits for the zones and the services | Versioned on GitHub Packages and pinned exactly by every consumer |

Every app, service and kit lints, type-checks, tests (Vitest, or Jest for the mobile app) and builds in CI on every
pull request.

### 🔭 Currently

Building NextShop's Phase 2: the catalog and order services that replace its demo data.

---

### Client sample: [Frutta](https://github.com/dmitra088/frutta-app)

A sample customer app I built for a client: fresh juices, daily specials, weekly menus, event catering and live order
tracking. **Expo SDK 58 + React Native 0.88** with **TypeScript**, running end to end on an in-memory mock backend so
every screen works without a server. [Repository](https://github.com/dmitra088/frutta-app) ·
[Tests](https://github.com/dmitra088/frutta-app/tree/master/__tests__/app)

| Area | Highlights |
|---|---|
| Screens | 20 screens: onboarding, login, home, products, cart and checkout, weekly menu, events and packages, order history, live order status, invoices, profile, notifications and feedback |
| Architecture | Expo Router with protected route groups, a right-side drawer and bottom tabs · feature modules · TanStack Query for server state and Zustand for client state |
| Quality | Strict TypeScript with the React Compiler · 25 Jest + React Native Testing Library tests that drive the real router |

---

### Stack

**Frontend**<br>
<img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit">
<img src="https://img.shields.io/badge/Zustand-443E38?style=for-the-badge" alt="Zustand">
<img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/Material_UI-007FFF?style=for-the-badge&logo=mui&logoColor=white" alt="Material UI">
<img src="https://img.shields.io/badge/Ant_Design-0170FE?style=for-the-badge&logo=antdesign&logoColor=white" alt="Ant Design">
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/Webpack-1C78C0?style=for-the-badge&logo=webpack&logoColor=white" alt="Webpack">

**Mobile**<br>
<img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native">
<img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo">

**Backend & data**<br>
<img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white" alt="GraphQL">
<img src="https://img.shields.io/badge/REST_APIs-6BA539?style=for-the-badge&logo=openapiinitiative&logoColor=white" alt="REST APIs">
<img src="https://img.shields.io/badge/gRPC-244C5A?style=for-the-badge" alt="gRPC">
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
<img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose">

**Cloud & DevOps**<br>
<img src="https://img.shields.io/badge/AWS-232F3E?style=for-the-badge" alt="AWS">
<img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
<img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions">
<img src="https://img.shields.io/badge/GitLab-FC6D26?style=for-the-badge&logo=gitlab&logoColor=white" alt="GitLab">

**Quality**<br>
<img src="https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest">
<img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest">
<img src="https://img.shields.io/badge/React_Testing_Library-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white" alt="React Testing Library">
<img src="https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=69D3A7" alt="Cypress">
<img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge" alt="Playwright">
<img src="https://img.shields.io/badge/Sentry-362D59?style=for-the-badge&logo=sentry&logoColor=white" alt="Sentry">
<img src="https://img.shields.io/badge/SonarQube-126ED3?style=for-the-badge&logo=sonarqubeserver&logoColor=white" alt="SonarQube">

**AI tooling**<br>
<img src="https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Claude Code">
<img src="https://img.shields.io/badge/Claude_Design-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Claude Design">
<img src="https://img.shields.io/badge/Cursor-000000?style=for-the-badge&logo=cursor&logoColor=white" alt="Cursor">
<img src="https://img.shields.io/badge/GitHub_Copilot-000000?style=for-the-badge&logo=githubcopilot&logoColor=white" alt="GitHub Copilot">

**Also:** micro-frontends, design systems & theming, SQL, CI/CD<br>
**Security:** SOC 2, SSO, penetration testing & remediation (Burp Suite)<br>
**Leadership:** system design, architecture, mentoring, code reviews, Agile (Scrum, Kanban)

### Certifications

- AWS Certified Cloud Practitioner, Amazon Web Services (Nov 2025)
- Google AI Essentials, Google (Oct 2024)

---

### Contact

- **LinkedIn:** [linkedin.com/in/debjoy-mitra](https://www.linkedin.com/in/debjoy-mitra/)
- **Portfolio:** [dmitra088.github.io](https://dmitra088.github.io)
- **Email:** [dmitra088@gmail.com](mailto:dmitra088@gmail.com)
- **LeetCode:** [leetcode.com/u/dmitra088](https://leetcode.com/u/dmitra088/)

<sub>The stats cards are redrawn daily by [a workflow in this repo](.github/workflows/stats.yml).</sub>
