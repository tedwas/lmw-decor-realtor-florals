# LMW Decor · Realtor Floral Services

A floral services and inquiry website for real estate professionals in Montclair, New Jersey, and the surrounding area. It complements the [LMW Decor design portfolio](https://www.lmwdecor.com) by giving realtors a dedicated place to explore open house florals, client closing gifts, and seasonal arrangements.

## Services and inquiries

Realtors can browse arrangements, read about delivery and setup, and submit an inquiry with their selected service, contact details, and project needs. They can also include a preferred date and location so LMW Decor has the details needed to follow up on availability and pricing.

The form validates entries in the browser and again on the server. The API saves each successful submission to PostgreSQL, and the site confirms receipt on screen.

## Website preview

<table>
  <tr>
    <th>Desktop</th>
    <th>Mobile</th>
  </tr>
  <tr>
    <td><a href="docs/screenshots/desktop.jpg"><img width="680" src="docs/screenshots/desktop.jpg" alt="LMW Decor desktop homepage with floral imagery and links to services and inquiries"></a></td>
    <td><a href="docs/screenshots/mobile.jpg"><img width="215" src="docs/screenshots/mobile.jpg" alt="LMW Decor mobile homepage with stacked calls to action"></a></td>
  </tr>
</table>

## Architecture

| Area | Implementation |
| --- | --- |
| Website | React, TypeScript, Vite, and Tailwind CSS. The build prerenders the homepage so its main content is in the initial HTML. |
| API | Express handles inquiries at `POST /api/inquiries`. The OpenAPI contract generates the typed React Query client and server-side Zod schemas. |
| Data | PostgreSQL stores inquiries, with the schema and database access managed through Drizzle ORM. |

The pnpm workspace contains the [website](artifacts/lmw-decor), [API server](artifacts/api-server), and [shared packages](lib) for the database schema, API contract, and generated client and validators.

## Run locally

Use Node.js 24 and pnpm 12.8.1. Install dependencies and build from the repository root.

```sh
pnpm install --frozen-lockfile
PORT=25234 BASE_PATH=/ pnpm run build
```

To preview the built website, run the following command and open [http://127.0.0.1:25234](http://127.0.0.1:25234).

```sh
PORT=25234 BASE_PATH=/ pnpm --filter @workspace/lmw-decor run serve --host 127.0.0.1
```

To try the inquiry form, create a fresh local PostgreSQL database and set `DATABASE_URL` in a separate terminal. Then create the schema and start the API.

```sh
export DATABASE_URL=postgresql://localhost/lmw_decor
pnpm --filter @workspace/db run push
PORT=8080 pnpm --filter @workspace/api-server run start
```

Restart the website preview with the API proxy configured.

```sh
PORT=25234 BASE_PATH=/ LMW_API_PROXY_TARGET=http://127.0.0.1:8080 \
  pnpm --filter @workspace/lmw-decor run serve --host 127.0.0.1
```

For Replit deployments, the included configuration serves the website at `/` and routes `/api` to Express.
