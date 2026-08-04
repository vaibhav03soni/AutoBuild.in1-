# Implementation Plan - Website Fixes for AutoBidder.in

This plan outlines the steps to standardize branding, correct grammar/spacing, update FAQ content, and fix testimonial issues across the AutoBidder website.

## User Review Required

> [!IMPORTANT]
> The domain name `autobuild.in` and its variations will be replaced with `autobidder.in` globally. This includes visible text, alt attributes, and metadata.

> [!NOTE]
> The testimonial duplication will be fixed by changing the rendering logic to show a single unique testimonial from Alex Walker, as requested.

## Proposed Changes

### Global Branding & Domain Name
- Replace all occurrences of `autobuild.in`, `Autobuild.in`, `AUTOBUILD.IN`, and `autobuilder.in` with `autobidder.in` or `AutoBidder.in` as appropriate.
- Fix logo alt text and visible text in `Header.js` and `Footer.js`.
- Correct the typo in the footer branding (`UTOBidder.in` -> `AutoBidder.in`).

#### [MODIFY] [index.html](file:///C:/Users/Vaibhav Soni/auto-bidder-in/public/index.html)
- Update `<title>` and `<meta name="description">`.

#### [MODIFY] [manifest.json](file:///C:/Users/Vaibhav Soni/auto-bidder-in/public/manifest.json)
- Update `name` and `short_name`.

#### [MODIFY] [Header.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/components/Header.js)
- Update logo alt text.
- Fix branding text in the hidden div (if applicable).

#### [MODIFY] [Footer.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/components/Footer.js)
- Fix `UTOBidder.in` typo.
- Fix spacing issues in the description.
- Fix missing space in copyright notice.

### Grammar, Spacing & Punctuation
- Remove spaces before punctuation (`India 's` -> `India's`, `cars .` -> `cars.`, `driven ` -> `driven`).
- Add spaces after sentence-ending periods (`India.Buy` -> `India. Buy`).

#### [MODIFY] [Hero.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/components/Hero.js)
- Fix `India 's #1`.
- Fix `AI - driven`.
- Fix `India.Buy`.

#### [MODIFY] [CTA.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/components/CTA.js)
- Fix `is Just a Bid Away .` (Check if exists).
- Fix `autobuild.in` references.

### FAQ Completion
- Update `FAQ.js` with the provided professional answers.

#### [MODIFY] [FAQ.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/components/FAQ.js)
- Replace answers for "What is Auto Bid technology?", "Are the vehicles inspected?", and "How do I get paid for my car?".

### Testimonials Cleanup
- Remove duplication and update corporate title.

#### [MODIFY] [Testimonials.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/components/Testimonials.js)
- Change map logic to only show one testimonial.
- Update "The Ford" to "Ford Motor Company".

#### [MODIFY] [About.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/About.js)
#### [MODIFY] [Contact.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/Contact.js)
#### [MODIFY] [Download.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/Download.js)
#### [MODIFY] [FeaturesPage.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/FeaturesPage.js)
#### [MODIFY] [HowItWorksPage.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/HowItWorksPage.js)
#### [MODIFY] [PrivacyPolicy.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/PrivacyPolicy.js)
#### [MODIFY] [RefundPolicy.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/RefundPolicy.js)
#### [MODIFY] [TermsConditions.js](file:///C:/Users/Vaibhav Soni/auto-bidder-in/src/pages/TermsConditions.js)

## Verification Plan

### Automated Tests
- `npm run lint`: To ensure no linting errors are introduced.
- `npm run build`: To verify the production build succeeds.

### Manual Verification
- Global search for old brand/domain names and grammar patterns.
- Visual inspection of Footer and Header branding.
- Verification of FAQ accordion functionality and content.
- Verification of Testimonial section for duplicates.
