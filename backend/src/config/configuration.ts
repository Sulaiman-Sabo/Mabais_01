export default () => ({
  port: Number(process.env.API_PORT ?? 4000),
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET ?? "dev_access_secret",
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? "dev_refresh_secret",
    expiresIn: "15m"
  },
  adminSeed: {
    email: process.env.ADMIN_EMAIL ?? "admin@mabais.org",
    password: process.env.ADMIN_PASSWORD ?? "ChangeMe123!"
  }
});
