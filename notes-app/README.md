# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# MyNotes

Responsive note-taking web app for collecting thoughts, goals and daily reflections.

## Tech Stack
React, JavaScript, React Router, Zustand, React Hook Form + Yup, CSS Modules

## Architecture
Feature-based structure (`src/features/*`) with shared components in `src/shared`.

## Features (MVP)
- [ ] Auth UI
- [ ] Notes (public/private)
- [ ] Sections
- [ ] To-do lists
- [ ] Journal
- [ ] Theme selection

## Future Plans
Supabase backend, file uploads, community, mobile app sync.

## Development Log
- Day 1: project setup, structure, router, base layout and theme





- Day 2: auth UI (login/register) with react-hook-form + yup, Zustand auth store, protected routes. Auth uses a mock localStorage service (to be replaced by Supabase).
