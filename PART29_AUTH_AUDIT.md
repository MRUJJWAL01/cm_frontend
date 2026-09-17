# Part 29 — Authentication / refresh loop protection

- Refresh requests are single-flight: concurrent 401 responses share one refresh promise.
- A failed/missing/invalid refresh credential terminally blocks further refresh attempts for that session.
- Failed refresh clears the in-memory access token and authentication user state.
- Original protected requests are replayed at most once, and only after a successful refresh.
- Authentication endpoints never recursively trigger refresh.
- React StrictMode session hydration is guarded so development effect replay cannot issue duplicate refresh calls.
- Explicit login re-enables session establishment; successful login/access-token establishment clears the terminal block.
- No automatic retry timer or navigation-driven business API replay was added.
