# 클래스 커넥트

강사와 수강생이 수업 공지, QnA, 수강생 등록을 한 곳에서 관리하는 Next.js + Supabase 기반 MVP 서비스입니다.

## 주요 기능

- 이메일 회원가입/로그인
- 강사/수강생 역할 선택
- 강사의 수업 생성, 수정, 삭제
- 초대 코드 기반 수강생 등록
- 수업별 공지와 QnA
- 강사의 수강생 활성/비활성 관리

## 환경 변수

`.env.local` 파일에 아래 값을 설정합니다.

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-or-publishable-key
```

Supabase SQL Editor에서 `supabase/migration.sql`을 실행한 뒤 앱을 실행합니다.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
