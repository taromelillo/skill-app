import { BrowserRouter, Navigate, Route } from "react-router-dom";
import { AppRoutes } from "./models/routes.model";
import { PrivateGuard } from "./guard/PrivateGuard";
import { RoutesWithNotFound } from "./not-found/RoutesWithNotFound";
import Login from "./login/Login";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <RoutesWithNotFound>
        <Route path="/" element={<Navigate to={AppRoutes.private.root} />} />
        <Route path={AppRoutes.login} element={<Login />} />
        <Route element={<PrivateGuard />}>
          <Route path={`${AppRoutes.private.root}`} element={<>ROOT</>} />
        </Route>
      </RoutesWithNotFound>
    </BrowserRouter>
  );
};
