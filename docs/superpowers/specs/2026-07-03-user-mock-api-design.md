# User Mock API Design

## Scope

Implement only the two user endpoints currently called by the frontend. Do not add user CRUD endpoints or unrelated mock data.

## Endpoints

### `POST /api/user/login`

- Read `username` and `password` from the request body.
- Accept the fixed account `admin` with password `1111111`.
- Return `code: 200` and a stable token for valid credentials.
- Return `code: 400` and a message in `data.message` for invalid credentials, matching `loginResponseData`.

### `GET /api/user/info`

- Read the token from the `token` request header used by the Axios interceptor.
- Return `code: 200` and `data.checkUser` for the valid token.
- Include every field required by `userResposeData`: `userId`, `avatar`, `username`, `password`, `desc`, `roles`, `buttons`, `routes`, and `token`.
- Return a non-success code and top-level message for an invalid or missing token.

## Implementation

- Keep both handlers in `mock/user.ts` using `MockMethod[]`.
- Use one fixed user record shared by login and user-info handlers so credentials and token cannot drift.
- Do not modify frontend request paths, response types, or store logic.

## Verification

- Run ESLint against `mock/user.ts`.
- Run the TypeScript checker against the mock file through the project configuration where supported.
- Run a Vite test-mode build to confirm the mock module can be loaded.
