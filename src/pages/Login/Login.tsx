import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLogin } from "./useLogin";

const Login: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState({ username: "", password: "" });
  const loginMutation = useLogin();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login submitted:", form);
    loginMutation.mutate({"email" : "uday.k@example.com",
  "password": "newpass"
})
  };

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 text-white">
      <div className="flex justify-between mb-4">
        <select
          onChange={(e) => changeLanguage(e.target.value)}
          className="text-black rounded px-2 py-1 text-sm"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="te">తెలుగు</option>
        </select>
      </div>

      <h2 className="text-3xl font-bold mb-6 text-center">{t("welcome")}</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-2 text-sm font-medium">{t("username")}</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder={t("enter_username") || ""}
            className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            required
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium">{t("password")}</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder={t("enter_password") || ""}
            className="w-full px-4 py-2 rounded-lg border border-white/30 bg-white/10 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg shadow-md transition-all duration-300"
        >
          {t("login")}
        </button>

        <p className="text-center text-sm mt-4">
          {t("no_account")}{" "}
          <a href="#" className="text-yellow-300 hover:underline">
            {t("register")}
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;
