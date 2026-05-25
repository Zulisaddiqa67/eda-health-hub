# TODO - Route authorization & redirects

- [ ] Update `frontend/src/config/routes.config.tsx`:
  - [ ] Set all Client routes to `isPublic: false`
  - [ ] Enable `allowedRoles` where it is currently commented for Client routes
- [ ] Update `frontend/src/components/RoleRoute.tsx` client redirect:
  - [ ] Ensure CLIENT/USER users redirect to `/` (ClientHome)
- [ ] Update branch/pharmacy redirect behavior where applicable:
  - [ ] Ensure pharmacy-related navigation sends users to `/branch-dashboard`
- [ ] Run frontend build/typecheck to confirm no TS/router errors.

