# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Learn primarily serves general readers who want to understand Web3 concepts without learning to code. Confirmed by the user on 2026-12-01.

## Product Purpose

Awesome Web3 provides blockchain history, terminology, and educational resources. The requested Learn section should help readers build knowledge effectively through original explainers and selected external courses.

## Capabilities and Constraints

- Existing sections: Timeline, Resources, Glossary, and Components.
- Learn belongs immediately after Timeline in desktop and mobile navigation.
- Design precedes implementation. The React course is implemented at `/learn`, with 32 available lessons across eight chapters.
- Existing implementation uses Next.js App Router, React, TypeScript, Tailwind CSS, and Radix primitives.

- Use Tailwind CSS for frontend styling. Keep standalone CSS limited to animation keyframes and specialized SVG behavior.

## Brand Commitments

- Product name: Awesome Web3.
- Learning reference supplied by the user: https://designed-to-scale.vercel.app/.

## Evidence on Hand

- Historical event articles under `data/events/`.
- Glossary definitions in `data/glossary.json`.
- Existing resource collection in `app/resources/constants.tsx`.
- Lesson content, simulation definitions, understanding checks, and primary references live under `data/learn/`.
