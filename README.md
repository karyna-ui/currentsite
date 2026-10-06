# Hyperbolic Website

The new official website for Hyperbolic, a GPU cloud aggregation platform that provides seamless access to distributed GPU resources for AI and machine learning workloads.

## Getting Started

First, run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## ENV Variables Needed

```bash
NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN=
NEXT_HUBSPOT_FORM_ID=
NEXT_HUBSPOT_PORTAL_ID=
NEXT_HUBSPOT_TOKEN=
SPEECHIFY_API_KEY=
NEXT_PUBLIC_FAQ_SERVER_URL=
NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID=
NEXT_PUBLIC_GOOGLE_ANALYTICS=
NEXT_PUBLIC_PYLON_APP_ID= # Optional. Pylon support chat stays hidden when unset.
PYLON_IDENTITY_SECRET= # Optional. Hex "Identity Verification Secret" from the Pylon chat widget settings; signs the email_hash. Required once identity verification is enabled in Pylon.
```

## Generate founder story speech marks by running

```bash
yarn generate-audio-file-marks
```