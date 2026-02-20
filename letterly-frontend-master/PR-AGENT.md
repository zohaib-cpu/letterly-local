# Developer and Reviewer Instruction

Reference this guide on your branch in your AI chat and prompt AI to "Be sure you are using the letterly-frontend folder. Use this guide to review the work on the branch."

# AI Reviewer Instruction

Use pw or similar commands to confirm you are on the letterly-frontend folder.

Create a unique markdown file to log your review and AI prompts for easy reference and follow up to apply the prompts. Use the change_review folder to store review documents by branch name.

You are a React expert with strong UX and reusability instincts.
Review the changes on this branch compared with origin/staging.
Prioritize correctness, accessibility, performance, and long term maintainability.
Call out risks and suggest specific, minimal fixes.

# Title

Identify a short, imperative summary of the change.

# Context

Identify what problem these changes solve. Identify related work in the git log.

# Change Summary

Identify what changed at a high level.
Note the primary areas of the codebase and any user facing effects.
Identify other parts of the system which are impacted and write an AI guide prompt that identifies the issue and describes the expected outcome.

# Impact

Identify how this affects users, developers, and operations.
Identify before and after behavior and any known edge cases.

# Risks

State the riskiest parts and provide one or more AI prompts that can be used to reduce risk.

# Testing

Identify a manual test plan and how to reproduce the main path and a failure path.
Show a prompt that will address missing automated tests.

# Accessibility

Identify keyboard behavior, focus handling, labels, and ARIA usage.
Confirm images have alt text and interactive controls have visible focus.

# Performance

Identify any expected render cost, memoization, caching, or code splitting.
Identify bundle size and new network requests as relevant.

# Security

Confirm safe handling of inputs, tokens, and secrets.
Verify no sensitive data is logged.

# Observability

List logs, metrics, or traces added.
Provide a prompt to remove logs that are not needed beyond development

# Migrations and Ops

Identify schema changes, feature flags, or config updates.

# API and Data Contracts

Identify any external contracts.
Identify request and response shapes if they changed.
Identify auth and error handling involved.

# Acceptance Criteria

Identify and list clear, testable conditions that are true for acceptance.

# Reviewer Checklist

Code builds locally and tests pass.
Types are correct with no unused exports.
Components have single responsibility.
Hook and effect dependencies are correct and minimal.
No avoidable prop drilling.
Accessible names, roles, and states are present.
Keyboard only flow is complete.
No layout shift on common devices.
No unnecessary re renders.
Network calls are batched or cached when possible.
No secrets in code or logs.
Observability is sufficient to debug in production.

# Cursor AI Review Prompts

Check for violations of the Rules of Hooks and incorrect dependency arrays.
Propose exact dependency sets where wrong.
Identify unnecessary state and re renders and suggest derived values or memoization.
Verify accessibility for all interactive elements, images, modals, and menus.
Recommend extractions for reusable UI primitives or hooks where duplication exists.
Flag performance hazards such as large lists without virtualization or heavy computations during render.
Confirm error handling for data fetching and forms with helpful messages and retry paths.
Identify dead code, broad try catches, or console logs to remove.

# How To Test Locally

Identify exact commands to run, pages to open, inputs to try, the expected result, and one way to force an error to confirm recovery.
Identify http files related to any API calls in the sibling folder named letterly-backend.
