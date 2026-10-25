import { inject } from "@angular/core";
import { HttpInterceptorFn } from "@angular/common/http";
import { AuthService } from "../services/auth.service";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  if (authService.isAuthenticated()) {
    const token = localStorage.getItem("token") ?? "";
    const authReq = req.clone({ setHeaders: { Authorization: token } });
    return next(authReq);
  }
  return next(req);
};
